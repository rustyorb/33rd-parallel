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

## How the globe draws
- No depth buffer. Everything is painted in `renderOrder`, and the shaders hide what is behind the horizon.
- Tiles: `TileLayer.ts`. The host leaves some requests hanging, so each one times out early (3, 6, then 12 s) and is asked for again. Middle of the view loads first.

## Imagery licence
The tiles are EOxCloudless 2024, CC BY-NC-SA 4.0: personal and non-commercial use only. For anything commercial, switch `tileUrl` in `TileLayer.ts` to the 2016 layer (CC BY 4.0, paler) and change the credit. The comment there says how.

## Fixed in the original code
- The app was a blank gate without a Google key.
- The bottom dock was pushed off the left edge (Tailwind 4 `translate` plus an inline `transform`).
- Street View called a hook after an early return.

## Not tested
- Google 3D, 2D and Street View, including the found line drawn in them and the Street View fix: needs a Google Maps key (see `.env.example`).
- The Gemini voice guide: needs a Gemini key.
- Speech and line music were only run muted or with a stand-in voice, so nobody has listened to them yet.
