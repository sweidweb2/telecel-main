-- The `insights` bucket follows the same maintenance rule as the other
-- insight images (20261122100000): while maintenance is on, only admins write.

drop policy if exists "Staff can upload insights covers" on storage.objects;
create policy "Staff can upload insights covers"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'insights'
    and (select public.is_staff())
    and (not (select public.maintenance_on()) or (select public.is_admin()))
  );

drop policy if exists "Staff can update insights covers" on storage.objects;
create policy "Staff can update insights covers"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'insights'
    and (select public.is_staff())
    and (not (select public.maintenance_on()) or (select public.is_admin()))
  )
  with check (
    bucket_id = 'insights'
    and (select public.is_staff())
    and (not (select public.maintenance_on()) or (select public.is_admin()))
  );

drop policy if exists "Staff can delete insights covers" on storage.objects;
create policy "Staff can delete insights covers"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'insights'
    and (select public.is_staff())
    and (not (select public.maintenance_on()) or (select public.is_admin()))
  );
