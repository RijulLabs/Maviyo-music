# Maviyo Music

Maviyo Music is a responsive music web app with Android and Windows installers, powered by a plain HTML/CSS/JavaScript frontend and Supabase.

## Download and install

The latest Android APK and Windows setup installer are published in the [Maviyo Music releases](https://github.com/RijulLabs/Maviyo-music/releases/tag/android-latest). The website's **Take your music with you** section links directly to both files.

- **Android:** download `MaviyoMusic.apk`, open it from Downloads, and follow Android's installation prompt. The current APK is a debug-signed preview build, not a Play Store release.
- **Windows:** download `Maviyo-Music-Setup.exe` and follow the setup prompts. The current x64 installer is unsigned.
- **Browser install:** on supported browsers, use **Install app** or the browser's install / Add to Home Screen option.

## Offline and installable web app

The site includes a web app manifest and service worker. The app shell is cached so the interface can reopen offline; sign-in, cloud catalog data, and remote music streaming still need an internet connection. Cache versions are bumped when the app shell changes.

## Background playback

- The Android app registers a native media playback foreground service and media session. It provides a playback notification with previous, play/pause, and next controls while the app is playing music.
- The Windows desktop app has a system-tray menu. Closing its window hides it to the tray instead of immediately quitting, so playback can continue until **Exit Maviyo Music** is selected.
- Browser background playback depends on the browser and operating system's media-session support and power-management policies.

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
- The APK is currently a preview build signed with Gradle's debug key. For stable public distribution or Google Play, create a protected release keystore and sign the app with it. Never commit a signing keystore or its passwords.
