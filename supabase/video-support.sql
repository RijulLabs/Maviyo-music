-- Maviyo Music: allow MP4 video uploads in the existing media bucket.
-- Run once in Supabase SQL Editor. Existing audio files and records are unchanged.
update storage.buckets
set allowed_mime_types = array['audio/mpeg','audio/mp4','audio/aac','audio/ogg','audio/wav','audio/flac','audio/webm','video/mp4'],
    file_size_limit = 52428800
where id = 'maviyo-audio';
