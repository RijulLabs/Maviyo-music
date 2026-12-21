# Maviyo Music cross-platform release checklist

Use this checklist for every user-facing release. The browser app and Android APK are built from the same shared web assets, so a feature is not considered shipped until both have been checked.

## Build and release

- [ ] Pull request build completes for Android APK and Windows installer.
- [ ] Review the pull request diff for secrets, test-only data, and accidental catalog changes.
- [ ] Merge only after the required checks pass.
- [ ] Confirm the build from `main` publishes the expected APK and Windows installer.
- [ ] Record the release tag, commit SHA, and SHA-256 checksums.
- [ ] Confirm the APK installs as an update over the previous Maviyo installation without losing the app's local data.

## Browser and Android parity

For each feature changed in the release, verify the same behavior in a current desktop browser, a mobile browser, and the installed Android APK.

- [ ] Navigation and search.
- [ ] Genre and release-type filters, including reset.
- [ ] Sign-in, sign-out, and account feedback.
- [ ] Public catalog loading and empty/error states.
- [ ] Playback, pause, seek, next/previous, shuffle, and repeat.
- [ ] Queue and now-playing information.
- [ ] Likes, playlist covers, playlist sharing, Recently Played history, and clearing local history.
- [ ] Explicit local-playlist migration preserves track order and does not upload private audio.
- [ ] Artist profile editing, avatar display, follow/unfollow, follower counts, and the Library → Artists list.
- [ ] Album and EP artwork replacement is owner-only and preserves release tracks.
- [ ] Publishing and rights-confirmation flow, including Single / EP / Album validation, custom track titles and persistent track order.
- [ ] Admin report review and reversible release unpublishing.
- [ ] Offline downloads and removal of saved copies.
- [ ] Responsive layout, touch targets, and keyboard accessibility.

## Android-specific checks

- [ ] Notification and lock-screen playback controls work, including progress position and seeking.
- [ ] Playback continues appropriately when the screen is locked.
- [ ] Back navigation and app resume work.
- [ ] APK update does not change the signing identity unexpectedly.
- [ ] Check at least one smaller-screen Android device.

## Release notes

- List user-visible changes.
- List known limitations and any required Supabase migration.
- State whether the APK is release-signed or a debug-signed preview.
- Do not describe an untested platform as verified.
