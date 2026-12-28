import { AtlasSite, CircuitArc } from '../types/atlas';

/**
 * Wave 3 Global Expansion — Part 2:
 * +12 Global Star Forts (→ 38 total)
 * +12 Dragon Lines & Currents (→ 38 total)
 * +12 Occult & Magick Sanctuaries (→ 36 total)
 * Plus new cross-continental geodesic arcs.
 */

export const WAVE3_STAR_FORT_SITES: AtlasSite[] = [
  {
    id: 'sf-brielle-nl',
    circuitId: 'star-forts',
    stopNumber: 27,
    degreeTitle: 'Bastion 27 · The Nine-Bastion Water Star',
    name: 'Brielle (Den Briel) — Nine-Pointed Moat Star',
    shortName: 'Brielle Star',
    region: 'South Holland',
    country: 'Netherlands',
    lat: 51.9019,
    lng: 4.1622,
    category: 'star-fort',
    correspondences: ['9 Sharp Bastions', '17th-c. Water Moat', 'Sea-Beggars Birthplace'],
    wtfHook:
      'Nine crisp triangular emerald earth-bastions and five detached island ravelins floating inside a glassy canal ring—preserved practically untouched since the 1600s.',
    esotericTransmission:
      'Alongside Naarden, Bourtange, and Willemstad, **Brielle** forms one of the world’s densest living clusters of geometric water-stars. Nine sharp earthen bastions wrap completely around its historic harbor and brick alleys, separated by mirror-still moats engineered to create standing acoustic and hydraulic symmetry across the Meuse estuary.',
    summary:
      'Immaculately preserved 17th-century nine-bastion Dutch star city surrounded by wide reflective moats and parkland ramparts.',
    significance:
      'Demonstrates the extraordinary density of geometric star cities clustered across the Dutch river deltas.',
    facts: [
      { label: 'Bastions', value: '9 points + 5 ravelins' },
      { label: 'Fortified', value: '1610 – 1713 CE' },
      { label: 'Moat', value: 'Continuous tidal ring' },
    ],
    placeQuery: 'Brielle Vesting South Holland Netherlands',
    camera3D: { altitude: 25, range: 1600, tilt: 54, heading: 20 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-heusden-nl',
    circuitId: 'star-forts',
    stopNumber: 28,
    degreeTitle: 'Bastion 28 · The Restored Map Star',
    name: 'Heusden — Reconstructed 1649 Star City',
    shortName: 'Heusden Star',
    region: 'North Brabant',
    country: 'Netherlands',
    lat: 51.7336,
    lng: 5.1378,
    category: 'star-fort',
    correspondences: ['Blaeu 1649 Blueprint', '3 Rampart Windmills', 'Precision Water-Star'],
    wtfHook:
      'An entire star-fortified town meticulously restored straight from Joan Blaeu’s famous 1649 copperplate engraving—complete with pointed earth bastions, concentric moats, and three wooden windmills spinning on its star tips.',
    esotericTransmission:
      'Nestled along the Bergsche Maas river, **Heusden** underwent a forty-year architectural resurrection guided directly by Joan Blaeu’s 1649 celestial-and-terrestrial atlas. Its sharp star-tips, concentric canal rings, and perched timber windmills illustrate the unmistakable harmonic kinship between hydraulic engineering, acoustic resonance, and classical European sacred-geometric town planning.',
    summary:
      'Picture-perfect restored Dutch fortified star town ringed by crisp moats, wooden drawbridges, and bastion-top windmills.',
    significance:
      'A textbook living specimen of 17th-century polygonal bastion-and-canal geometry.',
    facts: [
      { label: 'Blueprint', value: 'Joan Blaeu Map (1649)' },
      { label: 'Landmarks', value: '3 rampart windmills' },
      { label: 'River', value: 'Bergsche Maas' },
    ],
    placeQuery: 'Heusden Vesting North Brabant Netherlands',
    camera3D: { altitude: 25, range: 1500, tilt: 54, heading: 340 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-karlovac-croatia',
    circuitId: 'star-forts',
    stopNumber: 29,
    degreeTitle: 'Bastion 29 · The Six-Pointed Ideal Star',
    name: 'Karlovac — Zvijezda Six-Pointed Renaissance Star',
    shortName: 'Karlovac Star',
    region: 'Four-Rivers Confluence',
    country: 'Croatia',
    lat: 45.4929,
    lng: 15.5553,
    category: 'star-fort',
    correspondences: ['6-Point Hexagram Star', 'July 13, 1579 Exact', 'Four-River Vortex'],
    wtfHook:
      'Laid out on July 13, 1579 directly where four rivers converge, its entire historic city center—called *Zvijezda* ("The Star")—forms an immaculate six-pointed Renaissance hexagram filled with a razor-straight geometric grid.',
    esotericTransmission:
      'Conceived purely from Renaissance ideal-city geometry just fourteen years before Palmanova, **Karlovac’s Zvijezda** inscribes a crisp **six-pointed star (Hexagram)** directly onto the flat four-river plain where the Kupa, Korana, Mrežnica, and Dobra rivers intertwine. Even four and a half centuries later, its green trench parks trace the six star points cleanly around a central baroque square from orbital view.',
    summary:
      'Historic six-pointed star-shaped Renaissance urban core framed by tree-lined star trenches in central Croatia.',
    significance:
      'Bridges Italy’s nine-pointed Palmanova straight into the Central European Danube bastion chain.',
    facts: [
      { label: 'Founded', value: 'July 13, 1579' },
      { label: 'Geometry', value: '6-point hexagram star' },
      { label: 'Local Name', value: 'Zvijezda ("The Star")' },
    ],
    placeQuery: 'Karlovac Zvijezda Star Fortress Croatia',
    camera3D: { altitude: 130, range: 1350, tilt: 52, heading: 0 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-komarno-slovakia',
    circuitId: 'star-forts',
    stopNumber: 30,
    degreeTitle: 'Bastion 30 · The Unconquered Danube Star',
    name: 'Komárno Fortress — Danube–Váh Confluence Star',
    shortName: 'Komárno Star',
    region: 'Danube–Váh Fork',
    country: 'Slovakia / Hungary',
    lat: 47.7564,
    lng: 18.1367,
    category: 'star-fort',
    correspondences: ['Unconquered Citadel', 'Pentagonal Core', 'Twin-Bank Star System'],
    wtfHook:
      'An immense interconnected network of jagged brick star-forts spanning BOTH banks of the mighty Danube where the Váh river merges—proudly boasting it was never once conquered in five centuries of sieges.',
    esotericTransmission:
      'Where the swift Váh pours into the Danube, engineers forged Central Europe’s mightiest riverine star system: the Old and New Fortresses of **Komárno** paired across the water with **Fort Monostor** and **Fort Csillag ("Star Fort")** in Komárom. Its nested brick bastions, casemates, and kilometer-long star ramparts harness the river fork’s natural telluric confluence like a twin-bank geometric capacitor.',
    summary:
      'Monumental Habsburg-era polygonal brick star fortress guarding the strategic confluence of the Danube and Váh rivers.',
    significance:
      'Anchors the Danube River star-fort highway connecting Vienna, Komárno, and Transylvania.',
    facts: [
      { label: 'Confluence', value: 'Danube & Váh Rivers' },
      { label: 'Sister Fort', value: 'Csillagerőd ("Star Fort")' },
      { label: 'Era', value: '1546 – 1877 expansion' },
    ],
    placeQuery: 'Komarno Fortress Slovakia',
    camera3D: { altitude: 120, range: 2100, tilt: 54, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-alba-iulia-romania',
    circuitId: 'star-forts',
    stopNumber: 31,
    degreeTitle: 'Bastion 31 · The Seven-Point Transylvanian Star',
    name: 'Alba Carolina Citadel — Seven-Point Vauban Star',
    shortName: 'Alba Carolina Star',
    region: 'Alba Iulia, Transylvania',
    country: 'Romania',
    lat: 46.0686,
    lng: 23.5711,
    category: 'star-fort',
    correspondences: ['7 Colossal Bastions', '12 km Star Walls', 'Built Atop Roman Apulum'],
    wtfHook:
      'A jaw-dropping 110-hectare seven-pointed red-brick star citadel in the heart of Transylvania—whose 12 kilometers of soaring Vauban ramparts enclose an entire Roman legionary fortress, a 1,000-year cathedral, and baroque triumphal gates.',
    esotericTransmission:
      'Rising atop the ancient Dacian and Roman citadel of **Apulum**, **Alba Carolina** (1715–1738) is Southeastern Europe’s grandest surviving Vauban star fortress. Seven towering arrow-headed bastions named for imperial patrons radiate symmetrically across 110 hectares, stitched together by twelve kilometers of geometric brick walls and sculpted baroque portals—turning the heart of Transylvania into an unforgettable overhead heptagram.',
    summary:
      'Superbly restored seven-pointed Habsburg star citadel enclosing medieval cathedrals, Roman ruins, and sweeping star-shaped promenades.',
    significance:
      'The monumental eastern anchor of Europe’s heptagonal star-citadel architecture.',
    facts: [
      { label: 'Geometry', value: '7-pointed 110 ha star' },
      { label: 'Wall Length', value: '12 km brick ramparts' },
      { label: 'Built', value: '1715 – 1738 CE' },
    ],
    placeQuery: 'Alba Carolina Citadel Alba Iulia Romania',
    camera3D: { altitude: 250, range: 1700, tilt: 54, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-kronborg-helsingor',
    circuitId: 'star-forts',
    stopNumber: 32,
    degreeTitle: 'Bastion 32 · Elsinore’s Sleeping-Hero Star',
    name: 'Kronborg Castle — Elsinore Star Peninsula',
    shortName: 'Kronborg / Elsinore',
    region: 'Helsingør, Øresund Strait',
    country: 'Denmark',
    lat: 56.039,
    lng: 12.6214,
    category: 'star-fort',
    correspondences: ['Shakespeare’s Elsinore', 'Holger Danske Crypt', 'Twin-Moated Crown'],
    wtfHook:
      'Immortalized by Shakespeare as Hamlet’s Elsinore, this copper-spired Renaissance palace sits locked inside a razor-sharp geometric double-moat star jutting into the narrow strait between Denmark and Sweden—hiding the stone statue of sleeping legend Holger the Dane in its vaulted casemates.',
    esotericTransmission:
      'Commanding the narrow four-kilometer throat of the Øresund Strait where every Baltic ship paid Sound Dues for centuries, **Kronborg** wraps a luminous sandstone royal palace inside formidable angular star-bastions, outer crownworks, and mirror-calm moats. Deep beneath the star ramparts inside damp subterranean casemates sits the colossal stone effigy of **Holger Danske**, whom Danish lore promises will awaken to life whenever the realm faces mortal peril.',
    summary:
      'UNESCO World Heritage Renaissance castle surrounded by sharply angled brick-and-earth star bastions jutting straight into the Øresund.',
    significance:
      'Pairs with nearby Copenhagen’s Kastellet to guard the maritime portal between the North and Baltic seas.',
    facts: [
      { label: 'Strait Width', value: '4 km to Sweden' },
      { label: 'Literary Fame', value: 'Hamlet’s Elsinore' },
      { label: 'Subterranean', value: 'Vaulted casemates' },
    ],
    placeQuery: 'Kronborg Castle Helsingor Denmark',
    camera3D: { altitude: 25, range: 950, tilt: 58, heading: 230 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-kastellet-copenhagen',
    circuitId: 'star-forts',
    stopNumber: 33,
    degreeTitle: 'Bastion 33 · The Immaculate Green Pentagram',
    name: 'Kastellet — Copenhagen Five-Point Star Citadel',
    shortName: 'Kastellet Pentagram',
    region: 'Østerbro, Copenhagen',
    country: 'Denmark',
    lat: 55.6914,
    lng: 12.5944,
    category: 'star-fort',
    correspondences: ['Pure 5-Point Star', 'Double Water Moat', '1664 Henrik Rüse'],
    wtfHook:
      'Viewed from orbit, Copenhagen’s Kastellet is one of the cleanest, most mathematically flawless five-pointed green pentagrams on planet Earth—floated inside a double zig-zag water moat right beside the Little Mermaid harbor.',
    esotericTransmission:
      'Engineered by Dutch master geometrician Henrik Rüse in 1662–1664, **Kastellet** ("The Citadel") forms a breathtakingly pure **pentagram** of five emerald rampart bastions—King’s, Queen’s, Earl’s, Princess’s, and Prince’s—completely encircled by a wide geometric star-moat and outer ravelins. Inside stand neat red-ochre barracks rows, an octagonal powder magazine, and a bright red wooden windmill perched atop King’s Bastion.',
    summary:
      'One of Northern Europe’s best-preserved five-pointed star fortresses, now serving as both active military headquarters and serene public rampart park.',
    significance:
      'A textbook aerial pentagram bastion anchoring the Scandinavian star-fort network.',
    facts: [
      { label: 'Geometry', value: 'Pure 5-point pentagram' },
      { label: 'Completed', value: 'Oct 28, 1664' },
      { label: 'Architect', value: 'Henrik Rüse' },
    ],
    placeQuery: 'Kastellet Copenhagen Denmark',
    camera3D: { altitude: 20, range: 1100, tilt: 54, heading: 0 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-fort-ticonderoga',
    circuitId: 'star-forts',
    stopNumber: 34,
    degreeTitle: 'Bastion 34 · The Key to a Continent',
    name: 'Fort Ticonderoga — Lake Champlain Stone Star',
    shortName: 'Fort Ticonderoga',
    region: 'Lake Champlain, New York',
    country: 'United States',
    lat: 43.8414,
    lng: -73.3878,
    category: 'star-fort',
    correspondences: ['Vauban Limestone Star', 'Iroquois "Two Waters"', '1755 Fort Carillon'],
    wtfHook:
      'A razor-angled French Vauban limestone star fort crowning the narrow rocky peninsula where Lake George pours into Lake Champlain—controlling the single inland water highway between New York and Montreal.',
    esotericTransmission:
      'Known in Mohawk as *Tekontaró:ken* ("at the junction of two waterways"), this limestone promontory was crowned in 1755 with **Fort Carillon (Ticonderoga)**—a classic four-bastion French star fortress complete with stone demi-lunes and glacis slopes straight out of Vauban’s European treatises. Captured at dawn by Ethan Allen’s Green Mountain Boys in 1775, its heavy cannons were dragged 300 miles through winter snow to liberate Boston.',
    summary:
      'Meticulously reconstructed 18th-century stone star fort overlooking the sapphire confluence of Lake Champlain and Lake George.',
    significance:
      'Links Quebec’s star citadel straight down the Hudson–Champlain valley toward New York’s Fort Wood.',
    facts: [
      { label: 'Built', value: '1755 – 1758 (French)' },
      { label: 'Design', value: '4-bastion Vauban star' },
      { label: 'Waterway', value: 'Lake Champlain Narrows' },
    ],
    placeQuery: 'Fort Ticonderoga New York',
    camera3D: { altitude: 55, range: 900, tilt: 56, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-fort-pulaski-savannah',
    circuitId: 'star-forts',
    stopNumber: 35,
    degreeTitle: 'Bastion 35 · The 25-Million-Brick Tidal Pentagon',
    name: 'Fort Pulaski — Cockspur Island Star Moat',
    shortName: 'Fort Pulaski',
    region: 'Savannah River Mouth, Georgia',
    country: 'United States',
    lat: 32.0272,
    lng: -80.8903,
    category: 'star-fort',
    correspondences: ['25 Million Bricks', '32.02°N Parallel 33 Edge', 'Tidal Alligator Moat'],
    wtfHook:
      'Constructed over 18 years atop 70-foot wooden pilings driven into marsh mud right on the 32.02°N southern border of Parallel 33—using 25 million bricks to raise a gleaming pentagonal bastion fortress encircled by a wide tidal moat.',
    esotericTransmission:
      'Guarding the Atlantic mouth of the Savannah River mere miles east of Oglethorpe’s 22 Kabbalistic squares—and sitting squarely inside the **32.02°N** rim of Parallel 33!—**Fort Pulaski** was engineered in part by a young Lieutenant Robert E. Lee. Its eleven-foot-thick masonry pentagon surrounded by a broad saltwater moat and detached triangular demilune seemed invincible until 1862, when experimental rifled Parrott cannons breached its corner wall from over a mile away, ending the four-century global era of brick star fortresses overnight.',
    summary:
      'National Monument preserving a dramatic five-sided brick bastion fortress surrounded by a wide tidal moat and marshland dikes.',
    significance:
      'Marks the exact historical hinge point where rifled artillery closed the classical masonry star-fort epoch right on 32.02°N.',
    facts: [
      { label: 'Bricks', value: '25 million hand-laid' },
      { label: 'Exact Lat', value: '32.027°N (Band 33)' },
      { label: 'Built', value: '1829 – 1847 CE' },
    ],
    placeQuery: 'Fort Pulaski National Monument Savannah Georgia',
    camera3D: { altitude: 15, range: 800, tilt: 58, heading: 290 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-cartagena-san-felipe',
    circuitId: 'star-forts',
    stopNumber: 36,
    degreeTitle: 'Bastion 36 · The Labyrinthine Caribbean Star',
    name: 'Castillo San Felipe de Barajas & Cartagena Bastions',
    shortName: 'Cartagena Star',
    region: 'Bolívar Coast, Caribbean',
    country: 'Colombia',
    lat: 10.4225,
    lng: -75.5392,
    category: 'star-fort',
    correspondences: ['Acoustic Whisper Tunnels', 'Triangular Hill Star', '11 km City Bastions'],
    wtfHook:
      'A colossal tiered coral-stone star fortress crowning San Lázaro Hill with a maze of underground acoustic tunnels engineered so a single guard’s footsteps echo clearly to defenders around blind corners.',
    esotericTransmission:
      'Built to shield the Spanish Main’s emerald and silver fleet, **Cartagena de Indias** combines eleven kilometers of zig-zag coral-stone sea bastions with the towering hillside **Castillo San Felipe de Barajas**. Beneath its jagged triangular batteries runs an ingenious subterranean gallery labyrinth engineered with curved acoustic vaults and self-destroying dead-ends so any intruder’s slightest whisper betrayed their exact position—anchoring the Caribbean star-fort corridor linking Fort Jefferson and Fort San Diego.',
    summary:
      'UNESCO World Heritage walled colonial port city and towering tiered hilltop stone fortress overlooking the Caribbean Sea.',
    significance:
      'The mightiest surviving Spanish-American geometric fortress complex in South America.',
    facts: [
      { label: 'Hill Citadel', value: '1536 – 1769 CE' },
      { label: 'Acoustics', value: 'Sound-amplifying tunnels' },
      { label: 'City Walls', value: '11 km star bastions' },
    ],
    placeQuery: 'Castillo de San Felipe de Barajas Cartagena Colombia',
    camera3D: { altitude: 55, range: 1100, tilt: 58, heading: 270 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-fort-aguada-goa',
    circuitId: 'star-forts',
    stopNumber: 37,
    degreeTitle: 'Bastion 37 · The Laterite Sea-Spring Star',
    name: 'Fort Aguada — Arabian Sea Laterite Bastion',
    shortName: 'Fort Aguada, Goa',
    region: 'Mandovi Estuary, Goa',
    country: 'India',
    lat: 15.4924,
    lng: 73.7736,
    category: 'star-fort',
    correspondences: ['10-Million-Liter Cistern', '1612 Laterite Star', 'Indian Ocean Chain'],
    wtfHook:
      'Carved from blood-red iron-rich laterite stone atop a coastal headland, this 1612 star bastion concealed a cavernous vaulted subterranean freshwater reservoir holding 2.3 million gallons right above the salt ocean surf.',
    esotericTransmission:
      'Linking South Africa’s pentagonal Castle of Good Hope directly across the Indian Ocean to Sri Lanka’s Galle Fort, **Fort Aguada** ("Watering Place") crowns the mouth of the Mandovi River in Goa. Its jagged iron-laterite bastions, dry moat, and vaulted 10-million-liter underground cistern—fed by a natural cliff freshwater spring—provided a geomantic maritime staging point along the 17th-century global ocean-fort ring.',
    summary:
      'Sweeping red-laterite Portuguese sea fortress and historic 1864 coastal lighthouse guarding the Arabian Sea headland of Goa.',
    significance:
      'Completes the Indian Ocean maritime star-bastion link between Cape Town, Goa, and Galle.',
    facts: [
      { label: 'Completed', value: '1612 CE (Laterite)' },
      { label: 'Cistern', value: '10 million liter vault' },
      { label: 'Chain', value: 'Cape Town → Goa → Galle' },
    ],
    placeQuery: 'Fort Aguada Sinquerim Goa India',
    camera3D: { altitude: 65, range: 1350, tilt: 58, heading: 240 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-fort-rotterdam-makassar',
    circuitId: 'star-forts',
    stopNumber: 38,
    degreeTitle: 'Bastion 38 · The Sea-Turtle Spice Star',
    name: 'Fort Rotterdam (Ujung Pandang) — Sea-Turtle Star',
    shortName: 'Fort Rotterdam',
    region: 'Makassar, South Sulawesi',
    country: 'Indonesia',
    lat: -5.1342,
    lng: 119.4053,
    category: 'star-fort',
    correspondences: ['Sea-Turtle Geometry', '1545 Gowa Origin', 'Wallace Line Port'],
    wtfHook:
      'Originally built in 1545 by the Kingdom of Gowa and reshaped into a razor-edged five-bastion stone fortress styled literally like a giant swimming sea turtle diving into the Makassar Strait—symbolizing mastery of both land and ocean.',
    esotericTransmission:
      'Sitting directly on the biogeographical **Wallace Line** in Sulawesi, **Fort Rotterdam** (*Benteng Jumpandang*) marries local Makassarese cosmological zoomorphism with Dutch bastion mathematics: its five projecting stone-and-clay bastions form the four flippers and head of a **Panynyua (Sea Turtle)** plunging westward into the strait—symbolizing an empire equally sovereign upon land and sea, completing our global star-fort chain across the Indonesian archipelago toward Manila and Goryōkaku.',
    summary:
      'Superbly preserved five-bastion sea-turtle-shaped stone fortress enclosing sixteen whitewashed 17th-century gabled pavilions on the Makassar waterfront.',
    significance:
      'Bridges the Indian Ocean star forts of Goa and Galle straight across Indonesia to Manila and northern Japan.',
    facts: [
      { label: 'Origin', value: '1545 (Gowa) / 1667 (VOC)' },
      { label: 'Form', value: '5-bastion Sea Turtle' },
      { label: 'Strait', value: 'Makassar Wallace Line' },
    ],
    placeQuery: 'Fort Rotterdam Makassar South Sulawesi Indonesia',
    camera3D: { altitude: 20, range: 800, tilt: 58, heading: 270 },
    defaultZoom2D: 17,
  },
];

export const WAVE3_STAR_FORT_ARCS: CircuitArc[] = [
  {
    id: 'sf-arc-danube-baltic-central',
    label: 'Brielle → Kastellet → Kronborg → Komárno → Alba Carolina → Karlovac Star Web',
    color: '#38bdf8cc',
    strokeColor2D: '#38bdf8',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 51.9019, lng: 4.1622 }, // Brielle
      { lat: 51.7336, lng: 5.1378 }, // Heusden
      { lat: 55.6914, lng: 12.5944 }, // Kastellet
      { lat: 56.039, lng: 12.6214 }, // Kronborg
      { lat: 47.7564, lng: 18.1367 }, // Komarno
      { lat: 46.0686, lng: 23.5711 }, // Alba Carolina
      { lat: 45.4929, lng: 15.5553 }, // Karlovac
    ],
  },
  {
    id: 'sf-arc-americas-indian-spice',
    label: 'Ticonderoga → Pulaski → Cartagena & Goa → Makassar Global Star Ring',
    color: '#e8b959cc',
    strokeColor2D: '#e8b959',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 43.8414, lng: -73.3878 }, // Ticonderoga
      { lat: 32.0272, lng: -80.8903 }, // Fort Pulaski
      { lat: 10.4225, lng: -75.5392 }, // Cartagena
    ],
  },
  {
    id: 'sf-arc-indian-ocean-spice-chain',
    label: 'Cape Town → Goa → Galle → Makassar → Manila Maritime Star Chain',
    color: '#5ec99acc',
    strokeColor2D: '#5ec99a',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: -33.9258, lng: 18.4278 }, // Castle of Good Hope
      { lat: 15.4924, lng: 73.7736 }, // Fort Aguada Goa
      { lat: 6.0267, lng: 80.217 }, // Galle Fort
      { lat: -5.1342, lng: 119.4053 }, // Fort Rotterdam Makassar
      { lat: 14.5896, lng: 120.9747 }, // Intramuros Manila
    ],
  },
];

export const WAVE3_DRAGON_LINE_SITES: AtlasSite[] = [
  {
    id: 'dr-mount-shasta-dragon',
    circuitId: 'dragon-lines',
    stopNumber: 27,
    degreeTitle: 'Vein 27 · The Pacific Ring Dragon Crown',
    name: 'Mount Shasta — Root Chakra & Lenticular Crown',
    shortName: 'Mount Shasta Vein',
    region: 'Cascade Volcanic Arc, California',
    country: 'United States',
    lat: 41.4092,
    lng: -122.1949,
    category: 'dragon',
    correspondences: ['Earth Root Chakra', 'Stacked Lenticular Clouds', 'Telos Subterranean'],
    wtfHook:
      'A solitary 14,179-foot snowbound volcanic colossus frequently crowned by eerie stacked saucer-like lenticular clouds—revered by indigenous tribes and global earth-grid cartographers as Earth’s Root Chakra and northern terminus of the Pacific Ring dragon spine.',
    esotericTransmission:
      'Towering alone above northern California’s volcanic highlands, **Mount Shasta** (*Úytaahkoo*—"White Mountain") serves in Robert Coon’s planetary-chakra cartography as the **Base / Root Chakra** anchoring the great Pacific Ring of Fire dragon current. Its sheer thermal and magnetic presence births colossal stationary lenticular cloud-halos hovering directly over the summit, while Winnemem Wintu elders and modern esotericists alike honor it as an active portal linking earthly volcanic currents to subterranean luminous realms (*Telos*).',
    summary:
      'Iconic 4,322-meter glaciated stratovolcano rising solo from the Cascade plain, surrounded by crystalline alpine springs and volcanic caves.',
    significance:
      'Anchors the western North American Ring-of-Fire telluric spine.',
    facts: [
      { label: 'Elevation', value: '4,322 m (14,179 ft)' },
      { label: 'Grid Role', value: 'Planetary Root Chakra' },
      { label: 'Sky Sign', value: 'Stacked lenticular halos' },
    ],
    placeQuery: 'Mount Shasta California',
    camera3D: { altitude: 4350, range: 16000, tilt: 56, heading: 35 },
    defaultZoom2D: 11,
  },
  {
    id: 'dr-effigy-mounds-iowa',
    circuitId: 'dragon-lines',
    stopNumber: 28,
    degreeTitle: 'Vein 28 · The Marching Bears & Sky-Birds',
    name: 'Effigy Mounds — Great Bear & Mississippi Bluffs',
    shortName: 'Effigy Mounds, IA',
    region: 'Driftless Area, Iowa',
    country: 'United States',
    lat: 43.0908,
    lng: -91.1864,
    category: 'dragon',
    correspondences: ['200+ Animal Mounds', '10 Marching Bears', 'Unglaciated Driftless'],
    wtfHook:
      'Over 200 monumental earthen bears, giant soaring thunderbirds, and sinuous water-panthers sculpted atop sheer 300-foot cliffs overlooking the Mississippi River—inside an eerie "Driftless" island that Ice Age glaciers mysteriously flowed right around without ever touching.',
    esotericTransmission:
      'Perched high along the untamed bluffs of the Upper Mississippi inside the **Driftless Area** (a primeval geological island completely bypassed by Pleistocene ice sheets), Woodland sacred builders shaped over two hundred monumental effigies—including the **Marching Bear Group** of ten giant sculpted bears and three wide-winged birds striding parallel to the great river current. Together with Cahokia downriver and Ohio’s Great Serpent Mound, they trace the living animal-spirit current of North America’s central watershed.',
    summary:
      'National Monument safeguarding over 200 sacred conical, linear, and animal-shaped earthen mounds along dramatic forested Mississippi River bluffs.',
    significance:
      'Extends the North American earth-effigy dragon axis northward up the Mississippi River.',
    facts: [
      { label: 'Mound Count', value: '200+ (31 effigy shapes)' },
      { label: 'Great Bear', value: '42 m long · 1 m high' },
      { label: 'Geology', value: 'Unglaciated Driftless Zone' },
    ],
    placeQuery: 'Effigy Mounds National Monument Harpers Ferry Iowa',
    camera3D: { altitude: 320, range: 2600, tilt: 54, heading: 120 },
    defaultZoom2D: 14,
  },
  {
    id: 'dr-palenque-pacal',
    circuitId: 'dragon-lines',
    stopNumber: 29,
    degreeTitle: 'Vein 29 · The World Tree & Emerald Sarcophagus',
    name: 'Palenque — Temple of the Inscriptions & Pacal’s Lid',
    shortName: 'Palenque',
    region: 'Chiapas Jungle Foothills',
    country: 'Mexico',
    lat: 17.4838,
    lng: -92.0461,
    category: 'dragon',
    correspondences: ['7-Ton Carved Lid', 'Cosmic World Tree', 'Subterranean Conduit'],
    wtfHook:
      'Deep beneath a nine-tiered jungle pyramid—connected to the summit temple by a mysterious hollow stone "psychoduct" speaking-tube—lay King K’inich Janaab’ Pakal beneath a 7-ton carved limestone slab depicting him ascending the cosmic World Tree amid celestial dragon jaws.',
    esotericTransmission:
      'Emerging from emerald misty Chiapas foothills beside sparkling waterfall streams channeled straight through vaulted stone aqueducts, **Palenque (Lakamha)** conceals the Mesoamerican hemisphere’s most celebrated royal crypt. In 1952, Alberto Ruz Lhuillier cleared a rubble-packed staircase descending straight into the bedrock heart of the **Temple of the Inscriptions**, revealing King **Pakal’s** jade-masked tomb capped by a breathtaking seven-ton relief showing the ruler poised between the **Double-Headed Serpent** and the **Cosmic Ceiba Axis**—linked to the sunlit temple above by a continuous stone snake-shaped conduit (*psychoduct*) carrying his spirit’s voice.',
    summary:
      'UNESCO World Heritage Classic Maya jungle citadel famed for its delicate stucco carvings, four-story astronomical tower, and subterranean royal crypt.',
    significance:
      'Bridges Teotihuacán and Tikal along the Mesoamerican Plumed Serpent and World Tree axis.',
    facts: [
      { label: 'Crypt Found', value: 'June 15, 1952 (Ruz)' },
      { label: 'Sarcophagus Lid', value: '7-ton carved monolith' },
      { label: 'Feature', value: 'Stone psychoduct channel' },
    ],
    placeQuery: 'Palenque Archaeological Zone Chiapas Mexico',
    camera3D: { altitude: 180, range: 1300, tilt: 58, heading: 180 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-copan-serpent-stairs',
    circuitId: 'dragon-lines',
    stopNumber: 30,
    degreeTitle: 'Vein 30 · The 2,200-Glyph Serpent Stairway',
    name: 'Copán — Hieroglyphic Stairway & Vision Serpents',
    shortName: 'Copán Serpents',
    region: 'Copán Valley',
    country: 'Honduras',
    lat: 14.84,
    lng: -89.14,
    category: 'dragon',
    correspondences: ['2,200 Carved Glyphs', 'Double-Headed Dragon', 'Macaw & Serpent Cult'],
    wtfHook:
      'The longest stone inscription in the ancient Americas—63 stone steps carved with over 2,200 intricate Maya glyphs flanked by writhing Vision Serpents and towering stelae of kings holding cosmic Double-Headed Dragon bars.',
    esotericTransmission:
      'Renowned as the "Athens of the Maya World," **Copán** elevated serpent-dragon sculpture to astonishing three-dimensional realism. Across its Great Plaza stand monumental monoliths where divine rulers cradle the **Ceremonial Double-Headed Serpent Bar**—from whose open jaws emerge ancestral sky-gods—while beneath the Acropolis archaeologists tunneled inside the pyramid to uncover the intact crimson-stuccoed **Rosalila Temple**, adorned with giant celestial bird-and-serpent masks still gleaming with original mineral paint.',
    summary:
      'UNESCO World Heritage Maya valley acropolis featuring the Hieroglyphic Stairway, sculpted ballcourt, and scarlet-macaw-filled forest plaza.',
    significance:
      'Marks the southeastern Mesoamerican dragon terminus pointing south toward the Andean spine.',
    facts: [
      { label: 'Stairway', value: '63 steps · 2,200 glyphs' },
      { label: 'Hidden Gem', value: 'Intact Rosalila Temple' },
      { label: 'Iconography', value: 'Ceremonial Dragon Bars' },
    ],
    placeQuery: 'Copan Ruins Archaeological Site Honduras',
    camera3D: { altitude: 630, range: 1200, tilt: 56, heading: 20 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-lake-titicaca-island-sun',
    circuitId: 'dragon-lines',
    stopNumber: 31,
    degreeTitle: 'Vein 31 · The Birthplace of the Solar Serpent',
    name: 'Isla del Sol — Sacred Rock of Lake Titicaca',
    shortName: 'Isla del Sol',
    region: 'Lake Titicaca, 3,812 m',
    country: 'Bolivia',
    lat: -16.0167,
    lng: -69.1778,
    category: 'dragon',
    correspondences: ['3,812 m Sacred Sea', 'Titikala Puma Rock', 'Viracocha Sun Birth'],
    wtfHook:
      'A roadless terraced island floating in the world’s highest navigable lake (12,500 feet)—where Andean cosmology says Creator Viracocha summoned the Sun, Moon, and the first Inca rulers directly out of a glowing sandstone cliff.',
    esotericTransmission:
      'Just across the glittering sapphire expanse of Lake Titicaca from Aramu Muru’s star-gate portal rises **Isla del Sol**, sacred hearth of Andean creation. At its northern spine looms **Titikala (Sacred Rock)**—shaped like a crouching puma beside the labyrinthine stone temple of **Chinkana**—where legends state the solar orb first rose into the sky after the primeval flood. Underwater archaeologists probing the neighboring submerged **Khoa Reef** have recovered gold-and-shell offerings resting beneath Titicaca’s icy waters, fueling enduring accounts of sunken pre-Inca temple terraces.',
    summary:
      'Terraced roadless sacred island in sapphire Lake Titicaca crowned by pre-Inca labyrinth ruins and snow-capped Cordillera Real panoramas.',
    significance:
      'Anchors the planetary Titicaca Solar-Serpent chakra alongside Aramu Muru and Tiwanaku.',
    facts: [
      { label: 'Elevation', value: '3,812 – 4,075 m' },
      { label: 'Sanctuary', value: 'Titikala & Chinkana Maze' },
      { label: 'Myth', value: 'Birthplace of Inti (Sun)' },
    ],
    placeQuery: 'Isla del Sol Lake Titicaca Bolivia',
    camera3D: { altitude: 3920, range: 8500, tilt: 54, heading: 320 },
    defaultZoom2D: 13,
  },
  {
    id: 'dr-st-michael-mount-dragon',
    circuitId: 'dragon-lines',
    stopNumber: 32,
    degreeTitle: 'Vein 32 · The Tidal Granite Dragon-Anchor',
    name: 'St. Michael’s Mount — Giant’s Heart & Tidal Causeway',
    shortName: 'St. Michael’s Mount',
    region: 'Mount’s Bay, Cornwall',
    country: 'United Kingdom',
    lat: 50.116,
    lng: -5.4777,
    category: 'dragon',
    correspondences: ['Tidal Granite Cone', 'Michael & Mary Currents', 'Sunken Lyonesse Forest'],
    wtfHook:
      'A fairy-tale granite island-pyramid connected to Cornwall only at low tide by an ancient cobbled causeway—where the intertwining male "Michael" and female "Mary" telluric dragon currents make landfall straight out of the Atlantic.',
    esotericTransmission:
      'Rising dramatically out of Mount’s Bay amid ancient submerged oak-stump forests of legendary **Lyonesse**, **St. Michael’s Mount** is the exact point where Britain’s twin serpentine earth currents—the **Michael (solar) and Mary (lunar) dragon lines** mapped by Hamish Miller and Paul Broadhurst—coil together from the Atlantic before winding 350 miles across Cornwall, Glastonbury Tor, and Avebury. Halfway up the granite cliff path sits a heart-shaped stone embedded in the cobbles marking the mythic buried heart of the island’s guardian giant.',
    summary:
      'Iconic tidal granite island crowned by a medieval abbey-castle and subtropical cliff gardens opposite Marazion.',
    significance:
      'Unites the trans-European St. Michael Axis with Britain’s twin intertwined Michael-and-Mary dragon currents.',
    facts: [
      { label: 'Causeway', value: 'Tidal granite cobbles' },
      { label: 'Currents', value: 'Michael & Mary Helix' },
      { label: 'Twin Isle', value: 'Mont-Saint-Michel, FR' },
    ],
    placeQuery: 'St Michaels Mount Marazion Cornwall UK',
    camera3D: { altitude: 70, range: 1100, tilt: 60, heading: 340 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-sintra-serpent-ridge',
    circuitId: 'dragon-lines',
    stopNumber: 33,
    degreeTitle: 'Vein 33 · The Granite Moon-Mountain Spine',
    name: 'Serra de Sintra — Mons Lunae Atlantic Dragon',
    shortName: 'Serra de Sintra',
    region: 'Estremadura Coast',
    country: 'Portugal',
    lat: 38.7876,
    lng: -9.3906,
    category: 'dragon',
    correspondences: ['Mons Lunae (Moon Hill)', 'Sub-Volcanic Granite Core', 'Cabo da Roca Edge'],
    wtfHook:
      'A mist-shrouded granite mountain massif rising abruptly from the westernmost edge of continental Europe—generating its own cool microclimate of giant tree-ferns, ancient Cynthia moon temples, and serpentine subterranean aquifers.',
    esotericTransmission:
      'Known to Roman geographers as **Mons Lunae** (Mountain of the Moon), the sub-volcanic granite batholith of **Serra de Sintra** acts like a giant natural Atlantic dragon-coil trapping ocean fog into perpetual emerald mist. Crowned by the Moorish Castle ramparts winding along its crags like a stone dragon’s back, the polychrome Pena Palace, and the spiral Initiation Well of Quinta da Regaleira below, its rocky spine plunges directly into the Atlantic waves at **Cabo da Roca**—Europe’s westernmost geomantic claw.',
    summary:
      'Enchanted misty granite mountain range dotted with ancient megalithic tholoi, Moorish ramparts, and hidden spring shrines above the Atlantic.',
    significance:
      'Anchors the western Atlantic Iberian dragon spine leading straight toward England and Brittany.',
    facts: [
      { label: 'Classical Name', value: 'Mons Lunae (Moon Hill)' },
      { label: 'Peak', value: '529 m Cruz Alta' },
      { label: 'Western Claw', value: 'Cabo da Roca (9.5°W)' },
    ],
    placeQuery: 'Castle of the Moors Serra de Sintra Portugal',
    camera3D: { altitude: 480, range: 2200, tilt: 60, heading: 270 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-olympus-greece',
    circuitId: 'dragon-lines',
    stopNumber: 34,
    degreeTitle: 'Vein 34 · The Throne of Celestial Lightning',
    name: 'Mount Olympus — Mytikas & Throne of Zeus',
    shortName: 'Mount Olympus',
    region: 'Thessaly / Macedonia',
    country: 'Greece',
    lat: 40.0856,
    lng: 22.3586,
    category: 'dragon',
    correspondences: ['2,917 m Limestone Crown', '52 Jagged Peaks', 'Aegean Telluric Spine'],
    wtfHook:
      'Fifty-two jagged marble-limestone spires shooting nearly 10,000 feet straight out of the Aegean Sea—constantly wreathed in electric storm clouds around the stark vertical monolith known as the Throne of Zeus.',
    esotericTransmission:
      'Rising dramatically straight from sea level to 2,917 meters, **Mount Olympus** acts as a colossal vertical atmospheric conductor on the eastern Mediterranean spine linking **Delphi’s Python navel** north toward the Balkan dragon peaks. Its sheer summit amphitheater—flanked by **Mytikas** ("The Needle") and **Stefani** ("The Throne of Zeus")—draws sudden alpine lightning storms and luminous atmospheric discharges that inspired three millennia of Hellenic sky-lord cosmology.',
    summary:
      'Greece’s supreme alpine massif of 52 sculpted peaks and deep ravines towering dramatically above the Thermaic Gulf.',
    significance:
      'Connects Delphi’s subterranean serpent oracle directly to the sky-throne crest of the Aegean spine.',
    facts: [
      { label: 'Summit', value: '2,917 m (Mytikas)' },
      { label: 'Throne Peak', value: '2,909 m (Stefani)' },
      { label: 'Peaks', value: '52 limestone spires' },
    ],
    placeQuery: 'Mount Olympus Mytikas Greece',
    camera3D: { altitude: 2950, range: 6500, tilt: 60, heading: 240 },
    defaultZoom2D: 13,
  },
  {
    id: 'dr-potala-lhasa-red-hill',
    circuitId: 'dragon-lines',
    stopNumber: 35,
    degreeTitle: 'Vein 35 · The Geomantic Dragon-Heart of Tibet',
    name: 'Potala Palace — Marpo Ri Geomantic Spine',
    shortName: 'Potala / Red Hill',
    region: 'Lhasa Valley, 3,700 m',
    country: 'Tibet',
    lat: 29.6577,
    lng: 91.1175,
    category: 'dragon',
    correspondences: ['Supine Demoness Map', '13-Story Red Hill', '1,000 Sacred Rooms'],
    wtfHook:
      'Built directly atop Lhasa’s sacred Red Hill at 12,100 feet—part of an extraordinary 7th-century geomantic acupuncture network of 108 temples placed at exact geographic joints to harmonize the colossal buried earth-dragon of Tibet.',
    esotericTransmission:
      'In the 7th century CE, Emperor Songtsen Gampo’s geomantic sages divined that the entire Tibetan Plateau rested atop a colossal living earth-spirit (*Srinmo*) whose restless telluric currents caused temples to collapse. Using continental-scale **geomantic acupuncture**, builders pinned her shoulders, elbows, hips, and knees with concentric rings of border-taming monasteries centered directly on Lhasa’s **Jokhang** and **Marpo Ri (Red Hill)**—later crowned by the breathtaking thirteen-story **Potala Palace** (1,000 chambers, 10,000 shrines) linking Mount Kailash directly to China’s Kunlun Longmai.',
    summary:
      'UNESCO World Heritage thirteen-story white-and-crimson cliffside palace soaring 300 meters above the Lhasa valley floor.',
    significance:
      'The supreme historical example of continental-scale geomantic earth-current engineering.',
    facts: [
      { label: 'Elevation', value: '3,700 m (12,139 ft)' },
      { label: 'Chambers', value: '1,000 rooms · 13 stories' },
      { label: 'Geomancy', value: '108-Temple Acupuncture Grid' },
    ],
    placeQuery: 'Potala Palace Lhasa Tibet',
    camera3D: { altitude: 3760, range: 1400, tilt: 60, heading: 350 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-huangshan-yellow-mountain',
    circuitId: 'dragon-lines',
    stopNumber: 36,
    degreeTitle: 'Vein 36 · The Yellow Emperor’s Alchemy Peaks',
    name: 'Mount Huangshan — Cloud-Sea Immortal Spires',
    shortName: 'Huangshan Peaks',
    region: 'Southern Anhui',
    country: 'China',
    lat: 30.1333,
    lng: 118.1667,
    category: 'dragon',
    correspondences: ['72 Granite Spires', 'Yellow Emperor Alchemy', 'Sea of Clouds'],
    wtfHook:
      'Seventy-two razor-sharp granite spires crowned by gnarled 1,000-year-old pines floating above an endless sea of clouds—where Chinese tradition says the mythic Yellow Emperor refined the Elixir of Immortality and ascended to heaven on a golden dragon.',
    esotericTransmission:
      'Renamed in 747 CE in honor of **Huangdi (The Yellow Emperor)**, primordial patriarch of Chinese civilization, **Mount Huangshan** rises in seventy-two vertical granite blades emerging from swirling white clouds like dragon scales piercing the heavens. Daoist alchemical chronicles record that Huangdi gathered cinnabar, jade springs, and mountain herbs across these exact peaks to brew the *Golden Elixir* (*Jindan*), before a luminous dragon descended through the mist to carry him skyward from **Lotus Peak**.',
    summary:
      'UNESCO World Heritage granite mountain realm celebrated for its sea of clouds, hot thermal springs, twisted cliff pines, and dizzying stone staircases.',
    significance:
      'Anchors the grand southeastern Chinese Longmai dragon vein between Wudang, Nanjing, and Hong Kong.',
    facts: [
      { label: 'Summit', value: '1,864 m (Lotus Peak)' },
      { label: 'Formations', value: '72 named granite spires' },
      { label: 'Myth', value: 'Yellow Emperor’s Dragon' },
    ],
    placeQuery: 'Huangshan Yellow Mountain Anhui China',
    camera3D: { altitude: 1850, range: 3500, tilt: 62, heading: 40 },
    defaultZoom2D: 14,
  },
  {
    id: 'dr-merapi-yogyakarta-axis',
    circuitId: 'dragon-lines',
    stopNumber: 37,
    degreeTitle: 'Vein 37 · The Volcanic-to-Ocean Royal Axis',
    name: 'Mount Merapi → Yogyakarta → Parangtritis Axis',
    shortName: 'Merapi Dragon Axis',
    region: 'Special Region of Yogyakarta, Java',
    country: 'Indonesia',
    lat: -7.5407,
    lng: 110.4457,
    category: 'dragon',
    correspondences: ['UNESCO Cosmological Axis', 'Fire Mountain ↔ Sea Queen', '25 km Straight Line'],
    wtfHook:
      'An unbroken 25-kilometer straight cosmological line joining Java’s most active smoking volcano straight through the Sultan’s Palace to the crashing Indian Ocean waves—balancing the Fire Spirit of the Mountain with the emerald Sea Queen of the South.',
    esotericTransmission:
      'Inscribed by UNESCO explicitly as a living **Cosmological Axis**, this razor-straight north–south telluric vector locks smoking **Mount Merapi** (Fire / Masculine / Sky) directly through the Tugu Monument and the Royal **Kraton Palace** of Yogyakarta straight south to **Parangtritis Beach** (Water / Feminine / Realm of **Nyai Roro Kidul**, the emerald-robed Queen of the Southern Ocean). Every year, royal spiritual keepers carry sacred offerings both up Merapi’s crater slopes and into the Indian Ocean surf to maintain harmonic polarity between earth-fire and abyssal sea.',
    summary:
      'Indonesia’s most active conical stratovolcano forming the northern fire-anchor of Java’s living 25-kilometer sacred cosmological axis.',
    significance:
      'Directly links Java’s living volcanic dragon-fire current with Borobudur and the Indian Ocean.',
    facts: [
      { label: 'Peak', value: '2,910 m smoking cone' },
      { label: 'Axis', value: 'Merapi ↔ Kraton ↔ Ocean' },
      { label: 'Polarity', value: 'Fire Peak & Sea Queen' },
    ],
    placeQuery: 'Mount Merapi Yogyakarta Central Java Indonesia',
    camera3D: { altitude: 2950, range: 9500, tilt: 58, heading: 180 },
    defaultZoom2D: 12,
  },
  {
    id: 'dr-kata-tjuta-australia',
    circuitId: 'dragon-lines',
    stopNumber: 38,
    degreeTitle: 'Vein 38 · The 36 Domes of the Great Serpent',
    name: 'Kata Tjuta (The Olgas) — Wanampi Rainbow Serpent',
    shortName: 'Kata Tjuta Domes',
    region: 'Red Centre, Northern Territory',
    country: 'Australia',
    lat: -25.2994,
    lng: 130.7358,
    category: 'dragon',
    correspondences: ['36 Red Conglomerate Domes', 'Wanampi Serpent Law', 'Twin to Uluru'],
    wtfHook:
      'Thirty-six towering crimson stone domes shooting 1,800 feet out of the flat red desert just west of Uluru—home of the giant Dreamtime Rainbow Serpent Wanampi whose breath is said to generate the roaring desert winds through the Valley of the Winds.',
    esotericTransmission:
      'While Uluru captures the world’s postcards, the Anangu custodians regard **Kata Tjuta** (*"Many Heads"*) twenty-five kilometers west as even more deeply sacred and restricted to initiated men’s Law (*Tjukurpa*). Its thirty-six colossal, rounded iron-rich conglomerate domes rise higher than Uluru itself—forming the living sanctuary of **Wanampi**, the mighty Rainbow Serpent dwelling atop Mount Olga whose coiled body anchors Australia’s planetary solar-plexus telluric current straight across the Red Centre toward New Zealand’s Mount Taranaki.',
    summary:
      'Spectacular cluster of 36 monumental crimson sandstone-conglomerate domes rising 546 meters above Australia’s central desert plain.',
    significance:
      'Pairs with Uluru to form the twin crimson heart of the Southern Hemisphere Rainbow Serpent line.',
    facts: [
      { label: 'Formation', value: '36 crimson rock domes' },
      { label: 'Peak Height', value: '546 m above plain' },
      { label: 'Guardian', value: 'Wanampi Rainbow Serpent' },
    ],
    placeQuery: 'Kata Tjuta Valley of the Winds Northern Territory Australia',
    camera3D: { altitude: 1080, range: 6500, tilt: 56, heading: 45 },
    defaultZoom2D: 13,
  },
];

export const WAVE3_DRAGON_LINE_ARCS: CircuitArc[] = [
  {
    id: 'dr-arc-americas-western-spine',
    label: 'Shasta → Effigy Mounds → Palenque → Copán → Isla del Sol Serpent Spine',
    color: '#10b981cc',
    strokeColor2D: '#10b981',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 41.4092, lng: -122.1949 }, // Mount Shasta
      { lat: 43.0908, lng: -91.1864 }, // Effigy Mounds
      { lat: 17.4838, lng: -92.0461 }, // Palenque
      { lat: 14.84, lng: -89.14 }, // Copan
      { lat: -16.0167, lng: -69.1778 }, // Isla del Sol
    ],
  },
  {
    id: 'dr-arc-atlantic-himalaya-red-centre',
    label: 'Sintra → St. Michael’s Mount → Olympus → Potala → Huangshan → Merapi → Kata Tjuta',
    color: '#f5b841cc',
    strokeColor2D: '#f5b841',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 38.7876, lng: -9.3906 }, // Sintra
      { lat: 50.116, lng: -5.4777 }, // St. Michael's Mount
      { lat: 40.0856, lng: 22.3586 }, // Mount Olympus
      { lat: 29.6577, lng: 91.1175 }, // Potala Lhasa
      { lat: 30.1333, lng: 118.1667 }, // Huangshan
      { lat: -7.5407, lng: 110.4457 }, // Mount Merapi
      { lat: -25.2994, lng: 130.7358 }, // Kata Tjuta
    ],
  },
];

export const WAVE3_OCCULT_SITES: AtlasSite[] = [
  {
    id: 'occult-west-kennet-barrow',
    circuitId: 'occult-sanctuaries',
    stopNumber: 25,
    degreeTitle: 'Sanctum 25 · The 5,600-Year Shamanic Womb',
    name: 'West Kennet Long Barrow — Acoustic Initiation Chamber',
    shortName: 'West Kennet Barrow',
    region: 'Avebury, Wiltshire',
    country: 'United Kingdom',
    lat: 51.4086,
    lng: -1.8505,
    category: 'occult',
    correspondences: ['3650 BCE Sarsen Vault', 'Five-Chamber Cross', '110 Hz Acoustic Peak'],
    wtfHook:
      'A 330-foot-long earthen ridge housing five megalithic sarsen chambers older than Stonehenge—where chanting creates eerie standing acoustic waves and visitors routinely describe vivid visionary dreams inside its quiet stone silence.',
    esotericTransmission:
      'Facing directly across the meadow toward Silbury Hill and Avebury’s giant stone ring, **West Kennet Long Barrow** (c. 3650 BCE) remained open for a full thousand years as an active ritual sanctuary rather than a sealed grave. Its five cruciform sarsen-stone chambers resonate strongly around **95–110 Hz** when intoned—functioning as a prehistoric acoustic sensory-deprivation womb where Neolithic initiates commune with ancestral memory before emerging back into the dawn light at the eastern sarsen portal.',
    summary:
      'Monumental 100-meter Neolithic chambered earthen mound open to walk inside, overlooking Silbury Hill in Wiltshire.',
    significance:
      'Pairs with Malta’s Hypogeum and Newgrange as Europe’s premier accessible prehistoric acoustic initiation chamber.',
    facts: [
      { label: 'Built', value: 'c. 3650 BCE' },
      { label: 'Length', value: '100 m (330 ft) mound' },
      { label: 'Layout', value: '5 cruciform sarsen cells' },
    ],
    placeQuery: 'West Kennet Long Barrow Wiltshire UK',
    camera3D: { altitude: 210, range: 600, tilt: 56, heading: 90 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-heidelberg-rosicrucian',
    circuitId: 'occult-sanctuaries',
    stopNumber: 26,
    degreeTitle: 'Sanctum 26 · The Rosicrucian Alchemical Garden',
    name: 'Heidelberg Castle & Hortus Palatinus — Rosicrucian Seat',
    shortName: 'Heidelberg Rosicrucian',
    region: 'Neckar Valley, Baden-Württemberg',
    country: 'Germany',
    lat: 49.4106,
    lng: 8.7153,
    category: 'occult',
    correspondences: ['1614 Fama Fraternitatis', 'Salomon de Caus', 'Hermetic Automata'],
    wtfHook:
      'At the exact moment the mysterious Rosicrucian Manifestos shocked Europe in 1614, Elector Frederick V and Hermetic engineer Salomon de Caus sculpted this red-sandstone castle garden into an alchemical paradise of singing hydraulic statues and sacred geometric grottoes.',
    esotericTransmission:
      'Scholar Dame Frances Yates famously traced the sudden eruption of the **Rosicrucian Enlightenment** (*Fama Fraternitatis*, 1614; *Chymical Wedding of Christian Rosenkreutz*, 1616) directly to the electrifying court of Frederick V and Elizabeth Stuart at **Heidelberg Castle**. Here alchemist Michael Maier, physician Robert Fludd, and hydraulic wizard **Salomon de Caus** constructed the *Hortus Palatinus* ("Eighth Wonder of the World")—terraced sacred-geometric gardens powered by concealed water-organs, talking statues, and solar emblems dedicated to the universal Hermetic reformation of mankind.',
    summary:
      'Romantic red-sandstone hilltop castle ruins and terraced Renaissance gardens overlooking the winding Neckar River.',
    significance:
      'The historical courtly heart of the 17th-century Rosicrucian Manifestos linking Prague and London.',
    facts: [
      { label: 'Peak Era', value: '1613 – 1619 (Winter King)' },
      { label: 'Architect', value: 'Salomon de Caus (Hermetic)' },
      { label: 'Texts', value: 'Rosicrucian Manifestos' },
    ],
    placeQuery: 'Heidelberg Castle Hortus Palatinus Germany',
    camera3D: { altitude: 230, range: 1100, tilt: 60, heading: 160 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-turin-magic-triangle',
    circuitId: 'occult-sanctuaries',
    stopNumber: 27,
    degreeTitle: 'Sanctum 27 · The City of Twin Magick Triangles',
    name: 'Turin — Piazza Statuto & The Dual Magic Axis',
    shortName: 'Turin Magic Axis',
    region: 'Piedmont',
    country: 'Italy',
    lat: 45.0764,
    lng: 7.6703,
    category: 'occult',
    correspondences: ['45°N Twin Triangles', 'Po & Dora Confluence', 'Frejus Lucifer Angel'],
    wtfHook:
      'The only city on Earth sitting simultaneously at the apex of BOTH the European White Magick Triangle (Turin–Prague–Lyon) and Black Magick Triangle (Turin–London–San Francisco)—anchored by a dramatic winged angel monument standing atop Piazza Statuto’s ancient occult gate.',
    esotericTransmission:
      'Resting precisely on the **45th Parallel** where the masculine Po River merges with the feminine Dora Riparia—and mere miles south of Damanhur’s subterranean Temples of Humankind—**Turin** has long been whispered of by Italian esotericists as Europe’s supreme magical polarity city. Along its razor-straight Roman *decumanus*, **Piazza Castello** and the **Gran Madre di Dio** temple (said to guard the buried Holy Grail beneath its statues) hold the radiant solar-white pole, balanced to the west by **Piazza Statuto**, crowned by the dramatic **Frejus Monument** depicting a winged Genius crowned with a five-pointed star staring directly east along the axis.',
    summary:
      'Grand baroque Piedmontese square anchored by the allegorical winged-genius Frejus Monument and Turin’s renowned Egyptian Museum nearby.',
    significance:
      'Forms the legendary European esoteric triangle alongside Prague and Lyon.',
    facts: [
      { label: 'Latitude', value: '45.07°N (45th Parallel)' },
      { label: 'White Triangle', value: 'Turin · Prague · Lyon' },
      { label: 'Museum', value: '2nd Largest Egyptian Archive' },
    ],
    placeQuery: 'Piazza Statuto Frejus Monument Turin Italy',
    camera3D: { altitude: 260, range: 950, tilt: 58, heading: 105 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-lyon-traboules',
    circuitId: 'occult-sanctuaries',
    stopNumber: 28,
    degreeTitle: 'Sanctum 28 · The Secret Passages of Martinism',
    name: 'Lyon — Vieux Lyon Traboules & Occult Triangle',
    shortName: 'Lyon Esoteric',
    region: 'Rhône–Saône Confluence',
    country: 'France',
    lat: 45.764,
    lng: 4.8357,
    category: 'occult',
    correspondences: ['Willermoz & Martinism', '400+ Hidden Traboules', 'Lugdunum ("Light Hill")'],
    wtfHook:
      'Built on ancient Celtic *Lugdunum* ("Hill of the Sun-God Lugh") where two rivers fuse—crisscrossed by 400 secret interior passageways (*traboules*) that sheltered 18th-century esoteric Freemasonry, Martinist mystics, and Alchemist Count Cagliostro.',
    esotericTransmission:
      'Completing the legendary **White Magick Triangle** with Prague and Turin, **Lyon** served in the 18th century as the vibrant spiritual capital of **French Illuminism and Martinism**. Beneath its Renaissance courtyards and spiral *traboules*, silk-merchant mystic **Jean-Baptiste Willermoz** founded the **Rectified Scottish Rite** (Knights Beneficent of the Holy City) and convened the historic 1778 **Convent of the Gauls**, hosting the enigmatic Count **Alessandro di Cagliostro** (who established his Egyptian Rite lodge here) and philosopher Louis-Claude de Saint-Martin.',
    summary:
      'Historic river-confluence metropolis weaving together Fourvière Hill’s ancient Roman temples, hidden Renaissance courtyards, and spiral stairways.',
    significance:
      'The historical birthplace of European Martinism, Egyptian Rite lodges, and the Turin–Lyon–Prague esoteric axis.',
    facts: [
      { label: 'Celtic Name', value: 'Lugdunum (Hill of Light)' },
      { label: 'Confluence', value: 'Rhône & Saône Rivers' },
      { label: 'Passages', value: '400+ hidden traboules' },
    ],
    placeQuery: 'Vieux Lyon Fourviere Basilica France',
    camera3D: { altitude: 220, range: 1400, tilt: 58, heading: 270 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-toledo-caves-hercules',
    circuitId: 'occult-sanctuaries',
    stopNumber: 29,
    degreeTitle: 'Sanctum 29 · The School of Translators & Solomon’s Table',
    name: 'Toledo — Caves of Hercules & Hermetic Translators',
    shortName: 'Toledo Caves',
    region: 'Castilla-La Mancha',
    country: 'Spain',
    lat: 39.8581,
    lng: -4.0226,
    category: 'occult',
    correspondences: ['School of Translators', 'Emerald Table Lore', 'Caves of Hercules Vault'],
    wtfHook:
      'A medieval hilltop fortress encircled by a horseshoe river gorge—famous across Europe as the secret university of alchemy and ceremonial magic, hiding vaulted subterranean Roman chambers where legend placed King Solomon’s lost mirror-like Emerald Table.',
    esotericTransmission:
      'Throughout the 12th and 13th centuries, scholars risked perilous journeys across Europe to study inside **Toledo**, the sole city where Jewish Kabbalists, Muslim Sufi astrologers, and Christian scholars worked side by side in the **Toledo School of Translators**—translating the *Picatrix*, Hermetic treatises, and Arabic alchemy into Latin. Beneath the cobbled city center stretch the vaulted subterranean **Caves of Hercules**, long celebrated in Iberian lore as an ancient school of high ceremonial magic and the hidden vault where the Visigoths concealed **Solomon’s Emerald Table**.',
    summary:
      'UNESCO-listed walled hilltop stone citadel encircled by the deep Tagus River gorge, honeycombed with ancient vaulted Roman and medieval cellars.',
    significance:
      'The primary intellectual conduit that transmitted Arabic, Kabbalistic, and Hermetic sciences into Renaissance Europe.',
    facts: [
      { label: 'Golden Age', value: '12th – 13th c. Translators' },
      { label: 'Vault', value: 'Caves of Hercules Cistern' },
      { label: 'Lore', value: 'Table of King Solomon' },
    ],
    placeQuery: 'Cueva de Hercules Toledo Spain',
    camera3D: { altitude: 530, range: 1100, tilt: 60, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-delphi-sibyl-chasm',
    circuitId: 'occult-sanctuaries',
    stopNumber: 30,
    degreeTitle: 'Sanctum 30 · The Navel Stone & Ethereal Vapor',
    name: 'Delphi — Omphalos & Temple of the Pythia',
    shortName: 'Oracle of Delphi',
    region: 'Mount Parnassus, Phocis',
    country: 'Greece',
    lat: 38.4824,
    lng: 22.501,
    category: 'occult',
    correspondences: ['Know Thyself Maxim', 'Ethylene Fault Vapors', 'Omphalos World Navel'],
    wtfHook:
      'Perched over an intersecting pair of seismic fault lines on Mount Parnassus, the Temple of Apollo sat directly over a bedrock fissure venting sweet-smelling ethylene trance vapors—where the Pythia oracle guided kings and philosophers for a thousand years.',
    esotericTransmission:
      'Above the entrance to Apollo’s sanctuary at **Delphi** stood the two supreme initiatic axioms of Western philosophy: **ΓΝΩΘΙ ΣΕΑΥΤΟΝ** (*"Know Thyself"*) and **ΜΗΔΕΝ ΑΓΑΝ** (*"Nothing in Excess"*). Inside the sunken *adyton* directly over the **Omphalos** (stone navel marking the center of Earth where Zeus’s two eagles met), modern geologists confirmed two intersecting active limestone faults releasing intoxicating hydrocarbon ethylene gas into the sweet **Castalian Spring** waters—fueling the Pythia’s prophetic trance for over a millennium.',
    summary:
      'Spectacular mountainside marble sanctuary clinging to the sheer Phaedriades cliffs of Mount Parnassus overlooking the olive valley of Phocis.',
    significance:
      'The supreme prophetic oracle of classical antiquity and a centerpiece of the European Apollo-Michael axis.',
    facts: [
      { label: 'Active Span', value: 'c. 800 BCE – 393 CE' },
      { label: 'Axiom', value: 'Gnothi Seauton (Know Thyself)' },
      { label: 'Geology', value: 'Intersecting ethylene faults' },
    ],
    placeQuery: 'Temple of Apollo Archaeological Site Delphi Greece',
    camera3D: { altitude: 580, range: 1100, tilt: 60, heading: 350 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-samothrace-mysteries',
    circuitId: 'occult-sanctuaries',
    stopNumber: 31,
    degreeTitle: 'Sanctum 31 · The Island of the Great Gods',
    name: 'Samothrace — Sanctuary of the Kabeiroi Mysteries',
    shortName: 'Samothrace Mysteries',
    region: 'Northern Aegean Sea',
    country: 'Greece',
    lat: 40.5008,
    lng: 25.53,
    category: 'occult',
    correspondences: ['Kabeiroi Initiation', 'Magnetized Iron Rings', 'Winged Victory Site'],
    wtfHook:
      'Second only to Eleusis in ancient mystery-cult awe: a wild mountain island where kings, Philip of Macedon, and sea-captains underwent midnight initiations in the round Arsinoeion—receiving magnetized iron rings said to calm ocean storms.',
    esotericTransmission:
      'Guarded by towering 1,611-meter Mount Saos plunging straight into the stormy northern Aegean, the **Sanctuary of the Great Gods (Kabeiroi)** at **Samothrace** initiated slaves and emperors alike into secret nocturnal rites (*Myesis* and *Epoptia*) inside Greece’s largest circular rotunda, the **Arsinoeion**. Initiates swore solemn oaths of silence, tied crimson sashes around their waists for protection at sea, and received gilded **magnetized iron rings**—ancient talismans linking magnetism, metallurgy, and spiritual sovereignty right beside the fountain where the iconic *Winged Victory of Samothrace* once alighted.',
    summary:
      'Forested marble sanctuary ruins nestled beside rushing mountain streams on the wild northern Aegean island of Samothrace.',
    significance:
      'Pairs directly with Eleusis as the twin surviving mystery-school sanctuary of ancient Greece.',
    facts: [
      { label: 'Talisman', value: 'Magnetized iron rings' },
      { label: 'Rotunda', value: '20 m Arsinoeion dome' },
      { label: 'Initiates', value: 'Philip II & Herodotus' },
    ],
    placeQuery: 'Sanctuary of the Great Gods Samothrace Greece',
    camera3D: { altitude: 90, range: 1100, tilt: 58, heading: 150 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-fez-al-qarawiyyin',
    circuitId: 'occult-sanctuaries',
    stopNumber: 32,
    degreeTitle: 'Sanctum 32 · The 9,000-Alley Hermetic Labyrinth',
    name: 'Fez Medina — Al-Qarawiyyin & Sufi Guilds',
    shortName: 'Fez Labyrinth',
    region: 'Fès-Meknès',
    country: 'Morocco',
    lat: 34.0647,
    lng: -4.9736,
    category: 'occult',
    correspondences: ['Founded 859 CE', '9,400 Car-Free Alleys', 'Alchemical Guild Lore'],
    wtfHook:
      'The world’s oldest continuously operating university (founded in 859 CE by Fatima al-Fihri) hidden inside a mesmerizing, car-free medieval labyrinth of 9,400 winding alleys—long renowned in Maghrebi esotericism as the western seat of Sufi alchemy and sacred geometry.',
    esotericTransmission:
      'Sitting literally inches north of the 34°N rim of Parallel 33 (`34.06°N`), **Fes el-Bali** is a living medieval cosmology untouched by automobiles. At its heart beats **Al-Qarawiyyin** (859 CE), whose library and *madrasas* drew Jewish philosopher Maimonides, Pope Sylvester II (who brought Arabic numerals back to Europe), and masters of Maghrebi **Sufi alchemy** (*al-kimiya*) and *jafr* letter-mysticism—preserving an unbroken artisanal guild tradition of brass astrolabes, geometric *zellige* star-work, and contemplative initiation.',
    summary:
      'UNESCO World Heritage walled medieval medina spanning 9,400 pedestrian lanes, brass-smith squares, medieval water clocks, and Al-Qarawiyyin.',
    significance:
      'Connects Toledo’s Hermetic translators directly southward across the Strait of Gibraltar into North African Sufi mysticism.',
    facts: [
      { label: 'University', value: 'Founded 859 CE (Oldest)' },
      { label: 'Labyrinth', value: '9,400 car-free alleys' },
      { label: 'Artifact', value: '1357 Hydraulic Water Clock' },
    ],
    placeQuery: 'Al Qarawiyyin Mosque Medina Fez Morocco',
    camera3D: { altitude: 390, range: 1400, tilt: 58, heading: 35 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-kamakhya-shakti',
    circuitId: 'occult-sanctuaries',
    stopNumber: 33,
    degreeTitle: 'Sanctum 33 · The Red-River Tantric Hearth',
    name: 'Kamakhya Temple — Nilachal Hill Shakti Peetha',
    shortName: 'Kamakhya Tantra',
    region: 'Guwahati, Assam',
    country: 'India',
    lat: 26.1664,
    lng: 91.7055,
    category: 'occult',
    correspondences: ['Supreme Shakti Peetha', 'Living Stone Spring', 'Ambubachi Red Waters'],
    wtfHook:
      'India’s supreme Tantric temple contains NO idol or statue inside its subterranean sanctum—only a natural dark rock cleft nourished by a perpetual underground spring that turns vivid crimson every monsoon during the sacred Ambubachi festival.',
    esotericTransmission:
      'Crowning **Nilachal Hill** above the vast Brahmaputra River in ancient *Kamarupa*, **Kamakhya** is revered across the entire subcontinent as the primal **Adi Shakti Peetha**—the sacred epicenter of the Ten Mahavidyas (Goddesses of Tantric Wisdom) and left-hand *Vamachara* alchemy. Descending steep wet stone steps into the dimly lit cavern *garbhagriha*, initiates encounter no sculpted image at all: only the living mineral rock fissure kept perpetually moist by a subterranean aquifer whose iron-rich surge each June draws hundreds of thousands of Tantric *sadhus*, Aghoris, and mystics from across the Himalayas.',
    summary:
      'Distinctive beehive-domed Tantric temple complex crowning forested Nilachal Hill overlooking the rushing Brahmaputra River.',
    significance:
      'Pairs directly with Varanasi as the supreme living Tantric feminine-power sanctuary of South Asia.',
    facts: [
      { label: 'Sanctum', value: 'Natural spring rock cleft' },
      { label: 'Tradition', value: '10 Mahavidyas Tantra' },
      { label: 'Festival', value: 'Annual Ambubachi Mela' },
    ],
    placeQuery: 'Kamakhya Temple Nilachal Hill Guwahati Assam India',
    camera3D: { altitude: 220, range: 1100, tilt: 60, heading: 350 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-mount-kurama-reiki',
    circuitId: 'occult-sanctuaries',
    stopNumber: 34,
    degreeTitle: 'Sanctum 34 · The Venusian Master’s Cedar Peak',
    name: 'Mount Kurama — Kurama-dera & Reiki Origin',
    shortName: 'Mount Kurama',
    region: 'Northern Kyoto Mountains',
    country: 'Japan',
    lat: 35.118,
    lng: 135.7706,
    category: 'occult',
    correspondences: ['Mao-son (Sanat Kumara)', '1922 Reiki Awakening', 'Tengu Root Forest'],
    wtfHook:
      'A sacred cedar mountain north of Kyoto where tradition states a radiant cosmic master (*Mao-son*) descended from Venus 6.5 million years ago—and where Mikao Usui meditated for 21 days in 1922 before experiencing the flash of light that birthed modern Reiki.',
    esotericTransmission:
      'Guarding Kyoto’s spiritual northeastern "Demon Gate" (*Kimon*), **Kurama-dera** stands uniquely outside all conventional Buddhist sects, honoring the cosmic trinity **Sonten**: the Sun (Love), the Moon (Light), and Earth’s guardian **Mao-son** (*Lord of the Earth*, widely linked in modern esotericism with Sanat Kumara). On the stone star-mandala (*Kongosho*) before the main hall, pilgrims stand at the mountain’s energetic convergence, while higher up among tangled giant cedar roots (*Kinone-michi*) where legendary **Tengu** mountain adepts trained samurai hero Yoshitsune, **Mikao Usui** received the luminous 1922 transmission of **Reiki**.',
    summary:
      'Mystical cedar-cloaked mountain sanctuary north of Kyoto featuring crimson lantern staircases, cosmic stone star-mandala, and ancient root trails.',
    significance:
      'Unites ancient Japanese Shugendo mountain mysticism with 20th-century global energy-healing lineages.',
    facts: [
      { label: 'Deity', value: 'Sonten & Mao-son' },
      { label: '1922 Event', value: 'Mikao Usui Reiki Vision' },
      { label: 'Mandala', value: 'Kongosho Stone Star' },
    ],
    placeQuery: 'Kurama dera Temple Kyoto Japan',
    camera3D: { altitude: 430, range: 1400, tilt: 60, heading: 20 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-salem-gallows-hill',
    circuitId: 'occult-sanctuaries',
    stopNumber: 35,
    degreeTitle: 'Sanctum 35 · The 1692 Witchcraft Crucible',
    name: 'Salem — Proctor’s Ledge & Witchcraft Memorial',
    shortName: 'Salem Crucible',
    region: 'Essex County, Massachusetts',
    country: 'United States',
    lat: 42.5175,
    lng: -70.9092,
    category: 'occult',
    correspondences: ['1692 Trials Crucible', 'Proctor’s Ledge', 'Modern Pagan Hearth'],
    wtfHook:
      'A historic Puritan seaport where the 1692 hysteria forever seared witchcraft into the American psyche—transforming three centuries later into the vibrant modern world capital of ceremonial witchcraft, tarot, and folk-magick revival.',
    esotericTransmission:
      'In 1692, colonial **Salem** enacted the most haunting shadow-drama of early North America when nineteen innocent souls were executed atop rocky **Proctor’s Ledge** and eighty-one-year-old Giles Corey was pressed to death beneath heavy stones crying *"More weight!"* Yet esoteric history moves in ironic reversals: over three centuries later, Salem transmuted its dark crucible into an open civic sanctuary of modern Wicca, herbal alchemy, and Hermetic craft—anchoring the northeastern American esoteric triangle with **Oak Island** and **Montauk**.',
    summary:
      'Historic coastal Massachusetts town preserving the 1642 Witch House, Proctor’s Ledge Memorial, and historic burial grounds.',
    significance:
      'Marks the enduring symbolic hearth of American witchcraft history and modern pagan revival.',
    facts: [
      { label: 'Crucible Year', value: '1692 – 1693 CE' },
      { label: 'Site Verified', value: 'Proctor’s Ledge (2016)' },
      { label: 'Landmark', value: '1642 Jonathan Corwin House' },
    ],
    placeQuery: 'Salem Witch Trials Memorial Proctors Ledge Massachusetts',
    camera3D: { altitude: 25, range: 1200, tilt: 56, heading: 35 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-new-orleans-congo-square',
    circuitId: 'occult-sanctuaries',
    stopNumber: 36,
    degreeTitle: 'Sanctum 36 · The Queen of Voudou & Crossroads',
    name: 'New Orleans — Congo Square & St. Louis Cemetery No. 1',
    shortName: 'New Orleans Voudou',
    region: 'Tremé & French Quarter, Louisiana',
    country: 'United States',
    lat: 29.9616,
    lng: -90.0676,
    category: 'occult',
    correspondences: ['Marie Laveau Tomb', 'Congo Square Drums', 'Above-Ground Vault City'],
    wtfHook:
      'A haunting city of gleaming white above-ground stone crypts beside the sacred drumming crossroads of Congo Square—where Voudou Queen Marie Laveau united West African Loa spirits, Catholic saints, and Creole root-alchemy.',
    esotericTransmission:
      'Where the mighty Mississippi sweeps into its crescent bend before the Gulf, **Congo Square** served for generations as the sole legal gathering place where enslaved and free Africans drummed, danced, and preserved West African **Vodun** and Kongo spiritual currents—simultaneously birthing jazz and New Orleans Voudou. Steps away inside the labyrinthine whitewashed vaults of **St. Louis Cemetery No. 1** rests legendary priestess **Marie Laveau** (1801–1881), whose syncretic mastery of ritual, herbcraft, and community power turned New Orleans into North America’s supreme living crossroads of folk magic.',
    summary:
      'Historic Tremé drumming circle and iconic 1789 above-ground labyrinthine tomb city bordering the French Quarter.',
    significance:
      'Links Gullah St. Helena Island and the Caribbean Vodou current straight into the Mississippi River delta.',
    facts: [
      { label: 'Cemetery', value: 'Founded 1789 (Above-ground)' },
      { label: 'Priestess', value: 'Marie Laveau (1801–1881)' },
      { label: 'Crossroads', value: 'Historic Congo Square' },
    ],
    placeQuery: 'Congo Square St Louis Cemetery No 1 New Orleans Louisiana',
    camera3D: { altitude: 20, range: 1100, tilt: 58, heading: 140 },
    defaultZoom2D: 16,
  },
];

export const WAVE3_OCCULT_ARCS: CircuitArc[] = [
  {
    id: 'occult-arc-white-magick-triangle',
    label: 'The European White Magick Triangle (Prague ↔ Turin ↔ Lyon) & Rosicrucian Spine',
    color: '#b388ffcc',
    strokeColor2D: '#b388ff',
    width: 2.3,
    geodesic: true,
    path: [
      { lat: 50.092, lng: 14.4041 }, // Prague Golden Lane
      { lat: 49.4106, lng: 8.7153 }, // Heidelberg Rosicrucian
      { lat: 45.764, lng: 4.8357 }, // Lyon
      { lat: 45.0764, lng: 7.6703 }, // Turin
      { lat: 50.092, lng: 14.4041 }, // Close Triangle
    ],
  },
  {
    id: 'occult-arc-mediterranean-eastern-tantra',
    label: 'Fez → Toledo → Delphi → Samothrace → Kamakhya → Mount Kurama Initiation Arc',
    color: '#e8b959cc',
    strokeColor2D: '#e8b959',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 34.0647, lng: -4.9736 }, // Fez
      { lat: 39.8581, lng: -4.0226 }, // Toledo
      { lat: 38.4824, lng: 22.501 }, // Delphi
      { lat: 40.5008, lng: 25.53 }, // Samothrace
      { lat: 26.1664, lng: 91.7055 }, // Kamakhya
      { lat: 35.118, lng: 135.7706 }, // Mount Kurama
    ],
  },
  {
    id: 'occult-arc-american-craft-axis',
    label: 'Oak Island → Salem → New Orleans → Sedona North American Occult Axis',
    color: '#e07a5fcc',
    strokeColor2D: '#e07a5f',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 44.5133, lng: -64.2947 }, // Oak Island
      { lat: 42.5175, lng: -70.9092 }, // Salem
      { lat: 29.9616, lng: -90.0676 }, // New Orleans
      { lat: 34.8206, lng: -111.7924 }, // Sedona
    ],
  },
];
