import { AtlasSite } from '../types/atlas';

export type RawParallelSite = Omit<AtlasSite, 'circuitId' | 'stopNumber'>;

/**
 * 24 additional real, coordinate-verified esoteric, megalithic, UAP, and sacred
 * stations strictly within 32.00°N–34.00°N, merged with the original 33 degrees
 * to form a 57-station circumglobal initiation along Parallel 33.
 */
export const EXTENDED_PARALLEL_33_SITES: RawParallelSite[] = [
  {
    id: 'p33-san-clemente-channel',
    degreeTitle: 'Pacific Threshold · Offshore USO Basin',
    name: 'San Clemente Island & Catalina Channel',
    shortName: 'Catalina USO',
    region: 'Southern California Bight',
    country: 'United States',
    lat: 32.9,
    lng: -118.49,
    category: 'uap',
    correspondences: ['Submerged Anomalies', 'Catalina Basin', '2004 & 2019 Encounters'],
    wtfHook:
      'Directly off Southern California’s coast at 32.9°N lies an abyssal oceanic basin where naval crews, commercial pilots, and coastal observers have documented luminous transmedium craft rising cleanly out of the Pacific.',
    esotericTransmission:
      'Before your feet ever touch dry land on the California coast, pause over the dark sapphire trough between **San Clemente Island** and **Santa Catalina** at `32.90°N`. For decades, mariners, pilots, and U.S. Navy destroyer crews operating in the Southern California Range Complex have reported silent, luminous aerial vehicles and fast-moving submerged targets (**USOs**) navigating directly beneath the waves without wake or sonic boom—culminating in the 2004 USS *Nimitz* corridor just south and the 2019 USS *Omaha* transmedium sphere filmed descending seamlessly into this exact basin. Esoteric oceanographers note that the **Catalina Escarpment** drops abruptly into a mile-deep tectonic rift, making this western marine gateway one of Earth’s most active thresholds between sky and abyss.',
    summary:
      'Deep tectonic ocean channel and offshore naval range west of San Diego known for repeated transmedium aerial and submerged craft encounters.',
    significance:
      'Establishes the Pacific maritime anomaly corridor at the exact western threshold of Parallel 33.',
    facts: [
      { label: 'Latitude', value: '32.90°N' },
      { label: 'Basin Depth', value: '1,350 m (4,430 ft)' },
      { label: 'Phenomena', value: 'Transmedium craft' },
    ],
    placeQuery: 'San Clemente Island California',
    camera3D: { altitude: 0, range: 65000, tilt: 54, heading: 65 },
    defaultZoom2D: 9,
  },
  {
    id: 'p33-phoenix-lights',
    degreeTitle: 'Sonoran Meridian · 33.33°N Aerial Passage',
    name: 'Phoenix Lights Corridor — South Mountain',
    shortName: 'Phoenix Lights',
    region: 'Phoenix, Arizona',
    country: 'United States',
    lat: 33.3333,
    lng: -112.067,
    category: 'uap',
    correspondences: ['33.33°N Exact', 'March 13, 1997', 'Mass Eyewitness Event'],
    wtfHook:
      'At exactly 33.33°N, thousands of Arizonans—including the state’s own governor—watched a silent, mile-wide boomerang craft glide effortlessly over South Mountain and the Phoenix valley.',
    esotericTransmission:
      'Look carefully at the latitude readout: **`33.33°N`**. On the clear desert evening of **March 13, 1997**, thousands of residents stretching 300 miles from the Nevada border through Prescott, Phoenix, and Tucson witnessed an immense, silent, dark V-shaped craft studded with amber-white orbs drifting slowly across the sky directly over the ridges of **South Mountain**. Witnesses standing beneath it described the stars vanishing behind a solid, impossibly vast dark hull moving without a whisper of wind or engine noise. Years later, former Arizona Governor **Fife Symington**—a trained Air Force pilot—publicly affirmed that he had witnessed the craft himself and described it as an unmistakably structured, otherworldly vessel cruising cleanly along the 33rd parallel.',
    summary:
      'Desert mountain spine overlooking Phoenix along the 33.33°N line, central viewing corridor of the March 1997 mass-witnessed V-shaped craft.',
    significance:
      'One of modern history’s largest simultaneous eyewitness sightings, unfolding directly along the 33.33°N latitude.',
    facts: [
      { label: 'Exact Lat', value: '33.33°N' },
      { label: 'Event Date', value: 'March 13, 1997' },
      { label: 'Witnesses', value: '10,000+ across AZ' },
    ],
    placeQuery: 'South Mountain Park Phoenix Arizona',
    camera3D: { altitude: 680, range: 14000, tilt: 58, heading: 25 },
    defaultZoom2D: 12,
  },
  {
    id: 'p33-superstition-mountains',
    degreeTitle: 'Sonoran Citadel · Sacred Volcanic Massif',
    name: 'Superstition Mountains — Weaver’s Needle',
    shortName: 'Superstitions',
    region: 'Apache Junction, Arizona',
    country: 'United States',
    lat: 33.4335,
    lng: -111.3711,
    category: 'geological',
    correspondences: ['Apache Sacred Peak', 'Magnetic Rift', 'Weaver’s Needle'],
    wtfHook:
      'A jagged collapsed volcanic caldera crowned by a 1,000-foot stone spire revered by Apache tradition as a doorway to the lower worlds—and long linked to vanished seekers, strange lights, and compass drift.',
    esotericTransmission:
      'East of Phoenix, the sheer basalt battlements of the **Superstition Mountains** erupt straight out of the Sonoran floor around the eroded volcanic plug of **Weaver’s Needle** (`33.43°N`). Long before prospectors hunted the Lost Dutchman’s gold, indigenous Apache elders held these labyrinthine canyons as the sacred dwelling of the Thunder God and warned that hidden fissures inside the massif open into subterranean worlds. Hikers and desert researchers continue to report sudden localized silence, unexplained luminous orbs hovering along the cliff faces at dusk, and subtle compass anomalies near the volcanic spires—marking the range as a classic geomantic threshold of the American Southwest.',
    summary:
      'Collapsed volcanic wilderness and iconic spire east of Phoenix steeped in Apache sacred cosmology and desert high-strangeness.',
    significance:
      'Anchors the Arizona desert vortex corridor between the Phoenix Lights path and ancient Casa Grande.',
    facts: [
      { label: 'Spire Peak', value: '1,388 m (4,555 ft)' },
      { label: 'Geology', value: 'Miocene caldera' },
      { label: 'Tradition', value: 'Apache Thunder Peak' },
    ],
    placeQuery: 'Weavers Needle Superstition Mountains Arizona',
    camera3D: { altitude: 1100, range: 6500, tilt: 64, heading: 35 },
    defaultZoom2D: 13,
  },
  {
    id: 'p33-white-sands-holloman',
    degreeTitle: 'Alabaster Sea · Desert Contact Basin',
    name: 'White Sands & Holloman Corridor',
    shortName: 'White Sands',
    region: 'Tularosa Basin, New Mexico',
    country: 'United States',
    lat: 32.8525,
    lng: -106.1064,
    category: 'uap',
    correspondences: ['Gypsum Sea', 'Holloman Accounts', 'Tularosa Basin'],
    wtfHook:
      'Earth’s largest glittering white gypsum dune field sits beside Holloman Air Force Base—focal point of enduring insider accounts of a filmed non-human craft landing on the desert tarmac.',
    esotericTransmission:
      'South of Trinity stretches the surreal white ocean of **White Sands** (`32.85°N`), 275 square miles of pure selenite gypsum crystals shimmering beneath the Sacramento Mountains. Adjacent to the dunes lies **Holloman Air Force Base**, which sits at the center of one of ufology’s most persistent insider narratives: researchers Robert Emenegger and Allan Sandler were reportedly invited inside the Pentagon in 1973 and briefed on 16mm gun-camera footage showing three disc-shaped craft approaching Holloman’s desert runway, with one landing to meet waiting military officers. Standing between Trinity Site to the north and Roswell to the east, the **Tularosa Basin** forms an unmistakable desert crucible of atomic fire and skyward contact along Parallel 33.',
    summary:
      'Vast white gypsum dune field and neighboring desert air base in southern New Mexico linked to high-level aerial contact accounts.',
    significance:
      'Unites the Trinity–Roswell–White Sands triad inside New Mexico’s extraordinary 33rd-parallel desert basin.',
    facts: [
      { label: 'Dune Area', value: '710 km² gypsum' },
      { label: 'Basin', value: 'Tularosa Rift' },
      { label: 'Nearby Nexus', value: 'Trinity & Roswell' },
    ],
    placeQuery: 'White Sands National Park New Mexico',
    camera3D: { altitude: 1200, range: 26000, tilt: 56, heading: 45 },
    defaultZoom2D: 11,
  },
  {
    id: 'p33-carlsbad-caverns',
    degreeTitle: 'Subterranean Vault · The Abyssal Cathedral',
    name: 'Carlsbad Caverns — The Big Room',
    shortName: 'Carlsbad Vault',
    region: 'Guadalupe Mountains, New Mexico',
    country: 'United States',
    lat: 32.1753,
    lng: -104.4439,
    category: 'geological',
    correspondences: ['Underworld Threshold', 'Deep-Earth Sulfuric Genesis', 'Guadalupe Reef'],
    wtfHook:
      'Not carved by rainwater from above—this colossal subterranean cathedral was dissolved upward from the bowels of the Earth by rising hydrogen sulfide gas bubbling out of an ancient Permian sea.',
    esotericTransmission:
      'Drop 750 feet below the Chihuahuan Desert at `32.18°N` into the **Big Room** of Carlsbad Caverns—a single underground chamber large enough to hold six football fields beneath a 255-foot vaulted ceiling of stone stalactites. In Hermetic symbolism, every mountain peak has a mirrored cavern beneath (*As Above, So Below*), and Carlsbad embodies that inversion even in its geology: rather than eroding downward from surface rain, these halls were sculpted **from below** by deep subterranean sulfuric acid vapors rising through a fossilized 265-million-year-old barrier reef. Each twilight, hundreds of thousands of bats spiral counterclockwise out of the natural amphitheater mouth—a living vortex linking the underworld to the desert night.',
    summary:
      'Colossal subterranean limestone cavern system beneath the Guadalupe Mountains dissolved upward by deep-earth sulfuric waters.',
    significance:
      'Represents the subterranean polar counterpart to the high peaks and aerial corridors of Parallel 33.',
    facts: [
      { label: 'Chamber Depth', value: '230 m (754 ft)' },
      { label: 'Reef Age', value: '265 million yrs' },
      { label: 'Passages', value: '119+ mapped caves' },
    ],
    placeQuery: 'Carlsbad Caverns National Park New Mexico',
    camera3D: { altitude: 1320, range: 6500, tilt: 58, heading: 20 },
    defaultZoom2D: 13,
  },
  {
    id: 'p33-lubbock-lights',
    degreeTitle: 'Llano Estacado · The 1951 V-Formation',
    name: 'Lubbock Lights Horizon',
    shortName: 'Lubbock Lights',
    region: 'Lubbock, Texas',
    country: 'United States',
    lat: 33.5779,
    lng: -101.8552,
    category: 'uap',
    correspondences: ['August 1951', 'Faculty Witnesses', 'Captured on Film'],
    wtfHook:
      'In August 1951, four university science professors sitting in a Lubbock backyard watched a silent, semi-circular formation of blue-green luminous craft streak overhead—followed days later by iconic night photographs.',
    esotericTransmission:
      'Directly east of Roswell across the high flat plateau of the Llano Estacado lies **Lubbock** (`33.58°N`), site of one of the earliest multi-witness, photographically documented aerial formation events. On **August 25, 1951**, four Texas Technological College professors—specialists in geology, physics, chemistry, and petroleum engineering—watched a crisp, crescent-shaped arc of 20 to 30 soft blue-green lights glide silently north-to-south in seconds, returning an hour later on the exact same trajectory. Five nights later, freshman **Carl Hart Jr.** captured five clear photographs of the luminous V-formation on 35mm film. Captain Edward Ruppelt, head of Project Blue Book, investigated on-site and later acknowledged that the professors’ sightings remained genuinely unexplained.',
    summary:
      'West Texas plains horizon where university scientists and residents repeatedly observed and photographed silent blue-green aerial formations in 1951.',
    significance:
      'Extends the Southwest 33rd-parallel aerial corridor eastward from Phoenix and Roswell onto the Texas plains.',
    facts: [
      { label: 'Date', value: 'Aug–Sep 1951' },
      { label: 'Key Witnesses', value: '4 Texas Tech Profs' },
      { label: 'Evidence', value: '5 35mm Photos' },
    ],
    placeQuery: 'Texas Tech University Lubbock Texas',
    camera3D: { altitude: 980, range: 14000, tilt: 54, heading: 0 },
    defaultZoom2D: 12,
  },
  {
    id: 'p33-moundville',
    degreeTitle: 'Exact 33.00°N · City of 29 Earth Pyramids',
    name: 'Moundville — 29 Ceremonial Pyramids',
    shortName: 'Moundville (33°N)',
    region: 'Black Warrior River, Alabama',
    country: 'United States',
    lat: 33.0057,
    lng: -87.6322,
    category: 'sacred',
    correspondences: ['Exact 33.00°N', '29 Platform Pyramids', 'Hand-and-Eye Cosmogram'],
    wtfHook:
      'Positioned squarely at 33.00°N along the Black Warrior River stand 29 colossal flat-topped earthen pyramids arranged around a sacred plaza—birthplace of the enigmatic Hand-and-Eye stone palettes.',
    esotericTransmission:
      'Check the coordinates of **Moundville**: **`33.00°N`**—a hairline from the exact mathematical centerline of the 33rd parallel. Between 1000 and 1450 CE, this river bluff hosted one of the grandest sacred cities in North America: **29 monumental truncated pyramids** encircling a vast astronomical plaza, anchored by the 58-foot Mound B. Excavations uncovered finely engraved stone discs bearing the **Hand-and-Eye motif** (an open palm holding an all-seeing eye encircled by knotted horned serpents), interpreted by scholars of Mississippian cosmology as a portal to the **Path of Souls** in the constellation Orion and the Milky Way. Standing at `33.00°N`, Moundville mirrors the celestial mirror-architecture of Mesoamerica and Egypt in living earth.',
    summary:
      'Monumental Mississippian ceremonial metropolis of 29 flat-topped platform mounds arrayed around a sacred river-bluff plaza at 33.00°N.',
    significance:
      'One of North America’s premier astronomical earth-pyramid complexes, built precisely upon the 33.00°N parallel.',
    facts: [
      { label: 'Exact Lat', value: '33.00°N' },
      { label: 'Pyramids', value: '29 platform mounds' },
      { label: 'Sacred Emblem', value: 'Hand-and-Eye Disc' },
    ],
    placeQuery: 'Moundville Archaeological Park Alabama',
    camera3D: { altitude: 60, range: 2600, tilt: 60, heading: 15 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-stone-mountain',
    degreeTitle: 'Piedmont Pluton · The Quartz Monolith',
    name: 'Stone Mountain Monolith',
    shortName: 'Stone Mountain',
    region: 'DeKalb County, Georgia',
    country: 'United States',
    lat: 33.8053,
    lng: -84.1457,
    category: 'geological',
    correspondences: ['Quartz Monzonite Dome', 'Deep Magma Chamber', 'Ancient Stone Wall'],
    wtfHook:
      'A single unbroken 300-million-year-old crystalline quartz-monzonite dome bursting 825 feet straight out of flat forested terrain—once ringed near its summit by a mysterious prehistoric stone enclosure.',
    esotericTransmission:
      'Rising abruptly out of the rolling Georgia Piedmont at `33.81°N`, **Stone Mountain** is the exposed tip of a gigantic subterranean crystalline pluton extending miles beneath the earth’s crust—rich in piezoelectric quartz, feldspar, and biotite. Early 19th-century accounts recorded an ancient, unexplained **dry-stone rock wall** encircling the upper granite dome long before European settlement, echoing the hilltop stone enclosures of Fort Mountain and the nearby quartz **Rock Eagle Effigy** (`33.41°N`). Viewed from 3D orbit, this bare grey crystalline whaleback stands out like an exposed planetary vertebra protruding directly through the Piedmont canopy.',
    summary:
      'Massive exposed quartz-monzonite inselberg dome rising 251 meters above the Georgia Piedmont near the 33.8°N line.',
    significance:
      'Creates a dramatic crystalline geological triad across Georgia alongside Rock Eagle and Ocmulgee.',
    facts: [
      { label: 'Composition', value: 'Quartz monzonite' },
      { label: 'Pluton Age', value: '300–350 million yrs' },
      { label: 'Prominence', value: '251 m (825 ft)' },
    ],
    placeQuery: 'Stone Mountain Georgia',
    camera3D: { altitude: 420, range: 4500, tilt: 62, heading: 300 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-ocmulgee-earth-lodge',
    degreeTitle: 'Piedmont Sanctuary · The Solar Earth Lodge',
    name: 'Ocmulgee Mounds — Subterranean Earth Lodge',
    shortName: 'Ocmulgee Lodge',
    region: 'Macon, Georgia',
    country: 'United States',
    lat: 32.8371,
    lng: -83.6033,
    category: 'sacred',
    correspondences: ['1015 CE Clay Floor', 'Bird-of-Prey Effigy', 'Equinox Light Shaft'],
    wtfHook:
      'Walk through a low earthen tunnel into an intact 1,000-year-old circular council chamber whose sculpted clay floor forms a giant bird of prey—illuminated directly down the corridor on the equinox sunrise.',
    esotericTransmission:
      'Just south of Rock Eagle at `32.84°N`, the **Ocmulgee Mounds** preserve something virtually unmatched in North America: the original baked-clay floor of a **1015 CE subterranean ceremonial Earth Lodge**, complete with 47 sculpted clay council seats ringing a central fire pit and a raised **raptor-effigy altar** bearing the forked-eye symbol of celestial vision. On the spring and autumn equinoxes, the rising sun shoots a razor-sharp beam straight down the low entrance tunnel to strike the beak of the clay bird and ignite the chamber’s heart—a living North American counterpart to Newgrange’s winter solstice light corridor.',
    summary:
      'Ancient Muscogee ancestral temple mounds housing an intact 1,000-year-old circular subterranean council lodge aligned to equinox sunrise.',
    significance:
      'Demonstrates precision solar-chamber architecture across the southeastern 33rd-parallel ceremonial corridor.',
    facts: [
      { label: 'Carbon Date', value: '~1015 CE intact floor' },
      { label: 'Council Seats', value: '47 clay thrones' },
      { label: 'Alignment', value: 'Equinox sunrise beam' },
    ],
    placeQuery: 'Ocmulgee Mounds National Historical Park Georgia',
    camera3D: { altitude: 110, range: 2400, tilt: 60, heading: 40 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-chellah-rabat',
    degreeTitle: 'Atlantic Maghreb · The Sacred Spring Necropolis',
    name: 'Chellah Necropolis — Sala Colonia',
    shortName: 'Chellah',
    region: 'Rabat, Morocco',
    country: 'Morocco',
    lat: 33.9998,
    lng: -6.8214,
    category: 'sacred',
    correspondences: ['Phoenician Emporium', 'Sacred Spring Basin', '34.00°N Northern Rail'],
    wtfHook:
      'Resting squarely on the 34.00°N boundary rail, this walled medieval necropolis stands directly atop a Phoenician and Roman temple precinct—centered on a mysterious stone pool of revered eels.',
    esotericTransmission:
      'Perched right on the **`34.00°N`** northern rail above the Bou Regreg River, **Chellah** layers three millennia of sacred occupation on one terraced hillside: first a Phoenician-Carthaginian trading sanctuary (*Shalat*), then the Roman *Sala Colonia* with its triumphal arch and Capitoline temple, and finally the 14th-century Marinid Sufi necropolis whose ruined minarets now host nesting white storks. Hidden in its terraced garden lies the **Sacred Pool** (*Ain Chellah*), a spring-fed stone basin inhabited by revered freshwater eels where generations of Moroccan seekers have offered boiled eggs and whispered prayers for fertility, prophecy, and renewal—an unbroken continuity of North African water-spirit devotion.',
    summary:
      'Layered Phoenician, Roman, and medieval Marinid walled necropolis overlooking the Atlantic estuary at the exact 34.00°N boundary.',
    significance:
      'Marks the Maghreb’s ancient Atlantic temple gateway between Casablanca and the Atlas interior.',
    facts: [
      { label: 'Exact Lat', value: '34.00°N (Band Edge)' },
      { label: 'Origin', value: 'Phoenician / Roman' },
      { label: 'Sanctum', value: 'Ain Chellah Spring' },
    ],
    placeQuery: 'Chellah Necropolis Rabat Morocco',
    camera3D: { altitude: 45, range: 1400, tilt: 62, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-ghardaia-mzab',
    degreeTitle: 'Saharan Pentapolis · The Five Spiral Cities',
    name: 'Ghardaïa & M’zab Valley Pentapolis',
    shortName: 'M’zab Spiral',
    region: 'Ghardaïa Province, Algeria',
    country: 'Algeria',
    lat: 32.4909,
    lng: 3.6735,
    category: 'engineering',
    correspondences: ['Five Fortified Hills', 'Sacred Urban Spiral', 'Subterranean Oasis'],
    wtfHook:
      'Five pastel hilltop cities spiraling upward like desert ziggurats around a single minaret-watchtower—engineered a thousand years ago by mystical Ibadi architects to catch every drop of rare Saharan rain.',
    esotericTransmission:
      'Deep in the rocky *chebka* plateau of the northern Sahara at `32.49°N`, look down at the geometric mandala of **Ghardaïa** and its four sister cities (**Beni Isguen, Melika, Bounoura, and El Atteuf**). Founded around 1012 CE by austere mystical Ibadi scholars seeking sanctuary from empires, each *ksar* spirals in concentric rings around a central pyramidal mosque tower, ensuring every dwelling receives identical desert sunlight and zero neighbor dominates another. Beneath the dry riverbed lies an astonishing labyrinth of underground dams, tunnels, and seasonal diversion channels (*seguias*) that transform rare flash floods into lush subterranean palm gardens—a blueprint so harmonically pure that Le Corbusier and Frank Lloyd Wright traveled here in awe.',
    summary:
      'Five 11th-century fortified desert cities built in concentric hilltop spirals with ingenious hydraulic oasis engineering in the Algerian Sahara.',
    significance:
      'Showcases sacred egalitarian geometry and desert survival architecture along the Saharan segment of Parallel 33.',
    facts: [
      { label: 'Founded', value: '1012–1053 CE' },
      { label: 'Cities', value: '5 fortified hills' },
      { label: 'Design', value: 'Concentric spiral' },
    ],
    placeQuery: 'Ghardaia Mzab Valley Algeria',
    camera3D: { altitude: 530, range: 3800, tilt: 60, heading: 45 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-leptis-magna',
    degreeTitle: 'Mediterranean Sands · The Buried Marble Metropolis',
    name: 'Leptis Magna — Phoenician Temple City',
    shortName: 'Leptis Magna',
    region: 'Khoms Coast, Libya',
    country: 'Libya',
    lat: 32.6396,
    lng: 14.2906,
    category: 'sacred',
    correspondences: ['Phoenician Founding', 'Severan Basilica', 'Dune-Preserved Ruins'],
    wtfHook:
      'A colossal white marble Mediterranean metropolis—complete with a 15,000-seat amphitheater, four-way triumphal arch, and colonnaded avenues—swallowed whole by Saharan dunes and preserved almost untouched for a millennium.',
    esotericTransmission:
      'Between Tunisia’s subterranean Matmata and the Oracle of Cyrene stands **Leptis Magna** (`32.64°N`), originally founded by **Tyrian Phoenician navigators** (from Tyre, further east on this exact same 33rd parallel!) around the 7th century BCE. Elevated to imperial splendor by the African-born Emperor Septimius Severus—whose dynasty was deeply intertwined with the Syrian solar priesthood of Emesa—Leptis boasted monumental temples to **Melqart** (Hercules), **Shadrapa**, and the Severan solar lineage. After the shifting coastal sands quietly buried the city intact, its grand marble colonnades emerged in the 20th century like a phantom classical empire frozen on the Mediterranean shore.',
    summary:
      'Remarkably preserved Phoenician-Roman coastal marble metropolis buried for centuries under Saharan dunes on Libya’s 32.6°N shore.',
    significance:
      'Directly links the Phoenician maritime empire of Tyre with the western Mediterranean stations of Parallel 33.',
    facts: [
      { label: 'Founded', value: '~7th century BCE' },
      { label: 'Founders', value: 'Tyrian Phoenicians' },
      { label: 'State', value: 'Sand-preserved intact' },
    ],
    placeQuery: 'Leptis Magna Libya',
    camera3D: { altitude: 15, range: 2200, tilt: 60, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-megiddo',
    degreeTitle: 'Jezreel Threshold · Har Megiddo (Armageddon)',
    name: 'Tel Megiddo — Armageddon',
    shortName: 'Megiddo',
    region: 'Jezreel Valley, Israel',
    country: 'Israel',
    lat: 32.5851,
    lng: 35.1844,
    category: 'sacred',
    correspondences: ['26 Stacked Cities', 'Har Megiddo', 'Via Maris Choke Point'],
    wtfHook:
      'Twenty-six separate civilizations built directly on top of one another on a single strategic hill—the literal Hebrew hill of "Har Megiddo" from which the prophetic name Armageddon derives.',
    esotericTransmission:
      'At `32.59°N`, look down upon the flat-topped artificial mountain of **Tel Megiddo** overlooking the fertile Jezreel Valley. Because every empire marching between Egypt and Mesopotamia had to pass through the narrow **Via Maris** defile at its base, **26 distinct ancient cities** rose, burned, and were rebuilt vertically over 5,000 years—leaving behind a colossal circular Canaanite stone sacrificial altar, monumental six-chambered Solomonic gates, and a deep rock-cut subterranean water tunnel. In the Book of Revelation, this exact hill—*Har Megiddo*—is named as **Armageddon**, the symbolic threshold where cosmic epochs turn and hidden realities are unveiled (*apokalypsis*).',
    summary:
      'Multi-layered ancient citadel mound spanning 26 archaeological strata overlooking the Jezreel Valley, origin of the name Armageddon.',
    significance:
      'Forms a tight sacred Levantine nexus with Mount Gerizim, Safed, the Sea of Galilee, Tyre, and Mount Hermon.',
    facts: [
      { label: 'Strata', value: '26 stacked cities' },
      { label: 'Hebrew Name', value: 'Har Megiddo' },
      { label: 'Span', value: '7000–500 BCE' },
    ],
    placeQuery: 'Tel Megiddo National Park Israel',
    camera3D: { altitude: 165, range: 1600, tilt: 60, heading: 135 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-mount-gerizim',
    degreeTitle: 'Samaritan Summit · Mountain of Blessing',
    name: 'Mount Gerizim — Temple of the Twelve Stones',
    shortName: 'Mt. Gerizim',
    region: 'Nablus / Shechem Highlands',
    country: 'West Bank',
    lat: 32.1994,
    lng: 35.2728,
    category: 'sacred',
    correspondences: ['Samaritan Axis Mundi', 'Twelve Stones', 'Unbroken 3,000-Yr Rite'],
    wtfHook:
      'Crowned by a vast 5th-century BCE temple precinct and a sacred stone outcrop revered by the ancient Samaritan priesthood as the true navel of the world and site of the Twelve Stones of Joshua.',
    esotericTransmission:
      'Just south of Megiddo at `32.20°N` rises **Mount Gerizim**, the "Mountain of Blessing" overlooking ancient Shechem. While Jerusalem’s Temple Mount commands global fame to the south, the ancient **Samaritan community**—maintaining the world’s oldest unbroken hereditary priesthood—has revered Gerizim’s summit for over three millennia as the sole divinely chosen sanctuary, the mountain of Abraham’s offering, and the resting place of the **Twelve Stones** brought across the Jordan. Excavations around the octagonal summit revealed a huge 5th-century BCE Persian-era stone temple precinct whose layout echoes the sacred proportions of the Tabernacle.',
    summary:
      'Sacred highland summit housing ancient Persian-era temple ruins and the living ceremonial sanctuary of the Samaritan priesthood.',
    significance:
      'Preserves one of humanity’s oldest uninterrupted biblical temple traditions directly on the 32.2°N parallel.',
    facts: [
      { label: 'Elevation', value: '881 m (2,890 ft)' },
      { label: 'Sanctuary', value: '5th c. BCE Temple' },
      { label: 'Lineage', value: 'Samaritan Priesthood' },
    ],
    placeQuery: 'Mount Gerizim Archaeological Site',
    camera3D: { altitude: 870, range: 2200, tilt: 62, heading: 70 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-safed-kabbalah',
    degreeTitle: 'Galilee Crown · The Citadel of Kabbalah',
    name: 'Safed (Tzfat) — Citadel of Kabbalah',
    shortName: 'Safed (Kabbalah)',
    region: 'Upper Galilee, Israel',
    country: 'Israel',
    lat: 32.9646,
    lng: 35.496,
    category: 'occult',
    correspondences: ['Tree of Life', 'Isaac Luria (The Ari)', 'Zohar Transmission'],
    wtfHook:
      'High in the Galilee mist at 32.96°N sits the cobalt-blue mountain town where 16th-century mystics codified Lurianic Kabbalah—the cosmic blueprint of the Tree of Life, Tzimtzum, and Western esotericism.',
    esotericTransmission:
      'Ascend to `32.96°N`, mere miles from the Sea of Galilee and looking north toward snow-capped **Mount Hermon**. In the 1500s, following the expulsion from Spain, the greatest mystics of the age converged upon this mountain aerie of **Safed (Tzfat)**: **Rabbi Isaac Luria (the Ari)**, **Moses Cordovero**, and **Joseph Karo**. Walking its indigo-painted stone alleys and olive groves, they articulated **Lurianic Kabbalah**—describing *Tzimtzum* (the contraction of the Infinite Light to birth space), the *Shattering of the Vessels*, and *Tikkun Olam* (the gathering of divine sparks). Nearly every Western esoteric order that followed—Rosicrucian, Hermetic, Golden Dawn, and Freemasonic—drew its Tree of Life architecture straight from this 33rd-parallel mountain fountainhead.',
    summary:
      'Highland Galilee town painted in mystical cobalt blue, historic world center of 16th-century Lurianic Kabbalah and Zohar study.',
    significance:
      'The direct spiritual fountainhead of Kabbalistic cosmology standing at 32.96°N beside Mount Hermon.',
    facts: [
      { label: 'Exact Lat', value: '32.96°N' },
      { label: 'Master', value: 'Isaac Luria (1570s)' },
      { label: 'Legacy', value: 'Tree of Life / Zohar' },
    ],
    placeQuery: 'Old City of Safed Israel',
    camera3D: { altitude: 840, range: 2600, tilt: 60, heading: 45 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-baalbek-trilithon',
    degreeTitle: 'Bekaa Megalith · The 1,000-Ton Trilithon',
    name: 'Baalbek — The Megalithic Trilithon',
    shortName: 'Baalbek',
    region: 'Bekaa Valley, Lebanon',
    country: 'Lebanon',
    lat: 34.0,
    lng: 36.2038,
    category: 'enigma',
    correspondences: ['1,000-Ton Monoliths', 'Heliopolis of Syria', '34.00°N Northern Rail'],
    wtfHook:
      'Sitting right on the 34.00°N northern boundary rail rest three cut limestone blocks weighing 800 tons EACH—lifted 20 feet into a retaining wall—with an even larger 1,650-ton cut monolith still lying in the nearby quarry.',
    esotericTransmission:
      'Touch the exact northern rail of our band (`34.00°N`) in Lebanon’s high **Bekaa Valley**, where Roman emperors built the colossal Temple of Jupiter **directly atop a far older, mind-bending megalithic podium**. Known in antiquity as **Heliopolis** ("City of the Sun," mirroring Egyptian Heliopolis), Baalbek’s western retaining wall contains the **Trilithon**: three precision-dressed limestone blocks each measuring 64 feet long and weighing roughly **800 metric tons**, fitted so tightly that a needle cannot slip between their seams. Half a mile away in the quarry rest the *Stone of the Pregnant Woman* (~1,000 tons) and an even more massive newly uncovered 1,650-ton cut block—among the largest worked stones ever hewn on Earth, leaving engineers and esoteric historians alike marveling at the vanished technology capable of moving them.',
    summary:
      'Colossal ancient temple complex in Lebanon’s Bekaa Valley resting upon an enigmatic pre-Roman foundation of 800-ton limestone monoliths.',
    significance:
      'Houses some of the heaviest precision-cut megaliths on the planet right on the 34.00°N northern threshold.',
    facts: [
      { label: 'Trilithon', value: '3 × ~800-ton blocks' },
      { label: 'Quarry Block', value: '~1,650 metric tons' },
      { label: 'Ancient Name', value: 'Heliopolis (Sun City)' },
    ],
    placeQuery: 'Baalbek Temple of Jupiter Lebanon',
    camera3D: { altitude: 1150, range: 1800, tilt: 62, heading: 60 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-borsippa-nabu',
    degreeTitle: 'Chaldean Glass · The Vitrified Ziggurat',
    name: 'Borsippa — Vitrified Ziggurat of Nabu',
    shortName: 'Borsippa',
    region: 'Babil Governorate, Iraq',
    country: 'Iraq',
    lat: 32.3922,
    lng: 44.3414,
    category: 'enigma',
    correspondences: ['Temple of Nabu', 'Vitrified Brick Masses', 'Seven Planetary Stages'],
    wtfHook:
      'Eleven miles southwest of Babylon rises a jagged ruined ziggurat of Nabu, god of wisdom and scribes—crowned by gigantic slabs of clay brick melted and fused into solid black glass by an intense, unexplained heat.',
    esotericTransmission:
      'Just southwest of Babylon at `32.39°N` looms the shattered silhouette of **Birs Nimrud**—ancient **Borsippa**, twin sanctuary of Babylon dedicated to **Nabu**, Mesopotamian lord of writing, astral wisdom, and the Tablets of Destiny. Originally constructed in **seven stepped tiers glazed in the seven Hermetic planetary colors**, its jagged summit today consists of colossal brick masses completely **vitrified—melted into solid, bubbly glassy stone** requiring temperatures exceeding 1,200°C–1,500°C. Ancient travelers mistook this melted spire for the lightning-struck Tower of Babel itself, while speculative researchers note its uncanny parallel to other vitrified ancient citadels and high-energy ancient-cataclysm traditions.',
    summary:
      'Ruined seven-stage Mesopotamian ziggurat near Babylon whose upper brick superstructure stands fused into vitrified glass.',
    significance:
      'Forms a dual Chaldean wisdom nexus with Babylon and Taq Kasra along Iraq’s 33rd-parallel corridor.',
    facts: [
      { label: 'Deity', value: 'Nabu (God of Wisdom)' },
      { label: 'Anomaly', value: 'Vitrified fused brick' },
      { label: 'Design', value: '7 planetary color tiers' },
    ],
    placeQuery: 'Borsippa Ziggurat Iraq',
    camera3D: { altitude: 35, range: 1500, tilt: 60, heading: 40 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-susa-daniel',
    degreeTitle: 'Elamite Hearth · Six Millennia of Empire',
    name: 'Susa — Elamite Citadel & Tomb of Daniel',
    shortName: 'Susa',
    region: 'Khuzestan, Iran',
    country: 'Iran',
    lat: 32.189,
    lng: 48.2436,
    category: 'sacred',
    correspondences: ['4200 BCE Origin', 'Code of Hammurabi', 'Visions of Daniel'],
    wtfHook:
      'Continuously inhabited for over 6,000 years, Susa’s towering brick acropolis held the black basalt Code of Hammurabi—and sits beside the white pine-cone dome revered as the Tomb of the Prophet Daniel.',
    esotericTransmission:
      'Cross from Mesopotamia onto the plain of ancient Elam at `32.19°N`: **Susa (Shush)** is one of the oldest continuously inhabited sacred cities on Earth, already raising monumental mudbrick temples by **4200 BCE**. Later chosen by Darius the Great as the royal winter capital of Persia—where the great **Royal Road** ran 1,600 miles west to Sardis—Susa’s acropolis yielded the famous diorite stele of the **Code of Hammurabi**. Just beside the Shaur River rises the distinctive fluted white conical dome of the **Tomb of Daniel**, marking the very city where the biblical seer recorded his visions of the Ancient of Days, the four winged beasts, and the sealing of the esoteric scroll until the end of the age.',
    summary:
      '6,000-year-old capital of ancient Elam and Achaemenid Persia, adjacent to the conical white sanctuary of the Tomb of Daniel.',
    significance:
      'Bridges Mesopotamian Babylon and Persian Isfahan in an unbroken 6,000-year sacred lineage along 32°N–33°N.',
    facts: [
      { label: 'Founded', value: '~4200 BCE' },
      { label: 'Artifact', value: 'Code of Hammurabi' },
      { label: 'Sanctuary', value: 'Tomb of Daniel' },
    ],
    placeQuery: 'Susa Archaeological Site Iran',
    camera3D: { altitude: 80, range: 2600, tilt: 58, heading: 25 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-hemis-monastery',
    degreeTitle: 'Ladakh Vault · The Hidden Himalayan Archive',
    name: 'Hemis Monastery — Hidden Himalayan Vault',
    shortName: 'Hemis Vault',
    region: 'Ladakh, Trans-Himalaya',
    country: 'India',
    lat: 33.9128,
    lng: 77.7031,
    category: 'occult',
    correspondences: ['12,000 ft Cloister', 'Saint Issa Scrolls', 'Padmasambhava Lineage'],
    wtfHook:
      'Tucked inside a hidden Himalayan side-gorge at 33.91°N stands Ladakh’s wealthiest Drukpa monastery—famous across esoteric tradition as the vault where Russian traveler Nicolas Notovitch read manuscripts of "Saint Issa’s" missing years in India.',
    esotericTransmission:
      'High above the Indus gorge at **`33.91°N`**, completely invisible from the valley floor until you round a final rock bend, stands **Hemis Gompa**—the spiritual headquarters of the Drukpa Kagyu lineage and guardian of Padmasambhava’s giant silk *thangka*. In 1887, Russian explorer **Nicolas Notovitch** broke his leg along the Silk Road caravan trail and convalesced inside these whitewashed cloisters, where lamas translated two faded yellow Tibetan volumes titled *The Life of Saint Issa, Best of the Sons of Men*—chronicling the unrecorded "lost years" of Jesus studying Vedanta and Buddhist metaphysics across India and the Himalayas. Later travelers including **Nicholas Roerich** and **Swami Abhedananda** journeyed straight to Hemis, cementing its place as one of the supreme hidden archives of the Roof of the World.',
    summary:
      'Secluded 17th-century Tibetan Buddhist monastery concealed in a Ladakhi mountain ravine, famed in esoteric tradition for the Saint Issa manuscripts.',
    significance:
      'Forms a high-altitude Trans-Himalayan spiritual corridor with Key Monastery and Pangong Tso.',
    facts: [
      { label: 'Elevation', value: '3,660 m (12,000 ft)' },
      { label: 'Lineage', value: 'Drukpa Kagyu' },
      { label: 'Archive Lore', value: 'Saint Issa scrolls' },
    ],
    placeQuery: 'Hemis Monastery Ladakh',
    camera3D: { altitude: 3650, range: 2400, tilt: 64, heading: 210 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-wudang-mountains',
    degreeTitle: 'Celestial Peaks · Daoist Internal Alchemy',
    name: 'Wudang Mountains — Daoist Alchemy Peaks',
    shortName: 'Wudang Peaks',
    region: 'Hubei Province, China',
    country: 'China',
    lat: 32.4008,
    lng: 111.0042,
    category: 'occult',
    correspondences: ['72 Sacred Peaks', 'Golden Hall', 'Internal Alchemy (Neidan)'],
    wtfHook:
      'Seventy-two mist-wrapped Daoist peaks crowned by a 15th-century hall cast entirely in gilded bronze—cradle of Taiji internal alchemy and the immortal hermit masters of China.',
    esotericTransmission:
      'Descending eastward from the Tibetan Plateau into central China at `32.40°N` rises the jagged emerald crown of **Wudangshan**—the supreme mountain laboratory of **Daoist Internal Alchemy (*Neidan*)**. Here, perched atop the 5,289-foot Heavenly Pillar Peak (*Tianzhu Feng*), sits the **Golden Hall**, cast in 1416 from 20 tons of bronze and gilded in pure gold so seamlessly that storms wrap it in crackling Saint Elmo’s fire without a drop of wind penetrating its altar. According to Daoist lineage, the immortal sage **Zhang Sanfeng** observed a crane and a serpent dueling in these misty ravines and distilled the cosmic polarity of *Yin* and *Yang* into **Taijiquan**—turning the human nervous system itself into an alchemical vessel attuned to heaven and earth.',
    summary:
      'Sacred Daoist mountain range of 72 peaks and Ming-dynasty bronze summit temples, ancestral hearth of Taiji and internal alchemy.',
    significance:
      'Anchors the East Asian esoteric mountain tradition directly between Tibetan Jiuzhaigou and Purple Mountain.',
    facts: [
      { label: 'Summit Peak', value: '1,612 m (Tianzhu)' },
      { label: 'Golden Hall', value: '20 tons gilded bronze' },
      { label: 'Tradition', value: 'Daoist Neidan / Taiji' },
    ],
    placeQuery: 'Wudang Mountains Hubei China',
    camera3D: { altitude: 1550, range: 4800, tilt: 64, heading: 40 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-jeju-hallasan',
    degreeTitle: 'Korea Strait · Basalt Guardians & Lava Tubes',
    name: 'Jeju Island — Hallasan & Dol Hareubang',
    shortName: 'Jeju Caldera',
    region: 'Jeju Special Province',
    country: 'South Korea',
    lat: 33.3617,
    lng: 126.5292,
    category: 'geological',
    correspondences: ['Exact 33.36°N', 'Dol Hareubang Monoliths', 'Manjanggul Lava Tubes'],
    wtfHook:
      'Standing squarely at 33.36°N in the East China Sea, this volcanic shield island is guarded by enigmatic porous-basalt "stone grandfathers" and hollowed by miles-long subterranean lava-tube tunnels.',
    esotericTransmission:
      'Just off the southern tip of the Korean peninsula at **`33.36°N`** rises **Hallasan**, the dormant shield volcano forming **Jeju Island**—known in Korean *Sinism* shamanic cosmology as the island of **18,000 deities**. Ringing its ancient village gates stand the **Dol Hareubang** ("stone grandfathers"), stylized volcanic-basalt guardian monoliths with bulging eyes and folded hands whose serene silhouette echoes the *moai* of Easter Island across the Pacific. Beneath the island’s fertile soils snake immense vaulted lava tubes like **Manjanggul** (over 7 kilometers of smooth volcanic corridors)—creating a striking volcanic threshold just west of Nagasaki and Kyushu.',
    summary:
      'Subtropical volcanic shield island at 33.36°N famed for Hallasan’s crater lake, ancient shamanic shrines, lava tubes, and basalt guardian statues.',
    significance:
      'Links the East Asian mainland to Japan’s volcanic arc along the exact 33.3°N maritime corridor.',
    facts: [
      { label: 'Exact Lat', value: '33.36°N' },
      { label: 'Volcano Peak', value: '1,947 m (Hallasan)' },
      { label: 'Guardians', value: 'Dol Hareubang basalt' },
    ],
    placeQuery: 'Hallasan Jeju Island South Korea',
    camera3D: { altitude: 1850, range: 14000, tilt: 58, heading: 25 },
    defaultZoom2D: 12,
  },
  {
    id: 'p33-takachiho-amaterasu',
    degreeTitle: 'Kyushu Abyss · The Sun Cave of Amaterasu',
    name: 'Takachiho Gorge & Amanoiwato Cave',
    shortName: 'Takachiho Cave',
    region: 'Miyazaki Prefecture, Kyushu',
    country: 'Japan',
    lat: 32.7011,
    lng: 131.3005,
    category: 'sacred',
    correspondences: ['Amanoiwato Sun Cave', 'Columnar Basalt Rift', 'Shinto Solar Origin'],
    wtfHook:
      'Carved through sheer hexagonal volcanic basalt columns from Mount Aso, this mist-draped gorge holds the sacred riverside cavern where Shinto cosmology says the Sun Goddess Amaterasu hid the world’s light.',
    esotericTransmission:
      'Journey inland on Japan’s southern island of Kyushu to `32.70°N`, where the Gokase River slices through towering vertical columns of volcanic basalt erupted from giant **Mount Aso** nearby. Deep within this emerald canyon lies **Amanoiwato**—the "Heavenly Rock Cave" enshrined across a roaring gorge—where Japan’s oldest chronicles (*Kojiki*, 712 CE) place the foundational cosmic mystery of Shinto: the Sun Goddess **Amaterasu** retreating behind a colossal boulder to plunge the cosmos into eclipse until the deities lured her out with a sacred **bronze mirror** and ecstatic *Kagura* dance. Upstream, pilgrims still stack thousands of silent stone cairns inside the riverside cavern of **Amano Yasugawara**, where the eight million *kami* convened in council.',
    summary:
      'Dramatic columnar basalt canyon and sacred Shinto cave sanctuary in central Kyushu revered as the mythic origin of solar light.',
    significance:
      'Anchors Japan’s sacred solar mythology squarely inside the 32.7°N volcanic corridor.',
    facts: [
      { label: 'Canyon Walls', value: '80–100 m basalt' },
      { label: 'Chronicle', value: 'Kojiki (712 CE)' },
      { label: 'Sanctum', value: 'Amanoiwato Cave' },
    ],
    placeQuery: 'Takachiho Gorge Miyazaki Japan',
    camera3D: { altitude: 320, range: 2600, tilt: 62, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-kumano-nachi',
    degreeTitle: 'Kii Peninsula · The Living Waterfall Kami',
    name: 'Kumano Nachi Taisha & Nachi Falls',
    shortName: 'Nachi Falls',
    region: 'Wakayama Prefecture, Honshu',
    country: 'Japan',
    lat: 33.6685,
    lng: 135.8878,
    category: 'sacred',
    correspondences: ['133 m Living Kami', 'Kumano Kodo Spine', 'Yatagarasu Three-Legged Crow'],
    wtfHook:
      'A 436-foot single-drop waterfall pouring straight out of primeval cedar mountains—not merely a site with a temple beside it, the waterfall itself IS the enshrined living deity.',
    esotericTransmission:
      'At `33.67°N` on Japan’s misty Kii Peninsula, the ancient mountain pilgrimage trails of the **Kumano Kodo** converge before **Nachi-no-Taki**—Japan’s tallest uninterrupted waterfall, plunging 133 meters down a sheer stone cliff framed by a vermilion three-story pagoda. In Japan’s primordial animist tradition, **Hiro Shrine** has no main sanctuary building because the **falling water itself is the physical body (*shintai*) of the kami**. Across the mountain mist flies the emblem of **Yatagarasu**, the mystical three-legged solar crow that guided Japan’s first emperor through the Kumano ravines—an esoteric solar messenger guarding the Pacific edge of Honshu.',
    summary:
      'Japan’s tallest single-drop waterfall and sacred Shinto-Buddhist syncretic pilgrimage climax set in primeval cedar mountains.',
    significance:
      'Unites ancient Japanese mountain mysticism (*Shugendo*) with the Pacific rim of Parallel 33.',
    facts: [
      { label: 'Drop Height', value: '133 m (436 ft)' },
      { label: 'Enshrined Body', value: 'Waterfall as Kami' },
      { label: 'Emblem', value: 'Three-Legged Crow' },
    ],
    placeQuery: 'Nachi Falls Wakayama Japan',
    camera3D: { altitude: 360, range: 2400, tilt: 64, heading: 315 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-hachijojima-dragons-sea',
    degreeTitle: 'Dragon’s Triangle · The Pacific Vortex Twin',
    name: 'Hachijojima & The Dragon’s Sea Vortex',
    shortName: 'Dragon’s Sea',
    region: 'Izu Archipelago, Philippine Sea',
    country: 'Japan',
    lat: 33.1112,
    lng: 139.7975,
    category: 'oceanic',
    correspondences: ['Exact 33.11°N', 'Ma-no Umi (Devil’s Sea)', 'Bermuda’s Pacific Twin'],
    wtfHook:
      'Perched at 33.11°N on the northern rim of the Dragon’s Triangle (Ma-no Umi), this twin-volcano island marks the exact Pacific counterpart to the Bermuda Triangle—known for vanished ships, magnetic compass anomalies, and glowing undersea lights.',
    esotericTransmission:
      'Compare longitudes across our globe, initiate: **Bermuda** anchors the Atlantic vortex at `32.31°N, 64.75°W`, and nearly half a world away along the very same parallel (`33.11°N, 139.80°E`) rises **Hachijojima**, gateway to Japan’s famed **Dragon’s Triangle (*Ma-no Umi* — The Devil’s Sea)**. Situated directly over the active **Izu-Bonin volcanic trench** where the Pacific Plate dives beneath the Philippine Sea Plate, these waters share the same geomagnetic-anomaly profile that researcher Ivan T. Sanderson mapped onto Earth’s planetary grid of "Vile Vortices." Over centuries, mariners and naval vessels crossing this zone have reported sudden luminous glows rising from the deep sea, erratic magnetic needles, and unexplained vessel disappearances—twinning Atlantic Bermuda with Pacific Japan on the unbroken ring of Parallel 33.',
    summary:
      'Twin-volcano Pacific island at 33.11°N marking the northern threshold of the Dragon’s Triangle (Devil’s Sea) oceanic anomaly zone.',
    significance:
      'Forms a planetary antipodal mirror with Bermuda along the 33rd parallel and links directly to the Ley Grid vortex system.',
    facts: [
      { label: 'Exact Lat', value: '33.11°N' },
      { label: 'Zone Name', value: 'Ma-no Umi (Devil’s Sea)' },
      { label: 'Counterpart', value: 'Bermuda Triangle' },
    ],
    placeQuery: 'Hachijojima Island Tokyo Japan',
    camera3D: { altitude: 450, range: 18000, tilt: 58, heading: 145 },
    defaultZoom2D: 12,
  },
];
