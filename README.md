# Maviyo Music

**Official website:** https://rijullabs.github.io/Maviyo-music/  
**About the project:** https://rijullabs.github.io/Maviyo-music/about.html  
**Source code:** https://github.com/RijulLabs/Maviyo-music

Maviyo Music is a music streaming and discovery software project created by **Rijul Bimali** and published by **RijulLabs**. It combines music playback, search, playlists, a personal library and artist discovery in a responsive web app, with Android and Windows app builds.

Maviyo Music is a responsive music web app with Android and Windows installers, powered by a plain HTML/CSS/JavaScript frontend and Supabase.

## First visit and app downloads

On a first browser visit, Maviyo asks whether to continue in the browser, download the Android APK, or download the Windows installer. The selection is remembered on that browser/device. The **Get app** button in the top bar reopens the chooser at any time, and the download section remains available lower on the page and in Settings.

- **Android:** download `MaviyoMusic.apk`, open it from Downloads, and follow Android's installation prompt. If asked, allow the browser or file manager to install apps from that source. The app handles direct APK downloads with Android's Download Manager.
- **Windows:** download `Maviyo-Music-Setup.exe` and follow the setup prompts. External download links open in the default browser rather than replacing the desktop app.
- **Browser:** choose **Continue in browser**. On supported browsers, use **Install web app** or the browser menu's install / Add to Home Screen option later.

