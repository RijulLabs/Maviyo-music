-- Maviyo Music Supabase schema
-- Run in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique check (username is null or char_length(username) between 3 and 24),
  display_name text,
  avatar_url text,
  bio text check (bio is null or char_length(bio) <= 160),
  created_at timestamptz not null default now()
);

create table if not exists public.artists (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  artist_name text not null,
  bio text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.albums (
  id uuid primary key default gen_random_uuid(),
  artist_id uuid not null references public.artists(id) on delete cascade,
  title text not null,
  description text,
  cover_path text,
  release_type text not null default 'album' check (release_type in ('single','ep','album')),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.songs (
  id uuid primary key default gen_random_uuid(),
  uploader_id uuid not null references auth.users(id) on delete cascade,
  artist_id uuid references public.artists(id) on delete set null,
  album_id uuid references public.albums(id) on delete set null,
  track_number integer,
  title text not null,
  artist_name text not null,
  description text,
  genre text,
  audio_path text not null,
  cover_path text,
  duration_seconds integer check (duration_seconds is null or duration_seconds >= 0),
  credits text not null,
  rights_confirmed boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.playlists (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  cover_path text,
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.playlist_songs (
  playlist_id uuid not null references public.playlists(id) on delete cascade,
  song_id uuid not null references public.songs(id) on delete cascade,
  position integer not null default 0,
  added_at timestamptz not null default now(),
  primary key (playlist_id, song_id)
);

create table if not exists public.liked_songs (
  user_id uuid not null references auth.users(id) on delete cascade,
  song_id uuid not null references public.songs(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, song_id)
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', new.email))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.artists enable row level security;
alter table public.albums enable row level security;
alter table public.songs enable row level security;
alter table public.playlists enable row level security;
alter table public.playlist_songs enable row level security;
alter table public.liked_songs enable row level security;

drop policy if exists "profiles_read" on public.profiles;
create policy "profiles_read" on public.profiles for select using (true);
drop policy if exists "profiles_owner_write" on public.profiles;
create policy "profiles_owner_write" on public.profiles for all to authenticated using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "artists_read" on public.artists;
create policy "artists_read" on public.artists for select using (true);
drop policy if exists "artists_owner_write" on public.artists;
create policy "artists_owner_write" on public.artists for all to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

drop policy if exists "albums_read" on public.albums;
create policy "albums_read" on public.albums for select using (published or exists (select 1 from public.artists a where a.id = artist_id and a.owner_id = auth.uid()));
drop policy if exists "albums_owner_write" on public.albums;
create policy "albums_owner_write" on public.albums for all to authenticated using (exists (select 1 from public.artists a where a.id = artist_id and a.owner_id = auth.uid())) with check (exists (select 1 from public.artists a where a.id = artist_id and a.owner_id = auth.uid()));

drop policy if exists "songs_read" on public.songs;
create policy "songs_read" on public.songs for select using (published or uploader_id = auth.uid());
drop policy if exists "songs_owner_write" on public.songs;
create policy "songs_owner_write" on public.songs for all to authenticated using (uploader_id = auth.uid()) with check (uploader_id = auth.uid());

drop policy if exists "playlists_read" on public.playlists;
create policy "playlists_read" on public.playlists for select using (is_public or owner_id = auth.uid());
drop policy if exists "playlists_owner_write" on public.playlists;
create policy "playlists_owner_write" on public.playlists for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());

drop policy if exists "playlist_songs_read" on public.playlist_songs;
create policy "playlist_songs_read" on public.playlist_songs for select using (exists (select 1 from public.playlists p where p.id = playlist_id and (p.is_public or p.owner_id = auth.uid())));
drop policy if exists "playlist_songs_owner_write" on public.playlist_songs;
create policy "playlist_songs_owner_write" on public.playlist_songs for all to authenticated using (exists (select 1 from public.playlists p where p.id = playlist_id and p.owner_id = auth.uid())) with check (exists (select 1 from public.playlists p where p.id = playlist_id and p.owner_id = auth.uid()));

drop policy if exists "liked_songs_owner" on public.liked_songs;
create policy "liked_songs_owner" on public.liked_songs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
 ('maviyo-audio','maviyo-audio',true,52428800,array['audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/wav','audio/flac','audio/webm','video/mp4']),
 ('maviyo-covers','maviyo-covers',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=excluded.public, file_size_limit=excluded.file_size_limit, allowed_mime_types=excluded.allowed_mime_types;

drop policy if exists "maviyo_media_public_read" on storage.objects;
create policy "maviyo_media_public_read" on storage.objects for select using (bucket_id in ('maviyo-audio','maviyo-covers'));
drop policy if exists "maviyo_media_owner_insert" on storage.objects;
create policy "maviyo_media_owner_insert" on storage.objects for insert to authenticated with check (bucket_id in ('maviyo-audio','maviyo-covers') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "maviyo_media_owner_update" on storage.objects;
create policy "maviyo_media_owner_update" on storage.objects for update to authenticated using (bucket_id in ('maviyo-audio','maviyo-covers') and (storage.foldername(name))[1] = auth.uid()::text) with check (bucket_id in ('maviyo-audio','maviyo-covers') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "maviyo_media_owner_delete" on storage.objects;
create policy "maviyo_media_owner_delete" on storage.objects for delete to authenticated using (bucket_id in ('maviyo-audio','maviyo-covers') and (storage.foldername(name))[1] = auth.uid()::text);

create index if not exists songs_public_created_idx on public.songs (published, created_at desc);
create index if not exists songs_uploader_idx on public.songs (uploader_id);
create index if not exists albums_artist_idx on public.albums (artist_id);
create index if not exists playlists_owner_idx on public.playlists (owner_id);
create index if not exists playlist_songs_position_idx on public.playlist_songs (playlist_id, position);
