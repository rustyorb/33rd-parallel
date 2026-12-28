# Parallel 33 handoff

## Run it
- `start_webapp.bat` serves http://localhost:3333 and opens the browser. `stop_webapp.bat` stops it.
- No key is needed. `npm test` runs the geometry and sun tests, `npm run lint` the typecheck, `npm run build` the build.
- Vite hot reload is off in `server.ts`, so reload the page after an edit.

## What the `lodestone` branch added
- **Obsidian globe** (`src/globe/`, `src/components/ObsidianGlobe.tsx`): a three.js Earth that works without Google. NASA day and night imagery from orbit, Sentinel-2 satellite tiles near the ground, the real sun.
- **Lodestone** (`src/utils/alignments.ts`, `src/components/LodestonePanel.tsx`): finds the great circles that pass the most places, the lines through one site (including its solstice sunrise bearings), and pairs of sites 33° apart. `src/hooks/useLinePlayer.ts` plays a line as music; every note is a multiple of 33 Hz.
- **Sun** (`src/utils/sun.ts`, `src/components/SunClock.tsx`): live dawn line, next sunrise, hour and day sliders, solstices.
- **Tour** reads each stop aloud with the browser's own voice, circles it and moves on by itself.
- **Search** covers the atlas and typed coordinates when there is no Google key.

## What the `controls` branch added
- **Duplicates folded** (`SAME_ENTRY` in `src/data/circuitsRegistry.ts`): five places written up twice in one circuit are one entry with both texts. Greenfield, Indiana (1978) added: 357 sites now. A test fails if a repeat comes back.
- **Any target angle** in Lodestone, typed or from presets.
- **The control** (`src/utils/control.ts`, `src/workers/control.worker.ts`, `src/hooks/useControl.ts`): shuffles the atlas up to 10,000 times in web workers.
  - A place moves by a random distance (Rayleigh, default 200 km) but keeps its continent (`src/data/continents.ts`, half-degree grid) or stays at sea; Parallel 33 sites keep the 32 to 34°N band; sites within 40 km move as one place.
  - A line's score is the Poisson tail of its places against the average for its direction. The score only ranks: how unusual it is comes from comparing it with the best score in each shuffled atlas, which allows for having searched every line.
  - Pair separations are stored in 0.05° bins per atlas, so another angle or tolerance needs no new run.
  - It leans cautious. Fed 32 atlases that were already shuffled, it called none of them unusual at 1 in 20, because the average is taken from copies scattered around the real places.
- **Investigations** (`investigationsApi.ts`, `src/hooks/useInvestigations.ts`, `src/components/InvestigationsModal.tsx`): one folder each under `investigations/` (ignored by git) with `investigation.json` and the attached files. Delete moves the folder to `investigations/deleted`. The app is served on the local network, but this API answers only the computer it runs on unless `SHARE_INVESTIGATIONS=1`. A save names the version it started from, and an older window gets a 409 instead of overwriting a newer one.

## What the `voice-and-south` branch added
- **Settings page** (`src/components/SettingsModal.tsx`, `src/hooks/useVoiceSettings.ts`, `settingsApi.ts`): keys, voice service, accent, voice, how it sounds, pause length, model, speed, volume, and which voice reads aloud. Choices are kept in the browser (`parallel33_voice_v1`). Keys are written to `.env` and used at once, and only a page opened on the computer that runs the app may change them (`ownComputer.ts`).
- **Voice guide over OpenAI or Gemini** (`voice.ts`, one `VoiceSession` interface; `src/hooks/useLiveVoice.ts`, `src/utils/pcmPlayer.ts`). `/api/live` refuses other websites. The model lists, and Gemini's voices, come from the service. OpenAI has no address that lists its voices, so those ten names are in the code. `OPENAI_BASE_URL` points it at another server for tests.
- The Google Maps key now reaches the page through `/config.js`, not the build, so a key saved in Settings works after a reload.
- **33 southern places**, ten of them in Antarctica (`src/data/south*.ts`, joined to the circuits in `circuitsRegistry.ts`): 390 sites now. Outside Parallel 33 the south went from 26 of 241 to 59 of 274.
- **Antarctic ground**: EOxCloudless is blank there, so south of 60°S `TileLayer.ts` asks USGS for the Landsat Image Mosaic of Antarctica. USGS answers 500 to headless test browsers; look at it in an ordinary one.
- The Atlas search says when the match is in another circuit and offers to show it. On a phone the tour button is an icon, so the circuits have room.

## How the globe draws
- No depth buffer. Everything is painted in `renderOrder`, and the shaders hide what is behind the horizon.
- Tiles: `TileLayer.ts`. The host leaves some requests hanging, so each one times out early (3, 6, then 12 s) and is asked for again. Middle of the view loads first.

## Imagery licence
The tiles are EOxCloudless 2024, CC BY-NC-SA 4.0: personal and non-commercial use only. For anything commercial, switch `tileUrl` in `TileLayer.ts` to the 2016 layer (CC BY 4.0, paler) and change the credit. The comment there says how. The Antarctic pictures are USGS and public domain.

## Fixed in the original code
- The app was a blank gate without a Google key.
- The bottom dock was pushed off the left edge (Tailwind 4 `translate` plus an inline `transform`).
- Street View called a hook after an early return.

## Not tested
- Google 3D, 2D and Street View, including the found line drawn in them and the Street View fix: needs a Google Maps key (see `.env.example`).
- OpenAI speech: only against a stand-in server, because the test key has no credit. The real one accepts the key and lists the models. Gemini was run for real, conversation and flying included.
- Speech and line music were only measured, so nobody has listened to them yet.
- `npm install` in a fresh clone stops on a version conflict (`vite` 8.4 wants `esbuild` 0.27 or newer, `package.json` asks for 0.25). An existing `node_modules` is not affected.