Latest installers are published in the [Maviyo Music GitHub Release](https://github.com/RijulLabs/Maviyo-music/releases/tag/android-latest).

## Mobile and background playback

The site layout adapts to phone-sized screens. The Android app uses Capacitor and registers a native foreground media service with lock-screen/notification controls (previous, play/pause, and next). A bounded partial wake lock is held only during active playback to help prevent the device CPU from sleeping while the screen is off. Android may still apply vendor-specific battery restrictions; physical-device testing is required before claiming universal playback reliability.

## Offline and installable web app

The site includes a web app manifest and service worker. The app shell is cached so the interface can reopen offline; sign-in, cloud catalog data, and remote music streaming still need an internet connection. Cache versions are bumped when the app shell changes.

## Windows desktop app

The Windows desktop app has a system-tray menu. Closing its window hides it to the tray instead of immediately quitting, so playback can continue until **Exit Maviyo Music** is selected.

## Build installers

GitHub Actions builds the Android APK and Windows x64 installer on pushes to `main` and on manual workflow dispatch. Successful builds are uploaded as workflow artifacts and published to the `android-latest` prerelease.

The Android job uses Capacitor and the native sources in `android-native/`; the Windows job uses Electron Builder and `electron-main.cjs`.

## Run locally

Open `index.html` in a modern browser, or run a local server from this folder:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Important notes

- Supabase email authentication and cloud publishing require the configured Supabase project and database policies.
- Personal file imports are stored locally on that browser/device; they do not automatically sync to other devices.
- Public releases must be uploaded by their rights holders or with permission. The app does not provide a licensed Spotify/YouTube Music catalogue.
- The APK is currently a debug-signed preview build, not a Play Store release. For repeatable upgrades or public distribution, use a protected release keystore configured as GitHub Actions secrets. Never commit a signing keystore or its passwords.


## Android installation and Play Protect

The downloadable APK is currently a sideloaded preview build. Play Protect may warn about apps installed outside Google Play, especially new or previously unscanned apps; do not turn off Play Protect to install it. For a public release with a more trusted distribution path, publish an Android App Bundle through Google Play and use Play App Signing. A developer display name or local APK signature by itself cannot guarantee that Play Protect will stop warning about a sideloaded app.


## Account sign-in

Maviyo supports email/password sign-in and an email sign-in link for existing accounts. Email confirmation and magic links depend on Supabase Auth email delivery and the project's configured redirect URL. The magic-link option opens the GitHub Pages site in a browser; password sign-in remains the direct route inside the installed Android app. If a confirmation or sign-in email does not arrive, check Supabase Auth email/SMTP settings and the spam folder.


## Offline listening

Tracks published to Maviyo with the uploader's explicit rights confirmation can be saved on the current device using the download icon. Saved audio is stored in IndexedDB and can be played from Library → Downloads without an internet connection. Downloads are device-local and do not sync to another phone or computer. Imported local files are already available offline. Third-party YouTube/Spotify embeds and curated links are not downloadable through Maviyo; use the official service's own offline feature where available. Removing a download deletes only the local copy, not the public release.


## Artist profiles and follows

Artist profile editing and artist follow features require the one-time SQL migration in `supabase/artist-profiles.sql`. Run it in the Supabase SQL Editor after the existing schema and setup migrations. Profile edits are restricted by the existing artist-owner row-level security policy; follow rows are protected by their own RLS policies.


## Playlist artwork and local playlist sync

Signed-in playlist owners can upload or replace playlist cover artwork. Playlists created while signed out remain local until the owner chooses Settings → Playlist sync → Review and sync. The migration copies playlist metadata and references only tracks already published in Maviyo; it does not upload private audio files. Playlist cover uploads use the existing `maviyo-covers` bucket and are protected by playlist-owner row-level security.


## Moderation and release unpublishing

The admin report panel supports reviewing, resolving and dismissing reports. The configured RijulLabs admin can also unpublish a reported release without deleting its audio or cover. Run the updated `supabase/admin-permissions.sql` in the Supabase SQL Editor to grant the admin-only song read/update policies as well as the existing delete and report-management permissions. The admin account is identified by the configured email in that SQL file and the application.

## Release types

The publishing form supports Singles (exactly one track), EPs (2–6 tracks) and Albums (2 or more tracks). EP and Album releases require an album title. Track order follows the order in which the files are selected. The selected type is stored in `albums.release_type`.


## Development checks

Run `npm run check` before submitting changes. It uses Node.js built-ins to syntax-check the browser app, Electron entry point and Supabase config, then parses the package, Capacitor and web manifest JSON files. The same check runs in the Android and Windows CI jobs.


## Moderation audit log

Successful admin report status changes and release unpublishing are recorded in `public.moderation_actions`. The table is private to the configured admin through row-level security. Run the latest `supabase/admin-permissions.sql` migration to create the table and its policies before using the report history panel.


## Artist follower privacy

Public artist pages display follower counts through the aggregate `artist_follow_counts` view. Individual `artist_follows` rows are restricted to the authenticated follower. Re-run `supabase/artist-profiles.sql` after this update so the public read policy is replaced by the owner-only policy and aggregate view.


## Track titles and order before publishing

When selecting multiple tracks for a Single, EP or Album release, the publishing form shows an editable track list. Rename each track and use the up/down controls to set its order before upload. The published release keeps that order.


## Persistent album track order

Maviyo stores the order of tracks in an album or EP in `songs.track_number`. Run `supabase/track-order.sql` once in the Supabase SQL Editor before publishing ordered multi-track releases. Existing album tracks are backfilled by their original creation order.


## Supabase migration order

For a fresh Supabase project, run these files in order in the SQL Editor:

1. `supabase/schema.sql`
2. `supabase/next-setup.sql`
3. `supabase/artist-profiles.sql`
4. `supabase/track-order.sql`
5. `supabase/admin-permissions.sql`

If the original schema and next-setup migrations were already run, apply the remaining files. Re-run the latest `artist-profiles.sql` and `admin-permissions.sql` versions when upgrading from earlier versions so follower privacy and moderation audit policies are updated. Never put Supabase service-role keys or signing secrets in the repository.


## Updating album and EP artwork

Artist owners can replace album or EP cover art from the release page. New artwork is uploaded to the existing `maviyo-covers` bucket and the previous uploaded cover is removed only after the new cover is saved successfully.


## Followed artists

The Library → Artists view lists the artists followed by the signed-in listener, with profile artwork and follower counts. Open an artist card to visit the artist page. Follow rows are private to the signed-in follower; the public count is provided by the aggregate view.


## Android lock-screen progress and seeking

The Android media session receives the current playback position and duration from the shared web player. Supported Android media controls can seek back into the web audio element, and progress updates are throttled to avoid repeatedly refreshing the native service.


## Recently played

Library → Recent shows up to 20 recently played tracks, newest first. The history is stored locally on the current browser or Android app installation and is not uploaded to Supabase.
