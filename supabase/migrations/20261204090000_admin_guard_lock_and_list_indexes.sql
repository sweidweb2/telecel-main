-- 1) Serialize the "last active admin" check so two admins demoting each other
--    concurrently cannot both pass it.
create or replace function public.assert_not_last_active_admin(target_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Transaction-scoped lock: concurrent demotions/deletes queue here, and the
  -- second one sees the first one's committed result.
  perform pg_advisory_xact_lock(hashtext('public.profiles.last_active_admin'));

  if exists (
    select 1
    from public.profiles p
    where p.id = target_id
      and p.role = 'admin'
      and p.is_active
  )
  and not exists (
    select 1
    from public.profiles p
    where p.id is distinct from target_id
      and p.role = 'admin'
      and p.is_active
  ) then
    raise exception 'Cannot remove the last active administrator'
      using errcode = 'P0001';
  end if;
end;
$$;

revoke all on function public.assert_not_last_active_admin(uuid) from public, anon, authenticated;
grant execute on function public.assert_not_last_active_admin(uuid) to service_role;

-- 2) CMS blog list with status = "all" orders by created_at only; the
--    (status, created_at) index cannot serve that sort.
create index if not exists blogs_created_at_idx
  on public.blogs (created_at desc, id);

-- 3) Title/slug/author search uses ilike '%term%', which btree cannot serve.
create extension if not exists pg_trgm with schema extensions;

create index if not exists blogs_title_trgm_idx
  on public.blogs using gin (title extensions.gin_trgm_ops);
create index if not exists blogs_slug_trgm_idx
  on public.blogs using gin (slug extensions.gin_trgm_ops);
create index if not exists blogs_author_name_trgm_idx
  on public.blogs using gin (author_name extensions.gin_trgm_ops);
