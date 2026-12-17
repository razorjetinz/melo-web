# Melo Web — 0.1.0 preview

An independently implemented browser-oriented companion inspired by [Melo for Android](https://github.com/aarush-io/melo), created in the GitHub fork under `razorjetinz/melo-web`. Melo's original Android application and third-party contributions remain the work of their respective copyright holders. No upstream Android source has been modified or bundled in this standalone web directory. The web edition is GPL-3.0-only, and the upstream GPL-3.0 license is preserved. The independent web edition is not an official Melo release.

## Run

No API keys, npm install, database server, or build are necessary. With Python installed:

```bash
cd web
python3 -m http.server 8000
```

Open http://localhost:8000. Use HTTPS on a static host for offline/PWA capabilities. All paths are relative, so the app can be deployed under a subdirectory.

1. Import one or more local audio files.
2. Select a track to play; mark favourite or pin it. Use the options button to rename, queue or manage playlist membership.
3. Create playlists with the plus button.
4. Add a YouTube video URL and optional title, then select it to open the visible, third-party embedded player. Embedding is subject to provider availability and policies; no extraction, downloads, ad bypass, background playback or hidden player.
5. Use the browser's install-app option if available. The app shell caches for offline use; local imported files are stored in IndexedDB.

## Architecture and limitations

The preview uses native HTML/CSS/ES modules, HTMLAudioElement and IndexedDB rather than React/TypeScript, to keep the first version dependency-free and easy to host. The interface has its own original visual design. The local-file player supports seeking, volume, sequential queue, shuffle of remaining local tracks, repeat-current, favourites, pinning and browser-local storage. Music metadata initially uses filenames; embedded tag/cover parsing is deferred. The queue is session-only; the saved library, playlists, recent selections, theme and volume persist on the current browser/profile. Browser storage can be cleared or evicted; the original music files are not affected. Import copies the selected files into browser storage. The app sends no analytics. A YouTube embed communicates with the provider only when selected; no YouTube or Spotify credentials are handled. No cloud sync, full music search, Spotify account integration, equalizer, advanced crossfade, or synchronized rooms are included yet. Local playback format compatibility depends on browser codecs.

## Hosting in a fork

This fork retains the Android source, credits and original GPL-3.0 license alongside the browser edition. The GitHub Pages deployment publishes only web/. Enable GitHub Actions as the Pages publishing source and then run the Melo Web Pages workflow. Alternatively deploy this directory to an HTTPS static host. Do not deploy the Android files or upstream stats services.

## Testing

```bash
cd web
npm test
node --check app.js
node --check sw.js
```

For browser tests, install Python Playwright and a compatible Chromium locally, then run `python3 tests/smoke.py`; override CHROMIUM with the browser executable if needed. The test generates synthetic WAVs and stubs the external YouTube iframe; it does not validate live YouTube playback or measure a decoded audio signal. A real-device check with known audio after seek and track changes is recommended before production release.

## Next milestones

- Cross-browser playback and responsive QA; accessibility audit.
- Optional authorised music catalogues and metadata parsing.
- Equalizer and crossfade for local audio, device media controls, backup/restore.
- Optional provider-specific account integration and a self-hosted room server, subject to provider access and licensing.
