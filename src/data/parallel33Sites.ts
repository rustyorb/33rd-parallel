import {
  AnomalyCategory,
  AtlasSite,
  CATEGORY_META,
} from '../types/atlas';
import { BONUS_PARALLEL_33_SITES } from './parallel33BonusSites';
import { EXTENDED_PARALLEL_33_SITES } from './parallel33ExtendedSites';
import { WAVE3_PARALLEL_33_SITES } from './parallel33Wave3Sites';

export type { AnomalyCategory };
export { CATEGORY_META };
export type ParallelSite = AtlasSite;

type RawParallelSite = Omit<AtlasSite, 'circuitId'>;

/**
 * 33 real, coordinate-verified stations strictly inside the 32.00°N–34.00°N band,
 * ordered west-to-east around Earth's full 360° circumference (33,667 km).
 */
const RAW_PARALLEL_33_SITES: RawParallelSite[] = [
  {
    id: 'point-loma-lomaland',
    stopNumber: 1,
    degreeTitle: 'Degree 01 · The Western Threshold',
    name: 'Point Loma & Theosophical Lomaland',
    shortName: 'Lomaland',
    region: 'San Diego, California',
    country: 'United States',
    lat: 32.7176,
    lng: -117.2474,
    category: 'sacred',
    correspondences: ['Theosophy', 'Amethyst Domes', 'Pacific Gate'],
    wtfHook:
      'In 1897, a mystical brotherhood crowned this Pacific cliff with glowing amethyst glass domes and America’s first Greek amphitheater—right beside a subterranean naval sonar cliff.',
    esotericTransmission:
      'Initiate, our circumglobal circuit opens where the 33rd parallel first strikes the American mainland. Here Katherine Tingley established Lomaland, world headquarters of the Universal Brotherhood and Theosophical Society, raising a Temple of Peace topped by an amethyst-tinted dome visible to ships far at sea. Her Raja-Yoga academy sought to synthesize Vedic cosmology, Neoplatonism, and Western science on the exact coastal bluff where Juan Rodríguez Cabrillo made European landfall in 1542. Beneath the same headland today lie hardened Cold War magnetic-anomaly and underwater hydrophone installations—an uncanny pairing of contemplative occultism and maritime signal intelligence.',
    summary:
      'Perched on the sandstone peninsula guarding San Diego Bay, the former Lomaland estate still preserves Spalding Hall and the 1901 open-air Greek Theater carved into a coastal ravine facing the Pacific horizon.',
    significance:
      'Marks the North American Pacific entry of the 33°N corridor, bridging 19th-century Western esoteric revivalism with modern Pacific naval geopolitics.',
    facts: [
      { label: 'Founded', value: '1897 (Tingley)' },
      { label: 'Theater', value: '1st Greek Amphitheater in US' },
      { label: 'Elevation', value: '112 m headland' },
    ],
    placeQuery: 'Point Loma Nazarene University Greek Theater San Diego',
    camera3D: { altitude: 90, range: 1100, tilt: 62, heading: 250 },
    defaultZoom2D: 15,
  },
  {
    id: 'salvation-mountain',
    stopNumber: 2,
    degreeTitle: 'Degree 02 · The Painted Ziggurat',
    name: 'Salvation Mountain & Slab City',
    shortName: 'Salvation Mtn',
    region: 'Imperial Valley, California',
    country: 'United States',
    lat: 33.2541,
    lng: -115.4726,
    category: 'enigma',
    correspondences: ['Below Sea Level', 'San Andreas Rift', 'Outsider Temple'],
    wtfHook:
      'A 50-foot technicolor adobe ziggurat hand-sculpted from hay bales and 100,000 gallons of lead-free paint, rising out of a sunken seabed next to a lawless desert squatters’ city and a live bomb range.',
    esotericTransmission:
      'Descend fifty meters below ocean level into the Salton Trough, the desiccated bowl of ancient Lake Cahuilla. Here solitary visionary Leonard Knight spent three decades raising a polychrome artificial mountain out of local clay, straw, and donated house paint—a folk-art counterpart to Mesopotamia’s stepped ziggurats waiting halfway across this same parallel. Just behind it sprawls Slab City, built on the concrete foundations of WWII Camp Dunlap, while a few miles west boiling geothermal mud pots hiss directly out of the San Andreas Fault where the North American and Pacific plates grind past one another.',
    summary:
      'Standing beside the shrinking, hyper-saline Salton Sea, the hollow adobe vaults and painted walkways of Salvation Mountain serve as the gateway to Slab City, an off-grid desert settlement with no municipal water, power, or zoning.',
    significance:
      'Demonstrates how extreme arid basins along 33°N repeatedly attract millenarian builders, off-grid exiles, and military proving grounds.',
    facts: [
      { label: 'Height', value: '15 m (50 ft)' },
      { label: 'Basin Depth', value: '-48 m below sea level' },
      { label: 'Paint Used', value: '~100,000+ gal' },
    ],
    placeQuery: 'Salvation Mountain Calipatria California',
    camera3D: { altitude: 10, range: 650, tilt: 64, heading: 35 },
    defaultZoom2D: 17,
  },
  {
    id: 'blythe-intaglios',
    stopNumber: 3,
    degreeTitle: 'Degree 03 · The Sky-Seen Giants',
    name: 'Blythe Intaglios',
    shortName: 'Blythe Geoglyphs',
    region: 'Colorado Desert, California',
    country: 'United States',
    lat: 33.8003,
    lng: -114.5319,
    category: 'sacred',
    correspondences: ['Desert Varnish', 'Aerial Cosmogram', 'Mastamho'],
    wtfHook:
      '171-foot humanoid giants scraped into the dark desert pavement—virtually invisible to anyone walking on the ground—waiting centuries for an airplane to finally see them in 1932.',
    esotericTransmission:
      'Note the initiatic paradox of the intaglio: to create a figure one cannot perceive from the earth requires holding the entire geometric proportion inside the mind’s eye, or addressing an observer above the clouds. By scraping away dark manganese-oxide desert varnish to expose pale quartz gravel beneath, ancestral Mojave and Quechan artisans etched Mastamho—the Creator of Earth and the Colorado River—beside Hatakulya, the mountain-lion helper, and a solar spiral. Until pilot George Palmer glanced down from his biplane in 1932, modern cartographers had no idea these colossal ritual circuits existed beside the river.',
    summary:
      'Six giant desert-pavement geoglyphs spread across the terraces of the Big Maria Mountains, spanning up to 52 meters in length and protected by low perimeter fencing.',
    significance:
      'The largest and most famous anthropomorphized geoglyphs in North America, closely linked to Yuman creation cosmology and ceremonial dance rings.',
    facts: [
      { label: 'Largest Figure', value: '52 m (171 ft)' },
      { label: 'Rediscovered', value: '1932 (by air)' },
      { label: 'Estimated Age', value: '450 – 2,000 yrs' },
    ],
    placeQuery: 'Blythe Intaglios California',
    camera3D: { altitude: 110, range: 900, tilt: 48, heading: 10 },
    defaultZoom2D: 16,
  },
  {
    id: 'casa-grande-ruins',
    stopNumber: 4,
    degreeTitle: 'Degree 04 · The Lunar Standstill Tower',
    name: 'Casa Grande Ruins (Sivan Vahki)',
    shortName: 'Casa Grande',
    region: 'Coolidge, Arizona',
    country: 'United States',
    lat: 32.997,
    lng: -111.5356,
    category: 'sacred',
    correspondences: ['18.6-Year Moon', 'Caliche Tower', 'Hohokam Canals'],
    wtfHook:
      'A four-story desert earthen watchtower built around 1350 CE whose upper wall apertures lock onto the 18.6-year lunar major standstill—standing today beneath a giant 1932 modernist steel umbrella.',
    esotericTransmission:
      'Stand at `32.997°N`—three hundred meters south of the exact mathematical line of 33°00′N. Around 1350 CE, the ancestral Sonoran Desert people (Hohokam, whose O’odham name means "those who have gone") poured 3,000 tons of hand-packed caliche mud into a four-story astronomical observatory. Archaeoastronomers discovered that paired sight-holes pierced through its meter-thick upper walls align not merely with equinoxes and solstices, but with the subtle 18.6-year northernmost moonrise—a cycle requiring generations of unbroken sky-watching. Around it stretched over 500 miles of gravity-fed irrigation canals engineered solely with stone hoes and human pacing.',
    summary:
      'The Great House sits within a walled compound of plazas and platform mounds in the Gila River Valley, sheltered from desert rain since 1932 by a distinctive four-legged steel pavilion designed by Frederick Law Olmsted Jr.',
    significance:
      'One of North America’s clearest surviving examples of pre-Columbian calendrical architecture aligned precisely with long-period lunar and solar cycles.',
    facts: [
      { label: 'Built', value: 'c. 1350 CE' },
      { label: 'Alignment', value: '18.6-yr Lunar Standstill' },
      { label: 'Exact Latitude', value: '32.997°N' },
    ],
    placeQuery: 'Casa Grande Ruins National Monument Arizona',
    camera3D: { altitude: 430, range: 700, tilt: 60, heading: 20 },
    defaultZoom2D: 17,
  },
  {
    id: 'biosphere-2',
    stopNumber: 5,
    degreeTitle: 'Degree 05 · The Hermetic Microcosm',
    name: 'Biosphere 2',
    shortName: 'Biosphere 2',
    region: 'Oracle, Arizona',
    country: 'United States',
    lat: 32.5788,
    lng: -110.8505,
    category: 'engineering',
    correspondences: ['As Above So Below', '3.14 Acres (π)', 'Closed Vessel'],
    wtfHook:
      'A 3.14-acre stepped glass-and-steel ziggurat containing a rainforest, coral ocean, fog desert, and savanna—sealed airtight in 1991 with eight humans inside to test whether we can bottle a planet.',
    esotericTransmission:
      'Notice the alchemical vessel hidden in plain sight: Biosphere 2 occupies **3.14 acres**—π acres—conceived by theater-mystic-ecologist John Allen (founder of New Mexico’s Gurdjieff-inflected Synergia Ranch) and funded by billionaire Ed Bass. Its mission was literally the Hermetic axiom rendered in borosilicate glass: compress Earth ("Biosphere 1") into a sealed microcosm. Yet the living world resisted total control. Curing concrete inside the foundation silently absorbed atmospheric oxygen until levels plunged to that of a 14,000-foot Himalayan pass; meanwhile, indoor rainforest trees snapped under their own weight because without wind, wood never grows "stress fibers." Nature, initiates learn here, requires resistance to stand.',
    summary:
      'A colossal white space-frame complex housing five distinct living biomes, subterranean mechanical "lungs" to equalize thermal air pressure, and an active University of Arizona earth-systems research campus.',
    significance:
      'The largest closed ecological system ever constructed, providing sobering proof of how irreducible Earth’s biogeochemical feedback loops remain.',
    facts: [
      { label: 'Footprint', value: '3.14 acres (1.27 ha)' },
      { label: 'Sealed Mission', value: '2 years (1991–1993)' },
      { label: 'Glass Panes', value: '6,500 sealed panels' },
    ],
    placeQuery: 'Biosphere 2 Oracle Arizona',
    camera3D: { altitude: 1180, range: 950, tilt: 58, heading: 315 },
    defaultZoom2D: 16,
  },
  {
    id: 'amarg-boneyard',
    stopNumber: 6,
    degreeTitle: 'Degree 06 · The Orbital Sacrifice',
    name: '309th AMARG Aerospace Boneyard',
    shortName: 'Tucson Boneyard',
    region: 'Tucson, Arizona',
    country: 'United States',
    lat: 32.1544,
    lng: -110.8351,
    category: 'cold-war',
    correspondences: ['Satellite Ritual', 'B-52 Guillotine', 'Caliche Vault'],
    wtfHook:
      'Over 4,000 warplanes arranged in hypnotic geometric grids across 2,600 desert acres—including nuclear bombers chopped into five pieces and left face-up specifically for Russian spy satellites to photograph.',
    esotericTransmission:
      'Zoom straight down onto this alkaline plain and witness a uniquely modern ritual performed exclusively for eyes in outer space. Under the Strategic Arms Reduction Treaty (START), the United States hauled 365 B-52 nuclear bombers into this Sonoran caliche yard, dropped a 13,000-pound steel guillotine blade through their wings and fuselages, and left the severed carcasses spread out on the desert floor for ninety days so Soviet orbital satellites could verify their ritual dismemberment. Because Tucson’s alkaline soil is so hard and dry, heavy aircraft can park directly on bare earth without sinking—preserving a ghost air force larger than almost every living nation’s.',
    summary:
      'The 309th Aerospace Maintenance and Regeneration Group at Davis-Monthan Air Force Base stores, cannibalizes, and resurrects thousands of fighters, tankers, and strategic bombers.',
    significance:
      'A surreal industrial mandala on the 32°N border that reveals the material scale—and orbital theater—of 20th-century air power.',
    facts: [
      { label: 'Airframes', value: '~4,000+ aircraft' },
      { label: 'Area', value: '2,600 acres' },
      { label: 'Value Stored', value: '~$35 billion' },
    ],
    placeQuery: '309th Aerospace Maintenance and Regeneration Group Tucson',
    camera3D: { altitude: 800, range: 2600, tilt: 54, heading: 15 },
    defaultZoom2D: 14,
  },
  {
    id: 'trinity-site',
    stopNumber: 7,
    degreeTitle: 'Degree 07 · The Alchemical Flash',
    name: 'Trinity Site — Jornada del Muerto',
    shortName: 'Trinity Site',
    region: 'White Sands, New Mexico',
    country: 'United States',
    lat: 33.6773,
    lng: -106.4754,
    category: 'cold-war',
    correspondences: ['Trinitite Glass', 'Bhagavad Gita', 'Zero Hour'],
    wtfHook:
      'In a valley Spanish conquistadors already called the "Journey of the Dead Man," humanity cracked the atom on July 16, 1945—melting desert quartz into a new radioactive green mineral.',
    esotericTransmission:
      'At 5:29:45 AM on July 16, 1945, at `33.67°N`, human civilization crossed an irreversible alchemical threshold: the deliberate transmutation of matter into blinding stellar fire. J. Robert Oppenheimer—a Sanskrit scholar who kept the *Bhagavad Gita* at his bedside—named the test **Trinity** after John Donne’s mystical sonnet (*"Batter my heart, three-person’d God"*). For an instant, the plutonium sphere forged a crater of pale jade **Trinitite** glass—an anthropogenic mineral born from desert sand sucked into a fireball. Mark this latitude well, initiate: 10,000 kilometers directly due west across the Pacific, on the very same 32°N–33°N corridor, waits Nagasaki (Stop 31), where this exact plutonium design was detonated twenty-four days later.',
    summary:
      'A desolate circular scar inside the White Sands Missile Range marked by a stark black lava-rock obelisk, open to the public only two days a year.',
    significance:
      'Ground zero of the Anthropocene’s radiogenic stratigraphic boundary and the western anchor of the 33rd parallel’s atomic axis.',
    facts: [
      { label: 'Detonation', value: 'July 16, 1945' },
      { label: 'Yield', value: '~21 kilotons TNT' },
      { label: 'New Mineral', value: 'Green Trinitite' },
    ],
    placeQuery: 'Trinity Site White Sands Missile Range New Mexico',
    camera3D: { altitude: 1500, range: 2400, tilt: 55, heading: 40 },
    defaultZoom2D: 15,
  },
  {
    id: 'roswell-509th',
    stopNumber: 8,
    degreeTitle: 'Degree 08 · The Sky Mythos Engine',
    name: 'Roswell — 509th Atomic Wing Field',
    shortName: 'Roswell 509th',
    region: 'Chaves County, New Mexico',
    country: 'United States',
    lat: 33.3016,
    lng: -104.5306,
    category: 'uap',
    correspondences: ['509th Atomic Wing', 'Hangar 84', 'July 1947 Retrieval'],
    wtfHook:
      'In July 1947, the only nuclear-armed bomber wing on Earth issued an official press release announcing the recovery of a "flying disc"—before higher command sealed the base and flew the materials east.',
    esotericTransmission:
      'Inspect the extraordinary convergence at `33.30°N`: in July 1947, **Roswell Army Air Field** was not an ordinary rural outpost—it was the **sole atomic strike base in human history**, home to the 509th Bomb Group that had launched the nuclear age. Following a violent desert lightning storm, intelligence officer **Major Jesse Marcel** recovered weightless, shape-retaining metallic foil and I-beams etched with delicate violet geometric symbols from the Brazel ranch northwest of town—leading base commander Col. William Blanchard to authorize the historic July 8 press announcement of a captured flying disc. Within hours, Eighth Air Force headquarters redirected the narrative while military flights departed **Hangar 84** toward Fort Worth and Wright Field, forever binding atomic fire, aerial visitors, and the 33.3°N meridian.',
    summary:
      'Today the Roswell Air Center still preserves its colossal WWII bomber runways, hardened alert pads, and Hangar 84—where eyewitness testimony places the recovered craft materials before transport east.',
    significance:
      'Anchors the desert retrieval axis connecting Trinity Site, White Sands, and Roswell squarely along the 33.3°N parallel.',
    facts: [
      { label: 'Exact Lat', value: '33.30°N' },
      { label: 'Incident', value: 'July 8, 1947' },
      { label: 'Unit', value: '509th Bomb Group' },
    ],
    placeQuery: 'Roswell Air Center Hangar 84 New Mexico',
    camera3D: { altitude: 1120, range: 2400, tilt: 56, heading: 30 },
    defaultZoom2D: 14,
  },
  {
    id: 'dealey-plaza',
    stopNumber: 9,
    degreeTitle: 'Degree 09 · The Triple Underpass Theater',
    name: 'Dealey Plaza',
    shortName: 'Dealey Plaza',
    region: 'Dallas, Texas',
    country: 'United States',
    lat: 32.7787,
    lng: -96.8084,
    category: 'enigma',
    correspondences: ['Killing of the King', 'Triple Underpass', '33rd-Degree Patron'],
    wtfHook:
      'A classical white-colonnade civic amphitheater built atop Dallas’s founding cabin and named for a 33rd-degree Freemason—where three converged avenues funnel into the most scrutinized 5.6 seconds of the 20th century.',
    esotericTransmission:
      'Every initiate of 20th-century parapolitical and symbolic lore studies the geometry of Dealey Plaza. Constructed during the Great Depression directly upon the 1841 birthplace of Dallas—and dedicated to *Dallas Morning News* publisher George Bannerman Dealey, a 33rd-degree Scottish Rite Mason—three streets (Main, Elm, and Commerce) converge like a trident toward a triple railroad underpass framed by twin white concrete peristyles and a limestone obelisk. On November 22, 1963, President John F. Kennedy’s motorcade slowed through its 120-degree hairpin turn. Esoteric writers from James Shelby Downard to Michael Hoffman analyzed the site as a subconscious modern enactment of the ancient Mesopotamian *Killing of the Sacred King*—right beside the Trinity River on the 33rd parallel.',
    summary:
      'Preserved as a National Historic Landmark District, the plaza encompasses the former Texas School Book Depository, the grassy knoll pergola, and the Elm Street approach to the triple underpass.',
    significance:
      'An enduring watershed in American political history and one of the most intensively mapped urban geometries in the modern world.',
    facts: [
      { label: 'Date', value: 'Nov 22, 1963' },
      { label: 'Layout', value: 'Trident + Peristyles' },
      { label: 'River', value: 'Trinity River' },
    ],
    placeQuery: 'Dealey Plaza Dallas Texas',
    camera3D: { altitude: 140, range: 700, tilt: 60, heading: 270 },
    defaultZoom2D: 17,
  },
  {
    id: 'poverty-point',
    stopNumber: 10,
    degreeTitle: 'Degree 10 · The Impossible Archaic Mandala',
    name: 'Poverty Point World Heritage Earthworks',
    shortName: 'Poverty Point',
    region: 'West Carroll Parish, Louisiana',
    country: 'United States',
    lat: 32.6368,
    lng: -91.4085,
    category: 'sacred',
    correspondences: ['6 Concentric Arcs', '53M Basketloads', 'Pre-Agricultural'],
    wtfHook:
      'Six concentric C-shaped earthen ridges three-quarters of a mile across—built 3,500 years ago by hunter-gatherers with NO agriculture, NO pottery, NO draft animals, and NO wheeled carts.',
    esotericTransmission:
      'Textbooks long taught that monumental sacred geometry requires settled farming empires. Poverty Point shatters that dogma. Around 1700 BCE—contemporaneous with Middle Kingdom Egypt—mobile Archaic foragers converged upon Bayou Maçon and engineered a 1.2-kilometer concentric amphitheater of six terraced rings bisected by four radial avenues aligned to the solstices, anchored by a 22-meter-tall bird-shaped mound (Mound A) erected in a single lightning construction sprint of perhaps ninety days. Excavators uncovered copper from Lake Superior, soapstone from the Appalachians, and crystal quartz from the Ouachitas—proof of a continental initiatic trade network predating Stonehenge’s final phase.',
    summary:
      'Covering over 400 acres in northeastern Louisiana, the UNESCO-listed monumental earthworks still reveal their rhythmic geometric arcs clearly from aerial and satellite altitude.',
    significance:
      'Rewrites global archaeology by proving complex astronomical planning and continental exchange flourished among egalitarian hunter-gatherers.',
    facts: [
      { label: 'Era', value: '1700 – 1100 BCE' },
      { label: 'Diameter', value: '1.2 km (0.75 mi)' },
      { label: 'Soil Moved', value: '~750,000 m³' },
    ],
    placeQuery: 'Poverty Point World Heritage Site Louisiana',
    camera3D: { altitude: 35, range: 2100, tilt: 52, heading: 280 },
    defaultZoom2D: 15,
  },
  {
    id: 'rock-eagle-effigy',
    stopNumber: 11,
    degreeTitle: 'Degree 11 · The Quartz Thunderbird',
    name: 'Rock Eagle Quartz Effigy Mound',
    shortName: 'Rock Eagle',
    region: 'Eatonton, Georgia',
    country: 'United States',
    lat: 33.4143,
    lng: -83.3895,
    category: 'sacred',
    correspondences: ['Milky Quartz', 'Solar East', 'Twin Effigies'],
    wtfHook:
      'A 120-foot-wingspan giant bird built entirely from thousands of hand-carried chunks of pure white crystalline quartz on a forested Georgia hilltop—paired with a hidden twin across the valley.',
    esotericTransmission:
      'In the ceremonial cosmology of the Southeastern Woodlands, clear and milky quartz was no ordinary stone: it was *ulunsuti*—crystallized lightning, a living bridge between the Upper World of birds and the Beneath World of water. Roughly 1,000 to 3,000 years ago, builders carried thousands of gleaming white quartz boulders uphill to sculpt a 102-foot-long bird of prey whose head points due east toward the rising equinox sun. Twelve miles across the Oconee watershed lies its companion, **Rock Hawk**—forming a paired crystalline sanctuary overlooking the Piedmont along 33.4°N.',
    summary:
      'Nestled inside Oconee National Forest, the mound rises 3 meters high at its breast and is viewed from an adjacent stone observation tower built by the Civilian Conservation Corps in the 1930s.',
    significance:
      'One of only two monumental stone-effigy birds east of the Mississippi River, testifying to an ancient quartz-based ritual landscape.',
    facts: [
      { label: 'Wingspan', value: '37 m (120 ft)' },
      { label: 'Material', value: '100% milky quartz' },
      { label: 'Orientation', value: 'Head due East' },
    ],
    placeQuery: 'Rock Eagle Effigy Mound Eatonton Georgia',
    camera3D: { altitude: 165, range: 450, tilt: 55, heading: 90 },
    defaultZoom2D: 17,
  },
  {
    id: 'charleston-fort-sumter',
    stopNumber: 12,
    degreeTitle: 'Degree 12 · The Mother Lodge of 33',
    name: 'Charleston Mother Lodge & Fort Sumter',
    shortName: 'Charleston / Sumter',
    region: 'Charleston Harbor, South Carolina',
    country: 'United States',
    lat: 32.7524,
    lng: -79.8747,
    category: 'sacred',
    correspondences: ['33rd Degree Origin', 'Pentagonal Bastion', '1801 & 1861'],
    wtfHook:
      'At this single harbor near 33°N, the world’s first 33rd-Degree Scottish Rite Freemasonic Supreme Council was founded in 1801—and sixty years later, the first cannon shot of the US Civil War struck a pentagonal island fort.',
    esotericTransmission:
      'Pause here, initiate, for this harbor explains why the number **33** echoes across modern esoteric geography. On May 31, 1801, at Shepheard’s Tavern in Charleston, eleven founders—led by John Mitchell and Frederick Dalcho—chartered the **Mother Supreme Council of the World** for the Ancient and Accepted Scottish Rite, formally codifying the 33rd Degree right beside the 33rd parallel. Six decades later, in April 1861, Confederate batteries opened fire across these exact waters upon **Fort Sumter**, a five-sided masonry pentagon built on an artificial shoal of 70,000 tons of New England granite—splitting the American republic on the threshold of the Atlantic.',
    summary:
      'Fort Sumter guards the narrow entrance to Charleston Harbor opposite historic downtown Charleston, where the original Mother Council charter was proclaimed.',
    significance:
      'Unites the historical birthplace of 33rd-degree Freemasonic symbolism with the opening crucible of the American Civil War.',
    facts: [
      { label: 'Mother Council', value: 'May 31, 1801' },
      { label: 'Fort Geometry', value: 'Pentagonal bastion' },
      { label: 'First Shot', value: 'April 12, 1861' },
    ],
    placeQuery: 'Fort Sumter National Monument Charleston Harbor',
    camera3D: { altitude: 12, range: 900, tilt: 58, heading: 325 },
    defaultZoom2D: 16,
  },
  {
    id: 'bermuda-seamount',
    stopNumber: 13,
    degreeTitle: 'Degree 13 · The Sargasso Spire',
    name: 'Bermuda Seamount & Sargasso Apex',
    shortName: 'Bermuda Spire',
    region: 'North Atlantic Ocean',
    country: 'Bermuda',
    lat: 32.3078,
    lng: -64.7505,
    category: 'oceanic',
    correspondences: ['Sea Without Shores', 'Eel Abyss', 'Magnetic Vertex'],
    wtfHook:
      'A 14,000-foot extinct volcanic needle piercing straight up from the abyssal floor inside the only sea on Earth with no land boundaries—where every Atlantic eel migrates thousands of miles to spawn in darkness.',
    esotericTransmission:
      'Leave the continents behind. Beneath Bermuda’s pastel limestone cliffs plunges a 4,200-meter volcanic pinnacle crowned with the northernmost coral reefs on the planet, sustained solely by the warm river of the Gulf Stream. Around it swirls the **Sargasso Sea**—a boundless clockwise gyre of floating golden *Sargassum* weed whose eerie calms mystified early navigators. To this exact pelagic dark zone, every European and American freshwater eel journeys thousands of miles across the ocean, transforms its eyes and skeleton, spawns once in the abyssal cold, and vanishes. For initiates of planetary grids, Bermuda anchors the northern vertex of the **Bermuda Triangle**—remember this exact latitude (`32.3°N`) when we reach its western Pacific mirror, Hachijojima and Aogashima’s **Dragon’s Triangle**, halfway around the world.',
    summary:
      'A crescent archipelago of 181 limestone islands sitting atop the submerged Bermuda Pedestal, surrounded by turquoise reef lagoons and hundreds of historic shipwrecks.',
    significance:
      'The lone mid-ocean landfall of the western North Atlantic corridor and a premier biological and oceanographic enigma.',
    facts: [
      { label: 'Seamount Relief', value: '4,200 m from seabed' },
      { label: 'Nearest Land', value: '1,035 km (Cape Hatteras)' },
      { label: 'Ocean Gyre', value: 'Sargasso Sea' },
    ],
    placeQuery: 'Hamilton Bermuda',
    camera3D: { altitude: 40, range: 26000, tilt: 50, heading: 45 },
    defaultZoom2D: 11,
  },
  {
    id: 'atlantis-fracture-ridge',
    stopNumber: 14,
    degreeTitle: 'Degree 14 · The Lost City Rift',
    name: 'Mid-Atlantic Ridge & Atlantis Massif Axis',
    shortName: 'Mid-Atlantic Rift',
    region: 'Central North Atlantic Ocean',
    country: 'International Waters',
    lat: 32.85,
    lng: -39.8,
    category: 'oceanic',
    correspondences: ['Earth’s Seam', 'Serpentinization', 'Origin of Life'],
    wtfHook:
      'Two miles beneath these blank cobalt waves, Earth’s crust is ripping open along a planetary mountain range—just north of 200-foot ivory carbonate chimneys that may reveal how life first sparked without sunlight.',
    esotericTransmission:
      'To the uninitiated eye, this coordinate is empty blue water. Look deeper. Directly beneath our cursor runs the **Mid-Atlantic Ridge**, the longest mountain chain on Earth, where new planetary crust wells up from the mantle and pushes America and Africa apart by 2.5 centimeters every year. Along this exact central Atlantic transform sector (just south toward the Atlantis Massif) oceanographers discovered the **Lost City Hydrothermal Field**: ghostly 60-meter-tall towers of pure white carbonate venting warm, alkaline, hydrogen-rich water via mantle-rock serpentinization—completely independent of sunlight or volcanism. Many astrobiologists now view these mid-Atlantic alkaline chimneys as the primordial chemical crucible where life itself began.',
    summary:
      'Deep open ocean straddling the active divergent tectonic boundary between the North American and Eurasian/African plates, flanked by jagged abyssal fracture valleys.',
    significance:
      'Demonstrates why Parallel 33 includes the oceans: Earth’s most dramatic geological and astrobiological engines operate unseen beneath pelagic water.',
    facts: [
      { label: 'Crest Depth', value: '~2,200 – 3,800 m' },
      { label: 'Spreading Rate', value: '~2.5 cm / year' },
      { label: 'Ocean Domain', value: 'North Atlantic Rift' },
    ],
    placeQuery: 'Mid-Atlantic Ridge',
    camera3D: { altitude: 0, range: 420000, tilt: 35, heading: 0 },
    defaultZoom2D: 6,
  },
  {
    id: 'madeira-viaduct',
    stopNumber: 15,
    degreeTitle: 'Degree 15 · The Cliff-Borne Ark',
    name: 'Madeira Ocean Viaduct & Laurisilva',
    shortName: 'Madeira Viaduct',
    region: 'Madeira Archipelago',
    country: 'Portugal',
    lat: 32.6979,
    lng: -16.7745,
    category: 'engineering',
    correspondences: ['180 Sea Pillars', 'Miocene Relic', 'Fortunate Isles'],
    wtfHook:
      'With zero flat land on this sheer Atlantic volcano, engineers cantilevered an international jet runway onto 180 colossal concrete columns directly above breaking ocean surf.',
    esotericTransmission:
      'Classical geographers whispered of the *Insulae Fortunatae*—the Fortunate Isles beyond the Pillars of Hercules where time stood still. Madeira actually preserves that botanical miracle: its mist-drenched interior cliffs shelter the **Laurisilva**, a living subtropical laurel forest that once blanketed southern Europe twenty million years ago before the Ice Ages erased it everywhere else. Yet at the island’s eastern cliff, modern audacity collides with primordial geology: unable to flatten the mountain, Portuguese engineers extended Funchal’s runway a full kilometer out over the Atlantic Ocean atop 180 reinforced concrete pillars, with a highway threading right underneath landing 737s.',
    summary:
      'Cristiano Ronaldo International Airport’s award-winning viaduct platform sits on the southeast coast of Madeira, backed by sheer volcanic peaks threaded by 2,000 km of hand-cut *levada* aqueducts.',
    significance:
      'One of civil engineering’s boldest coastal megastructures, anchored on a living Pleistocene botanical sanctuary.',
    facts: [
      { label: 'Support Pillars', value: '180 concrete columns' },
      { label: 'Column Height', value: 'Up to 50 m tall' },
      { label: 'Forest Relic', value: '20-million-yr Laurisilva' },
    ],
    placeQuery: 'Madeira Airport Santa Cruz Portugal',
    camera3D: { altitude: 55, range: 1850, tilt: 62, heading: 235 },
    defaultZoom2D: 15,
  },
  {
    id: 'casablanca-hassan-ii',
    stopNumber: 16,
    degreeTitle: 'Degree 16 · The Throne Upon the Waters',
    name: 'Hassan II Mosque — Atlantic Promontory',
    shortName: 'Hassan II Mosque',
    region: 'Casablanca',
    country: 'Morocco',
    lat: 33.6085,
    lng: -7.6327,
    category: 'sacred',
    correspondences: ['30 km Green Laser', 'Qibla Axis', 'Zellige Geometry'],
    wtfHook:
      'A monumental marble sanctuary cantilevered straight over the crashing Atlantic surf, whose 689-foot minaret fires a 30-kilometer green laser beam every night directly toward Mecca.',
    esotericTransmission:
      'As the 33rd parallel enters Africa, it greets a masterpiece of modern sacred geometry. Inspired by the Quranic verse *"the throne of God was built upon the water,"* King Hassan II raised this sanctuary atop an Atlantic reef so part of its prayer hall floor looks down through glass onto swirling ocean tides. Six thousand Moroccan master artisans (*maâlems*) hand-carved cedarwood, stucco, and infinite algorithmic *zellige* star-tessellations—visual meditations on unity unfolding into multiplicity. Every dusk, its 210-meter minaret ignites a focused green laser pointing 30 kilometers eastward along the exact geodesic *qibla* toward the Kaaba.',
    summary:
      'Equipped with a 1,100-ton retractable titanium roof that opens the prayer hall to the night sky in three minutes, the complex holds 105,000 worshippers across its hall and oceanfront esplanade.',
    significance:
      'Fuses centuries of Maghrebi sacred geometric craft with monumental oceanfront engineering at the Atlantic threshold of the Islamic world.',
    facts: [
      { label: 'Minaret', value: '210 m (689 ft)' },
      { label: 'Laser Reach', value: '30 km toward Mecca' },
      { label: 'Artisans', value: '6,000 master craftsmen' },
    ],
    placeQuery: 'Hassan II Mosque Casablanca Morocco',
    camera3D: { altitude: 30, range: 950, tilt: 62, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'matmata-troglodyte',
    stopNumber: 17,
    degreeTitle: 'Degree 17 · The Inverted Citadel',
    name: 'Matmata Subterranean Pit Dwellings',
    shortName: 'Matmata Pits',
    region: 'Gabès Governorate',
    country: 'Tunisia',
    lat: 33.5436,
    lng: 9.9722,
    category: 'enigma',
    correspondences: ['Negative Architecture', 'Earth Thermal Vault', 'Amazigh Lore'],
    wtfHook:
      'Instead of building upward into the Saharan blast furnace, Amazigh builders dug 30-foot-deep circular craters straight down into sandstone—turning an entire plateau into an invisible underground city.',
    esotericTransmission:
      'Notice the philosophical inversion of Matmata: where empires project dominance by piling stone toward the sky, the indigenous Amazigh (Berber) inhabitants of southern Tunisia sculpted *negative architecture*—carving circular courtyards straight into the living bedrock and tunneling vaulted chambers outward from the pit floor. From a distance, the town dissolves completely into the moonlike plateau, hiding families from both desert raiders and 48°C summer heat while maintaining a serene 18°C microclimate below ground. When George Lucas scouted this exact cratered escarpment in 1976, he needed virtually no set dressing to film Luke Skywalker’s ancestral home on Tatooine.',
    summary:
      'Hundreds of sunken circular residences, tunnels, and historic underground inns—including the famous Hotel Sidi Driss—pockmark the arid Dahar highlands.',
    significance:
      'A masterclass in passive vernacular climate engineering and subterranean stealth settlement along North Africa’s 33°N plateau.',
    facts: [
      { label: 'Pit Depth', value: '7 – 10 m vertical' },
      { label: 'Interior Temp', value: 'Steady ~18°C year-round' },
      { label: 'Heritage', value: 'Amazigh vernacular' },
    ],
    placeQuery: 'Hotel Sidi Driss Matmata Tunisia',
    camera3D: { altitude: 430, range: 1100, tilt: 56, heading: 40 },
    defaultZoom2D: 16,
  },
  {
    id: 'cyrene-oracle',
    stopNumber: 18,
    degreeTitle: 'Degree 18 · The Measure of Earth',
    name: 'Cyrene — Oracle of Apollo & Necropolis',
    shortName: 'Cyrene',
    region: 'Jabal al-Akhdar (Green Mountain)',
    country: 'Libya',
    lat: 32.825,
    lng: 21.8581,
    category: 'sacred',
    correspondences: ['Eratosthenes', 'Delphic Command', 'Earth Radius'],
    wtfHook:
      'A cliffside Greek metropolis in North Africa founded on command of the Delphic Oracle—birthplace of the polymath who first measured Earth’s exact circumference using nothing but shadows and a well.',
    esotericTransmission:
      'Every cartographer owes a silent libation to this terraced limestone city above the Libyan Sea. Founded in 631 BCE when Apollo’s Oracle at Delphi ordered Thera’s colonists to sail south to a miraculous spring, Cyrene grew wealthy trading **silphium**—a now-extinct mystery herb prized across antiquity as medicine, aphrodisiac, and contraceptive, stamped onto every Cyrenaean coin. More enduringly, Cyrene birthed **Eratosthenes** (c. 276 BCE), Chief Librarian of Alexandria, who invented geography itself, conceived the grid of latitude and longitude, and calculated Earth’s circumference to within ~2%. Hold his name in memory: nine stops east along this exact 33rd parallel (Stop 26, Katas Raj), Persian polymath Al-Biruni repeated the feat with an astrolabe twelve centuries later.',
    summary:
      'UNESCO-listed ruins spanning the colossal Temple of Zeus, the Sanctuary of Apollo beside its cliff spring, and one of the largest rock-cut necropoleis of the ancient Mediterranean.',
    significance:
      'Birthplace of scientific geodesy, Platonic irrational-number mathematics (Theodorus of Cyrene), and the lost botanical enigma of silphium.',
    facts: [
      { label: 'Founded', value: '631 BCE (Delphi)' },
      { label: 'Native Son', value: 'Eratosthenes' },
      { label: 'Lost Botanical', value: 'Silphium' },
    ],
    placeQuery: 'Cyrene Archaeological Site Shahhat Libya',
    camera3D: { altitude: 580, range: 1600, tilt: 58, heading: 330 },
    defaultZoom2D: 15,
  },
  {
    id: 'tyre-hiram-causeway',
    stopNumber: 19,
    degreeTitle: 'Degree 19 · The Pillars of Hiram',
    name: 'Tyre — King Hiram’s Island & Alexander’s Mole',
    shortName: 'Ancient Tyre',
    region: 'South Governorate',
    country: 'Lebanon',
    lat: 33.2705,
    lng: 35.2038,
    category: 'sacred',
    correspondences: ['Hiram Abiff', 'Tyrian Purple', 'Sea Causeway'],
    wtfHook:
      'Once an impregnable Phoenician island fortress of Master Builder Hiram—until Alexander the Great dismantled the mainland city and dumped it into the sea to permanently weld the island to Asia.',
    esotericTransmission:
      'Connect the hidden thread stretching 9,700 kilometers back to Charleston (Stop 12). Tyre was the maritime jewel of Phoenicia, ruled by **King Hiram**, who shipped Lebanese cedar and the master bronze-smith **Hiram Abiff** to raise Solomon’s Temple—casting the twin hollow pillars *Jachin* and *Boaz* and establishing the central death-and-resurrection allegory of Masonic initiation. Tyre’s priests also monopolized **Tyrian Purple** (*murex* sea-snail dye worth more than gold) and worshipped Melqart, the Phoenician Heracles. In 332 BCE, after seven months of furious siege, Alexander the Great engineered an audacious one-kilometer stone causeway straight across the sea; centuries of silting widened his siege mole into the permanent peninsula you see from orbit today.',
    summary:
      'A UNESCO World Heritage peninsula preserving monumental Roman colonnades, the world’s largest surviving ancient hippodrome, and submerged Phoenician harbor moles.',
    significance:
      'Both a physical monument to ancient maritime geo-engineering and the ancestral mythic fountainhead of Western craft-guild esotericism.',
    facts: [
      { label: 'Siege Mole', value: '332 BCE (Alexander)' },
      { label: 'Royal Dye', value: 'Murex Tyrian Purple' },
      { label: 'Hippodrome', value: '480 m Roman track' },
    ],
    placeQuery: 'Tyre Al Bass Archaeological Site Lebanon',
    camera3D: { altitude: 25, range: 2200, tilt: 56, heading: 285 },
    defaultZoom2D: 15,
  },
  {
    id: 'mount-hermon',
    stopNumber: 20,
    degreeTitle: 'Degree 20 · The Watchers’ Oath',
    name: 'Mount Hermon — Qasr Antar Summit',
    shortName: 'Mount Hermon',
    region: 'Anti-Lebanon Range',
    country: 'Lebanon / Syria / Golan',
    lat: 33.4162,
    lng: 35.857,
    category: 'sacred',
    correspondences: ['Book of Enoch', '200 Watchers', 'Highest Temple'],
    wtfHook:
      'Snow-capped summit directly on 33.4°N holding the highest temple of the ancient world—where the apocryphal Book of Enoch says 200 rebellious angels descended and swore their forbidden pact.',
    esotericTransmission:
      'In ancient Semitic tongues, *Hermon* derives from the root *h-r-m*—that which is consecrated, oath-bound, or taboo. According to the **First Book of Enoch**, it was upon this exact 2,814-meter limestone crest at `33.4°N` that the two hundred **Watchers (Grigori)** descended under their leader Semjaza, bound themselves by mutual oath, and transmitted forbidden arts to mortals: metallurgy, root-cutting, alchemy, astrology, and script. Remarkably, archaeologists really did uncover **Qasr Antar** on the peak—the highest temple of antiquity—along with a Greek boundary stele warning: *"By command of the greatest and holy God, those who take an oath may proceed from here."* At its southern foot yawns the grotto of **Banias (Caesarea Philippi)**, ancient sanctuary of Pan and the mythic "Gates of Hades."',
    summary:
      'The tallest peak on the eastern Mediterranean littoral, crowned by ancient megalithic temple foundations and modern UN high-altitude observation posts overlooking three countries.',
    significance:
      'The single most mythically charged mountain on the 33rd parallel, linking Canaanite Ba’al-Hermon cults, Enochian angelology, and the headwaters of the Jordan River.',
    facts: [
      { label: 'Elevation', value: '2,814 m (9,232 ft)' },
      { label: 'Summit Ruin', value: 'Qasr Antar Temple' },
      { label: 'Textual Lore', value: '1 Enoch 6:6' },
    ],
    placeQuery: 'Mount Hermon',
    camera3D: { altitude: 2814, range: 6500, tilt: 60, heading: 200 },
    defaultZoom2D: 13,
  },
  {
    id: 'sea-of-galilee',
    stopNumber: 21,
    degreeTitle: 'Degree 21 · The Sunken Cairn & Kabbalah Crest',
    name: 'Sea of Galilee & Submerged Megalith',
    shortName: 'Sea of Galilee',
    region: 'Jordan Rift Valley',
    country: 'Israel',
    lat: 32.8231,
    lng: 35.5831,
    category: 'geological',
    correspondences: ['-214 m Freshwater', '60,000-Ton Cairn', 'Safed Kabbalah'],
    wtfHook:
      'Earth’s lowest freshwater lake (-214 m below sea level), hiding a 60,000-ton, 70-meter-wide cone of unhewn basalt boulders discovered by sonar on its floor—just below the mountain citadel of Kabbalah.',
    esotericTransmission:
      'Look into the harp-shaped mirror of Lake Kinneret, sunk 214 meters beneath the Mediterranean inside the active Dead Sea Transform fault. In 2003, geophysical sonar scanning the southwestern lakebed uncovered an astonishing submerged monument: a conical **60,000-ton basalt cairn** 70 meters across and 10 meters tall—twice the diameter of Stonehenge—built on dry land over 4,000 years ago before rising waters swallowed it. Gaze just northwest up the Galilean ridge (`32.96°N`) to **Safed (Tzfat)**, where 16th-century mystic Isaac Luria (*The Ari*) formulated **Lurianic Kabbalah**—teaching *Tzimtzum* (divine contraction to create space for the cosmos) and *Tikkun Olam* (gathering the scattered sparks of light).',
    summary:
      'Fed by snowmelt from Mount Hermon and ringed by basaltic cliffs and ancient Capernaum, Tiberias, and Hippos ruins, the lake sits inside a deep tectonic pull-apart basin.',
    significance:
      'Combines an unexplained Bronze Age underwater megalith, extreme rift-valley hydrology, and the highland hearth of Kabbalistic mysticism.',
    facts: [
      { label: 'Surface Level', value: '-214 m below sea level' },
      { label: 'Lakebed Cairn', value: '~60,000 tons basalt' },
      { label: 'Nearby Peak', value: 'Safed (Kabbalah)' },
    ],
    placeQuery: 'Sea of Galilee Israel',
    camera3D: { altitude: -180, range: 18000, tilt: 52, heading: 350 },
    defaultZoom2D: 11,
  },
  {
    id: 'damascus-umayyad',
    stopNumber: 22,
    degreeTitle: 'Degree 22 · The Palimpsest of Four Faiths',
    name: 'Damascus — Umayyad Mosque & Mount Qasioun',
    shortName: 'Old Damascus',
    region: 'Barada Oasis',
    country: 'Syria',
    lat: 33.5119,
    lng: 36.3067,
    category: 'sacred',
    correspondences: ['Hadad → Jupiter → John', 'Ibn Arabi', 'Axis Mundi'],
    wtfHook:
      'A single sacred precinct continuously worshipped for 3,000 years—Aramaean temple of storms, Roman Temple of Jupiter, Byzantine cathedral, and Umayyad Mosque—still enshrining John the Baptist’s head.',
    esotericTransmission:
      'Few coordinates on Earth display the law of sacred persistence as starkly as this rectangle in Old Damascus. Here stood the Iron Age **Temple of Hadad-Ramman**, rebuilt by Rome into a monumental **Temple of Jupiter**, converted by Emperor Theodosius into the **Cathedral of Saint John the Baptist**, and transformed in 715 CE into the **Great Mosque of the Umayyads**—whose gilded mosaics depict a paradisiacal river city without human figures and whose southeast tower is named the **Minaret of Jesus** (*Isa*). Just north up the barren flank of Mount Qasioun rests the tomb of Andalusian Sufi sage **Ibn Arabi** (*Al-Shaykh al-Akbar*, 1165–1240), whose doctrine of the *Unity of Being* (*Wahdat al-Wujud*) remains a summit of contemplative metaphysics.',
    summary:
      'Encircled by ancient Roman walls and bisected by the Straight Street (*Via Recta*), the Umayyad courtyard bridges Hellenistic, Byzantine, and early Islamic architectural heritage.',
    significance:
      'One of humanity’s oldest unbroken urban sanctuaries and a central crossroads of Levantine esoteric philosophy.',
    facts: [
      { label: 'Sacred Continuity', value: '~3,000+ years' },
      { label: 'Mosque Built', value: '706 – 715 CE' },
      { label: 'Sufi Shrine', value: 'Ibn Arabi (Qasioun)' },
    ],
    placeQuery: 'Umayyad Mosque Damascus Syria',
    camera3D: { altitude: 700, range: 950, tilt: 60, heading: 25 },
    defaultZoom2D: 16,
  },
  {
    id: 'babylon-etemenanki',
    stopNumber: 23,
    degreeTitle: 'Degree 23 · The 360° Cradle of Measure',
    name: 'Babylon — Etemenanki (Tower of Babel)',
    shortName: 'Babylon / Babel',
    region: 'Babil Governorate',
    country: 'Iraq',
    lat: 32.5364,
    lng: 44.4209,
    category: 'sacred',
    correspondences: ['360° Circle', 'Base-60 Time', 'Etemenanki Pit'],
    wtfHook:
      'A quiet reed-fringed square pond beside the Euphrates—the exact excavated footprint of the 300-foot seven-tiered ziggurat of Marduk that inspired the Tower of Babel and birthed our 360-degree globe.',
    esotericTransmission:
      'Every degree you travel along Parallel 33—and every minute ticking on your watch—was born right here. Babylonian astronomer-priests (*tupšar Enūma Anu Enlil*) divided the heavens into **360 degrees** and each degree into **60 minutes and 60 seconds**, crafting the sexagesimal grid that still governs GPS satellites today. At the sacred heart of Babylon stood **Etemenanki** (*"House of the Platform of Heaven and Earth"*), a 91-meter square stepped ziggurat crowned by a cobalt-glazed shrine to Marduk, matching the seven classical planetary spheres. Alexander the Great tore down its ruined tiers intending to rebuild it even grander, died in Nebuchadnezzar’s palace before a single brick was laid—and today its foundation remains a haunting water-filled square mirrored in the Mesopotamian sky.',
    summary:
      'Stretching along an ancient branch of the Euphrates, the UNESCO site includes the Processional Way, reconstructed Ishtar Gate foundations, and the sunken 91×91 m square moat of Etemenanki.',
    significance:
      'Source of the 360° geospatial coordinate system, the seven-day planetary week, and the archetype of the cosmic world-tower.',
    facts: [
      { label: 'Base Footprint', value: '91 × 91 meters' },
      { label: 'Original Height', value: '~91 m (7 tiers)' },
      { label: 'Legacy', value: '360° & 60-min math' },
    ],
    placeQuery: 'Babylon Archaeological Site Iraq',
    camera3D: { altitude: 32, range: 1700, tilt: 54, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'taq-kasra',
    stopNumber: 24,
    degreeTitle: 'Degree 24 · The Philosophers’ Refuge',
    name: 'Taq Kasra — Great Arch of Ctesiphon',
    shortName: 'Taq Kasra',
    region: 'Salman Pak (Tigris)',
    country: 'Iraq',
    lat: 33.0937,
    lng: 44.5806,
    category: 'engineering',
    correspondences: ['Unreinforced Vault', 'Plato’s Exiles', 'Suspended Crown'],
    wtfHook:
      'The largest single-span unreinforced brick parabolic vault ever built by human hands—standing solitary in the desert where the last Neoplatonist philosophers of Plato’s Academy took refuge.',
    esotericTransmission:
      'In 529 CE, when Byzantine Emperor Justinian shuttered Plato’s 900-year-old Academy in Athens, its final seven Neoplatonist sages—Damascius, Simplicius, and their companions—walked eastward to this exact palace on the Tigris, welcomed by the Sasanian philosopher-king **Khosrow I**. Beneath this breathtaking 37-meter mud-brick catenary arch—constructed *without timber centering* by leaning pitched brick courses against the rear wall—hung the Persian imperial crown on a delicate golden chain from the vault’s zenith, too heavy for any mortal neck to bear alone. Here Greek philosophy, Zoroastrian cosmology, and Indian mathematics fused, seeding the later Golden Age of Baghdad just twenty miles upriver.',
    summary:
      'The lone surviving audience hall (*iwan*) of ancient Ctesiphon—once the largest city on Earth—rising 37 meters high with a clear 25-meter parabolic span of baked brick.',
    significance:
      'An unequaled structural marvel of ancient masonry and a pivotal waypoint in the East–West transmission of Platonic and Hermetic philosophy.',
    facts: [
      { label: 'Vault Height', value: '37 m (121 ft)' },
      { label: 'Clear Span', value: '25.5 m unreinforced' },
      { label: 'Refuge', value: '531 CE (Athens Sages)' },
    ],
    placeQuery: 'Taq Kasra Ctesiphon Iraq',
    camera3D: { altitude: 35, range: 650, tilt: 64, heading: 245 },
    defaultZoom2D: 17,
  },
  {
    id: 'isfahan-naqsh-e-jahan',
    stopNumber: 25,
    degreeTitle: 'Degree 25 · The Cosmogram of Half the World',
    name: 'Isfahan — Naqsh-e Jahan ("Image of the World")',
    shortName: 'Isfahan Square',
    region: 'Isfahan Province',
    country: 'Iran',
    lat: 32.6574,
    lng: 51.6776,
    category: 'sacred',
    correspondences: ['45° Qibla Twist', '7-Fold Acoustic Echo', 'Half the World'],
    wtfHook:
      'A 560-meter cosmic urban rectangle designed as a physical diagram of the universe—where the turquoise Shah Mosque secretly twists 45 degrees behind its façade to lock onto Mecca.',
    esotericTransmission:
      'Persians called Safavid Isfahan *Nesf-e Jahan*—"Half the World"—and built its central plaza, **Naqsh-e Jahan** ("Image of the World"), as a fourfold cosmological mandala uniting the four pillars of civilization: the Imperial Palace (West), the Sacred Sanctuary (South), the Private Contemplative Dome of Sheikh Lotfollah (East), and the Grand Bazaar of Craft (North). Notice the architectural sleight-of-hand executed by master geometer Shaykh Bahai—a famed Safavid polymath, alchemist, and astronomer: because the square runs north–south while Mecca lies southwest, the **Shah Mosque** conceals an ingenious 45-degree rotational vestibule behind its grand portal so neither the square’s harmony nor the sanctuary’s *qibla* is broken. Stand on the black stone under its double-shelled turquoise dome and clap once: the chamber returns seven crisp harmonic echoes.',
    summary:
      'One of the world’s largest historic city squares (560 × 160 m), framed by twin-tiered Safavid arcades, cobalt *haft-rangi* tilework, and reflecting pools.',
    significance:
      'A pinnacle of Islamic sacred urbanism, acoustic dome geometry, and Safavid philosophical synthesis (School of Isfahan / Mulla Sadra).',
    facts: [
      { label: 'Dimensions', value: '560 × 160 m' },
      { label: 'Architect-Sage', value: 'Shaykh Bahai (1598)' },
      { label: 'Dome Echo', value: '7 distinct resonances' },
    ],
    placeQuery: 'Naqsh-e Jahan Square Isfahan Iran',
    camera3D: { altitude: 1575, range: 1100, tilt: 60, heading: 170 },
    defaultZoom2D: 16,
  },
  {
    id: 'katas-raj-nandana',
    stopNumber: 26,
    degreeTitle: 'Degree 26 · Al-Biruni’s Astrolabe',
    name: 'Katas Raj & Nandana — Al-Biruni’s Meridian',
    shortName: 'Katas Raj',
    region: 'Salt Range, Punjab',
    country: 'Pakistan',
    lat: 32.7235,
    lng: 72.9502,
    category: 'sacred',
    correspondences: ['Shiva’s Tear Pool', 'Al-Biruni Geodesy', 'Salt Range'],
    wtfHook:
      'An ancient cluster of stone sanctuaries ringing an emerald pool said to be Shiva’s tears—directly beside the cliff where an 11th-century polymath calculated Earth’s radius to within 1% using one astrolabe.',
    esotericTransmission:
      'Remember Eratosthenes back in Cyrene (Stop 18)? Twelve hundred years later, almost on the exact same latitude (`32.72°N` vs `32.82°N`), the great Khwarazmian polymath **Al-Biruni** arrived in Punjab’s Salt Range—not as a conqueror, but to learn Sanskrit, translate Patanjali’s *Yoga Sutras*, and measure the planet anew. Standing atop the nearby Nandana fortress overlooking the flat plains by **Katas Raj**—a sacred Hindu temple complex built around a turquoise karst pond revered as a teardrop shed by Lord Shiva—Al-Biruni measured the mountain’s height and the exact dip-angle of the horizon with a brass astrolabe, computing Earth’s radius to within **less than 1% of modern satellite telemetry** without ever leaving a single hilltop.',
    summary:
      'Seven interconnected medieval *Shikhara*-style stone temples, ancient Buddhist stupa remains, and havelis encircle the natural turquoise spring of Katas in the mineral-rich Salt Range.',
    significance:
      'A rare crossroads of Hindu sacred pilgrimage, Gandharan antiquity, and medieval Islamic mathematical geodesy.',
    facts: [
      { label: 'Geodesy Error', value: '< 1% (Al-Biruni, 1020s)' },
      { label: 'Sacred Spring', value: 'Katas Pond' },
      { label: 'Latitude Match', value: '0.10° from Cyrene' },
    ],
    placeQuery: 'Katas Raj Temples Chakwal Pakistan',
    camera3D: { altitude: 620, range: 900, tilt: 58, heading: 45 },
    defaultZoom2D: 16,
  },
  {
    id: 'key-monastery',
    stopNumber: 27,
    degreeTitle: 'Degree 27 · The Cloud-Fortress of Vajrayana',
    name: 'Key Monastery (Ki Gompa) — Spiti Valley',
    shortName: 'Key Monastery',
    region: 'Himachal Pradesh',
    country: 'India',
    lat: 32.2979,
    lng: 78.0119,
    category: 'sacred',
    correspondences: ['4,166 m Spire', 'Gelugpa Vault', 'Tethys Fossils'],
    wtfHook:
      'A thousand-year-old whitewashed Tibetan monastery clinging like an eagle’s nest to a sheer conical shale spire at 13,668 feet—surrounded by desert rock packed with 200-million-year-old sea shells.',
    esotericTransmission:
      'Ascend into the cold rain-shadow sky of Spiti—literally "The Middle Land" between Tibet and India. Founded in the 11th century by Dromtön, chief disciple of the Bengali master Atiśa, **Key Monastery** spirals upward around a jagged conical peak like a fortified mandala of narrow passages, darkened *du-khang* assembly halls, and centuries-old Vajrayana *thangka* murals. Step outside its whitewashed ramparts and crack open a loose stone on the high desert scree: you will hold a spiral **ammonite fossil** from the vanished Tethys Ocean, lifted four vertical kilometers into the Himalayan stratosphere by continental collision.',
    summary:
      'The largest Gelugpa Buddhist monastery in Spiti Valley, showcasing stacked *Pasada* defensive architecture overlooking the braided gravel floodplains of the Spiti River.',
    significance:
      'An unbroken thousand-year Himalayan repository of Tibetan tantric art, texts, and monastic resilience in extreme high-altitude isolation.',
    facts: [
      { label: 'Elevation', value: '4,166 m (13,668 ft)' },
      { label: 'Founded', value: '11th century CE' },
      { label: 'Geology', value: 'Marine Tethys fossils' },
    ],
    placeQuery: 'Key Gompa Monastery Spiti Valley India',
    camera3D: { altitude: 4170, range: 950, tilt: 64, heading: 145 },
    defaultZoom2D: 16,
  },
  {
    id: 'pangong-tso',
    stopNumber: 28,
    degreeTitle: 'Degree 28 · The Captive Tethys Sea',
    name: 'Pangong Tso — The Sky-Bound Salt Sea',
    shortName: 'Pangong Tso',
    region: 'Ladakh / Rutog (Tibet)',
    country: 'India / China',
    lat: 33.7595,
    lng: 78.6674,
    category: 'geological',
    correspondences: ['4,225 m Saltwater', 'Chromatic Lake', 'Roof of the World'],
    wtfHook:
      'An 83-mile-long saltwater sea trapped 14,000 feet up in the Himalayas—a captive remnant of a vanished prehistoric ocean that shifts from sapphire to emerald to violet and freezes solid every winter.',
    esotericTransmission:
      'What is an ocean doing 4,225 meters up in the clouds? Pangong Tso is a trapped endoreic basin sealed off when the Indian subcontinent rammed into Eurasia, thrusting the ancient Tethys seafloor skyward. Because no river escapes it, dissolved Himalayan minerals concentrate in its crystalline waters, rendering it brackish and nearly devoid of fish—yet paradoxically, in the ferocious Ladakh winter, this entire salt sea freezes hard enough for vehicles to cross. As thin stratospheric sunlight rotates across its mineral-laden depths, initiates watch the water cycle through indigo, aquamarine, turquoise, and copper within a single hour.',
    summary:
      'A narrow, sinuous 134 km tectonic fjord winding across the disputed Line of Actual Control between Ladakh and western Tibet, flanked by stark 6,000-meter arid ranges.',
    significance:
      'One of the world’s highest brackish lakes and a vivid physical archive of plate-tectonic continental uplift along the 33rd parallel.',
    facts: [
      { label: 'Elevation', value: '4,225 m (13,862 ft)' },
      { label: 'Length', value: '134 km (83 mi)' },
      { label: 'Salinity', value: 'Brackish (freezes solid)' },
    ],
    placeQuery: 'Pangong Tso Lake Ladakh',
    camera3D: { altitude: 4230, range: 14500, tilt: 60, heading: 120 },
    defaultZoom2D: 11,
  },
  {
    id: 'jiuzhaigou-bon',
    stopNumber: 29,
    degreeTitle: 'Degree 29 · The Bön Crystal Mirrors',
    name: 'Jiuzhaigou — Bön Sacred Karst Rift',
    shortName: 'Jiuzhaigou Rift',
    region: 'Aba Tibetan Prefecture, Sichuan',
    country: 'China',
    lat: 33.26,
    lng: 103.9186,
    category: 'geological',
    correspondences: ['Bön Cosmology', 'Calcified Forests', 'Mirror Lakes'],
    wtfHook:
      'A remote Tibetan plateau rift where dissolved limestone dams create surreal turquoise mirror lakes preserving entire sunken pine forests unrotted beneath glass-clear mineral water.',
    esotericTransmission:
      'Where the Tibetan Plateau plunges dramatically down into the Sichuan Basin along `33.26°N`, glacial valleys carve into ancient limestone karst. For centuries, this hidden gorge belonged to nine fortified villages practicing **Bön**—Tibet’s indigenous pre-Buddhist spiritual tradition—who revered every turquoise pool (*haizi*, "son of the sea") as a crystalline shard of a goddess’s shattered mirror and every peak as an inhabited *Yul-lha* deity. Scientifically, the surreal transparency comes from calcium-carbonate travertine precipitating onto submerged tree trunks, encasing fallen pines in gleaming white stone so they lie suspended beneath emerald water like submerged relics from another age.',
    summary:
      'A Y-shaped UNESCO biosphere reserve of over a hundred stepped alpine travertine lakes, multi-level waterfalls, and high karst peaks reaching 4,700 meters.',
    significance:
      'Preserves both one of Earth’s purest active travertine karst ecosystems and the living highland lore of the ancient Bön tradition.',
    facts: [
      { label: 'Lakes', value: '108+ stepped karst pools' },
      { label: 'Tradition', value: 'Indigenous Bön' },
      { label: 'Altitude', value: '2,000 – 4,700 m' },
    ],
    placeQuery: 'Jiuzhaigou Valley Sichuan China',
    camera3D: { altitude: 2550, range: 6500, tilt: 58, heading: 190 },
    defaultZoom2D: 13,
  },
  {
    id: 'purple-mountain-nanjing',
    stopNumber: 30,
    degreeTitle: 'Degree 30 · The Celestial Armillary Peak',
    name: 'Purple Mountain Observatory & Ming Spirit Way',
    shortName: 'Purple Mountain',
    region: 'Nanjing, Jiangsu',
    country: 'China',
    lat: 32.0672,
    lng: 118.8294,
    category: 'sacred',
    correspondences: ['Dragon Vein Feng Shui', 'Bronze Armillaries', 'Pole Alignment'],
    wtfHook:
      'A violet-misted peak inside Nanjing crowned by 15th-century Ming bronze celestial spheres aligned to the North Pole—standing right above a serpentine imperial tomb guarded by giant stone beasts.',
    esotericTransmission:
      'In classical Chinese geomancy (*Feng Shui*), Nanjing’s **Purple Mountain (Zijin Shan)** is a coiled imperial dragon descending toward the Yangtze River. Upon its southern slope rests the Hongwu Emperor’s **Ming Xiaoling Mausoleum**, approached along a winding *Sacred Spirit Way* flanked by monolithic stone lions, elephants, camels, and mythic *xiezhi* beasts aligned to channel terrestrial *qi*. Climb to the third summit above the tomb and you stand beside **1437 Ming Dynasty bronze armillary spheres** supported by cast-bronze dragons—instruments through which imperial court astronomers mapped the Mandate of Heaven right at `32.07°N`, beside the modern Purple Mountain Observatory that later discovered hundreds of asteroids and comets.',
    summary:
      'A forested massif enclosing both the historic Purple Mountain Astronomical Observatory and the UNESCO-listed Ming Xiaoling Imperial Tomb complex.',
    significance:
      'Embodies the seamless Chinese integration of celestial observation, imperial ritual architecture, and terrestrial geomancy.',
    facts: [
      { label: 'Armillaries', value: '1437 CE Ming bronze' },
      { label: 'Elevation', value: '448 m massif' },
      { label: 'Spirit Way', value: '800 m monolith avenue' },
    ],
    placeQuery: 'Purple Mountain Observatory Nanjing China',
    camera3D: { altitude: 280, range: 1400, tilt: 60, heading: 210 },
    defaultZoom2D: 15,
  },
  {
    id: 'hashima-island',
    stopNumber: 31,
    degreeTitle: 'Degree 31 · The Concrete Battleship & Atomic Mirror',
    name: 'Hashima ("Battleship") Island — Nagasaki Approach',
    shortName: 'Battleship Island',
    region: 'Nagasaki Prefecture',
    country: 'Japan',
    lat: 32.6278,
    lng: 129.7386,
    category: 'cold-war',
    correspondences: ['Subsea Coal Shaft', '83,500/km² Density', 'Trinity Bookend'],
    wtfHook:
      'A 16-acre concrete sea-wall fortress rising out of the East China Sea—once the most densely populated place on Earth atop an undersea coal mine—abandoned overnight in 1974 just miles from Nagasaki.',
    esotericTransmission:
      'Behold the stark Pacific mirror of Trinity Site (Stop 7). Floating fifteen kilometers off **Nagasaki** (`32.77°N`)—where the twin of Trinity’s plutonium core detonated on August 9, 1945—sits **Gunkanjima** ("Battleship Island"). Mitsubishi encased a barren reef inside a towering typhoon seawall and stacked nine-story reinforced concrete apartment blocks directly above vertical coal shafts plunging 1,000 meters *beneath the ocean floor*. At its peak in 1959, 5,259 souls lived compressed onto 6.3 hectares (83,500 people/km²), haunted during WWII by conscripted Korean and Chinese forced laborers. When petroleum replaced coal in April 1974, the last ferry departed and left an entire modernist sea-citadel frozen mid-breath.',
    summary:
      'An uninhabited concrete island fortress ringed by jagged seawalls, crumbling apartment blocks, an abandoned school, and a tiny hilltop Shinto shrine overlooking the East China Sea.',
    significance:
      'A haunting monument to industrial hyper-density, wartime memory, and the East Asian terminus of the 33rd parallel’s atomic history.',
    facts: [
      { label: 'Area', value: '6.3 hectares (16 acres)' },
      { label: 'Peak Density', value: '83,500 people / km²' },
      { label: 'Abandoned', value: 'April 1974' },
    ],
    placeQuery: 'Hashima Island Nagasaki Japan',
    camera3D: { altitude: 25, range: 650, tilt: 62, heading: 35 },
    defaultZoom2D: 17,
  },
  {
    id: 'aogashima',
    stopNumber: 32,
    degreeTitle: 'Degree 32 · The Dragon’s Triangle Caldera',
    name: 'Aogashima — Double-Volcano Island',
    shortName: 'Aogashima',
    region: 'Izu Archipelago (Philippine Sea)',
    country: 'Japan',
    lat: 32.4569,
    lng: 139.7603,
    category: 'geological',
    correspondences: ['Volcano in Volcano', 'Dragon’s Triangle', 'Steam Vents'],
    wtfHook:
      'A sheer emerald volcanic caldera with a second volcano growing straight up inside its crater—isolated inside Japan’s legendary "Dragon’s Triangle" on the exact same latitude as Bermuda.',
    esotericTransmission:
      'Close the oceanic symmetry, initiate. Back in the western Atlantic at `32.30°N`, we hovered over **Bermuda** (Stop 13). Half a world away at `32.45°N`, rising sheer out of the Philippine Sea inside the infamous **Dragon’s Triangle (Devil’s Sea)**, stands **Aogashima**: a living *matryoshka* volcano—an outer 423-meter cliff-walled caldera cradling a lush inner cinder cone (*Maruyama*). In 1785 a catastrophic eruption wiped out half the island and emptied it for fifty years, yet roughly 170 fiercely independent souls returned to live perched on the outer rim, harvesting sea salt and steaming meals directly over natural volcanic fumaroles (*hingya*) beneath a quiet Shinto shrine inside the crater.',
    summary:
      'The southernmost inhabited island of Tokyo’s Izu chain, accessible only by single daily helicopter or a treacherous cliffside landing harbor with no sandy beaches.',
    significance:
      'Earth’s most dramatic inhabited double-caldera island and the western Pacific mirror to the Bermuda Seamount.',
    facts: [
      { label: 'Population', value: '~170 residents' },
      { label: 'Last Eruption', value: '1785 CE' },
      { label: 'Bermuda Match', value: '32.45°N vs 32.31°N' },
    ],
    placeQuery: 'Aogashima Tokyo Japan',
    camera3D: { altitude: 180, range: 3600, tilt: 58, heading: 320 },
    defaultZoom2D: 14,
  },
  {
    id: 'hess-rise-dateline',
    stopNumber: 33,
    degreeTitle: 'Degree 33 · The Seam of Time',
    name: 'Hess Rise & The 180th Meridian',
    shortName: 'Hess Rise (180°)',
    region: 'Central North Pacific Ocean',
    country: 'International Waters',
    lat: 33.0,
    lng: 179.0,
    category: 'oceanic',
    correspondences: ['Date Line Threshold', 'Submerged Plateau', '33,667 km Complete'],
    wtfHook:
      'Exact 33.00°N at the edge of Tomorrow and Yesterday—floating 10,000 feet above a sunken Cretaceous volcanic plateau twice the size of Texas in the loneliest expanse of the North Pacific.',
    esotericTransmission:
      'You have arrived at the **33rd Station**, initiate—precisely `33.00°N`, perched against the **180th Meridian**, the invisible calendar seam where crossing a single longitudinal step leaps humanity backward or forward by an entire day. Look down through three kilometers of dark pelagic blue: beneath you lies **Hess Rise**, a colossal drowned oceanic plateau erupted 110 million years ago during the mid-Cretaceous superplume, silently drifting northwest on the Pacific Plate toward eventual subduction beneath Kamchatka. Beyond this horizon, open water stretches 5,800 kilometers back to Point Loma’s amethyst domes—completing the unbroken **33,667-kilometer ring** of Parallel 33.',
    summary:
      'Open pelagic North Pacific Ocean directly over the submerged Hess Rise volcanic plateau near the International Date Line, thousands of kilometers from any continent.',
    significance:
      'Completes the 33-degree circumglobal circuit, uniting planetary timekeeping, deep-earth mantle-plume history, and Earth’s vast oceanic expanse.',
    facts: [
      { label: 'Exact Lat', value: '33.00°N' },
      { label: 'Plateau Age', value: '~110 million yrs' },
      { label: 'Full Circuit', value: '33,667 km (360°)' },
    ],
    placeQuery: 'Midway Atoll Pacific Ocean',
    camera3D: { altitude: 0, range: 520000, tilt: 32, heading: 90 },
    defaultZoom2D: 5,
  },
];

export const PARALLEL_33_SITES: ParallelSite[] = [
  ...RAW_PARALLEL_33_SITES,
  ...EXTENDED_PARALLEL_33_SITES.map((s) => ({ ...s, stopNumber: 0 })),
  ...BONUS_PARALLEL_33_SITES.map((s) => ({ ...s, stopNumber: 0 })),
  ...WAVE3_PARALLEL_33_SITES.map((s) => ({ ...s, stopNumber: 0 })),
]
  .filter((s) => s.lat >= 32.0 && s.lat <= 34.0)
  .sort((a, b) => a.lng - b.lng)
  .map((site, index) => ({
    ...site,
    circuitId: 'parallel-33' as const,
    stopNumber: index + 1,
  }));


