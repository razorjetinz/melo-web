# Melo Web — native browser port (0.2.0)

An independent GPL-3.0 web port of [Melo for Android](https://github.com/aarush-io/melo), not an official release. Unlike the v0.1.0 player prototype, the web edition follows the original project's [visual system](../design/MELO.md) and [adaptive screen plan](../design/TABLET.md): monochrome surfaces, the licensed upstream wordmark, five-tab floating dock, Speed Dial, Artists and Mixes, a mini-player on phones, and an immersive/docked Now Playing pane on larger windows. Android source remains intact.

## Run
From the repository root: `python3 -m http.server 8000 --directory web` then open http://127.0.0.1:8000. Production: [GitHub Pages](https://razorjetinz.github.io/melo-web/). This is a static PWA, no build step or server secrets. The existing IndexedDB database is retained; the update is non-destructive and uses the previous track/media/playlist schema. Imported files are stored locally subject to browser storage/eviction limits.

## Implemented in this milestone

- Responsive Home, Explore, Search, Library, Podcasts, Settings, Accounts, Appearance and detail views; Dark, Light and System themes; configurable Speed Dial.
- Local audio import/playback, playlists, pinning, favorites, history, artist/album grouping from editable local metadata, seek, volume, shuffle, repeat, queue, keyboard shortcuts, local sleep timer and user-supplied synchronized LRC lyrics.
- YouTube video link saving, visible embedded player, public music/video discovery using the official YouTube Data API v3, and read-only Google OAuth account playlists/liked videos.
- Independent Spotify companion page, `spotify.html`, using public Spotify OAuth PKCE for its own playlists, saved tracks, search and links into Spotify. It never matches or plays Spotify content via YouTube, and its session/data are isolated from the main player's library. Spotify platform permission and API availability must be verified before broader distribution; the companion is not represented as approved or live-account tested.
- Local app-shell caching and theme/library persistence. Account access tokens are memory-only and logins are not retained after reload. Deployment-wide public provider IDs are read from web/config.js, while optional developer-only browser test settings are stored locally. No passwords, client secrets or raw session cookies.

## One-time deployment configuration (app owner only)

Set the two public client IDs in `web/config.js` and redeploy. Regular listeners never need to register developer applications or enter IDs. A separate `web/developer.html` page is available for local testing, but it is not linked from the listener UI. Never commit secret credentials. A blank client ID means the relevant sign-in has not been enabled.

### Configure Google
1. In [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create a project and enable YouTube Data API v3.
2. Configure OAuth consent (add your Google account as a test user if applicable) and create an **OAuth client ID**, Web application type.
3. Register the exact JavaScript origin shown in the developer page (production: `https://razorjetinz.github.io`; localhost depends on the port). Do not add the path to the origin.
4. Set the *public client ID* in `web/config.js` and redeploy; signed-in searches use the access token, not a separate API key.
5. Click Sign in with Google; authorize the YouTube read-only scope. Open YouTube library. Google's approval, account eligibility, API quotas and privacy/browser restrictions apply; account login and data retrieval must be tested with real credentials.

Google's public YouTube Data API does not provide the full private YouTube Music home/mixes/history/lyrics API. Search returns YouTube videos, not the real YouTube Music catalog. The visible YouTube iframe may reject particular videos and is unloaded if hidden. No raw music stream extraction, download, ad bypass or background YouTube playback.

## Configure Spotify (separate companion)
Register a Spotify developer application and set its public Client ID in `web/config.js`. Register both production redirect URIs: `https://razorjetinz.github.io/melo-web/spotify.html` and `https://razorjetinz.github.io/melo-web/web/spotify.html`; use the exact file URL for alternative deployments. Then open Accounts → Connect Spotify. Spotify sign-in/consent happens at Spotify; if the account supports Google login, continue with Google there. PKCE uses a fresh random verifier and state and rejects mismatched/expired callbacks. Access and refresh tokens are memory-only; disconnect clears the local session. Spotify's current developer access tiers, eligibility, scopes and usage restrictions apply. Personal access requires an eligible Premium owner account and designated users. Do not merge this companion into cross-provider streaming without written permission from Spotify. No Spotify playback, synchronization to YouTube or imported Spotify metadata in Melo's local database.

## Feature parity roadmap (not complete)
| Area | Status |
|---|---|
| Original layouts, tokens, navigation | Responsive adaptation implemented; not pixel-identical |
| Local library, queues, playlists, playback | Implemented |
| Google sign-in and YouTube read-only library | Implemented OAuth path; real credentials and account testing required |
| Spotify account access | Separate companion OAuth path; real credentials, policy/access verification required |
| YouTube Music personalized discovery / full library | Not exposed via public API |
| Spotify-to-YouTube matching / unified provider recommendations | Not implemented; provider access and policy restrictions |
| Provider playlist editing and synchronization | Not implemented |
| Provider lyrics / translation / Canvas | Not implemented; local LRC only |
| Equalizer, crossfade, AutoMix, rooms, scrobbling | Future implementation/assessment |
| Bit-perfect USB, AAudio, Android Auto, system widgets | Native Android functionality; no direct browser parity |

## Tests
`npm test` verifies URL parsing, queue shuffle and LRC parsing. `node --check` validates JavaScript modules. `python tests/smoke.py` uses Playwright Chromium, synthetic WAV, and mocked Google responses. Install Playwright/Chromium first. Mock tests are not real provider tests. Real credentials and actual provider playback remain separate validation gates.

## Credits and license
The upstream Melo Project and contributors own their original contributions. The app uses the upstream logo/wordmarks and design guidance under the project's open-source terms; the web edition is independently maintained. Refer to the original [README](../README.md), [GPL-3.0 license](LICENSE), and upstream design credits. Melo Web is not affiliated with Spotify, YouTube, or Google.
