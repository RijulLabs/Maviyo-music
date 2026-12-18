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
  'audio/flac','audio/webm','audio/x-m4a','audio/x-wav','audio/x-flac'
]
where id = 'maviyo-audio';

update storage.buckets
set allowed_mime_types = array['image/jpeg','image/png','image/webp']
where id = 'maviyo-covers';


-- Maviyo Music content reporting
create table if not exists public.content_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  song_id uuid not null references public.songs(id) on delete cascade,
  reason text not null check (reason in ('copyright','impersonation','inappropriate','spam','other')),
  details text check (details is null or char_length(details) <= 1000),
  status text not null default 'pending' check (status in ('pending','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now()
);

alter table public.content_reports enable row level security;
drop policy if exists "reports_submit_own" on public.content_reports;
create policy "reports_submit_own" on public.content_reports
for insert to authenticated with check (reporter_id = auth.uid());
drop policy if exists "reports_read_own" on public.content_reports;
create policy "reports_read_own" on public.content_reports
for select to authenticated using (reporter_id = auth.uid());

create index if not exists content_reports_status_created_idx
on public.content_reports (status, created_at desc);
