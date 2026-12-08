-- Editable page modules (developer brief §05 CMS). One row per module
-- (e.g. 'home.hero'); value holds only the fields an editor changed, as
-- { "<field path>": "<text>" }. The approved text pack in code stays the
-- default, so deleting a row restores the approved copy.

create table public.page_content (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  constraint page_content_key_chk check (key ~ '^[a-z]+\.[a-z0-9-]+$' and char_length(key) <= 64),
  constraint page_content_value_obj_chk check (jsonb_typeof(value) = 'object'),
  constraint page_content_value_size_chk check (pg_column_size(value) < 65536)
);

alter table public.page_content enable row level security;

grant select on table public.page_content to anon, authenticated;
grant insert, update, delete on table public.page_content to authenticated;
grant select, insert, update, delete on table public.page_content to service_role;

create policy "Anyone can read page_content"
  on public.page_content for select
  to anon, authenticated
  using (true);

create policy "Staff can insert page_content"
  on public.page_content for insert
  to authenticated
  with check ((select public.is_staff()));

create policy "Staff can update page_content"
  on public.page_content for update
  to authenticated
  using ((select public.is_staff()))
  with check ((select public.is_staff()));

create policy "Staff can delete page_content"
  on public.page_content for delete
  to authenticated
  using ((select public.is_staff()));
