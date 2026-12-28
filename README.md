<p align="center">
  <img src="docs/readme/hero.webp" alt="Parallel 33: the night side of the Earth, the gold band of the 33rd parallel, and a bright line running from Teotihuacan to the Levant" width="100%">
</p>

<p align="center"><em>What if you could ask the whole Earth which of its strangest places line up?</em></p>

<p align="center">
  <img src="https://img.shields.io/badge/361_places-d4a359?style=for-the-badge&labelColor=090d16" alt="361 places">
  <img src="https://img.shields.io/badge/7_circuits-38b2e8?style=for-the-badge&labelColor=090d16" alt="7 circuits">
  <img src="https://img.shields.io/badge/no_key_needed-2fbf8f?style=for-the-badge&labelColor=090d16" alt="No key needed">
  <img src="https://img.shields.io/badge/live_sun-a78bfa?style=for-the-badge&labelColor=090d16" alt="Live sun">
</p>

<p align="center">
  <a href="#open-the-atlas">Open the atlas</a> &nbsp;|&nbsp;
  <a href="#lodestone">Lodestone</a> &nbsp;|&nbsp;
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
<p align="center"><sub>A real run at real speed: Teotihuacan to Umm el-Jimal, 12,523 km, 25 places, all seven circuits.</sub></p>

### What it has turned up

| Find | Places | The thread |
|:--|:-:|:--|
| **St. Helena Island to Nimitz Tic-Tac** | 26 | The strongest line in the atlas. It runs inside the 33rd parallel band, by way of Socorro 1964 |
| **Teotihuacan to Umm el-Jimal** | 25 | Pascagoula, Stone Mountain, the Pentagon, Skellig Michael, Chalice Well, Palmanova, Samothrace |
| **Midwinter sunrise at Chalice Well** | 12 | Follow the bearing of that sunrise, 128.0°, and it passes Stonehenge |
| **Temple Mount and the Carnac Stones** | 2 | 33.0005° apart, measured from the centre of the Earth |
| **Martand Sun Temple and Angkor Wat** | 2 | 32.9988° apart |

<sub>Found with the default width of 50 km across all 361 sites. Sites within 40 km of each other count as one place.</sub>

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
| **Parallel 33** | 120 | The unbroken band from 32°N to 34°N, all the way around |
| **UAP and crash retrievals** | 47 | Crash, radar and intercept cases |
| **The Sovereign Triad** | 36 | London, the Vatican, Washington, and the meridian capitals |
| **Ley lines and great circles** | 46 | Giza to Nazca, St. Michael, the 31°E meridian, Bermuda, Montauk |
| **Star forts** | 38 | Geometric bastions across Europe, the Americas, Africa, India and the Pacific |
| **Dragon lines** | 38 | Longmai, plumed serpents, Pendragon, Potala, the Rainbow Serpent |
| **Occult and magick** | 36 | Hermetic, alchemical, Rosicrucian and tantric thresholds |

Lay any of them over each other with **Overlays**.

<details>
<summary><b>Everything it does</b></summary>
<br>

- **Tour:** visits every place in a circuit, reads each one aloud, circles it, then moves on by itself.
- **Read aloud:** any dossier, in your browser's own voice.
- **Next sunrise:** which place in the circuit sees the sun next, and in how many minutes.
- **Daylight and sunrise bearing** for every place, on the day you choose.
- **Search:** by name, region or country, or type coordinates such as `33.75, -84.39`.
- **Probe:** click anywhere on the globe to go there.
- **Orbit 360°:** circle the place you are looking at.
- **The strip at the bottom:** all 360° of longitude, with the places, the night side and the dawn. Click it to travel.
- **Keys:** <kbd>L</kbd> opens Lodestone, <kbd>H</kbd> hides the controls, <kbd>Esc</kbd> closes the atlas list.

</details>

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

## Questions

<details>
<summary><b>Do I need a Google Maps key?</b></summary>
<br>

No. The atlas has its own globe. A key adds Google's photorealistic 3D, 2D satellite, Street View, elevation and place search. Copy `.env.example` to `.env`, put your key in `VITE_GOOGLE_MAPS_API_KEY`, and restart. If you only want the voice guide, delete that line instead of leaving the sample text in it.

</details>

<details>
<summary><b>What is the Voice button?</b></summary>
<br>

A live spoken guide that can talk about the place on screen and fly you somewhere else. It needs a `GEMINI_API_KEY` in the same `.env` file.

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
| `src/utils/sun.ts` | Where the sun is, and the bearing it rises on |
| `src/globe/` | The globe: camera, light, satellite tiles |
| `src/hooks/useLinePlayer.ts` | The music |
| `tests/` | `npm test` checks the lines against brute force and the sun against known sunrises |

## Credits

- **Ground:** [EOxCloudless](https://cloudless.eox.at) by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Personal and non-commercial use only.
- **Orbit:** NASA Blue Marble and Black Marble.
- **Type:** Cormorant Garamond, Plus Jakarta Sans and IBM Plex Mono.

<p align="center"><img src="docs/readme/divider.svg" alt="" width="100%"></p>

<p align="center"><em>Follow the line. See who else is standing on it.</em></p>
