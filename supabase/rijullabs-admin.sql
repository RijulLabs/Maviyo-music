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


-- Ensure the reports table exists even if moderation.sql has not been run yet.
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

-- Admin-only access to the moderation inbox and report status changes.
drop policy if exists "reports_admin_read" on public.content_reports;
create policy "reports_admin_read"
on public.content_reports
for select
to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

drop policy if exists "reports_admin_update" on public.content_reports;
create policy "reports_admin_update"
on public.content_reports
for update
to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com')
with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

-- Save signup usernames in the profile row created by the auth trigger.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, username, display_name)
  values (new.id, nullif(new.raw_user_meta_data ->> 'username', ''),
          coalesce(nullif(new.raw_user_meta_data ->> 'name', ''), new.email))
  on conflict (id) do update
  set username = coalesce(public.profiles.username, excluded.username),
      display_name = coalesce(public.profiles.display_name, excluded.display_name);
  return new;
end;
$$;

-- Backfill usernames for accounts that already existed before this update.
update public.profiles p
set username = nullif(u.raw_user_meta_data ->> 'username', '')
from auth.users u
where p.id = u.id
  and p.username is null
  and nullif(u.raw_user_meta_data ->> 'username', '') is not null;
