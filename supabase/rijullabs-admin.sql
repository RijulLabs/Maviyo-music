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
