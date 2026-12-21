-- Maviyo Music: admin moderation permissions
-- Run once in Supabase SQL Editor.
-- Only the verified account email below receives cross-user delete permission.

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

-- Restrict moderation report data at the database layer as well.
-- Authenticated listeners may submit reports about songs, but only the
-- RijulLabs admin account may read or update reports.
alter table public.content_reports enable row level security;

-- Remove any existing policies on this table so no permissive public-read
-- policy can accidentally expose reports.
do $$
declare policy_row record;
begin
  for policy_row in
    select policyname
    from pg_policies
    where schemaname = 'public' and tablename = 'content_reports'
  loop
    execute format('drop policy if exists %I on public.content_reports', policy_row.policyname);
  end loop;
end
$$;

create policy "content_reports_submit"
on public.content_reports
for insert
to authenticated
with check (reporter_id = auth.uid());

create policy "content_reports_admin_read"
on public.content_reports
for select
to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

create policy "content_reports_admin_update"
on public.content_reports
for update
to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com')
with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

-- Allow the configured admin to inspect and unpublish releases during moderation.
drop policy if exists "songs_admin_read" on public.songs;
create policy "songs_admin_read"
on public.songs for select to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

drop policy if exists "songs_admin_update" on public.songs;
create policy "songs_admin_update"
on public.songs for update to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com')
with check (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');

-- Private audit trail for successful moderation actions.
create table if not exists public.moderation_actions (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references auth.users(id) on delete cascade,
  report_id uuid references public.content_reports(id) on delete set null,
  song_id uuid references public.songs(id) on delete set null,
  action text not null check (action in ('status_changed','unpublished','deleted')),
  from_status text,
  to_status text,
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists moderation_actions_report_created_idx on public.moderation_actions (report_id, created_at desc);
alter table public.moderation_actions enable row level security;
drop policy if exists "moderation_actions_admin_read" on public.moderation_actions;
create policy "moderation_actions_admin_read" on public.moderation_actions for select to authenticated
using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');
drop policy if exists "moderation_actions_admin_insert" on public.moderation_actions;
create policy "moderation_actions_admin_insert" on public.moderation_actions for insert to authenticated
with check (admin_id = auth.uid() and lower(coalesce(auth.jwt() ->> 'email', '')) = 'bimalirijul@gmail.com');
