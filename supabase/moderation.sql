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
