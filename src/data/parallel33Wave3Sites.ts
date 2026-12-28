import { AtlasSite } from '../types/atlas';

type RawWave3P33Site = Omit<AtlasSite, 'circuitId' | 'stopNumber'>;

/**
 * Wave 3 expansion: 35 additional real, coordinate-verified stations
 * strictly inside 32.00°N–34.00°N, bringing the Parallel 33 corridor to 120 stations.
 */
export const WAVE3_PARALLEL_33_SITES: RawWave3P33Site[] = [
  {
    id: 'p33-palomar-observatory',
    degreeTitle: 'Initiatic Station · The 200-Inch Sky Mirror',
    name: 'Palomar Observatory — Hale Telescope Dome',
    shortName: 'Palomar Dome',
    region: 'Palomar Mountain, California',
    country: 'United States',
    lat: 33.3564,
    lng: -116.865,
    category: 'engineering',
    correspondences: ['33.35°N Crest', '200-Inch Pyrex Eye', '1950s Sky-Plate Anomalies'],
    wtfHook:
      'A colossal 20-ton mirrored glass eye perched at 33.35°N whose 1950s glass photographic sky-survey plates captured mysterious star-like transients that vanished before humanity ever launched a single satellite.',
    esotericTransmission:
      'High above the Pacific fog on 33.35°N rises the gleaming silver hemisphere of **Palomar Observatory**, housing the legendary 200-inch Hale Reflector. Between 1949 and 1958—before Sputnik orbited Earth—Palomar completed the first Palomar Observatory Sky Survey (POSS-I) onto glass plates. Modern astronomers in the VASCO project re-examining those exact 1950s Palomar plates discovered dozens of sharp, aligned star-like flashes that appeared for a single exposure and vanished forever—some occurring on the exact July 1952 nights when glowing orbs swarmed Washington, D.C.',
    summary:
      'Historic 135-foot silver observatory dome crowning Palomar Mountain amid incense cedars, still probing deep cosmic phenomena.',
    significance:
      'Pairs cutting-edge deep-sky optics with one of astronomy’s most intriguing pre-satellite transient mysteries right on 33.35°N.',
    facts: [
      { label: 'Exact Lat', value: '33.356°N' },
      { label: 'Mirror Span', value: '5.08 m (200 in) Pyrex' },
      { label: 'Mystery', value: '1950s VASCO Transients' },
    ],
    placeQuery: 'Palomar Observatory California',
    camera3D: { altitude: 1710, range: 900, tilt: 58, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-san-jacinto-tahquitz',
    degreeTitle: 'Initiatic Station · The Spirit-Cave Escarpment',
    name: 'Mount San Jacinto & Tahquitz Peak',
    shortName: 'Tahquitz Peak',
    region: 'Palm Springs, California',
    country: 'United States',
    lat: 33.8147,
    lng: -116.6794,
    category: 'sacred',
    correspondences: ['10,834-Ft Sheer Wall', 'Cahuilla Shaman Spirit', 'Booming Peak Lights'],
    wtfHook:
      'One of the steepest mountain walls in North America—shooting 10,000 vertical feet straight out of the desert floor—where Cahuilla oral tradition places the glowing cavern of the shape-shifting spirit Tahquitz.',
    esotericTransmission:
      'Towering vertically above the Coachella Valley at 33.81°N, **Mount San Jacinto** and granite **Tahquitz Peak** form an abrupt electromagnetic and topographic threshold between Pacific coast and Colorado Desert. For countless generations, the **Agua Caliente Cahuilla** people revered Tahquitz as a powerful, luminous sky-shaman dwelling inside a hidden mountain cavern whose passage rattles the cliffs with booming subterranean rumbles and sends fireballs streaking across the ridge—phenomena still logged by hikers and desert sky-watchers today.',
    summary:
      'Dramatic 3,302-meter alpine granite massif soaring directly above arid Palm Springs, accessed by the rotating Aerial Tramway.',
    significance:
      'Marks the sheer western desert portal of the 33rd parallel in Southern California.',
    facts: [
      { label: 'Summit', value: '3,302 m (10,834 ft)' },
      { label: 'Escarpment', value: '3,000 m vertical rise' },
      { label: 'Tradition', value: 'Cahuilla Tahquitz Lore' },
    ],
    placeQuery: 'Mount San Jacinto Peak Palm Springs California',
    camera3D: { altitude: 3320, range: 4500, tilt: 60, heading: 250 },
    defaultZoom2D: 13,
  },
  {
    id: 'p33-pilot-knob-dunes',
    degreeTitle: 'Initiatic Station · The Singing Dunes & River Intaglio',
    name: 'Imperial Sand Dunes & Pilot Knob Geoglyphs',
    shortName: 'Pilot Knob Dunes',
    region: 'Algodones / Colorado River',
    country: 'United States',
    lat: 32.7428,
    lng: -114.7492,
    category: 'sacred',
    correspondences: ['Avikwalal Sacred Peak', '40-Mile Dune Sea', 'Giant Desert Intaglios'],
    wtfHook:
      'An eerie 40-mile Saharan dune sea bordering a solitary volcanic spire—**Pilot Knob**—whose desert gravel aprons bear giant ancient humanoid and spiral intaglios sacred to the Quechan Nation.',
    esotericTransmission:
      'Where the lower Colorado River cuts south toward the Sea of Cortez at 32.74°N stands **Avikwalal (Pilot Knob)**, a volcanic sentinel presiding over the sweeping 40-mile **Algodones Sand Dunes**. Across the dark desert pavement surrounding the mountain’s skirts, ancestral Quechan artisans cleared immense sacred geoglyphs and ritual dance circles designed to harmonize earthly fertility with the spirit world above—forming the southern ceremonial counterpart to the Blythe Intaglios sixty miles upriver.',
    summary:
      'Towering golden wind-sculpted sand dunes flanking a solitary volcanic peak covered with prehistoric gravel intaglios and rock alignments.',
    significance:
      'Connects the California–Arizona river crossing into a continuous Yuman geoglyph landscape along 32.7°N–33.8°N.',
    facts: [
      { label: 'Dune Belt', value: '64 km × 8 km erg' },
      { label: 'Sacred Name', value: 'Avikwalal (Quechan)' },
      { label: 'Features', value: 'Giant desert intaglios' },
    ],
    placeQuery: 'Imperial Sand Dunes Algodones California',
    camera3D: { altitude: 180, range: 6500, tilt: 54, heading: 300 },
    defaultZoom2D: 13,
  },
  {
    id: 'p33-kofa-quartz-canyon',
    degreeTitle: 'Initiatic Station · The Hidden Oasis & Quartz Ridge',
    name: 'Kofa Mountains — Palm Canyon & Quartzsite Axis',
    shortName: 'Kofa Palm Canyon',
    region: 'Sonoran Desert, Arizona',
    country: 'United States',
    lat: 33.3622,
    lng: -114.1011,
    category: 'geological',
    correspondences: ['33.36°N Line', 'Relict Fan Palms', 'Quartz Crystal Belt'],
    wtfHook:
      'Hidden inside a razor-narrow volcanic crack in one of the driest, hottest mountains in Arizona grows a secret grove of primordial native palm trees—just south of the giant Fisherman Intaglio and Quartzsite’s crystal fields.',
    esotericTransmission:
      'At 33.36°N rise the fortress-like jagged rhyolite spires of the **Kofa Mountains** ("King of Arizona"), glowing crimson at twilight. Wedged high inside a narrow shadowed fissure of **Palm Canyon** survives Arizona’s only native stand of *Washingtonia filifera* palms—living botanical remnants of a wetter prehistoric desert sea. Just north of these mineral-rich peaks stretch the quartz-crystal beds of Quartzsite and the giant **Fisherman Intaglio**, making this desolate ridge a magnet for mineral seekers and desert contemplatives.',
    summary:
      'Sheer volcanic desert towers enclosing a hidden cleft of native California fan palms amid Sonoran bighorn sanctuary wilderness.',
    significance:
      'A stark ecological anomaly and mineral-quartz nexus directly on 33.36°N.',
    facts: [
      { label: 'Exact Lat', value: '33.36°N' },
      { label: 'Relic Flora', value: 'Wild native canyon palms' },
      { label: 'Geology', value: 'Gold & quartz rhyolite' },
    ],
    placeQuery: 'Palm Canyon Kofa National Wildlife Refuge Arizona',
    camera3D: { altitude: 680, range: 2600, tilt: 58, heading: 85 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-gila-cliff-dwellings',
    degreeTitle: 'Initiatic Station · The Volcanic Cave Citadel',
    name: 'Gila Cliff Dwellings — Mogollon Sky Caves',
    shortName: 'Gila Cliff Caves',
    region: 'Gila Wilderness, New Mexico',
    country: 'United States',
    lat: 33.2272,
    lng: -108.2719,
    category: 'sacred',
    correspondences: ['5 Interconnected Caves', '40 Stone Chambers', '1280 CE Vanishing'],
    wtfHook:
      'Forty masonry rooms built cleanly inside five soaring volcanic cavern mouths 180 feet above a mountain creek—constructed around 1280 CE and mysteriously vacated barely twenty years later.',
    esotericTransmission:
      'Tucked inside the roadless canyons of America’s first wilderness area at 33.22°N, the **Mogollon** builders engineered a forty-room stone sanctuary inside five linked natural caves hollowed out of ancient volcanic tuff. Every timber roof beam was felled between 1276 and 1287 CE—yet after only a single generation of occupancy, the inhabitants carefully sealed provisions, swept their hearths, and walked away into silence around 1300 CE, echoing the simultaneous cliff-city departures across the entire Southwest.',
    summary:
      'Dramatic multi-chambered stone cliff dwellings tucked 55 meters above Cliff Dweller Canyon inside deep volcanic alcoves.',
    significance:
      'Preserves the enigmatic 13th-century Mogollon sanctuary transition along western New Mexico’s 33.2°N highlands.',
    facts: [
      { label: 'Constructed', value: 'c. 1276 – 1287 CE' },
      { label: 'Structure', value: '40 rooms in 5 caves' },
      { label: 'Elevation', value: '1,750 m forested gorge' },
    ],
    placeQuery: 'Gila Cliff Dwellings National Monument New Mexico',
    camera3D: { altitude: 1850, range: 1200, tilt: 60, heading: 350 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-magdalena-ridge',
    degreeTitle: 'Initiatic Station · The 10,600-Foot Optical Array',
    name: 'Magdalena Ridge Observatory — Optical Interferometer',
    shortName: 'Magdalena Ridge',
    region: 'Socorro County, New Mexico',
    country: 'United States',
    lat: 33.985,
    lng: -107.1892,
    category: 'engineering',
    correspondences: ['33.98°N Rim', '10-Telescope Y-Array', 'Langmuir Lightning Lab'],
    wtfHook:
      'A Y-shaped optical telescope array built right next to the world’s premier mountaintop lightning-triggering laboratory—perched 10,600 feet high directly overlooking Trinity Site and the Plains of San Agustin.',
    esotericTransmission:
      'Straddling the northernmost hairline of our band at 33.985°N atop South Baldy peak, **Magdalena Ridge** combines an ultra-high-resolution optical interferometer with **Langmuir Laboratory**, where atmospheric physicists fire rocket-trailed copper wires straight into thunderclouds to summon lightning bolts on demand. Look west from its ridge across the **Plains of San Agustin**—site of the legendary 1947 second Roswell-era retrieval narrative and the nearby 27-dish Very Large Array—and east directly down onto **Trinity Site**.',
    summary:
      'High-altitude alpine scientific ridge combining fast-tracking telescopes, optical interferometry arms, and atmospheric electricity towers.',
    significance:
      'Unites lightning science, deep-space interferometry, and the San Agustin–Trinity corridor on 33.98°N.',
    facts: [
      { label: 'Elevation', value: '3,230 m (10,600 ft)' },
      { label: 'Exact Lat', value: '33.985°N' },
      { label: 'Neighbor', value: 'Langmuir Lightning Lab' },
    ],
    placeQuery: 'Magdalena Ridge Observatory New Mexico',
    camera3D: { altitude: 3250, range: 2400, tilt: 58, heading: 120 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-three-rivers-petroglyphs',
    degreeTitle: 'Initiatic Station · The 21,000-Glyph Basalt Ridge',
    name: 'Three Rivers — 21,000 Jornada Petroglyphs',
    shortName: 'Three Rivers Glyphs',
    region: 'Tularosa Basin, New Mexico',
    country: 'United States',
    lat: 33.3478,
    lng: -106.0044,
    category: 'sacred',
    correspondences: ['21,000+ Rock Carvings', 'Goggle-Eyed Tlaloc', '33.34°N Tularosa'],
    wtfHook:
      'Over 21,000 intricate carvings—including eerie square-headed goggle-eyed beings, geometric star-bursts, and horned serpents—packed onto a single volcanic ridge staring straight across the valley at Trinity Site.',
    esotericTransmission:
      'Directly east across the Tularosa Basin from Trinity Site at 33.34°N rises a mile-long spine of dark volcanic boulders covered with more than **21,000 Jornada Mogollon petroglyphs** (c. 900–1400 CE). Unlike simpler rock art elsewhere, Three Rivers features haunting trapezoidal **goggle-eyed sky-beings** (*Tlaloc* rain-lords), intricate step-fret geometric mandalas, bighorn sheep pierced with sky arrows, and celestial masks—forming an astonishing prehistoric visual archive directly between White Sands and Roswell.',
    summary:
      'Volcanic hilltop trail showcasing one of the largest and most artistically refined concentrations of prehistoric rock carvings in the American Southwest.',
    significance:
      'Anchors the sacred ancestral iconography of the Tularosa Basin right on 33.34°N.',
    facts: [
      { label: 'Glyph Count', value: '21,000+ carvings' },
      { label: 'Exact Lat', value: '33.348°N' },
      { label: 'Motif', value: 'Goggle-Eyed Sky Lords' },
    ],
    placeQuery: 'Three Rivers Petroglyph Site New Mexico',
    camera3D: { altitude: 1550, range: 1600, tilt: 56, heading: 270 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-valley-of-fires-malpais',
    degreeTitle: 'Initiatic Station · The 44-Mile Obsidian Serpent',
    name: 'Carrizozo Malpais — Valley of Fires Lava River',
    shortName: 'Valley of Fires',
    region: 'Lincoln County, New Mexico',
    country: 'United States',
    lat: 33.6817,
    lng: -105.9258,
    category: 'geological',
    correspondences: ['71 km Black Basalt Flow', '5,000 Years Young', 'Trinity Mirror Lat'],
    wtfHook:
      'A pitch-black 44-mile river of twisted, collapsed volcanic lava tubes and subterranean caverns that erupted just 5,000 years ago—running parallel to Trinity Site at the exact same 33.68°N latitude.',
    esotericTransmission:
      'From orbital altitude, the **Carrizozo Malpais** ("Badlands") slashes across southern New Mexico like a jet-black dragon seventy-one kilometers long. Erupting roughly 5,000 years ago—well within human memory of the basin’s ancient dwellers—it is one of the youngest basalt lava flows in the continental United States. Its labyrinth of collapsed basalt domes, natural acoustic sinkholes, and hidden lava caves sits directly due east of **Trinity Site** (`33.677°N` vs `33.681°N`), juxtaposing primordial volcanic fire with atomic glass.',
    summary:
      'Dramatic 125-square-mile expanse of jet-black ropy *pahoehoe* basalt ridges, collapsed lava tubes, and desert wildflowers.',
    significance:
      'Provides a dramatic volcanic twin to White Sands’ white gypsum dunes right beside the Trinity latitude.',
    facts: [
      { label: 'Flow Length', value: '71 km (44 miles)' },
      { label: 'Age', value: '~5,200 years young' },
      { label: 'Trinity Match', value: '33.68°N vs 33.67°N' },
    ],
    placeQuery: 'Valley of Fires Recreation Area Carrizozo New Mexico',
    camera3D: { altitude: 1620, range: 4200, tilt: 54, heading: 200 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-bottomless-lakes-roswell',
    degreeTitle: 'Initiatic Station · The 33.33°N Desert Cenotes',
    name: 'Bottomless Lakes — Roswell Sinkhole Cenotes',
    shortName: 'Bottomless Lakes',
    region: 'Pecos Valley, New Mexico',
    country: 'United States',
    lat: 33.3311,
    lng: -104.3317,
    category: 'geological',
    correspondences: ['Exact 33.33°N', '8 Emerald Cenotes', 'Subterranean Artesian'],
    wtfHook:
      'Directly at 33.33°N outside Roswell, eight eerie emerald-green karst sinkhole lakes plunge straight down out of arid red gypsum cliffs—where cowboys tying ropes together could never find the bottom because silent underwater currents swept their weights away.',
    esotericTransmission:
      'Set just twelve miles east of Roswell’s 509th atomic runways at the extraordinary coordinate **33.33°N**, **Bottomless Lakes** appears like a surreal oasis of deep turquoise cenotes (*Devil’s Inkwell*, *Lea Lake*, *Mirror Lake*) puncturing red desert cliffs. Formed by upward-dissolving subterranean artesian aquifers chewing hollow domes out of underground salt and gypsum beds until the surface collapses, these deep water-filled chimneys generate mirror-like reflections and eerie acoustic echoes right at the geometric heart of the Roswell corridor.',
    summary:
      'Chain of eight vivid turquoise-and-emerald karst sinkhole lakes nested beneath sheer red-rock bluffs east of Roswell.',
    significance:
      'Sits literally on 33.33°N, pairing subterranean karst hydrology directly beside Roswell’s 1947 sky-retrieval landscape.',
    facts: [
      { label: 'Exact Lat', value: '33.331°N' },
      { label: 'Cenotes', value: '8 artesian karst lakes' },
      { label: 'Depth', value: 'Up to 27 m vertical shaft' },
    ],
    placeQuery: 'Bottomless Lakes State Park Roswell New Mexico',
    camera3D: { altitude: 1080, range: 2600, tilt: 54, heading: 15 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-mineral-wells-crazy-water',
    degreeTitle: 'Initiatic Station · The Lithium Spring & Haunted Tower',
    name: 'Mineral Wells — Crazy Water & The Baker Hotel',
    shortName: 'Mineral Wells',
    region: 'Palo Pinto County, Texas',
    country: 'United States',
    lat: 32.8085,
    lng: -98.1128,
    category: 'enigma',
    correspondences: ['Natural Lithium Waters', '14-Story Desert Tower', '1881 Healing Well'],
    wtfHook:
      'A towering 14-story 1929 luxury spa skyscraper looming alone over a small Texas prairie town—built around subterranean lithium-rich mineral aquifers that drew presidents, mystics, and Hollywood stars for decades.',
    esotericTransmission:
      'West of Fort Worth at 32.80°N, a startling fourteen-story Spanish-Colonial spire—**The Baker Hotel**—rises abruptly from the rolling Palo Pinto hills. In 1881, pioneers digging a well tapped an extraordinary subterranean mineral aquifer loaded with dissolved lithium, magnesium, and sulfates ("Crazy Water"), turning the town into America’s most renowned wellness and esoteric retreat. After closing in 1972, the silent 450-room tower stood empty for half a century as one of Texas’s most storied spectral landmarks before its recent restoration.',
    summary:
      'Historic prairie spa town anchored by the monumental 14-story Baker Hotel and active mineral water pavilions.',
    significance:
      'Links Texas’s 32.8°N corridor from Stephenville and Carswell straight toward Dallas.',
    facts: [
      { label: 'Aquifer', value: 'Natural lithium mineral' },
      { label: 'Tower', value: '14 stories (Opened 1929)' },
      { label: 'Latitude', value: '32.81°N' },
    ],
    placeQuery: 'The Baker Hotel Mineral Wells Texas',
    camera3D: { altitude: 270, range: 850, tilt: 60, heading: 35 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-caddo-lake-bayou',
    degreeTitle: 'Initiatic Station · The Drowned Cypress Labyrinth',
    name: 'Caddo Lake — Giant Cypress Maze & Nocturnal Lights',
    shortName: 'Caddo Lake',
    region: 'Texas / Louisiana Border',
    country: 'United States',
    lat: 32.6956,
    lng: -94.0114,
    category: 'enigma',
    correspondences: ['Largest Cypress Forest', '1811 Quake Legend', 'Swamp Light Lore'],
    wtfHook:
      'A surreal 25,400-acre flooded cathedral of moss-draped bald cypress trees—the world’s largest cypress forest—steeped in Caddo flood-creation lore, floating nocturnal ghost-lights, and decades of cryptid sightings.',
    esotericTransmission:
      'Straddling the Texas–Louisiana boundary at 32.69°N spreads **Caddo Lake**, a flooded primeval labyrinth of cypress knees, dark tannin channels, and hanging Spanish moss. Caddo oral memory recounts how a terrifying nocturnal earthquake and rising waters swallowed an ancient valley village overnight—echoing the massive 1811–1812 New Madrid earth-shifts and the colossal Red River logjam (*Great Raft*). Deep inside its roadless bayous, boatmen and hunters have logged unexplained floating amber orbs and towering woodland figures for over a century.',
    summary:
      'Expansive labyrinth of bayous, sloughs, and centuries-old bald cypress groves spanning 25,400 acres along the Texas–Louisiana border.',
    significance:
      'Creates a liminal wetland threshold between Dallas’s Trinity River and Louisiana’s Poverty Point mandala.',
    facts: [
      { label: 'Extent', value: '25,400 acres cypress maze' },
      { label: 'Heritage', value: 'Ancestral Caddo Nation' },
      { label: 'Phenomena', value: 'Bayou orbs & cryptid lore' },
    ],
    placeQuery: 'Caddo Lake State Park Uncertain Texas',
    camera3D: { altitude: 60, range: 4500, tilt: 50, heading: 60 },
    defaultZoom2D: 13,
  },
  {
    id: 'p33-shreveport-scottish-rite',
    degreeTitle: 'Initiatic Station · The Red River Temple of 33',
    name: 'Shreveport — Scottish Rite Cathedral & Red River',
    shortName: 'Shreveport Rite',
    region: 'Caddo Parish, Louisiana',
    country: 'United States',
    lat: 32.5117,
    lng: -93.7495,
    category: 'occult',
    correspondences: ['1915 Masonic Temple', 'Hand-Painted Backdrops', '32.5°N Corridor'],
    wtfHook:
      'A dramatic 1915 neoclassical sandstone Scottish Rite cathedral guarding over eighty hand-painted esoteric ritual theater backdrops used to enact all twenty-nine initiatic degrees right along the Red River.',
    esotericTransmission:
      'Positioned cleanly along the southern American 33rd-parallel Masonic spine stretching from Charleston and Savannah across to Dallas, Shreveport’s **Scottish Rite Cathedral** (1915) preserves an intact Golden Age ceremonial theater complete with a rare suite of towering hand-painted Solomonic, Hermetic, and Rosicrucian stage drops. Standing beside the meandering Red River, it exemplifies how early 20th-century fraternal architects studded the 32°N–33°N belt with monumental initiatic chambers.',
    summary:
      'Historic 1915 Beaux-Arts Masonic cathedral listed on the National Register, preserving original ritual auditoriums and ceremonial art.',
    significance:
      'Links the Gulf-South Scottish Rite lineage directly between Dallas and Charleston.',
    facts: [
      { label: 'Dedicated', value: '1915 CE' },
      { label: 'Archive', value: '80+ initiatic backdrops' },
      { label: 'River', value: 'Red River Valley' },
    ],
    placeQuery: 'Scottish Rite Cathedral Shreveport Louisiana',
    camera3D: { altitude: 65, range: 650, tilt: 58, heading: 25 },
    defaultZoom2D: 17,
  },
  {
    id: 'p33-nanih-waiya-choctaw',
    degreeTitle: 'Initiatic Station · The Mother Mound of Emergence',
    name: 'Nanih Waiya — Sacred Choctaw Mother Mound',
    shortName: 'Nanih Waiya',
    region: 'Winston County, Mississippi',
    country: 'United States',
    lat: 32.9217,
    lng: -88.9478,
    category: 'sacred',
    correspondences: ['Exact 32.92°N', 'Emergence Origin Mound', '2,000-Yr Sanctuary'],
    wtfHook:
      'A towering 25-foot flat-topped sacred earth-womb rising out of the Mississippi pinewoods—revered by the Choctaw Nation as the literal Mother Mound from whose interior cavern their ancestors emerged into sunlight.',
    esotericTransmission:
      'Just south of 33.0°N at `32.92°N` rests **Nanih Waiya** (*"Leaning Hill"*), the spiritual axis mundi of the Choctaw people. According to sacred emergence narratives, after the Great Spirit fashioned the Choctaw inside the earth beneath this exact hill, the people climbed out onto its sunlit slopes to dry in the morning sun—while a parallel migration chronicle tells of a sacred leaning pole (*fabussa*) carried from the far west that stood perfectly upright here to mark their destined homeland. Built around 100 BCE–400 CE, the massive platform mound was originally encircled by a mile-long earthen embankment.',
    summary:
      'Monumental 218-by-140-foot sacred earthen platform mound revered by the Mississippi Band of Choctaw Indians as their ancestral birthplace.',
    significance:
      'Bridges Louisiana’s Poverty Point and Winterville mounds straight east toward Alabama’s Moundville along 32.9°N.',
    facts: [
      { label: 'Built', value: 'c. 100 BCE – 400 CE' },
      { label: 'Dimensions', value: '66 × 43 × 7.6 m mound' },
      { label: 'Status', value: 'Choctaw Sacred Origin' },
    ],
    placeQuery: 'Nanih Waiya Mound Louisville Mississippi',
    camera3D: { altitude: 140, range: 1100, tilt: 55, heading: 20 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-wetumpka-impact-crater',
    degreeTitle: 'Initiatic Station · The Buried Asteroid Ring',
    name: 'Wetumpka Astrobleme — 5-Mile Impact Crater',
    shortName: 'Wetumpka Crater',
    region: 'Elmore County, Alabama',
    country: 'United States',
    lat: 32.5214,
    lng: -86.1786,
    category: 'geological',
    correspondences: ['7.6 km Rim Ring', '85-Million-Yr Impact', 'Shocked Quartz Core'],
    wtfHook:
      'An entire Alabama town sits nestled inside a five-mile-wide semicircular ring of jagged crystalline hills—the scarred crater wall of a 1,100-foot cosmic asteroid that slammed into a prehistoric shallow sea.',
    esotericTransmission:
      'From orbital altitude at 32.52°N, the curved crescent of **Bald Knob** reveals a violent cosmic signature: roughly 85 million years ago, a 350-meter stony meteorite plunged into the Cretaceous Gulf sea at 45,000 mph, blasting a 7.6-kilometer crater through sedimentary strata right into deep Piedmont metamorphic bedrock and leaving behind fractured **shocked quartz** and shattered megabreccia. Today it stands as Alabama’s greatest confirmed marine impact structure, sitting directly along the Piedmont fall line.',
    summary:
      'Eroded semicircular ridge of uplifted crystalline bedrock forming the best-preserved marine asteroid impact crater in the southeastern United States.',
    significance:
      'Reveals a dramatic planetary impact scar hidden in plain sight on 32.5°N.',
    facts: [
      { label: 'Diameter', value: '7.6 km (4.7 miles)' },
      { label: 'Impact Age', value: '~85 million years' },
      { label: 'Signature', value: 'Shocked quartz & breccia' },
    ],
    placeQuery: 'Wetumpka Impact Crater Alabama',
    camera3D: { altitude: 120, range: 9500, tilt: 48, heading: 30 },
    defaultZoom2D: 12,
  },
  {
    id: 'p33-warm-springs-georgia',
    degreeTitle: 'Initiatic Station · The 88°F Tectonic Healing Fault',
    name: 'Warm Springs — Pine Mountain Thermal Fault',
    shortName: 'Warm Springs, GA',
    region: 'Meriwether County, Georgia',
    country: 'United States',
    lat: 32.8904,
    lng: -84.681,
    category: 'geological',
    correspondences: ['3,800-Ft Deep Aquifer', 'Constant 88°F Waters', 'Muscogee Peace Ground'],
    wtfHook:
      'Far from any volcano, crystal-clear 88°F mineral water surges continuously out of a 3,800-foot-deep fractured quartzite fault—revered for centuries by Muscogee warriors as a neutral healing sanctuary before drawing President FDR.',
    esotericTransmission:
      'Along the fractured quartzite spine of Pine Mountain at 32.89°N, rainwater descends nearly 3,800 feet down through deep geological folds, absorbs geothermal heat and dissolved calcium-magnesium minerals, and rockets back up the Towaliga Fault at a steady 88°F (31°C). Long before Franklin D. Roosevelt built his Little White House beside the pools, indigenous **Muscogee (Creek)** and Cherokee nations held these steaming springs as sacred neutral territory where wounded warriors laid down weapons to heal.',
    summary:
      'Historic thermal spring pools and pine-shaded hills perched atop the Pine Mountain quartzite fault in west-central Georgia.',
    significance:
      'A rare non-volcanic deep-crust thermal healing anomaly directly along 32.89°N.',
    facts: [
      { label: 'Temperature', value: 'Constant 31°C (88°F)' },
      { label: 'Aquifer Depth', value: '~1,150 m quartzite' },
      { label: 'Heritage', value: 'Muscogee Neutral Ground' },
    ],
    placeQuery: 'Warm Springs Historic Pools Georgia',
    camera3D: { altitude: 280, range: 1600, tilt: 54, heading: 40 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-rock-hawk-effigy',
    degreeTitle: 'Initiatic Station · The Twin Quartz Sky-Bird',
    name: 'Rock Hawk — Twin Crystalline Bird Effigy',
    shortName: 'Rock Hawk',
    region: 'Putnam County, Georgia',
    country: 'United States',
    lat: 33.3567,
    lng: -83.1753,
    category: 'sacred',
    correspondences: ['Twin of Rock Eagle', 'Milky Quartz Wings', '33.35°N Alignment'],
    wtfHook:
      'Twelve miles east of Rock Eagle hides its lesser-known twin: a 132-foot-wingspan bird of prey built entirely from gleaming white milky quartz chunks crowning a pine-covered ridge above the Oconee valley.',
    esotericTransmission:
      'Few travelers realize that Georgia’s famous Rock Eagle does not fly alone. Perched at `33.356°N` overlooking Lake Oconee rests its paired crystalline brother, **Rock Hawk**—spanning 132 feet from wingtip to wingtip, even wider than Rock Eagle. Crafted from thousands of hand-carried boulders of translucent **milky quartz**, the two giant birds frame the Oconee watershed like paired piezoelectric beacons connecting the Upper World of thunderbirds to the living river below.',
    summary:
      'Monumental prehistoric milky-quartz bird effigy mound accompanied by an interpretive wooden observation tower in Putnam County.',
    significance:
      'Completes the paired crystalline quartz bird-effigy system of Georgia’s 33.3°N Piedmont.',
    facts: [
      { label: 'Wingspan', value: '40 m (132 ft)' },
      { label: 'Exact Lat', value: '33.357°N' },
      { label: 'Twin Pair', value: '19 km east of Rock Eagle' },
    ],
    placeQuery: 'Rock Hawk Effigy and Trails Eatonton Georgia',
    camera3D: { altitude: 165, range: 600, tilt: 56, heading: 80 },
    defaultZoom2D: 17,
  },
  {
    id: 'p33-congaree-primeval',
    degreeTitle: 'Initiatic Station · The Primeval Champion Canopy',
    name: 'Congaree — Old-Growth Floodplain & Fireflies',
    shortName: 'Congaree Canopy',
    region: 'Richland County, South Carolina',
    country: 'United States',
    lat: 33.7948,
    lng: -80.7821,
    category: 'geological',
    correspondences: ['170-Ft Champion Trees', 'Synchronous Fireflies', 'Unbroken Primeval Forest'],
    wtfHook:
      'One of the last untouched cathedral-tall old-growth bottomland forests on the continent—where every late May, thousands of rare *Photuris frontalis* fireflies flash together in hypnotic synchronized waves of bioluminescent gold.',
    esotericTransmission:
      'Resting near the northern edge of South Carolina’s 33°N corridor at 33.79°N, **Congaree** preserves an untouched primeval cathedral of towering bald cypress, water tupelo, and 170-foot loblolly pines that escaped the axes of the 19th century. For two brief weeks each spring, the dark floodplain awakens into a living sea of **synchronous fireflies** pulsing in collective rhythmic unison—an unforgettable living display of emergent natural coherence right beside the ancient Congaree trading trails.',
    summary:
      'UNESCO Biosphere Reserve and National Park safeguarding the largest intact tract of old-growth bottomland hardwood forest in North America.',
    significance:
      'Anchors the eastern Piedmont-to-Atlantic ecological transition before Charleston’s Mother Lodge.',
    facts: [
      { label: 'Canopy Height', value: 'Up to 51 m (170 ft)' },
      { label: 'Phenomenon', value: 'Synchronous fireflies' },
      { label: 'Status', value: 'Old-growth biosphere' },
    ],
    placeQuery: 'Congaree National Park South Carolina',
    camera3D: { altitude: 40, range: 3500, tilt: 50, heading: 20 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-corner-rise-seamounts',
    degreeTitle: 'Initiatic Station · The Drowned Atlantic Chain',
    name: 'Corner Rise Seamounts — Submerged Volcanic Peaks',
    shortName: 'Corner Rise Peaks',
    region: 'Western North Atlantic Ocean',
    country: 'International Waters',
    lat: 33.8,
    lng: -50.5,
    category: 'oceanic',
    correspondences: ['4,000 m Abyssal Rise', 'Cretaceous Hotspot', 'Pelagic Stepping Stone'],
    wtfHook:
      'Halfway between Bermuda and the Mid-Atlantic Ridge, a hidden archipelago of ancient flat-topped volcanic mountains rises nearly 13,000 feet off the dark ocean floor—stopping just shy of breaking the Atlantic waves.',
    esotericTransmission:
      'To keep our pledge to map the entire 360° circumference of Parallel 33—oceans included—pause over `33.80°N, 50.50°W`. Far below passing ships towers the **Corner Rise Seamount Chain**, flat-topped extinct volcanoes (*guyots*) whose eroded crests show they once stood as sunlit mid-Atlantic islands 75 million years ago before thermal subsidence dragged them beneath the swells. Today deep-sea currents sweeping their flanks nourish ancient thousand-year-old cold-water corals and bioluminescent abyssal fauna.',
    summary:
      'Open North Atlantic waters directly over a dramatic chain of submerged Cretaceous volcanic guyots east of Bermuda.',
    significance:
      'Reveals the drowned mid-ocean topography bridging Bermuda and the Mid-Atlantic Ridge along 33.8°N.',
    facts: [
      { label: 'Relief', value: '~4,000 m from seabed' },
      { label: 'Origin', value: '75M-yr Atlantic hotspot' },
      { label: 'Domain', value: 'Western North Atlantic' },
    ],
    placeQuery: 'North Atlantic Ocean',
    camera3D: { altitude: 0, range: 450000, tilt: 32, heading: 0 },
    defaultZoom2D: 6,
  },
  {
    id: 'p33-curral-das-freiras',
    degreeTitle: 'Initiatic Station · The Hidden Crater Sanctuary',
    name: 'Curral das Freiras — Valley of the Nuns',
    shortName: 'Valley of the Nuns',
    region: 'Interior Madeira',
    country: 'Portugal',
    lat: 32.7219,
    lng: -16.9686,
    category: 'geological',
    correspondences: ['Sheer 1,000 m Amphitheater', '1566 Secret Refuge', 'Cloud Caldera'],
    wtfHook:
      'An entire whitewashed village hidden at the bottom of a near-vertical 3,000-foot volcanic cauldron—completely invisible from the sea—where cloistered nuns fled with sacred church relics in 1566.',
    esotericTransmission:
      'Plunge into the jagged volcanic heart of Madeira at 32.72°N. Surrounded on every side by razor-edged basalt walls towering a kilometer into drifting Atlantic clouds, **Curral das Freiras** looks like an enchanted lost crater from *Shangri-La*. In 1566, when corsairs stormed Funchal’s coast, the sisters of Santa Clara carried their monastery’s sacred treasures up treacherous goat ledges into this invisible mountain bowl—leaving behind one of the most dramatic sheltered valleys anywhere along the 33rd parallel.',
    summary:
      'A breathtaking mountain hamlet nestled deep inside Madeira’s sheer central volcanic erosion amphitheater, viewed from the Eira do Serrado precipice.',
    significance:
      'Showcases Madeira’s dramatic interior volcanic sanctuary just west of Funchal’s ocean viaduct.',
    facts: [
      { label: 'Rim Walls', value: '1,000 m vertical relief' },
      { label: 'Refuge Year', value: '1566 CE (Santa Clara)' },
      { label: 'Latitude', value: '32.72°N' },
    ],
    placeQuery: 'Curral das Freiras Eira do Serrado Madeira',
    camera3D: { altitude: 1090, range: 2200, tilt: 62, heading: 340 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-azemmour-citadel',
    degreeTitle: 'Initiatic Station · The Phoenician River Bastion',
    name: 'Azemmour — Whitewashed Kasbah & Oum Er-Rbia',
    shortName: 'Azemmour Kasbah',
    region: 'Doukkala Coast',
    country: 'Morocco',
    lat: 33.2878,
    lng: -8.3422,
    category: 'sacred',
    correspondences: ['Phoenician Azama', 'Moulay Bouchaib Sufi', 'Estebanico Origin'],
    wtfHook:
      'A gleaming white-walled ochre fortress perched above the rushing Oum Er-Rbia estuary—ancient Phoenician trading gate, tomb of a revered Sufi master, and birthplace of Estebanico, the Moorish explorer who first guided expeditions across the American Southwest.',
    esotericTransmission:
      'Just up the coast from El Jadida’s mirror cistern at 33.28°N stands **Azemmour** (ancient Punic *Azama*), crowning a bluff above Morocco’s great river. Its labyrinthine medina enshrines the whitewashed sanctuary of 12th-century Sufi saint **Moulay Bouchaib**, patron of mystical contemplation, while its historic port birthed **Mustafa Azemmouri (Estebanico)**—who astonishingly crossed the Atlantic along this very same parallel in the 1530s to become the first African navigator to traverse Texas, New Mexico, and Arizona!',
    summary:
      'Fortified Atlantic coastal medina lined with Portuguese bastions, Sufi zawiyas, and vivid street murals overlooking the Oum Er-Rbia River.',
    significance:
      'Unites ancient Phoenician Morocco directly with the American Southwest through the extraordinary life of Estebanico along 33°N.',
    facts: [
      { label: 'Ancient Name', value: 'Azama (Phoenician)' },
      { label: 'Saint', value: 'Moulay Bouchaib (12th c.)' },
      { label: 'Native Son', value: 'Estebanico (1500–1539)' },
    ],
    placeQuery: 'Azemmour Medina Kasbah Morocco',
    camera3D: { altitude: 45, range: 1200, tilt: 58, heading: 270 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-ifrane-atlas-springs',
    degreeTitle: 'Initiatic Station · The Alpine Cedar Threshold',
    name: 'Ifrane & Cedar Forest — Middle Atlas Karst Springs',
    shortName: 'Middle Atlas Cedars',
    region: 'Middle Atlas Mountains',
    country: 'Morocco',
    lat: 33.5228,
    lng: -5.1109,
    category: 'geological',
    correspondences: ['1,665 m Alpine Anomaly', 'Carved Atlas Lion', '800-Yr Gouraud Cedar'],
    wtfHook:
      'In the middle of North Africa on 33.5°N sits an alpine town of pitched red-tiled roofs, blizzards, Barbary macaques, and 800-year-old Atlas cedars—holding Africa’s coldest ever recorded temperature (-23.9°C).',
    esotericTransmission:
      'Expecting endless desert across North Africa’s 33rd parallel? Climb to 1,665 meters into the limestone plateau of **Ifrane** (`33.52°N`), where subterranean karst caverns gush icy mountain springs beneath towering primeval **Atlas Cedars**—botanical cousins of Lebanon’s sacred Mount Hermon cedars sitting due east along this exact parallel! Here stands an enigmatic monumental stone lion carved directly into living limestone, guarding a high-altitude climatic anomaly that holds the lowest temperature ever recorded on the African continent.',
    summary:
      'High-elevation limestone plateau crowned by ancient cedar forests, glacial-cold karst springs, and Africa’s unexpected "Little Switzerland."',
    significance:
      'Links the sacred Atlas Cedar forests of Morocco directly with the cedar groves of Lebanon across the 33.5°N corridor.',
    facts: [
      { label: 'Record Cold', value: '-23.9°C (Africa record)' },
      { label: 'Elevation', value: '1,665 m karst plateau' },
      { label: 'Botany', value: '800-yr Atlas Cedars' },
    ],
    placeQuery: 'Ifrane Lion Stone Atlas Cedar Forest Morocco',
    camera3D: { altitude: 1680, range: 2200, tilt: 54, heading: 35 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-el-oued-thousand-domes',
    degreeTitle: 'Initiatic Station · City of a Thousand Saharan Domes',
    name: 'El Oued — Oasis of a Thousand Vaulted Domes',
    shortName: 'El Oued Domes',
    region: 'Grand Erg Oriental',
    country: 'Algeria',
    lat: 33.3683,
    lng: 6.8675,
    category: 'engineering',
    correspondences: ['33.36°N Oasis', 'Sunken Ghout Palms', '1,000+ Cupola Roofs'],
    wtfHook:
      'Surrounded by giant golden dunes of the Grand Erg Oriental, an entire white-and-ochre Saharan city is roofed with thousands of interlocking domes—beside giant hand-dug crater gardens (*ghouts*) that grow date palms straight out of the underground water table with zero pumps.',
    esotericTransmission:
      'Hover over `33.368°N` in eastern Algeria and admire one of the Sahara’s finest miracles of vernacular sacred geometry: **El Oued** ("The River"), built above a hidden subterranean watercourse. Rather than flat timber roofs that crack under desert heat, master masons crowned virtually every courtyard and bazaar with shimmering clusters of gypsum-mortar domes that passively deflect solar radiation. Surrounding the city, Souafa farmers excavated monumental funnel craters (*ghouts*) deep down into the dunes so palm roots drink directly from the hidden subterranean river.',
    summary:
      'Dazzling Saharan oasis metropolis characterized by undulating white cupola roofs and sunken crater palm groves amid golden erg dunes.',
    significance:
      'Demonstrates ancient passive thermal dome architecture and subterranean aquifer farming right on 33.36°N.',
    facts: [
      { label: 'Exact Lat', value: '33.368°N' },
      { label: 'Architecture', value: '1,000+ thermal cupolas' },
      { label: 'Hydrology', value: 'Sunken Ghout palm craters' },
    ],
    placeQuery: 'El Oued Algeria',
    camera3D: { altitude: 110, range: 3200, tilt: 54, heading: 20 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-chenini-seven-sleepers',
    degreeTitle: 'Initiatic Station · The Mosque of the Seven Sleepers',
    name: 'Chenini — Cliff Village & Seven Sleepers Shrine',
    shortName: 'Chenini Cliff',
    region: 'Tataouine Escarpment',
    country: 'Tunisia',
    lat: 32.9114,
    lng: 10.2617,
    category: 'sacred',
    correspondences: ['4-Meter Giant Tombs', 'Seven Sleepers Lore', 'Amazigh Cliff Vaults'],
    wtfHook:
      'A blazing white cliffside mosque clinging between twin Saharan sandstone peaks—guarding seven mysterious four-meter-long stone tombs said to hold the legendary "Seven Sleepers" who slept for 300 years and grew into giants.',
    esotericTransmission:
      'South of Matmata’s pit dwellings at 32.91°N, the ancient Amazigh fortress-village of **Chenini** melts seamlessly into tiered horizontal bands of ochre cliff rock. Perched dramatically on the saddle between two crags gleams the whitewashed **Mosque of the Seven Sleepers** (*Ahl al-Kahf*). Beside its subterranean prayer cavern lie seven elongated, four-meter-long whitewashed stone tombs—anchored in unbroken local mystical lore recounting seven luminous youths who hid from persecution inside the mountain, slept across centuries in suspended time, and awoke transformed in stature.',
    summary:
      'Spectacular hilltop Berber cliff settlement crowned by a gleaming white saddle mosque and ancient terraced rock-cut granaries.',
    significance:
      'Fuses timeless subterranean cliff habitation with the cross-cultural Mediterranean mysticism of the Seven Sleepers.',
    facts: [
      { label: 'Tombs', value: '7 elongated 4 m vaults' },
      { label: 'Founded', value: '12th century CE hilltop' },
      { label: 'Lore', value: 'Ahl al-Kahf Time-Sleep' },
    ],
    placeQuery: 'Chenini Mosque of the Seven Sleepers Tunisia',
    camera3D: { altitude: 520, range: 1200, tilt: 60, heading: 300 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-qasr-al-hajj',
    degreeTitle: 'Initiatic Station · The 114-Chamber Circular Vault',
    name: 'Qasr Al-Hajj — 114-Chamber Desert Citadel',
    shortName: 'Qasr Al-Hajj',
    region: 'Nafusa Foothills',
    country: 'Libya',
    lat: 32.0472,
    lng: 12.1672,
    category: 'sacred',
    correspondences: ['114 Sacred Chambers', 'Circular Clay Fortress', '32.04°N Rail'],
    wtfHook:
      'A haunting circular clay-and-stone fortress standing solitary in the Libyan desert—engineered in the 12th century with exactly 114 stacked honeycomb storage vaults corresponding to the 114 Surahs of the Quran.',
    esotericTransmission:
      'Pinned near the southern rail of Parallel 33 at 32.047°N, **Qasr Al-Hajj** is a monumental circular *ksar* (fortified communal vault) built in the 12th century by Abdallah Abu Jatla along the trans-Saharan pilgrim caravan trail. Viewed from above, its smooth circular exterior conceals an astonishing spiraling interior hive of three-tiered mudbrick chambers—traditionally numbered at **114** to mirror the sacred structural architecture of the 114 Quranic chapters, turning communal grain and olive-oil security into a living geometric sanctuary.',
    summary:
      'Iconic circular fortified Amazigh granary enclosing a sunlit courtyard ringed by three stacked stories of arched earthen vaults.',
    significance:
      'One of North Africa’s purest realizations of sacred numerology built directly into circular fortress architecture.',
    facts: [
      { label: 'Chambers', value: '114 vaulted cells' },
      { label: 'Built', value: '12th century CE' },
      { label: 'Exact Lat', value: '32.047°N' },
    ],
    placeQuery: 'Qasr Al Hajj Libya',
    camera3D: { altitude: 190, range: 700, tilt: 58, heading: 20 },
    defaultZoom2D: 17,
  },
  {
    id: 'p33-rosh-hanikra-grottoes',
    degreeTitle: 'Initiatic Station · The White Ladder of Tyre',
    name: 'Rosh HaNikra — Chalk Sea Grottoes',
    shortName: 'Rosh HaNikra',
    region: 'Western Galilee Coast',
    country: 'Israel / Lebanon Border',
    lat: 33.0933,
    lng: 35.1044,
    category: 'geological',
    correspondences: ['Ladder of Tyre', 'Glowing Chalk Caverns', '33.09°N Sea Portal'],
    wtfHook:
      'Blinding white chalk cliffs plunging straight into sapphire surf at 33.09°N, hollowed into glowing cathedral-like sea caverns—where ancient armies including Alexander the Great carved cliff ladders right above the waves.',
    esotericTransmission:
      'Marking the dramatic maritime hinge known in antiquity as the **Ladder of Tyre** (*Scala Tyriorum*) at 33.09°N, **Rosh HaNikra** thrusts dazzling alabaster chalk promontories into the eastern Mediterranean. Over millennia, tectonic tremors cracked the cliff while rushing sea surges sculpted 200 meters of echoing turquoise sea-caverns lit from below by refracted sunlight. Above the grottos still run the rock-hewn tunnels of the historic Cairo–Haifa–Beirut coastal railway—an abandoned iron artery sealed at the exact northern border.',
    summary:
      'Spectacular white chalk sea cliffs, booming turquoise marine grottoes, and cliffside tunnel galleries where the Galilee meets the coast of Tyre.',
    significance:
      'Forms the dramatic maritime gateway linking ancient Tyre directly to the Galilee and Mount Hermon.',
    facts: [
      { label: 'Exact Lat', value: '33.093°N' },
      { label: 'Grottoes', value: '200 m turquoise caverns' },
      { label: 'Classical Name', value: 'Ladder of Tyre' },
    ],
    placeQuery: 'Rosh HaNikra Grottoes Israel',
    camera3D: { altitude: 70, range: 1100, tilt: 60, heading: 280 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-rujm-el-hiri-golan',
    degreeTitle: 'Initiatic Station · The Wheel of the Giants',
    name: 'Rujm el-Hiri (Gilgal Refaim) — Megalithic Wheel',
    shortName: 'Wheel of Giants',
    region: 'Golan Plateau',
    country: 'Golan Heights',
    lat: 32.9089,
    lng: 35.8008,
    category: 'sacred',
    correspondences: ['42,000 Tons Basalt', '5 Concentric Rings', 'Rephaim Giants Lore'],
    wtfHook:
      'Five colossal concentric stone circles totaling 42,000 tons of black basalt boulders laid out 5,000 years ago around a central burial cairn—invisible from ground level, revealed only from the sky, and named in Hebrew "Wheel of the Giants."',
    esotericTransmission:
      'Zoom straight down onto `32.908°N` on the windswept basalt plateau directly south of Mount Hermon (where the Watchers descended in 1 Enoch!) and stare at one of the Middle East’s most arresting aerial enigmas: **Gilgal Refaim** (*"Wheel of the Rephaim Giants"*). Built around 3000 BCE from more than 42,000 tons of dark volcanic rock spanning 156 meters across, five concentric stone walls radiate around a chambered central tumulus with two monumental gateways aligned to the **Summer Solstice sunrise** and equinoxes—resembling a colossal basalt radar dish staring up at the stars.',
    summary:
      'Five concentric prehistoric basalt stone rings spanning 156 meters across the central Golan plateau, best appreciated from aerial altitude.',
    significance:
      'Links Mount Hermon’s Enochian Watchers & Rephaim traditions directly to a massive 5,000-year-old astronomical stone wheel.',
    facts: [
      { label: 'Stone Mass', value: '~42,000 tons basalt' },
      { label: 'Diameter', value: '156 m (5 rings)' },
      { label: 'Built', value: 'c. 3000 – 2700 BCE' },
    ],
    placeQuery: 'Rujm el Hiri Gilgal Refaim Golan',
    camera3D: { altitude: 530, range: 650, tilt: 45, heading: 0 },
    defaultZoom2D: 17,
  },
  {
    id: 'p33-umm-el-jimal',
    degreeTitle: 'Initiatic Station · The Black Oasis of the Desert',
    name: 'Umm el-Jimal — Black Basalt Nabataean City',
    shortName: 'Umm el-Jimal',
    region: 'Mafraq Steppe',
    country: 'Jordan',
    lat: 32.3272,
    lng: 36.3703,
    category: 'sacred',
    correspondences: ['Jet-Black Basalt', 'Cantilevered Stone Stairs', 'Nabataean Water Grid'],
    wtfHook:
      'A ghostly, jet-black desert metropolis of three-story volcanic basalt towers, cantilevered stone staircases with zero mortar, and fifteen early churches—rising eerily out of the arid Syrian-Jordanian steppe.',
    esotericTransmission:
      'Out on the semi-arid Hauran basalt plain at 32.32°N stands **Umm el-Jimal** ("Mother of Camels"), a UNESCO-listed oasis city built wholly from pitch-black volcanic stone by Nabataean, Roman, and Byzantine communities. With zero timber available, ancient builders mastered astonishing cantilevered basalt corbeling—spanning wide upper stories and floating stone stairways solely through tension and balance while harvesting flash-flood runoff through precision basalt sluices into deep vaulted cisterns.',
    summary:
      'Atmospheric black-basalt archaeological city preserving towering three-story houses, barracks, Nabataean inscriptions, and early Byzantine basilicas.',
    significance:
      'Extends the black-basalt architectural lineage from Umm Qais and Rujm el-Hiri deep into the eastern steppe.',
    facts: [
      { label: 'Stone', value: '100% black volcanic basalt' },
      { label: 'Structures', value: '150+ multi-story ruins' },
      { label: 'Origin', value: '1st c. CE Nabataean' },
    ],
    placeQuery: 'Umm el Jimal Archaeological Site Jordan',
    camera3D: { altitude: 680, range: 1300, tilt: 56, heading: 25 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-ctesiphon-taq-kasra',
    degreeTitle: 'Initiatic Station · The Impossible Unreinforced Vault',
    name: 'Ctesiphon — Taq Kasra Great Arch',
    shortName: 'Arch of Ctesiphon',
    region: 'Tigris River, South of Baghdad',
    country: 'Iraq',
    lat: 33.0936,
    lng: 44.5806,
    category: 'engineering',
    correspondences: ['33.09°N Arch', '25.5 m Unreinforced Span', 'Sasanian Cosmic Throne'],
    wtfHook:
      'Still the largest single-span unreinforced brick vault ever constructed on Earth—a soaring 121-foot parabolic desert arch standing solitary above the Tigris where Persian kings sat beneath a suspended golden crown.',
    esotericTransmission:
      'Just south of Baghdad’s lost Round City at `33.09°N` looms **Taq Kasra**—the surviving parabolic throne-vault of imperial **Ctesiphon**, capital of the Parthian and Sasanian Persian empires. Engineered in the 6th century CE without wooden centering or steel reinforcement using ingenious slanted mudbrick courses, its 37-meter-tall vault once sheltered the legendary **Spring Carpet of Khosrow** (woven with emeralds, pearls, and gold thread depicting paradise) while the king’s massive jewel-encrusted crown hung on an invisible gold chain from the apex of the arch.',
    summary:
      'Monumental 6th-century Sasanian parabolic brick iwan arch standing dramatically beside a curving oxbow of the Tigris River.',
    significance:
      'An unbroken 1,500-year world record in unreinforced parabolic brick engineering right on 33.09°N.',
    facts: [
      { label: 'Vault Height', value: '37 m (121 ft)' },
      { label: 'Clear Span', value: '25.5 m unreinforced' },
      { label: 'Exact Lat', value: '33.094°N' },
    ],
    placeQuery: 'Taq Kasra Arch of Ctesiphon Iraq',
    camera3D: { altitude: 40, range: 750, tilt: 60, heading: 270 },
    defaultZoom2D: 17,
  },
  {
    id: 'p33-nippur-enlil-city',
    degreeTitle: 'Initiatic Station · The Bond of Heaven and Earth',
    name: 'Ancient Nippur — Ekur Temple of Enlil',
    shortName: 'Ancient Nippur',
    region: 'Al-Qadisiyyah',
    country: 'Iraq',
    lat: 32.1261,
    lng: 45.2308,
    category: 'sacred',
    correspondences: ['Dur-An-Ki Axis', 'Temple of Enlil', '40,000 Clay Tablets'],
    wtfHook:
      'The supreme spiritual Vatican of ancient Sumer—called *Dur-An-Ki* ("Mooring-Rope of Heaven and Earth")—where kings had to receive Enlil’s blessing to rule and where archaeologists unearthed the oldest flood story and city map on clay.',
    esotericTransmission:
      'Standing near the southern rail of Parallel 33 at 32.12°N, **Nippur** never fielded a conquering army—yet no Sumerian or Akkadian emperor could legitimately claim cosmic sovereignty without being crowned inside its **Ekur ("Mountain House")** sanctuary of the sky-and-wind god **Enlil**. Revered as *Dur-An-Ki*—the literal cosmic tether mooring heaven to earth—Nippur’s scribal quarter yielded over 40,000 cuneiform tablets, including the world’s oldest scale city map (c. 1500 BCE) and the original Sumerian epic of Ziusudra surviving the Great Deluge.',
    summary:
      'Expansive Mesopotamian archaeological tell crowned by the weathered brick core of the Ekur Ziggurat and scribal temple precinct.',
    significance:
      'The sacred axis mundi of ancient Sumerian cosmology on 32.12°N.',
    facts: [
      { label: 'Sumerian Title', value: 'Dur-An-Ki (Heaven Bond)' },
      { label: 'Archive', value: '40,000+ clay tablets' },
      { label: 'Deity', value: 'Enlil (Lord of Wind)' },
    ],
    placeQuery: 'Nippur Archaeological Site Iraq',
    camera3D: { altitude: 35, range: 1600, tilt: 54, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-isfahan-naqsh-e-jahan',
    degreeTitle: 'Initiatic Station · The Image of the World',
    name: 'Isfahan — Naqsh-e Jahan Cosmic Square',
    shortName: 'Isfahan Mandala',
    region: 'Isfahan Province',
    country: 'Iran',
    lat: 32.6572,
    lng: 51.6775,
    category: 'sacred',
    correspondences: ['Image of the World', 'Peacock Acoustic Dome', '45° Sacred Rotation'],
    wtfHook:
      'One of Earth’s largest ceremonial plazas—called "Half the World"—where the Shah Mosque’s turquoise dome rotates 45 degrees mid-entrance to lock onto Mecca and echoes seven clear chimes when you clap on its central black stone.',
    esotericTransmission:
      'At 32.65°N in the high Persian heartland blooms **Naqsh-e Jahan** (*"Pattern of the World"*), laid out by Shah Abbas I in 1598 as an earthly mirror of the celestial cosmos. Its four cardinal portals anchor alchemy, sovereignty, commerce, and devotion: step inside the **Shah Mosque** and watch how master architects rotated the inner sanctuary a seamless 45 degrees behind the grand portal to align exactly with the *qibla*, while the **Sheikh Lotfollah Dome** projects an ethereal golden peacock of shifting sunlight across turquoise *muqarnas* stalactites.',
    summary:
      'UNESCO-listed 560-meter royal square framed by shimmering cobalt-and-turquoise Safavid domes, reflecting pools, and vaulted bazaars.',
    significance:
      'The supreme surviving Persian sacred-geometric urban mandala along the 32.6°N belt.',
    facts: [
      { label: 'Dimensions', value: '560 × 160 m plaza' },
      { label: 'Acoustic Point', value: '7-echo black floor stone' },
      { label: 'Founded', value: '1598 CE (Shah Abbas I)' },
    ],
    placeQuery: 'Naqsh e Jahan Square Isfahan Iran',
    camera3D: { altitude: 1590, range: 1400, tilt: 58, heading: 180 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-key-monastery-spiti',
    degreeTitle: 'Initiatic Station · The 13,668-Foot Cloud Citadel',
    name: 'Key Gompa — Spiti Valley Pyramid Monastery',
    shortName: 'Key Monastery',
    region: 'Spiti Valley, Himachal Pradesh',
    country: 'India',
    lat: 32.2978,
    lng: 78.0119,
    category: 'sacred',
    correspondences: ['4,166 m Conical Peak', '1,000-Yr Fortress', 'Hidden Mandala Chambers'],
    wtfHook:
      'A thousand-year-old stepped white Tibetan monastery stacked like a surreal fortress-pyramid atop a solitary conical mountain at 13,668 feet—overlooking the stark moonscape of the "Middle Land" of Spiti.',
    esotericTransmission:
      'Rising dramatically above the braided turquoise Spiti River at 32.29°N stands **Key (Ki) Monastery**, founded in the 11th century by Dromtön, chief disciple of the great Bengali Tantric master Atisha. Layered upward in whitewashed mudbrick boxes wrapping tightly around a steep conical peak like a Himalayan ziggurat, its labyrinthine dark corridors preserve ancient tantric *thangkas*, murals of fierce protective deities, and deep subterranean meditation chambers carved directly into the mountain’s crown.',
    summary:
      'Iconic 11th-century stacked hillside Tibetan Buddhist monastery rising above the barren high-altitude Spiti River valley.',
    significance:
      'Anchors the high Trans-Himalayan corridor directly between Kashmir’s Martand Sun Temple and Ladakh’s Phugtal cave.',
    facts: [
      { label: 'Elevation', value: '4,166 m (13,668 ft)' },
      { label: 'Founded', value: '11th century (Dromtön)' },
      { label: 'Name', value: 'Spiti ("The Middle Land")' },
    ],
    placeQuery: 'Key Monastery Spiti Valley Himachal Pradesh',
    camera3D: { altitude: 4200, range: 1400, tilt: 62, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-jiuzhaigou-calcified-lakes',
    degreeTitle: 'Initiatic Station · The Shattered Mirror Valley',
    name: 'Jiuzhaigou — Five-Flower Calcified Crystal Lakes',
    shortName: 'Jiuzhaigou Lakes',
    region: 'Min Mountains, Northern Sichuan',
    country: 'China',
    lat: 33.1997,
    lng: 103.9186,
    category: 'geological',
    correspondences: ['108 Turquoise Lakes', 'Underwater Petrified Forest', 'Shattered Mirror Myth'],
    wtfHook:
      '108 impossibly transparent neon-turquoise and sapphire lakes terraced down an alpine canyon—preserving entire fallen forests intact underwater in crystal-clear calcium carbonate water that never freezes even in deep mountain winter.',
    esotericTransmission:
      'Where the Tibetan Plateau plunges dramatically down into the Sichuan basin at 33.20°N hides **Jiuzhaigou** ("Valley of Nine Fortified Villages"). Local Qiang and Tibetan legend recounts that the mountain god Dage gifted a wind-and-cloud mirror to goddess Woluo Semo; when it shattered across the canyon, its fragments became **108 radiant mineral lakes**—matching the sacred 108 beads of the Buddhist mala. Beneath the uncanny glass-clear turquoise of **Five-Flower Lake**, ancient fallen tree trunks lie mineralized forever like sunken crystal sculptures.',
    summary:
      'UNESCO World Heritage high-alpine travertine valley of terraced neon-blue lakes, multi-tier waterfalls, and snow-dusted limestone peaks.',
    significance:
      'An unforgettable natural mineral-prism sanctuary anchoring the 33.2°N Tibetan–Sichuan escarpment.',
    facts: [
      { label: 'Lake Count', value: '108 sacred karst pools' },
      { label: 'Elevation', value: '2,000 – 4,500 m' },
      { label: 'Myth', value: 'Shattered Sky Mirror' },
    ],
    placeQuery: 'Five Flower Lake Jiuzhaigou Sichuan China',
    camera3D: { altitude: 2500, range: 2600, tilt: 58, heading: 340 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-nanjing-ming-xiaoling',
    degreeTitle: 'Initiatic Station · The Dragon-Hill Imperial Tomb',
    name: 'Nanjing — Purple Mountain & Ming Xiaoling Sacred Way',
    shortName: 'Purple Mountain',
    region: 'Nanjing, Jiangsu',
    country: 'China',
    lat: 32.0581,
    lng: 118.8481,
    category: 'dragon',
    correspondences: ['Coiled Dragon Peak', 'S-Curve Spirit Way', 'Purple Mountain Observatory'],
    wtfHook:
      'A misty purple-veined mountain revered for two millennia as a "Coiled Dragon"—guarded by a serpentine stone avenue of giant mythical beasts leading to the sealed subterranean palace of the founding Ming Emperor.',
    esotericTransmission:
      'Ancient Chinese geomancers proclaimed **Nanjing** the supreme southern imperial throne because **"Purple Mountain coils like a dragon while Stone City crouches like a tiger."** Right on the southern 32.05°N rim, Emperor Zhu Yuanzhang constructed the monumental **Ming Xiaoling Mausoleum** along a curving S-shaped **Sacred Spirit Way** flanked by colossal monolithic stone lions, camels, and *qilin*—intentionally curved to channel smooth mountain *Longmai* (Dragon Vein) energy into his still-unopened subterranean tomb beneath Lonely Dragon Peak, right below China’s historic Purple Mountain Astronomical Observatory.',
    summary:
      'Forested imperial mountain park uniting the Ming Xiaoling tomb, monolithic Spirit Way statues, Sun Yat-sen Mausoleum, and historic hilltop observatory.',
    significance:
      'Fuses imperial Feng Shui dragon-vein burial geomancy directly with the eastern Chinese corridor of Parallel 33.',
    facts: [
      { label: 'Built', value: '1381 – 1405 CE (Ming)' },
      { label: 'Geomancy', value: 'Coiled Dragon / Tiger' },
      { label: 'Vault', value: 'Unopened imperial mound' },
    ],
    placeQuery: 'Ming Xiaoling Mausoleum Purple Mountain Nanjing',
    camera3D: { altitude: 160, range: 2200, tilt: 56, heading: 25 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-hashima-gunkanjima',
    degreeTitle: 'Initiatic Station · The Concrete Battleship Isle',
    name: 'Hashima (Gunkanjima) — Abandoned Sea-Fortress Island',
    shortName: 'Battleship Island',
    region: 'East China Sea, Nagasaki',
    country: 'Japan',
    lat: 32.6278,
    lng: 129.7386,
    category: 'enigma',
    correspondences: ['83,500/km² Density', '1,000 m Undersea Shafts', 'Ghost Concrete Citadel'],
    wtfHook:
      'A tiny 15-acre rock nine miles off Nagasaki completely entombed inside sheer seawalls and crumbling 9-story concrete apartment towers—once the most densely populated place in human history, now an eerie silent ghost-ship at sea.',
    esotericTransmission:
      'Floating like a petrified iron dreadnought in the East China Sea at 32.62°N, **Hashima (Gunkanjima)** housed over 5,200 people atop a barren fifteen-acre reef while miners descended a kilometer straight beneath the ocean floor to extract undersea coal. Without a single tree or blade of grass, residents built Japan’s first massive reinforced-concrete apartment blocks linked by labyrinthine sky-bridges—until the mines closed in April 1974 and every single soul departed overnight, leaving clocks, televisions, and Shinto rooftop shrines frozen in salt mist.',
    summary:
      'UNESCO-listed abandoned concrete island city ringed by massive wave-battered seawalls fifteen kilometers off Nagasaki Harbor.',
    significance:
      'An unforgettable modern Atlantis-in-miniature guarding the western maritime approach to Kyushu along 32.6°N.',
    facts: [
      { label: 'Peak Density', value: '83,500 people / km²' },
      { label: 'Abandoned', value: 'April 20, 1974' },
      { label: 'Shaft Depth', value: '1,000 m below seabed' },
    ],
    placeQuery: 'Hashima Island Gunkanjima Nagasaki Japan',
    camera3D: { altitude: 35, range: 750, tilt: 58, heading: 45 },
    defaultZoom2D: 17,
  },
  {
    id: 'p33-mount-aso-caldera',
    degreeTitle: 'Initiatic Station · The Living Super-Caldera Shrine',
    name: 'Mount Aso — Nakadake Caldera & Aso Shrine',
    shortName: 'Mount Aso Caldera',
    region: 'Kumamoto Prefecture, Kyushu',
    country: 'Japan',
    lat: 32.8842,
    lng: 131.0839,
    category: 'geological',
    correspondences: ['25 km Super-Caldera', 'Emerald Acid Crater', '2,300-Yr Dragon Lake Myth'],
    wtfHook:
      'One of Earth’s largest inhabited volcanic super-calderas—15 miles wide with 50,000 people living right inside the crater rim around a smoking emerald-green geothermal peak revered for 2,300 years as a living Kami.',
    esotericTransmission:
      'At the heart of Kyushu on 32.88°N yawns the colossal 25-by-18-kilometer bowl of **Mount Aso**, forged by four titanic prehistoric eruptions. Japanese founding mythology recounts that the deity **Takeiwatatsu-no-Mikoto** kicked open the western caldera wall to drain a primordial crater sea so humanity could farm the fertile black ash floor—establishing **Aso Shrine** over two millennia ago right inside the rim while smoking **Mount Nakadake** pulses continuously with turquoise mineral waters and sulfur plumes at the center.',
    summary:
      'Massive inhabited volcanic caldera enclosing emerald highland meadows, smoking Nakadake crater lake, and ancient Shinto shrines.',
    significance:
      'Anchors Kyushu’s active volcanic heart right beside Takachiho’s heavenly cave on 32.88°N.',
    facts: [
      { label: 'Caldera Span', value: '25 × 18 km (114 km rim)' },
      { label: 'Crater Peak', value: '1,592 m Mt. Taka' },
      { label: 'Shrine Age', value: '~2,300 yrs tradition' },
    ],
    placeQuery: 'Mount Aso Nakadake Crater Kumamoto Japan',
    camera3D: { altitude: 1550, range: 6500, tilt: 56, heading: 20 },
    defaultZoom2D: 13,
  },
];
