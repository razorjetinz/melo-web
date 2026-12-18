# Melo Web 0.2.0 validation

- Local JavaScript syntax validation and Node unit tests: run successfully.
- Local browser automation setup: Chromium binary was not present in the execution environment. A replacement smoke suite is included; it must run in CI or an installed Chromium environment.
- First live deployment: new Home, Accounts and Library rendered; temporary playlist created. A stale preview was returned after reloading the legacy path. Hotfix versions all module URLs and deploys the app at both root and legacy /web/ paths.
- Real provider tests: not performed (no registered Google or Spotify client credentials, consent, or eligible test accounts).
- Native Android features and provider limitations: documented in README.
- Browser playback is either a local media file or visible official YouTube video embed, not the original native audio stream.

- Account UX change: normal account screens no longer ask listeners for OAuth IDs or API keys; public OAuth registration is an app-owner deployment setting. No live credentials supplied or tested yet.
