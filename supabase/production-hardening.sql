-- Maviyo Music: publishing and storage hardening
-- Run this once in Supabase SQL Editor after schema.sql.

drop policy if exists "songs_owner_write" on public.songs;

create policy "songs_owner_insert_rights_confirmed"
on public.songs for insert to authenticated
with check (uploader_id = auth.uid() and rights_confirmed = true);

create policy "songs_owner_update_rights_confirmed"
on public.songs for update to authenticated
using (uploader_id = auth.uid())
with check (uploader_id = auth.uid() and rights_confirmed = true);

create policy "songs_owner_delete"
on public.songs for delete to authenticated
using (uploader_id = auth.uid());

-- Permit common browser MIME types while keeping uploads limited to audio and images.
update storage.buckets
set allowed_mime_types = array[
  'audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/wav',
  'audio/flac','audio/webm','audio/x-m4a','audio/x-wav','audio/x-flac',
  'image/jpeg','image/png','image/webp'
]
where id = 'maviyo-audio';

update storage.buckets
set allowed_mime_types = array['image/jpeg','image/png','image/webp']
where id = 'maviyo-covers';
