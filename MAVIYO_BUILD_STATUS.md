# Maviyo Music — build status

Updated: 21 December 2026

## Implemented in the repository

- Removed the fake SoundHelix demo catalog and its misleading song names. The public catalog now starts empty and loads published releases from Supabase.
- Added Supabase public catalog loading for published songs, including their audio and cover URLs.
- Added a polished passwordless email sign-in/sign-up dialog through Supabase Auth, with success state and sign-out.
- Added a branded release publishing dialog with title, artist, genre, description, credits, audio upload, cover-art preview, file-size checks, and rights confirmation.
- Added a Publish release action for signed-in users. It collects a title, artist, credits, genre, audio file, optional cover, and an explicit rights confirmation before uploading to Supabase Storage and publishing the song row.
- Added cloud liked-song loading and syncing for signed-in users; local browser likes remain available too.
- Added private cloud playlist creation, loading, and adding published cloud songs to a playlist for signed-in users.
- Added artist profile records on publishing and public artist pages.
- Added public playlist sharing links.
- Added user reporting for copyright, impersonation, inappropriate content, spam, and other issues.
- Improved playback behavior: safe empty-library handling, next/previous queue handling, shuffle without immediately repeating the current track, repeat off/all/one modes, keyboard space/arrow shortcuts, and remembered volume.
- Added an honest empty-catalog screen and a mobile-friendly publish icon.
- Kept personal file imports in browser IndexedDB; these are still private to that browser/device.

## One-time Supabase step still required

Run these SQL files in the Supabase SQL Editor in order when setting up a fresh project: `supabase/schema.sql`, `supabase/next-setup.sql`, `supabase/artist-profiles.sql`, `supabase/track-order.sql`, then `supabase/admin-permissions.sql`. If the first two were already run, apply the remaining migrations. Re-run the latest `artist-profiles.sql` and `admin-permissions.sql` versions when upgrading from earlier versions so follower privacy and moderation audit policies are updated.

## Recent 2.0 additions in progress

- Added a confirmation-protected Clear history action for the device-local Recently Played list.

- Added a device-local Recently Played library view, capped at 20 tracks and ordered by most recent playback.

- Added Android MediaSession progress and seek-to synchronization, with throttled position updates and web-player seek handling.

- Added a Library → Artists section showing the signed-in listener's followed artists with profile images and follower counts.

- Added owner-only album and EP artwork replacement. Failed uploads keep the previous cover unchanged.

- Added persistent album/EP track positions using `songs.track_number`. Run `supabase/track-order.sql` once so custom ordering survives reloads and is consistent across web and Android.

- Added a pre-publish track editor with custom track titles and up/down ordering. The database track order follows the visible list.

- Hardened artist follow privacy: public visitors receive aggregate follower counts only, while individual follow rows are readable only by their own authenticated user.

- Added a private moderation audit trail for report status changes and release unpublishing. Only the configured admin can read or insert audit events.

- Added genre and release-type search filters, with responsive styling and reset controls.
- Added public artist profile editing for profile owners, including name, bio and profile image updates.
- Added artist follow/unfollow controls and follower counts. Run `supabase/artist-profiles.sql` once before enabling this feature in production.
- Added a cross-platform release checklist and pull-request installer builds.

## Recent 2.0 additions in progress

- Added optional cloud playlist cover uploads and replacement, with owner-only updates.
- Added an explicit, user-confirmed local playlist migration flow. It syncs playlist metadata and already-published Maviyo tracks only; local audio files are never uploaded.

## Recent 2.0 additions in progress

- Added admin-only release unpublishing from moderation reports. Unpublishing hides the release without deleting its media or report; run the updated `supabase/admin-permissions.sql` migration.
- Added an explicit Single / EP / Album selector with track-count validation and selected-file track ordering.

## Not finished yet

- Playlist cover uploads and explicit local playlist migration are implemented; real-account testing is still required before calling them production-verified.
- Artist verification and verified-artist review workflows are not yet built.
- Single, EP and album release types are supported with track-count validation; richer EP metadata and per-track credits remain future improvements.
- Brevo custom SMTP still needs to be configured in the Supabase dashboard; see supabase/BREVO_SETUP.md. No SMTP secret belongs in the repository.
- Moderation reports support review status changes and reversible unpublishing. Automated copyright/takedown handling and a full moderation audit log remain future work.
- Search supports song, artist and album views, plus genre and release-type filters.
- Local uploads are not public; only releases uploaded through Publish release are stored in Supabase for all visitors.
- Maviyo does not include licensed commercial music from Spotify, YouTube Music, or other catalogs. Public releases must be uploaded by their rights holders or with permission.

## Important testing notes

- Supabase email authentication must be enabled and its redirect URL configured for the deployed website.
- The consolidated supabase/next-setup.sql migration must be run before treating public publishing and reports as production-ready.
- Test sign-in, publishing, playback, likes, and mobile layout on the deployed site after the migration.