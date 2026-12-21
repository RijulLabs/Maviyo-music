-- Maviyo Music artist profile editing and follows
-- Run once in the Supabase SQL Editor after schema.sql and next-setup.sql.

create table if not exists public.artist_follows (
  artist_id uuid not null references public.artists(id) on delete cascade,
  follower_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (artist_id, follower_id)
);

create index if not exists artist_follows_follower_idx
  on public.artist_follows (follower_id, created_at desc);

create index if not exists artist_follows_artist_idx
  on public.artist_follows (artist_id, created_at desc);

alter table public.artist_follows enable row level security;

drop policy if exists "artist_follows_public_read" on public.artist_follows;
create policy "artist_follows_public_read"
  on public.artist_follows for select
  using (true);

drop policy if exists "artist_follows_owner_insert" on public.artist_follows;
create policy "artist_follows_owner_insert"
  on public.artist_follows for insert to authenticated
  with check (follower_id = auth.uid());

drop policy if exists "artist_follows_owner_delete" on public.artist_follows;
create policy "artist_follows_owner_delete"
  on public.artist_follows for delete to authenticated
  using (follower_id = auth.uid());

-- The artists_owner_write policy created by schema.sql already limits edits
-- to the artist profile's owner. Keep that ownership check in place.
