-- Maviyo Music: RijulLabs admin release deletion
-- Run once in Supabase SQL Editor.
-- The admin identity is restricted by verified Supabase JWT email, not frontend UI.

drop policy if exists "songs_admin_delete" on public.songs;
create policy "songs_admin_delete"
on public.songs
for delete
to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

drop policy if exists "maviyo_media_admin_delete" on storage.objects;
create policy "maviyo_media_admin_delete"
on storage.objects
for delete
to authenticated
using (
  bucket_id in ('maviyo-audio', 'maviyo-covers')
  and lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com'
);
