# SonicFlow

A responsive, browser-based music streaming experience built with plain HTML, CSS, and JavaScript. No build step or package installation is required.

## Run locally

Open `index.html` in a browser, or serve this directory over HTTP:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Search songs, artists, and albums; browse the included sample catalog.
- Stream sample audio, play/pause, skip, seek, adjust volume, shuffle, repeat, and inspect the queue.
- Like tracks and create playlists; library data is saved in browser local storage.
- Responsive home, search, library, playlist, and upgrade views.

Sample audio is streamed from SoundHelix and cover art is loaded from Unsplash, so those features require an internet connection. The catalog is illustrative and does not imply licensing for commercial distribution.