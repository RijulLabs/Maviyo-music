-- Maviyo Music: preserve album and EP track order.
-- Run once in the Supabase SQL Editor before publishing ordered multi-track releases.

alter table public.songs
  add column if not exists track_number integer;

with ranked_tracks as (
  select
    id,
    row_number() over (
      partition by album_id
      order by created_at asc, id asc
    )::integer as position
  from public.songs
  where album_id is not null
)
update public.songs as song
set track_number = ranked_tracks.position
from ranked_tracks
where song.id = ranked_tracks.id
  and song.track_number is null;

update public.songs
set track_number = 1
where album_id is null
  and track_number is null;

create index if not exists songs_album_track_number_idx
  on public.songs (album_id, track_number);

create unique index if not exists songs_album_track_number_unique_idx
  on public.songs (album_id, track_number)
  where album_id is not null;
