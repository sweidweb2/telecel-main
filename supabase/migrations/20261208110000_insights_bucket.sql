-- Insights cover images move to their own public bucket, `insights`.
-- Same rules as the original `blogs` bucket: anyone can read, staff write.
-- The `blogs` bucket stays so covers uploaded before this keep resolving.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('insights', 'insights', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']::text[])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can read insights covers"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'insights');

create policy "Staff can upload insights covers"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'insights' and (select public.is_staff()));

create policy "Staff can update insights covers"
  on storage.objects for update to authenticated
  using (bucket_id = 'insights' and (select public.is_staff()))
  with check (bucket_id = 'insights' and (select public.is_staff()));

create policy "Staff can delete insights covers"
  on storage.objects for delete to authenticated
  using (bucket_id = 'insights' and (select public.is_staff()));
