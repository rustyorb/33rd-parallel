<p align="center">
  <img src="docs/readme/hero.webp" alt="Parallel 33: the night side of the Earth, the gold band of the 33rd parallel, and a bright line running from Teotihuacan to the Levant" width="100%">
</p>

<p align="center"><em>What if you could ask the whole Earth which of its strangest places line up?</em></p>

<p align="center">
  <img src="https://img.shields.io/badge/390_places-d4a359?style=for-the-badge&labelColor=090d16" alt="390 places">
  <img src="https://img.shields.io/badge/7_circuits-38b2e8?style=for-the-badge&labelColor=090d16" alt="7 circuits">
  <img src="https://img.shields.io/badge/no_key_needed-2fbf8f?style=for-the-badge&labelColor=090d16" alt="No key needed">
  <img src="https://img.shields.io/badge/live_sun-a78bfa?style=for-the-badge&labelColor=090d16" alt="Live sun">
</p>

<p align="center">
  <a href="#open-the-atlas">Open the atlas</a> &nbsp;|&nbsp;
  <a href="#lodestone">Lodestone</a> &nbsp;|&nbsp;
  <a href="#the-control">The control</a> &nbsp;|&nbsp;
  <a href="#investigations">Investigations</a> &nbsp;|&nbsp;
  <a href="#a-look-around">A look around</a> &nbsp;|&nbsp;
  <a href="#the-seven-circuits">The seven circuits</a> &nbsp;|&nbsp;
  <a href="#questions">Questions</a> &nbsp;|&nbsp;
  <a href="#for-tinkerers">For tinkerers</a>
</p>

Parallel 33 is a living globe of pyramids, star forts, ley nexuses, crash sites, temples and thresholds. It began with one band of the Earth, 32°N to 34°N, and grew until it circled the planet. Fly from orbit down to the ground, read what each place is said to be doing there, and let the atlas find the lines nobody drew.

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## Open the atlas

