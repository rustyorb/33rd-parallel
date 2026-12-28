import { AtlasSite } from '../types/atlas';

/** Antarctica and its waters: ten stations south of 60°S across five circuits. */
export const ANTARCTICA_SITES: AtlasSite[] = [
  // Sources: https://www.losandes.com.ar/sociedad/ovnis-la-antartida-hace-60-anos-los-gobiernos-argentina-y-chile-afirmaron-haber-avistado-platos-voladores-n5952600 https://ufology.patrickgross.org/press/bostonglobe9jul1965.htm https://files.ncas.org/condon/text/s3chap04.htm https://inexplicata.blogspot.com/2012/03/argentina-close-encounters-in.html https://en.wikipedia.org/wiki/Decepci%C3%B3n_Station https://en.wikipedia.org/wiki/Deception_Island
  {
    id: 'uap-deception-island-1965',
    circuitId: 'uap-files',
    stopNumber: 0,
    degreeTitle: 'Case 0 · The Lens over the Drowned Caldera',
    name: 'Deception Island — The Three-Base Sightings of July 1965',
    shortName: 'Deception 1965',
    region: 'South Shetland Islands',
    country: 'Antarctica',
    lat: -62.9753,
    lng: -60.6978,
    category: 'uap',
    correspondences: ['July 3, 1965, 19:40', 'Two Navy Communiqués', 'Three Nations, One Caldera'],
    wtfHook:
      'In the southern winter of 1965, bases of three nations inside one flooded volcano reported lights in the sky, and the Argentine Navy put the words “unidentified flying objects” in the title of an official communiqué.',
    esotericTransmission:
      'At 19:40 on July 3, the weather observer of the Argentine naval detachment and ten companions watched the sky. The Navy’s bulletin described a silent, **lens-shaped object** of solid appearance, mostly red and green, 45 degrees above the horizon, changing speed and at times standing still for a watch of 15 to 20 minutes. From the facing base the Chilean commander, Mario Jahn Barrera, radioed that it zigzagged, gave off a blue-green sheen and was “something real”. A second communiqué reported a **magnetic disturbance** on instruments at the Orcadas station, in another island group. The British base commander remembered the strangest geometry of all: the Chileans placed their lights above the Argentine base, and the Argentines placed theirs above the Chilean one. Lieutenant **Daniel Perissé**, who commanded the detachment, went on to study the phenomenon for the rest of his life.',
    summary:
      'The pin marks Argentina’s Decepción Station on the inner shore of a horseshoe-shaped volcanic island whose centre has been flooded by the sea. Dark volcanic slopes, ice and a broad sheltered bay fill the view.',
    significance:
      'One of the rare cases announced to the world by two governments, from three bases sharing a single active volcano.',
    facts: [
      { label: 'Date', value: 'July 3, 1965' },
      { label: 'Duration', value: '15 – 20 minutes' },
      { label: 'Bases', value: 'Argentine, Chilean, British' },
    ],
    placeQuery: 'Deception Island Antarctica',
    camera3D: { altitude: 20, range: 14000, tilt: 50, heading: 60 },
    defaultZoom2D: 11,
  },
  // Sources: https://en.wikipedia.org/wiki/Operation_Highjump https://south-pole.com/p0000152.htm https://en.wikipedia.org/wiki/Little_America_(exploration_base) https://en.wikipedia.org/wiki/Bay_of_Whales https://en.wikipedia.org/wiki/Antarctic_Treaty_System https://public.3.basecamp.com/p/JFjHwkfB3J5zgwPYvBWYoLyW/attachments/585b6818-76d2-11ef-af86-82252566b7e4/download/hitler-antarctic-base-myth-reality.pdf
  {
    id: 'uap-highjump-little-america',
    circuitId: 'uap-files',
    stopNumber: 0,
    degreeTitle: 'Case 0 · The Fleet at the Vanished Harbour',
    name: 'Little America IV — Operation Highjump, Bay of Whales',
    shortName: 'Highjump 1947',
    region: 'Ross Ice Shelf',
    country: 'Antarctica',
    lat: -78.55,
    lng: -163.9333,
    category: 'uap',
    correspondences: ['Task Force 68', '13 Ships, 4,700 Men', 'Byrd’s Polar Warning'],
    wtfHook:
      'The largest military expedition the United States had ever sent to Antarctica raised a tent city on the ice shelf, flew to the Pole and was gone within six weeks. The harbour it used no longer exists.',
    esotericTransmission:
      'The Central Group of **Task Force 68** broke into the Bay of Whales on January 15, 1947. Two weeks later Admiral Byrd rode in the first of six transport planes launched from the carrier Philippine Sea toward the ice. Far to the west, pilot David Bunger flew over a land of blue and green lakes among bare brown hills, then came back and set his flying boat down on one. Reporters aboard the flagship cabled the world about a **“Shangri-La”** warmed by some mysterious heat. By February 23 the base was empty. In March, Chile’s El Mercurio carried Byrd’s warning that in a new war America could be attacked by **planes flying over the poles**. Later writers tied the operation to tales of a hidden German fortress in the ice. In 1987 a 154-kilometre iceberg broke away and took the whole bay with it.',
    summary:
      'Approximate published position of the tent camp on the Ross Ice Shelf beside the old Bay of Whales. The shelf has moved and calved since 1947, and nothing of the camp remains to be seen.',
    significance:
      'The expedition behind many of the later stories of a secret war at the bottom of the world.',
    facts: [
      { label: 'Base Active', value: 'Jan 15 – Feb 23, 1947' },
      { label: 'Force', value: '13 ships, 4,700 men' },
      { label: 'Polar Flight', value: '2 aircraft, Feb 15 – 16, 1947' },
    ],
    placeQuery: 'Bay of Whales Ross Ice Shelf Antarctica',
    camera3D: { altitude: 40, range: 25000, tilt: 50, heading: 180 },
    defaultZoom2D: 10,
  },
  // Sources: https://arxiv.org/abs/1803.05088 https://ar5iv.labs.arxiv.org/html/1803.05088 https://www.nasa.gov/centers-and-facilities/wallops/nasa-balloons-begin-flying-in-antarctica-for-2014-campaign/ https://science.psu.edu/news/strange-radio-pulses-detected-coming-ice-in-antarctica
  {
    id: 'uap-anita-upward-signal',
    circuitId: 'uap-files',
    stopNumber: 0,
    degreeTitle: 'Case 0 · The Signal from Beneath',
    name: 'ANITA Event 15717147 — The Pulse That Came Up Through the Earth',
    shortName: 'ANITA Signal',
    region: 'East Antarctic Ice Sheet',
    country: 'Antarctica',
    lat: -81.3986,
    lng: 129.0163,
    category: 'uap',
    correspondences: ['Event 15717147', '7,000 km Through the Earth', 'Supernova SN2014dz'],
    wtfHook:
      'A NASA balloon hunting for cosmic particles caught one that seemed to rise out of the ice, on a path that implied some 7,000 kilometres of solid Earth behind it.',
    esotericTransmission:
      'ANITA is a cluster of radio antennas carried by a giant balloon 34 to 38 kilometres up. The third flight left the **Long Duration Balloon** site outside McMurdo on December 17, 2014. Three days later, at 08:33 UTC, it recorded **event 15717147**. The radio pulse of a cosmic ray echoing off the ice arrives with its waveform flipped upside down. This one arrived upright, as if the shower had been born at the surface and was travelling **upward**. A twin had been logged on December 28, 2006. When the team traced the new pulse back through the planet and out into the sky, the line ran within 1.19 degrees of an exploding star, SN2014dz, whose discovery had been recorded just over five hours earlier. In 2025 team member Stephanie Wissel said there was still no explanation for the anomalies.',
    summary:
      'The pin is the discovery paper’s estimated ground position for the 2014 pulse, deep in the East Antarctic interior. There is only white plateau here, with 3.22 kilometres of ice beneath it.',
    significance:
      'Two recorded pulses that appeared to come through the planet itself, and that still have no agreed explanation.',
    facts: [
      { label: 'Date', value: 'Dec 20, 2014, 08:33 UTC' },
      { label: 'Arrival Angle', value: '35° below horizontal' },
      { label: 'Ice Depth', value: '3.22 km at the source point' },
    ],
    placeQuery: '-81.3986, 129.0163',
    camera3D: { altitude: 2750, range: 25000, tilt: 45, heading: 61 },
    defaultZoom2D: 10,
  },
  // Sources: https://en.wikipedia.org/wiki/Schirmacher_Oasis https://en.wikipedia.org/wiki/German_Antarctic_Expedition_(1938%E2%80%931939) https://public.3.basecamp.com/p/JFjHwkfB3J5zgwPYvBWYoLyW/attachments/585b6818-76d2-11ef-af86-82252566b7e4/download/hitler-antarctic-base-myth-reality.pdf https://en.wikipedia.org/wiki/Lake_Untersee https://www.frontiersin.org/articles/10.3389/fmicb.2020.607251/full
  {
    id: 'occult-schirmacher-neuschwabenland',
    circuitId: 'occult-sanctuaries',
    stopNumber: 0,
    degreeTitle: 'Sanctum 0 · The Oasis of Neuschwabenland',
    name: 'Schirmacher Oasis — The Lakes of Neuschwabenland',
    shortName: 'Schirmacher Oasis',
    region: 'Queen Maud Land',
    country: 'Antarctica',
    lat: -70.7583,
    lng: 11.6444,
    category: 'occult',
    correspondences: ['Schwabenland, 1939', 'Over 100 Freshwater Lakes', 'The Hidden Shangri-La'],
    wtfHook:
      'On February 3, 1939, a pilot of a secret German expedition spotted bare hills and lakes in the middle of the ice. He named them after himself, and a legend moved in.',
    esotericTransmission:
      'The ship Schwabenland left Hamburg in December 1938 after strictly secret preparations, with two flying boats, **Boreas and Passat**, to be hurled from its deck by steam catapult. Richard Schirmacher was flying one of them when he found the oasis. The expedition’s geographer, **Ernst Herrmann**, believed its lakes were warmed from below. In 1942 he drew a line of weakness down the Atlantic through the volcanoes of Jan Mayen, the Azores, Tristan da Cunha and Bouvet, carried it across this very ground and joined it to **Mount Erebus** on the far side of the continent. Postwar authors gave the region a fortress, quoting words attributed to Admiral Dönitz about a “Shangri-La on land”. Ninety kilometres southeast lies Untersee, another lake of the 1939 expedition, where divers have since found **living cones** built by microbes under permanent ice.',
    summary:
      'A narrow ice-free plateau 25 kilometres long, between the inland ice sheet and the coastal ice shelf. Bare rock, more than 100 lakes and Russian and Indian research stations are what you see.',
    significance:
      'The real oasis at the heart of the legend of a hidden sanctuary in Neuschwabenland.',
    facts: [
      { label: 'Sighted', value: 'February 3, 1939' },
      { label: 'Expedition Photos', value: 'About 11,600 from the air' },
      { label: 'Size', value: '25 km × up to 3 km' },
    ],
    placeQuery: 'Schirmacher Oasis Antarctica',
    camera3D: { altitude: 100, range: 16000, tilt: 50, heading: 180 },
    defaultZoom2D: 11,
  },
  // Sources: https://en.wikipedia.org/wiki/South_Pole https://www.usap.gov/news/4561/ https://en.wikipedia.org/wiki/Antarctic_Treaty_System https://en.wikipedia.org/wiki/Amundsen%E2%80%93Scott_South_Pole_Station https://www.noaa.gov/node/5064
  {
    id: 'triad-south-pole',
    circuitId: 'sovereign-triad',
    stopNumber: 0,
    degreeTitle: 'Node 0 · The Throne Nobody Holds',
    name: 'South Pole — The Mirrored Sphere and the Ownerless Continent',
    shortName: 'South Pole',
    region: 'Polar Plateau',
    country: 'Antarctica',
    lat: -89.99,
    lng: 0,
    category: 'power',
    correspondences: ['Axis of the World', 'Ring of 12 Flags', 'Mirrored Sphere'],
    wtfHook:
      'The axis of the world has to be put back every New Year’s Day. The ice carries the marker about ten metres a year, so the crew passes a flag from hand to hand to the new spot and unveils a new emblem made on site.',
    esotericTransmission:
      'Two poles stand here. The **ceremonial pole** is a short striped post crowned with a mirrored sphere, ringed by the flags of the twelve nations that first signed the Antarctic Treaty. The true pole stands some metres away under an emblem designed by the crew who lived through the winter dark, a **new sigil every year**. The treaty signed on December 1, 1959 was the first arms control agreement of the Cold War. It gave the continent to science, barred military operations and nuclear tests, and froze seven national claims where they stood. Yet the station at the still point is American, first raised by Navy Seabees in November 1956 and later sheltered for decades beneath a **Buckminster Fuller geodesic dome**. It keeps New Zealand time. When the last flight of the season has gone, the winter crew sits down to watch The Thing.',
    summary:
      'A high, flat ice plateau at 2,835 metres, with the raised Amundsen–Scott station beside the ceremonial and geographic poles. The pin sits a hair north of 90°S so the map can draw it.',
    significance:
      'The turning point of the planet, on a continent held by treaty rather than by any crown.',
    facts: [
      { label: 'Treaty Signed', value: 'December 1, 1959' },
      { label: 'Ice Drift', value: 'About 10 m per year' },
      { label: 'Elevation', value: '2,835 m (9,301 ft)' },
    ],
    placeQuery: 'Amundsen-Scott South Pole Station',
    camera3D: { altitude: 2835, range: 5000, tilt: 45, heading: 0 },
    defaultZoom2D: 12,
  },
  // Sources: https://www.livescience.com/57009-antarctica-pyramid-mountain-explained.html https://www.livescience.com/planet-earth/antarctica/pyramid-in-antarctica-the-icy-mountain-that-looks-remarkably-like-a-human-made-structure https://en.wikipedia.org/wiki/Ellsworth_Mountains https://en.wikipedia.org/wiki/Heritage_Range
  {
    id: 'ley-ellsworth-pyramid',
    circuitId: 'ley-grid',
    stopNumber: 0,
    degreeTitle: 'Nexus 0 · The Nameless Pyramid',
    name: 'Ellsworth Pyramid — The Four-Sided Peak of the Heritage Range',
    shortName: 'Ellsworth Pyramid',
    region: 'Heritage Range, Ellsworth Mountains',
    country: 'Antarctica',
    lat: -79.9775,
    lng: -81.9589,
    category: 'ley',
    correspondences: ['Four Symmetrical Faces', 'No Official Name', 'A Lost Piece of Africa'],
    wtfHook:
      'Near 80 degrees south stands a four-sided pyramid of rock 1,265 metres high, and it has no official name.',
    esotericTransmission:
      'The world noticed it in 2016, when pictures of a **four-sided peak** spread online and theorists wondered whether a lost civilisation had raised it. Eric Rignot of the University of California, Irvine, remarked that many peaks show one or two pyramid faces, but **rarely four**. The ground beneath is stranger than the shape. The Ellsworth Mountains are an orphaned block of crust, likely once part of the **Cape Fold Belt of southern Africa** and torn loose when Gondwana broke apart. A 2026 study argued for a different birthplace, matching ancient zircon grains in the rock to strata in southwest Texas. The surrounding Heritage Range holds trilobites more than 500 million years old, sea creatures now locked in mountains of ice. The southern part of that range was first seen on December 14, 1959, thirteen days after the Antarctic Treaty was signed.',
    summary:
      'An isolated-looking pyramidal peak rising from the ice in the southern Heritage Range, just north of the Patriot Hills. From above, its ridges meet at a single point.',
    significance:
      'A near-perfect pyramid on a fragment of crust that began its journey on another continent.',
    facts: [
      { label: 'Range Discovered', value: 'Nov 23, 1935 (Ellsworth)' },
      { label: 'Height', value: '1,265 m (4,150 ft)' },
      { label: 'Local Fossils', value: 'Trilobites, 500+ million yrs' },
    ],
    placeQuery: '-79.9775, -81.9589',
    camera3D: { altitude: 1200, range: 9000, tilt: 55, heading: 330 },
    defaultZoom2D: 13,
  },
  // Sources: https://web.archive.org/web/2016/http://researchnews.osu.edu/archive/erthboom.htm https://en.wikipedia.org/wiki/Wilkes_Land_crater
  {
    id: 'ley-wilkes-land-anomaly',
    circuitId: 'ley-grid',
    stopNumber: 0,
    degreeTitle: 'Nexus 0 · The Mass Beneath the Ice',
    name: 'Wilkes Land Anomaly — The Buried Ring of East Antarctica',
    shortName: 'Wilkes Land Anomaly',
    region: 'Wilkes Land, East Antarctica',
    country: 'Antarctica',
    lat: -70,
    lng: 120,
    category: 'ley',
    correspondences: ['GRACE Satellite Mascon', '480 km Buried Ring', 'Antipode of Siberian Traps'],
    wtfHook:
      'Satellites measuring the pull of gravity found a 300-kilometre plug of dense matter under the ice, sitting at the centre of a buried ring 480 kilometres wide.',
    esotericTransmission:
      'In 2006 Ralph von Frese and Laramie Potts of Ohio State University laid a gravity map from NASA’s **GRACE satellites** over radar images of the hidden bedrock. The heavy mass fell in the centre of a **circular ridge**. On the Moon, von Frese said, that signature would make him expect a crater. He read it as the scar of an object perhaps 48 kilometres across that struck about 250 million years ago, near the time of the greatest dying in the fossil record. Run the continents back to that moment, his team argued, and the ring lies directly opposite the **Siberian Traps**, as if a blow here had burst the Earth open on its far side. The trail is older still. In 1962 Richard Schmidt proposed a giant crater under Wilkes Land as the possible source of the **glassy tektites** strewn across Australasia.',
    summary:
      'The pin is the published centre of the mass concentration, given only to the nearest degree. The surface is smooth ice sheet, and the ring lies more than a mile beneath it.',
    significance:
      'A gravity knot and buried ring that its discoverers tie to both a mass extinction and the parting of Australia from Antarctica.',
    facts: [
      { label: 'Reported', value: 'May 2006' },
      { label: 'Ring Width', value: '480 km (300 mi)' },
      { label: 'Proposed Age', value: 'About 250 million years' },
    ],
    placeQuery: '-70, 120',
    camera3D: { altitude: 2350, range: 950000, tilt: 40, heading: 0 },
    defaultZoom2D: 10,
  },
  // Sources: https://en.wikipedia.org/wiki/Blood_Falls https://news.yale.edu/2026/08/04/red-marks-spot-network-complex-microbes-discovered-mysterious-blood-falls https://astrobiology.com/2026/02/ice-planet-recon-glacier-surface-lowering-and-subglacial-outflow-coincide-with-blood-falls-discharge-in-the-mcmurdo-dry-valleys.html https://www.livescience.com/planet-earth/antarctica/scientists-uncover-big-clue-as-to-how-antarcticas-mysterious-blood-falls-came-to-be
  {
    id: 'dragon-blood-falls',
    circuitId: 'dragon-lines',
    stopNumber: 0,
    degreeTitle: 'Vein 0 · The Glacier That Bleeds',
    name: 'Blood Falls — The Red Wound of Taylor Glacier',
    shortName: 'Blood Falls',
    region: 'McMurdo Dry Valleys, Victoria Land',
    country: 'Antarctica',
    lat: -77.7205,
    lng: 162.277,
    category: 'dragon',
    correspondences: ['Iron Brine', 'A Sea Sealed in Darkness', 'Pulse of the Glacier'],
    wtfHook:
      'A glacier in one of the driest places on Earth bleeds. Brine from a buried pool, almost without oxygen and heavy with iron, seeps out of the ice and turns red when it touches the air.',
    esotericTransmission:
      'Griffith Taylor found the stain in 1911, and the first explorers blamed red algae. It is **iron**. Under some 400 metres of ice lies a pocket of what researchers read as ancient seawater, cut off from the ocean and so salty that it stays liquid at −7 °C. Jill Mikucki’s team found at least 17 kinds of microbe in it, living in darkness on a chemistry of sulphate and iron. The wound also has a **pulse**. A 2026 paper matched a GPS station, a camera and a string of thermometers in the lake below, and showed brine escaping in bursts for about a month while the glacier’s surface sank and its flow slowed. That August, a Yale-led team reported diatoms, dinoflagellates and ciliates around the falls, **kin of ocean life** at the foot of a glacier in a frozen desert.',
    summary:
      'A rust-red stain on the ice at the snout of Taylor Glacier, spilling toward frozen West Lake Bonney in the Taylor Valley.',
    significance:
      'The one known place in Antarctica where material from beneath a glacier can be studied at the surface.',
    facts: [
      { label: 'Found', value: '1911, Griffith Taylor' },
      { label: 'Brine Temperature', value: '−7 °C (19 °F)' },
      { label: 'Ice Above Source', value: 'About 400 m' },
    ],
    placeQuery: 'Blood Falls Taylor Glacier Antarctica',
    camera3D: { altitude: 80, range: 3000, tilt: 55, heading: 250 },
    defaultZoom2D: 14,
  },
  // Sources: https://en.wikipedia.org/wiki/Lake_Vostok https://en.wikipedia.org/wiki/Vostok_Station https://pubs.usgs.gov/publication/70026030 https://digitalcommons.memphis.edu/facpub2/448
  {
    id: 'dragon-lake-vostok',
    circuitId: 'dragon-lines',
    stopNumber: 0,
    degreeTitle: 'Vein 0 · The Sea Below the Cold Pole',
    name: 'Lake Vostok — The Buried Water and Its Magnetic Shore',
    shortName: 'Lake Vostok',
    region: 'Princess Elizabeth Land',
    country: 'Antarctica',
    lat: -78.4644,
    lng: 106.8373,
    category: 'dragon',
    correspondences: ['Pole of Cold', 'Moon-Drawn Tides', 'Magnetic Eastern Shore'],
    wtfHook:
      'Under the station that recorded the coldest air on Earth, beneath nearly four kilometres of ice, lies a liquid lake 250 kilometres long that still rises and falls with the Sun and Moon.',
    esotericTransmission:
      'Soviet crews founded Vostok in 1957, near the **south geomagnetic pole**, decades before anyone confirmed what lay beneath their beds. On July 21, 1983 the thermometer there fell to −89.2 °C. The water below stays liquid under crushing pressure, in total darkness, and may have been sealed for 15 million years. Its surface swells about **12 millimetres** with the Sun and Moon. There is an island in it. Along the eastern shore lies a **magnetic anomaly** 105 by 75 kilometres, and survey teams found that magnetism, gravity and hidden terrain all change from one side of the lake to the other, because it lies along a boundary in the crust itself. On February 5, 2012 a Russian drill broke through at 3,768 metres. The lake answered at once, **surging up the borehole** toward the people who had opened it.',
    summary:
      'The pin is Russia’s Vostok Station, at 3,488 metres on the East Antarctic plateau near the southern end of the lake. The water itself is hidden: all you see is the station and flat white ice.',
    significance:
      'The largest known lake beneath the Antarctic ice, set on a crustal seam with a magnetic signature of its own.',
    facts: [
      { label: 'Station Founded', value: 'December 16, 1957' },
      { label: 'Lake Size', value: '250 × 50 km' },
      { label: 'Record Cold', value: '−89.2 °C (July 21, 1983)' },
    ],
    placeQuery: 'Vostok Station Antarctica',
    camera3D: { altitude: 3488, range: 6000, tilt: 45, heading: 340 },
    defaultZoom2D: 12,
  },
  // Sources: https://en.wikipedia.org/wiki/Mount_Erebus https://archive.org/download/heartAntarcticIShac/heartAntarcticIShac_djvu.txt https://watchers.news/epicenter/scientists-found-microscopic-gold-in-mount-erebuss-plume-and-antarctic-air-1-000-km-away/ https://digital.collections.slsa.sa.gov.au/nodes/view/2229
  {
    id: 'dragon-mount-erebus',
    circuitId: 'dragon-lines',
    stopNumber: 0,
    degreeTitle: 'Vein 0 · The Mountain That Breathes Gold',
    name: 'Mount Erebus — Lava Lake, Crystals and Gold on the Wind',
    shortName: 'Mount Erebus',
    region: 'Ross Island',
    country: 'Antarctica',
    lat: -77.5297,
    lng: 167.1533,
    category: 'dragon',
    correspondences: ['Primordial Darkness', 'Rain of Crystals', 'Gold in the Breath'],
    wtfHook:
      'The southernmost active volcano on Earth keeps an open lake of lava in its summit, litters its cone with finger-long crystals and breathes microscopic gold into the polar air.',
    esotericTransmission:
      'James Clark Ross found it erupting on January 27, 1841 and named it for his ship. The name belongs to **Erebus**, the Greek darkness born of Chaos. When Edgeworth David’s party reached the top on March 10, 1908, they found “vast quantities” of **feldspar crystals** two to three inches long, many of them perfect, left whole after steam had blasted the molten rock around them to dust. They saw about fifty mounds of ice standing over the vents. Under such towers are caves that can reach 25 °C, where microbes in total darkness draw their energy from chemistry and rock. In 1991 researchers reported crystals of **elemental gold** in the plume, an estimated 60 to 80 grams a day, and found gold particles in the air as far as 1,000 kilometres away. How the gold forms remains unresolved.',
    summary:
      'A broad, ice-clad volcano of 3,792 metres that dominates Ross Island. The small, steep summit cone holds the inner crater and its lava lake.',
    significance:
      'A long-lived lava lake in the polar ice, and the first place where gold was documented forming from volcanic vapour.',
    facts: [
      { label: 'First Ascent', value: 'March 10, 1908' },
      { label: 'Elevation', value: '3,792 m (12,441 ft)' },
      { label: 'Gold Output', value: '60 – 80 g/day (1991 est.)' },
    ],
    placeQuery: 'Mount Erebus Antarctica',
    camera3D: { altitude: 3792, range: 16000, tilt: 58, heading: 150 },
    defaultZoom2D: 11,
  },
];
