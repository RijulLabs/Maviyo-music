-- Maviyo Music: admin moderation permissions
-- Run once in Supabase SQL Editor.
-- Only the verified account email below receives cross-user delete permission.

create policy "songs_admin_delete"
on public.songs
for delete
to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

create policy "maviyo_media_admin_delete"
on storage.objects
for delete
to authenticated
using (
  bucket_id in ('maviyo-audio', 'maviyo-covers')
  and lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com'
);