You need [Node.js](https://nodejs.org) 22.12 or newer. No account and no key.

**On Windows:** double-click `start_webapp.bat`. The first start installs what it needs, then your browser opens at `http://localhost:3333`. `stop_webapp.bat` closes it.

**Anywhere else:**

```bash
npm install
PORT=3333 npm run dev
```

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## Lodestone

Press <kbd>L</kbd>. Lodestone takes every pair of places in the atlas, runs a great circle through them around the whole Earth, and counts what else that circle touches.

<p align="center">
  <img src="docs/readme/lodestone.svg" alt="Two places fix one circle. Everything near it counts. The busiest line wins." width="100%">
</p>

Then press play. A light runs the line and sounds a bell at every place it crosses. Places farther north ring higher, and every note is a multiple of 33 Hz.

<p align="center">
  <img src="docs/readme/line.webp" alt="A light travelling along the line from Teotihuacan to Umm el-Jimal" width="100%">
</p>
<p align="center"><sub>A real run at real speed: Teotihuacan to Umm el-Jimal, 12,523 km, 26 places, all seven circuits.</sub></p>

### What it has turned up

| Find | Places | The thread |
|:--|:-:|:--|
| **Teotihuacan to Umm el-Jimal** | 26 | The busiest line in the atlas: Pascagoula, Stone Mountain, the Pentagon, Skellig Michael, Stonehenge, Samothrace |
| **Nimitz Tic-Tac to Tsodilo Hills** | 25 | From the 2004 sighting off California, by way of Three Rivers, to the painted hills of Botswana |
| **Angkor Wat to La Plata** | 19 | Over the top of the Pacific: Height 611, Mount Shasta, Area 51, Phoenix, Teotihuacan, Caral, Nazca. 8.1 places is usual for that direction |
| **Voronezh to Adam’s Calendar** | 16 | Down through Baalbek, Megiddo, Temple Mount and Petra to Great Zimbabwe |
| **Midwinter sunrise at Chalice Well** | 12 | Follow the bearing of that sunrise, 128.0°, and it passes Stonehenge |
| **Temple Mount and the Carnac Stones** | 2 | 33.0005° apart, measured from the centre of the Earth |
| **Martand Sun Temple and Angkor Wat** | 2 | 32.9988° apart |

<sub>Found with the default width of 50 km across all 390 sites. Sites within 40 km of each other count as one place.</sub>

### Any angle

33° is only where it starts. Pick 13°, 19.5°, 23.5°, 51°, 72°, 108° or 137.5°, or type any angle you like, and Lodestone lists the pairs of places that sit that far apart.

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## The control

Places crowd together, so some lines are busy only because of where people built. The **Control** tab takes that out. It shuffles the whole atlas thousands of times, searches every copy the way it searches yours, and shows what is still unusual.

<p align="center">
  <img src="docs/readme/control.webp" alt="The control tab beside a line running from Angkor Wat over the Pacific to La Plata" width="100%">
</p>
<p align="center"><sub>2,500 shuffled atlases, seed 33. Angkor Wat to La Plata passes 19 places where 8.1 is usual. 24 of the 2,500 have any line standing that far above its geography.</sub></p>

- **What stays the same:** every place keeps its continent, or stays at sea (small islands count as sea). Parallel 33 sites stay between 32°N and 34°N. Places that share a spot move together, so crowded regions stay crowded.
- **What changes:** where each place sits, by about 200 km unless you choose another distance.
- **Lines:** each one is compared with what its own direction usually passes, then with the best line in every shuffled atlas.
- **Angles:** a chart of every angle from 1° to 179°, with your pairs against the shuffled ones. Click a peak to go to it.
- **Seed:** the same number gives the same shuffled atlases again.

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## Investigations

Found something? **Investigate this** turns any line, pair or angle into a file of its own.

<p align="center">
  <img src="docs/readme/investigation.webp" alt="An investigation with its finding, notes, source documents and dates" width="100%">
</p>

- **Source documents:** links, or files copied into the investigation.
- **Historical dates:** sorted from BCE to now. The ones already in the dossiers come in with one click.
- **Competing explanations:** side by side, each with what speaks for it and against it.

They save as you type, as plain files in `investigations/` on the computer that runs the app. Git ignores that folder, and only that computer can open them. To reach them from another one on your network, put `SHARE_INVESTIGATIONS=1` in `.env`.

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## A look around

<table>
  <tr>
    <td width="50%"><img src="docs/readme/giza.webp" alt="The Giza plateau from 7 km up, with ley lines crossing at the Great Pyramid"><br><sub><b>Down on the ground.</b> Giza from 7 km up, with its lines crossing over the Great Pyramid.</sub></td>
    <td width="50%"><img src="docs/readme/solstice.webp" alt="The midwinter sunrise line through Chalice Well"><br><sub><b>Lines through one place.</b> Chalice Well, its two solstice sunrises and everything they touch.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/readme/pairs.webp" alt="A list of places 33 degrees apart, with Temple Mount and Carnac chosen"><br><sub><b>33° apart.</b> Pairs of places separated by 33 degrees of the Earth.</sub></td>
    <td><img src="docs/readme/sun.webp" alt="The Atlantic at the June solstice, with the hour and day sliders open"><br><sub><b>Move the sun.</b> June solstice, 4 in the afternoon UTC. Drag the hour or the day.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/readme/palmanova.webp" alt="The star fort city of Palmanova among fields"><br><sub><b>Star forts.</b> Palmanova, a nine-pointed city in the fields of Friuli.</sub></td>
    <td><img src="docs/readme/orbit.webp" alt="The globe from orbit with the 33rd parallel band in gold"><br><sub><b>From orbit.</b> The band that started it, with the sun where the clock says it is.</sub></td>
  </tr>
</table>

<p align="center"><sub>Every picture is the app itself, running without a key.</sub></p>

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## The seven circuits

| Circuit | Places | What it follows |
|:--|:-:|:--|
| **Parallel 33** | 116 | The unbroken band from 32°N to 34°N, all the way around |
| **UAP and crash retrievals** | 54 | Crash, radar and intercept cases |
| **The Sovereign Triad** | 39 | London, the Vatican, Washington, and the planned and meridian capitals |
| **Ley lines and great circles** | 51 | Giza to Nazca, St. Michael, the 31°E meridian, Bermuda, Montauk |
| **Star forts** | 43 | Geometric bastions across Europe, the Americas, Africa, India and the Pacific |
| **Dragon lines** | 44 | Longmai, plumed serpents, Pendragon, Potala, the Rainbow Serpent |
| **Occult and magick** | 43 | Hermetic, alchemical, Rosicrucian and tantric thresholds |

Lay any of them over each other with **Overlays**. Ten of the places are in Antarctica, from Blood Falls to the Ellsworth pyramid, with real satellite ground under them.

<details>
<summary><b>Everything it does</b></summary>
<br>

- **Tour:** visits every place in a circuit, reads each one aloud, circles it, then moves on by itself.
- **Read aloud:** any dossier, in one of your computer's own voices or in the voice guide's.
- **Next sunrise:** which place in the circuit sees the sun next, and in how many minutes.
- **Daylight and sunrise bearing** for every place, on the day you choose.
- **Search:** by name, region or country, or type coordinates such as `33.75, -84.39`.
- **Probe:** click anywhere on the globe to go there.
- **Orbit 360°:** circle the place you are looking at.
- **The strip at the bottom:** all 360° of longitude, with the places, the night side and the dawn. Click it to travel.
- **Keys:** <kbd>L</kbd> opens Lodestone, <kbd>H</kbd> hides the controls, <kbd>Esc</kbd> closes the atlas list and the investigations.

</details>

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## Questions

<details>
<summary><b>Do I need a Google Maps key?</b></summary>
<br>

No. The atlas has its own globe. A key adds Google's photorealistic 3D, 2D satellite, Street View, elevation and place search. Paste it in **Settings** (the gear), under Keys, and reload.

</details>

<details>
<summary><b>What is the Voice button?</b></summary>
<br>

A live spoken guide that can talk about the place on screen and fly you somewhere else. It speaks through OpenAI or Gemini, with your own key for either one.

<p align="center">
  <img src="docs/readme/settings.webp" alt="The settings page: service, accent, voice, how it sounds, how long it waits, and the model" width="100%">
</p>

**Settings** (the gear) is where you add the key and choose the voice, how it sounds, how long it waits for you, the model and the volume. **Hear it** plays the voice before you pick it. The lists come from the service itself, so new voices and models turn up by themselves; OpenAI's voice names are the exception, because it has no list to ask for.

Keys are saved in `.env` on the computer that runs the app, and only that computer can change them. You can also put them there by hand: `.env.example` has every name.

</details>

<details>
<summary><b>Why is the ground soft for a few seconds?</b></summary>
<br>

The satellite pictures come from a free public server that sometimes pauses. The middle of the view loads first, and anything that stalls is asked for again. The ground is about 10 metres per pixel, so a pyramid is clear and a car is not.

</details>

<details>
<summary><b>How close is "on the line"?</b></summary>
<br>

You decide. The slider runs from 5 to 150 km. Narrow it and only the tightest lines are left.

</details>

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## For tinkerers

| Where | What lives there |
|:--|:--|
| `src/data/` | The places. Add one and every line is searched again with it |
| `src/utils/alignments.ts` | The line finder. A great circle is stored as one arrow at right angles to it, so testing a place is a single dot product |
| `src/utils/control.ts` | The control: shuffling, scoring and the angle scan. It runs on up to twelve processor threads |
| `investigationsApi.ts` | Where investigations are read and written |
| `voice.ts`, `settingsApi.ts` | The two voice services behind one interface, and the settings page's side of the keys |
| `src/utils/sun.ts` | Where the sun is, and the bearing it rises on |
| `src/globe/` | The globe: camera, light, satellite tiles |
| `src/hooks/useLinePlayer.ts` | The music |
| `tests/` | `npm test` checks the lines against brute force, the shuffled atlases against their rules, and the sun against known sunrises |

## Credits

- **Ground:** [EOxCloudless](https://cloudless.eox.at) by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Personal and non-commercial use only.
- **Antarctica:** [Landsat Image Mosaic of Antarctica](https://lima.usgs.gov) by the U.S. Geological Survey, public domain.
- **Orbit:** NASA Blue Marble and Black Marble.
- **Type:** Cormorant Garamond, Plus Jakarta Sans and IBM Plex Mono.

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

<p align="center"><em>Follow the line. See who else is standing on it.</em></p>
