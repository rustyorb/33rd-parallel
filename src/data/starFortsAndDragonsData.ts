import { AtlasSite, CircuitArc } from '../types/atlas';

// ============================================================================
// CIRCUIT 5: STAR FORTS — GLOBAL CYMATIC & GEOMETRIC BASTION NETWORK (16 SITES)
// ============================================================================
export const STAR_FORT_SITES: AtlasSite[] = [
  {
    id: 'sf-palmanova',
    circuitId: 'star-forts',
    stopNumber: 1,
    degreeTitle: 'Bastion 01 · The Nine-Pointed Enneagram City',
    name: 'Palmanova — Nine-Pointed Star City',
    shortName: 'Palmanova',
    region: 'Friuli-Venezia Giulia',
    country: 'Italy',
    lat: 45.9058,
    lng: 13.3106,
    category: 'star-fort',
    correspondences: ['9-Pointed Star', '18 Radial Avenues', 'Hexagonal Piazza'],
    wtfHook:
      'Zoom into northeast Italy from space and you are staring straight into a razor-sharp nine-pointed snowflake mandala—an entire fortified city designed as a giant standing-wave resonance pattern.',
    esotericTransmission:
      'From orbital altitude, **Palmanova** looks less like a military garrison and more like a **cymatic frequency pattern** frozen in stone, earth, and water. Laid out in 1593 around an exact hexagonal central plaza with **nine identical star bastions**, three concentric rings of water-filled moats, and eighteen radial streets pointing outward like solar rays, Palmanova embodies the Renaissance Hermetic dream of the *Città Ideale*—a harmonic microcosm mirroring celestial order. Esoteric architectural researchers studying worldwide star forts note that virtually every major star bastion sits over flowing water channels, quartz-rich masonry, and geomagnetic fault nodes—leading many to ask whether these symmetrical star-geometries functioned as **resonant earth-energy collectors** long before cannons ever sat on their ramparts.',
    summary:
      'Perfectly symmetrical nine-pointed star-shaped walled city surrounded by geometric ravelins and concentric water moats in northern Italy.',
    significance:
      'The supreme archetype of geometric star-city architecture in Europe, preserved nearly intact from above.',
    facts: [
      { label: 'Geometry', value: '9-pointed star / hex core' },
      { label: 'Perimeter', value: '7 km geometric rings' },
      { label: 'Water Moat', value: 'Concentric canal grid' },
    ],
    placeQuery: 'Palmanova Star City Italy',
    camera3D: { altitude: 30, range: 2600, tilt: 58, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-bourtange',
    circuitId: 'star-forts',
    stopNumber: 2,
    degreeTitle: 'Bastion 02 · The Pentagram of the Moor',
    name: 'Fort Bourtange — Pentagonal Water Star',
    shortName: 'Bourtange',
    region: 'Groningen',
    country: 'Netherlands',
    lat: 53.0067,
    lng: 7.1922,
    category: 'star-fort',
    correspondences: ['5-Pointed Pentagram', 'Nested Water Rings', 'Peat Marsh Island'],
    wtfHook:
      'A glowing green-and-sapphire five-pointed star nested inside a second outer star of canals—suspended in the middle of an ancient Dutch peat marsh.',
    esotericTransmission:
      'Tilt the 3D camera directly over **Fort Bourtange** and behold one of the cleanest geometric mandalas on Earth: a crisp **pentagonal star bastion** embraced by nested diamond ravelins and interlocking mirror-still water channels. Because water is a natural conductor of subtle electromagnetic and acoustic currents, researchers of the **global star-fort mystery** treat Dutch water-stars like Bourtange and Naarden as prime examples of hydraulic-harmonic earthworks—where earthen berms, brick casemates, and reflective water moats lock together in golden-ratio symmetry.',
    summary:
      'Meticulously preserved pentagonal star fortress nested inside concentric geometric water canals near the Dutch-German border.',
    significance:
      'Showcases nested pentagram geometry and mirror-moat water resonance in northern Europe.',
    facts: [
      { label: 'Geometry', value: 'Nested 5-point star' },
      { label: 'Moat System', value: 'Double concentric canals' },
      { label: 'Foundation', value: 'Sand ridge in peat bog' },
    ],
    placeQuery: 'Vesting Bourtange Netherlands',
    camera3D: { altitude: 15, range: 1400, tilt: 56, heading: 15 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-naarden',
    circuitId: 'star-forts',
    stopNumber: 3,
    degreeTitle: 'Bastion 03 · The Six-Pointed Hexagram Star',
    name: 'Naarden — Double-Moat Hexagram Citadel',
    shortName: 'Naarden',
    region: 'North Holland',
    country: 'Netherlands',
    lat: 52.2953,
    lng: 5.1628,
    category: 'star-fort',
    correspondences: ['6-Pointed Star', 'Double Water Ring', 'Seal of Solomon Geometry'],
    wtfHook:
      'Viewed from orbit, Naarden is a textbook six-pointed star floating inside a crystal-clear double moat—an unmistakable Seal of Solomon carved into the Dutch landscape.',
    esotericTransmission:
      'Just east of Amsterdam lies **Naarden**, an entire town sculpted into an immaculate **six-pointed star** encircled by a double moat and outer diamond hornworks. In sacred geometry, the hexagram (*Seal of Solomon*) encodes the interlocking union of upward-pointing fire and downward-pointing water (*As Above, So Below*). Standing on its brick ramparts, the precision of its earth-and-water angles mirrors dozens of nearly identical star bastions scattered across five continents—raising profound questions about a shared, transcontinental geometric blueprint.',
    summary:
      'Intact six-pointed star-fortified town surrounded by double geometric moats and ravelin islands southeast of Amsterdam.',
    significance:
      'One of the best-preserved hexagram star cities anywhere on Earth.',
    facts: [
      { label: 'Geometry', value: '6-pointed hexagram' },
      { label: 'Water Rings', value: 'Double geometric moat' },
      { label: 'Diameter', value: '~1.1 km star span' },
    ],
    placeQuery: 'Naarden Vesting Netherlands',
    camera3D: { altitude: 10, range: 2200, tilt: 56, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-neuf-brisach',
    circuitId: 'star-forts',
    stopNumber: 4,
    degreeTitle: 'Bastion 04 · The Octagonal Sunburst',
    name: 'Neuf-Brisach — Vauban’s Octagonal Star',
    shortName: 'Neuf-Brisach',
    region: 'Alsace, Rhine Valley',
    country: 'France',
    lat: 48.0178,
    lng: 7.5283,
    category: 'star-fort',
    correspondences: ['8-Pointed Octagon', '48 Grid Blocks', 'Rhine Rift Alignment'],
    wtfHook:
      'An exact eight-pointed star enclosing a pristine checkerboard city of 48 square blocks beside the Rhine—looking from above like a cosmic microchip etched into the valley floor.',
    esotericTransmission:
      'Hover above the Upper Rhine plain at `48.02°N` and look down at **Neuf-Brisach**—the crowning masterwork attributed to royal master-builder Sébastien Le Prestre de Vauban. Built as a flawless **eight-sided star** with detached counterguards, half-moons, and a 48-block orthogonal street grid centered on a ceremonial square, Neuf-Brisach sits directly along the **Upper Rhine Graben**—a major continental tectonic rift where telluric and geomagnetic currents run strongly north-to-south through Europe.',
    summary:
      'Octagonal star-fortified city with detached outer star bastions and an exact orthogonal street mandala in the Rhine Valley.',
    significance:
      'Anchors the central European star-fort spine running from the Netherlands down through France to northern Italy.',
    facts: [
      { label: 'Geometry', value: '8-pointed octagonal star' },
      { label: 'Inner Grid', value: '48 symmetrical blocks' },
      { label: 'Location', value: 'Upper Rhine Graben' },
    ],
    placeQuery: 'Neuf-Brisach France',
    camera3D: { altitude: 195, range: 2200, tilt: 58, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-elvas',
    circuitId: 'star-forts',
    stopNumber: 5,
    degreeTitle: 'Bastion 05 · The Greatest Star Complex on Earth',
    name: 'Elvas & Forte da Graça — Iberian Megastar',
    shortName: 'Elvas Megastar',
    region: 'Alentejo',
    country: 'Portugal',
    lat: 38.8806,
    lng: -7.1636,
    category: 'star-fort',
    correspondences: ['Largest Dry-Ditch Star', 'Dual Hilltop Stars', 'Aqueduct Conduit'],
    wtfHook:
      'An astonishing jagged multi-pointed star city flanked by TWO detached hilltop star citadels—Forte de Santa Luzia and Forte da Graça—forming the largest bulwarked star network on the planet.',
    esotericTransmission:
      'Zoom out slightly over **Elvas** on the Portuguese-Spanish frontier and marvel at the sheer scale of this geometric complex: a sprawling **12-bastion star city** fed by the four-tiered **Amoreira Aqueduct**, flanked to the south by the jewel-like four-pointed **Fort Santa Luzia** and crowned to the north by the jaw-dropping **Forte da Graça**—a symmetrical concentric star atop Monte da Graça with a circular domed rotunda at its exact center. Esoteric researchers comparing Iberian star forts point to the recurring coupling of **monumental stone aqueducts + star bastions + central cisterns**, viewing them as integrated acoustic-hydraulic earth batteries.',
    summary:
      'World’s largest preserved bulwarked dry-ditch star fortress city linked to twin hilltop star citadels and a monumental stone aqueduct.',
    significance:
      'Forms the Atlantic Iberian gateway connecting Europe’s star-fort grid across the ocean to the Americas.',
    facts: [
      { label: 'Complex', value: 'Star city + 2 outer stars' },
      { label: 'Perimeter', value: '10 km jagged ramparts' },
      { label: 'Centerpiece', value: 'Forte da Graça Dome' },
    ],
    placeQuery: 'Forte de Nossa Senhora da Graca Elvas Portugal',
    camera3D: { altitude: 360, range: 4500, tilt: 58, heading: 15 },
    defaultZoom2D: 14,
  },
  {
    id: 'sf-almeida',
    circuitId: 'star-forts',
    stopNumber: 6,
    degreeTitle: 'Bastion 06 · The Twelve-Pointed Zodiac Star',
    name: 'Almeida — Twelve-Pointed Star Citadel',
    shortName: 'Almeida (12-Pt)',
    region: 'Beira Interior',
    country: 'Portugal',
    lat: 40.7258,
    lng: -6.9061,
    category: 'star-fort',
    correspondences: ['12-Pointed Star', 'Granite Plateau', 'Zodiacal Symmetry'],
    wtfHook:
      'Carved straight into a remote Iberian granite plateau, Almeida radiates twelve razor-sharp alternating star points—six great bastions interleaved with six triangular ravelins.',
    esotericTransmission:
      'High on a windswept granite shelf in northern Portugal lies **Almeida**—a breathtaking **twelve-pointed star** whose alternating six bastions and six ravelins mirror the twelvefold zodiacal division of the heavens. Cut directly into crystalline granite bedrock with subterranean vaulted casemates radiating beneath its walls, Almeida exemplifies how star-fort geometry appears even in remote highland interiors far from any ocean harbor.',
    summary:
      'Remarkable twelve-pointed hexagonal-and-ravelin star fortress town carved into a granite plateau in northern Portugal.',
    significance:
      'Demonstrates pristine twelvefold celestial symmetry across the Iberian star-bastion alignment.',
    facts: [
      { label: 'Geometry', value: '12-pointed star ring' },
      { label: 'Bedrock', value: 'Crystalline granite' },
      { label: 'Diameter', value: '650 m symmetrical span' },
    ],
    placeQuery: 'Fortaleza de Almeida Portugal',
    camera3D: { altitude: 760, range: 1800, tilt: 58, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-suomenlinna',
    circuitId: 'star-forts',
    stopNumber: 7,
    degreeTitle: 'Bastion 07 · The Nordic Archipelago Star',
    name: 'Suomenlinna — Six-Island Star Bastion',
    shortName: 'Suomenlinna',
    region: 'Helsinki Archipelago',
    country: 'Finland',
    lat: 60.1455,
    lng: 24.9881,
    category: 'star-fort',
    correspondences: ['60°N Northern Node', 'Granite Sea Islands', 'Subterranean Vaults'],
    wtfHook:
      'Spanning six granite islands at 60°N in the Baltic Sea, jagged star-bastion ramparts and vaulted stone tunnels lock an entire archipelago into a single harmonic geometry.',
    esotericTransmission:
      'Even near the 60th parallel north, the global star-fort pattern repeats without variation. Built across six glacially carved granite islands guarding Helsinki harbor, **Suomenlinna** weaves six kilometers of angled bastion walls, vaulted underground dry-docks, and a sacred geometric courtyard around the tomb of its founder, Augustin Ehrensvärd—a renowned mystic and Freemasonic visionary of the Swedish Enlightenment.',
    summary:
      'Expansive multi-island granite star fortress network spanning six Baltic archipelago islands off Helsinki.',
    significance:
      'Anchors the northern Baltic node of Europe’s geometric star-fort network.',
    facts: [
      { label: 'Latitude', value: '60.15°N' },
      { label: 'Islands', value: '6 linked granite isles' },
      { label: 'Walls', value: '6 km bastion stonework' },
    ],
    placeQuery: 'Suomenlinna Sea Fortress Helsinki Finland',
    camera3D: { altitude: 20, range: 3200, tilt: 58, heading: 330 },
    defaultZoom2D: 14,
  },
  {
    id: 'sf-fort-wood-liberty',
    circuitId: 'star-forts',
    stopNumber: 8,
    degreeTitle: 'Bastion 08 · The Eleven-Pointed Pedestal of Isis-Libertas',
    name: 'Fort Wood — Statue of Liberty 11-Point Star',
    shortName: 'Fort Wood (11-Pt)',
    region: 'New York Harbor',
    country: 'United States',
    lat: 40.6892,
    lng: -74.0445,
    category: 'star-fort',
    correspondences: ['11-Pointed Star Base', 'Masonic Cornerstone', 'Torch of Illumination'],
    wtfHook:
      'Millions photograph the Statue of Liberty every year without ever looking down: she stands squarely inside an unmistakable eleven-pointed granite star fort rising directly out of New York Harbor.',
    esotericTransmission:
      'Tilt the 3D camera straight over Liberty Island and look beneath the copper colossus: the Statue of Liberty does not rest on a simple square plaza—she rises out of the heart of **Fort Wood**, an extraordinary **eleven-pointed granite star fort**! In esoteric numerology and Kabbalah, **11** is the Master Gateway number (bridging the 10 Sephiroth via hidden Da’at), while the statue itself—sculpted by Freemason Frédéric Auguste Bartholdi and engineered by Gustave Eiffel—was originally conceived as a robed Egyptian torch-bearing goddess (*Egypt Carrying the Light to Asia*) for the Suez Canal before Grand Master William Brodie laid its Masonic cornerstone right inside this 11-pointed harbor star.',
    summary:
      'Eleven-pointed granite star fortress in Upper New York Bay forming the geometric base and outer courtyard of the Statue of Liberty.',
    significance:
      'Visibly unites the worldwide Star Fort architecture directly with the Masonic-Hermetic symbolism of New York Harbor.',
    facts: [
      { label: 'Geometry', value: '11-pointed granite star' },
      { label: 'Harbor Axis', value: 'New York Bay' },
      { label: 'Symbolism', value: 'Master 11 + Torch' },
    ],
    placeQuery: 'Statue of Liberty Fort Wood New York',
    camera3D: { altitude: 45, range: 650, tilt: 60, heading: 225 },
    defaultZoom2D: 17,
  },
  {
    id: 'sf-fort-mchenry',
    circuitId: 'star-forts',
    stopNumber: 9,
    degreeTitle: 'Bastion 09 · The Star-Spangled Pentagram',
    name: 'Fort McHenry — Pentagonal Harbor Star',
    shortName: 'Fort McHenry',
    region: 'Baltimore, Maryland',
    country: 'United States',
    lat: 39.2633,
    lng: -76.5797,
    category: 'star-fort',
    correspondences: ['5-Pointed Star', 'Chesapeake Node', 'Anthem Birthplace'],
    wtfHook:
      'The American national anthem was literally written while gazing at a razor-sharp five-pointed brick star fort jutting into Chesapeake Bay—just miles from Washington D.C.’s Masonic street geometry.',
    esotericTransmission:
      'Fly 35 miles northeast of Washington D.C. to the tip of Baltimore’s Locust Point peninsula: **Fort McHenry** forms a crisp, symmetrical **five-pointed brick star** surrounded by a triangular ravelin and outer tidal waters. Notice how the American East Coast—from Halifax and Quebec down through Fort Wood (New York), Fort McHenry (Baltimore), Fort Monroe (Virginia), Fort Sumter (Charleston), and Castillo de San Marcos (St. Augustine)—is strung like a luminous geomagnetic necklace of geometric star bastions placed at every major river estuary.',
    summary:
      'Symmetrical five-pointed brick star fortress guarding Baltimore Harbor on Chesapeake Bay, birthplace of The Star-Spangled Banner.',
    significance:
      'Links the American Atlantic star-fort spine directly beside the Washington D.C. Sovereign Triad node.',
    facts: [
      { label: 'Geometry', value: '5-pointed brick star' },
      { label: 'Estuary', value: 'Patapsco / Chesapeake' },
      { label: 'Distance to DC', value: '56 km northeast' },
    ],
    placeQuery: 'Fort McHenry National Monument Baltimore',
    camera3D: { altitude: 15, range: 1100, tilt: 58, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-san-marcos',
    circuitId: 'star-forts',
    stopNumber: 10,
    degreeTitle: 'Bastion 10 · The Living Coquina Shell Star',
    name: 'Castillo de San Marcos — Coquina Star Fort',
    shortName: 'San Marcos',
    region: 'St. Augustine, Florida',
    country: 'United States',
    lat: 29.8978,
    lng: -81.3114,
    category: 'star-fort',
    correspondences: ['Four Diamond Bastions', 'Coquina Shell Stone', '30°N Sacred Latitude'],
    wtfHook:
      'Standing near the exact 30°N Great Pyramid latitude on Florida’s Atlantic edge, this diamond-bastioned star fort is built from compressed ancient sea-shell stone (coquina) that literally absorbed cannonballs without cracking.',
    esotericTransmission:
      'Remarkably, **Castillo de San Marcos** sits at **`29.90°N`**—virtually the exact latitude of the **Great Pyramid of Giza** (`29.98°N`) across the Atlantic! Built from porous **coquina**—millions of compressed fossilized marine shells bonded by natural calcium carbonate—its four diamond-shaped corner bastions and water-filled moat face directly toward the **Bermuda Triangle** apex off the Florida coast. Because coquina compresses elastically rather than shattering, its resonant stone walls withstood every bombardment untouched, preserving a crystalline coastal star at the edge of the Atlantic anomaly zone.',
    summary:
      'Oldest masonry star fortress in the continental United States, constructed from shell-limestone coquina on St. Augustine’s Matanzas Bay.',
    significance:
      'Anchors the southern Atlantic star-fort corridor right at the 30°N latitude facing the Bermuda Triangle.',
    facts: [
      { label: 'Latitude', value: '29.90°N (~Giza lat)' },
      { label: 'Material', value: 'Compressed coquina shell' },
      { label: 'Geometry', value: '4 diamond bastions' },
    ],
    placeQuery: 'Castillo de San Marcos St Augustine Florida',
    camera3D: { altitude: 10, range: 900, tilt: 58, heading: 45 },
    defaultZoom2D: 17,
  },
  {
    id: 'sf-fort-jefferson',
    circuitId: 'star-forts',
    stopNumber: 11,
    degreeTitle: 'Bastion 11 · The Sixteen-Million-Brick Ocean Hex',
    name: 'Fort Jefferson — Dry Tortugas Sea Hexagon',
    shortName: 'Fort Jefferson',
    region: 'Dry Tortugas, Gulf of Mexico',
    country: 'United States',
    lat: 24.6286,
    lng: -82.8732,
    category: 'star-fort',
    correspondences: ['16 Million Bricks', '6-Sided Sea Island', '70 Miles Offshore'],
    wtfHook:
      'Seventy miles west of Key West in the open emerald ocean, an entire tiny coral island is covered wall-to-wall by a colossal six-sided brick bastion made of sixteen million hand-laid bricks—ringed by a shark-patrolled ocean moat.',
    esotericTransmission:
      'Drop down out of orbital space into the turquoise expanse of the **Dry Tortugas** (`24.63°N`) and ask yourself: *how and why* was the largest brick masonry structure in the Western Hemisphere—sixteen million bricks arranged in a massive **six-sided bastion hexagon** with corner watch-bastions and an encircling seawater moat—erected on a waterless 16-acre sandbar 70 miles out in the open sea? Guarding the exact oceanic gateway between the Gulf of Mexico and the **Bermuda Triangle**, Fort Jefferson radiates an unforgettable surreal presence from 3D orbit.',
    summary:
      'Colossal six-sided brick sea fortress occupying nearly the entire surface of Garden Key, 70 miles west of Key West in the open sea.',
    significance:
      'One of the most isolated and surreal geometric island fortresses anywhere on Earth.',
    facts: [
      { label: 'Masonry', value: '16 million bricks' },
      { label: 'Isolation', value: '113 km west of Key West' },
      { label: 'Geometry', value: 'Hexagonal island moat' },
    ],
    placeQuery: 'Fort Jefferson Dry Tortugas Florida',
    camera3D: { altitude: 10, range: 1100, tilt: 58, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-quebec-citadel',
    circuitId: 'star-forts',
    stopNumber: 12,
    degreeTitle: 'Bastion 12 · The St. Lawrence River Crown',
    name: 'Citadelle of Québec — Cap Diamant Star',
    shortName: 'Québec Star',
    region: 'Québec City',
    country: 'Canada',
    lat: 46.8075,
    lng: -71.2069,
    category: 'star-fort',
    correspondences: ['Cap Diamant Quartz', 'St. Lawrence Axis', 'Star Cliff Bastion'],
    wtfHook:
      'Crowning the sheer quartz-veined cliff of Cap Diamant 300 feet above the St. Lawrence River sits a sprawling jagged limestone star citadel—built directly above the ancient gateway to North America’s Great Lakes.',
    esotericTransmission:
      'High atop **Cap Diamant**—named by explorer Jacques Cartier for the glittering quartz crystals sparkling in its dark cliff face—sprawls the **Citadelle of Québec**, North America’s largest inhabited star fortress. Positioned right where the St. Lawrence River narrows into a dramatic geological throat, its jagged polygonal star ramparts anchor the northern anchor of the Atlantic seaboard star-fort chain.',
    summary:
      'Massive stone star fortress crowning the quartz-veined cliffs of Cap Diamant overlooking the St. Lawrence River.',
    significance:
      'Marks the northern St. Lawrence anchor of North America’s coastal star-fort geometry.',
    facts: [
      { label: 'Cliff Name', value: 'Cap Diamant (Quartz)' },
      { label: 'Elevation', value: '100 m above river' },
      { label: 'Span', value: '37-acre star citadel' },
    ],
    placeQuery: 'La Citadelle de Quebec Canada',
    camera3D: { altitude: 100, range: 1600, tilt: 60, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-castle-good-hope',
    circuitId: 'star-forts',
    stopNumber: 13,
    degreeTitle: 'Bastion 13 · The Southern Hemisphere Pentagram',
    name: 'Castle of Good Hope — Cape Pentagram',
    shortName: 'Cape Pentagram',
    region: 'Cape Town',
    country: 'South Africa',
    lat: -33.9258,
    lng: 18.4278,
    category: 'star-fort',
    correspondences: ['Exact 33.93°S Mirror', '5-Pointed Pentagram', 'Table Mountain Anchor'],
    wtfHook:
      'Look at the latitude: 33.93° SOUTH—an exact southern-hemisphere mirror of Parallel 33—where a razor-sharp five-pointed stone star fort sits directly beneath the flat-topped crystalline altar of Table Mountain.',
    esotericTransmission:
      'Check the coordinates of Cape Town’s **Castle of Good Hope**: **`33.93°S`**—literally the **antipodal southern-hemisphere mirror of the 33rd Parallel North**! Laid out in a flawless **five-pointed pentagram** of Robben Island slate and Table Mountain sandstone (its five bastions named Leerdam, Buuren, Katzenellenbogen, Nassau, and Oranje), this star bastion sits right where the cold Benguela Current of the Atlantic collides with the warm Agulhas Current of the Indian Ocean beneath the dramatic flat tabletop summit of **Table Mountain**—extending the global star-fort lattice all the way to Africa’s southern tip.',
    summary:
      'Symmetrical five-pointed stone star fortress standing at 33.93°S at the foot of Table Mountain in Cape Town.',
    significance:
      'Proves the global reach of star-fort geometry to the exact 33rd Parallel South in Africa.',
    facts: [
      { label: 'Exact Lat', value: '33.93°S (33° Mirror)' },
      { label: 'Geometry', value: '5-pointed pentagram' },
      { label: 'Ocean Nexus', value: 'Atlantic / Indian meet' },
    ],
    placeQuery: 'Castle of Good Hope Cape Town South Africa',
    camera3D: { altitude: 25, range: 1100, tilt: 58, heading: 200 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-galle-fort',
    circuitId: 'star-forts',
    stopNumber: 14,
    degreeTitle: 'Bastion 14 · The Coral-Stone Indian Ocean Star',
    name: 'Galle Fort — Sun, Moon & Star Bastions',
    shortName: 'Galle Fort',
    region: 'Southern Province',
    country: 'Sri Lanka',
    lat: 6.0267,
    lng: 80.217,
    category: 'star-fort',
    correspondences: ['Sun, Moon & Star Bastions', 'Coral & Granite Walls', 'Gravity Anomaly Zone'],
    wtfHook:
      'Its three colossal northern bastions are literally named the Sun, the Moon, and the Star—jutting on a granite-and-coral peninsula directly into the center of Earth’s deepest oceanic gravity low.',
    esotericTransmission:
      'Journey across the Indian Ocean to the southern tip of Sri Lanka (`6.03°N`), right beside the **Indian Ocean Geoid Low**—the single deepest gravitational trough on planet Earth! Jutting out on a rocky promontory stands **Galle Fort**, a sweeping coral-and-granite star fortress whose three monumental front bastions bear the unmistakable Hermetic names **Sun Bastion**, **Moon Bastion**, and **Star Bastion**. Remarkably, during the catastrophic 2004 Indian Ocean tsunami, the centuries-old geometric star ramparts of Galle absorbed and deflected the wall of water, shielding the historic town inside.',
    summary:
      'Granite-and-coral star-bastioned peninsula city in southern Sri Lanka featuring the Sun, Moon, and Star Bastions.',
    significance:
      'Links the global star-fort web across the Indian Ocean near Earth’s deepest gravity anomaly.',
    facts: [
      { label: 'Main Bastions', value: 'Sun, Moon & Star' },
      { label: 'Material', value: 'Coral & granite blocks' },
      { label: 'Geophysics', value: 'Indian Ocean Geoid Low' },
    ],
    placeQuery: 'Galle Dutch Fort Sri Lanka',
    camera3D: { altitude: 15, range: 2000, tilt: 58, heading: 15 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-intramuros',
    circuitId: 'star-forts',
    stopNumber: 15,
    degreeTitle: 'Bastion 15 · The Pacific Walled Star of Manila',
    name: 'Intramuros & Fort Santiago — Pacific Bastion',
    shortName: 'Intramuros',
    region: 'Manila Bay',
    country: 'Philippines',
    lat: 14.5906,
    lng: 120.9747,
    category: 'star-fort',
    correspondences: ['Volcanic Tuff Walls', 'Pasig Estuary Star', 'Manila Galleon Node'],
    wtfHook:
      'Carved from dark volcanic tuff stone at the mouth of the Pasig River, this sprawling jagged star-bastioned citadel once linked Asian silk, Mexican silver, and European geometry across the Pacific.',
    esotericTransmission:
      'On the western rim of the Pacific Ring of Fire (`14.59°N`), the volcanic-stone star ramparts of **Intramuros** and **Fort Santiago** guard the mouth of the Pasig River—built atop the older palisaded citadel of Rajah Sulayman. Connected across the ocean by the centuries-long **Manila–Acapulco Galleon route** (which terminated at yet another crisp pentagonal star fort, **Fort San Diego** in Acapulco!), Intramuros demonstrates how identical angular star-bastion layouts encircled the entire planet.',
    summary:
      'Historic volcanic-stone star-bastioned walled city at the mouth of Manila Bay’s Pasig River.',
    significance:
      'Connects the Indian Ocean star forts of Sri Lanka northward toward Japan’s extraordinary star citadel of Goryokaku.',
    facts: [
      { label: 'Stonework', value: 'Volcanic adobe tuff' },
      { label: 'Area', value: '64 hectares walled' },
      { label: 'Linkage', value: 'Pacific Galleon Grid' },
    ],
    placeQuery: 'Intramuros Fort Santiago Manila Philippines',
    camera3D: { altitude: 15, range: 2600, tilt: 56, heading: 45 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-goryokaku',
    circuitId: 'star-forts',
    stopNumber: 16,
    degreeTitle: 'Bastion 16 · The Cherry-Blossom Pentagram of Hokkaido',
    name: 'Goryōkaku — Five-Pointed Star of Hakodate',
    shortName: 'Goryōkaku',
    region: 'Hokkaido',
    country: 'Japan',
    lat: 41.7969,
    lng: 140.7569,
    category: 'star-fort',
    correspondences: ['5-Pointed Pentagram', '1,600 Cherry Trees', 'Tsugaru Strait Node'],
    wtfHook:
      'In northern Japan stands a breathtaking, razor-sharp five-pointed stone star floating inside a glowing moat—ringed by 1,600 cherry trees that turn the entire pentagram luminescent pink every spring.',
    esotericTransmission:
      'Complete our global Star Fort circuit on Japan’s northern island of Hokkaido (`41.80°N`) directly above **Goryōkaku** ("Five-Pointed Fort"). Designed by scholar Takeda Ayasaburō in 1855 using esoteric European geometric treatises studied through Dutch Nagasaki (*Rangaku*), Goryōkaku mirrors Fort Bourtange and Fort McHenry down to its razor-sharp **pentagram geometry**, polygonal granite wall foundation, and reflective water moat—confirming that from Italy and Holland to New York Harbor, South Africa, Sri Lanka, and northern Japan, a single universal geometric star pattern girdles the entire Earth.',
    summary:
      'Immaculate five-pointed granite star fortress encircled by a wide water moat and 1,600 sakura trees in Hakodate, Hokkaido.',
    significance:
      'The easternmost jewel of the global star-fort network, mirroring European and American pentagrams in exact symmetry.',
    facts: [
      { label: 'Geometry', value: '5-pointed pentagram' },
      { label: 'Moat Width', value: '30 m geometric water' },
      { label: 'Sakura Ring', value: '1,600+ cherry trees' },
    ],
    placeQuery: 'Goryokaku Park Hakodate Hokkaido Japan',
    camera3D: { altitude: 30, range: 1600, tilt: 58, heading: 0 },
    defaultZoom2D: 16,
  },
];

export const STAR_FORT_ARCS: CircuitArc[] = [
  {
    id: 'sf-arc-europe-spine',
    label: 'European Star-Bastion Spine (Suomenlinna → Bourtange → Naarden → Neuf-Brisach → Palmanova → Almeida → Elvas)',
    color: '#38bdf8e6',
    strokeColor2D: '#38bdf8',
    width: 3,
    geodesic: true,
    path: [
      { lat: 60.1455, lng: 24.9881 },
      { lat: 53.0067, lng: 7.1922 },
      { lat: 52.2953, lng: 5.1628 },
      { lat: 48.0178, lng: 7.5283 },
      { lat: 45.9058, lng: 13.3106 },
      { lat: 40.7258, lng: -6.9061 },
      { lat: 38.8806, lng: -7.1636 },
    ],
  },
  {
    id: 'sf-arc-atlantic-bridge',
    label: 'Transatlantic Star Resonance (Elvas → Québec → Fort Wood NYC → McHenry → San Marcos → Fort Jefferson)',
    color: '#e8b959d9',
    strokeColor2D: '#e8b959',
    width: 3,
    geodesic: true,
    path: [
      { lat: 38.8806, lng: -7.1636 },
      { lat: 46.8075, lng: -71.2069 },
      { lat: 40.6892, lng: -74.0445 },
      { lat: 39.2633, lng: -76.5797 },
      { lat: 29.8978, lng: -81.3114 },
      { lat: 24.6286, lng: -82.8732 },
    ],
  },
  {
    id: 'sf-arc-global-maritime',
    label: 'Hemispheric Maritime Star Ring (Elvas → Cape of Good Hope → Galle → Intramuros → Goryōkaku)',
    color: '#5ec99ad9',
    strokeColor2D: '#5ec99a',
    width: 2.8,
    geodesic: true,
    path: [
      { lat: 38.8806, lng: -7.1636 },
      { lat: -33.9258, lng: 18.4278 },
      { lat: 6.0267, lng: 80.217 },
      { lat: 14.5906, lng: 120.9747 },
      { lat: 41.7969, lng: 140.7569 },
    ],
  },
];

// ============================================================================
// CIRCUIT 6: DRAGON LINES — GLOBAL TELLURIC CURRENTS & SERPENT LORE (16 SITES)
// ============================================================================
export const DRAGON_LINE_SITES: AtlasSite[] = [
  {
    id: 'dr-serpent-mound',
    circuitId: 'dragon-lines',
    stopNumber: 1,
    degreeTitle: 'Vein 01 · The Meteor-Crater Earth Serpent',
    name: 'Great Serpent Mound — Astrobleme Dragon',
    shortName: 'Serpent Mound',
    region: 'Adams County, Ohio',
    country: 'United States',
    lat: 39.0254,
    lng: -83.4304,
    category: 'dragon',
    correspondences: ['1,348-ft Effigy', 'Impact Crater Fault', 'Solstice Alignment'],
    wtfHook:
      'A 1,348-foot undulating earth-serpent swallowing a cosmic egg—built directly atop the fractured magnetic rim of an ancient five-mile-wide meteorite impact crater.',
    esotericTransmission:
      'Begin the **Dragon Lines** transmission in southern Ohio (`39.03°N`), where ancient mound builders sculpted the **Great Serpent Mound**—a quarter-mile coiled earth dragon with seven sinuous bends aligned to the **summer solstice sunset** and the lunar standstills. What elevates this site into pure geomagnetic awe is what lies *beneath* its coils: the **Serpent Mound Cryptoexplosion Structure**, a massive five-mile-wide ancient meteorite impact crater whose deeply fractured bedrock creates measurable **gravity and magnetic anomalies**. Ancient geomancers across the world didn’t choose serpent imagery by accident—in earth-energy traditions, the **Dragon** or **Serpent** IS the visual emblem of undulating telluric currents flowing through fractured bedrock.',
    summary:
      'Quarter-mile prehistoric undulating serpent earthwork built directly upon the magnetically anomalous rim of an ancient impact crater in Ohio.',
    significance:
      'North America’s clearest terrestrial monument uniting serpent iconography, solstice astronomy, and deep-earth fault energy.',
    facts: [
      { label: 'Length', value: '411 m (1,348 ft)' },
      { label: 'Bedrock', value: '8 km impact crater' },
      { label: 'Alignment', value: 'Summer Solstice Sunset' },
    ],
    placeQuery: 'Serpent Mound State Memorial Ohio',
    camera3D: { altitude: 250, range: 950, tilt: 60, heading: 330 },
    defaultZoom2D: 17,
  },
  {
    id: 'dr-teotihuacan',
    circuitId: 'dragon-lines',
    stopNumber: 2,
    degreeTitle: 'Vein 02 · Temple of the Feathered Serpent',
    name: 'Teotihuacan — Quetzalcoatl & Liquid Mercury',
    shortName: 'Teotihuacan',
    region: 'Valley of Mexico',
    country: 'Mexico',
    lat: 19.6826,
    lng: -98.8467,
    category: 'dragon',
    correspondences: ['Quetzalcoatl', 'Subterranean Mercury', 'Mica-Lined Chambers'],
    wtfHook:
      'Beneath the stone heads of the Feathered Serpent at Teotihuacan, archaeologists uncovered a sealed underground tunnel glittering with metallic pyrite powder and pools of actual liquid mercury.',
    esotericTransmission:
      'Follow the American Dragon Spine south to the **Ciudadela of Teotihuacan** (`19.68°N`), where carved stone jaws of **Quetzalcoatl**—the Plumed Serpent-Dragon bridging Earth and Sky—burst from every tier of the stepped temple. In 2015, after excavating a sealed 330-foot subterranean tunnel directly beneath this Feathered Serpent pyramid, archaeologist Sergio Gómez discovered sparkling walls dusted with powdered iron pyrite ("fool’s gold" mimicking the starry cosmos) and **quantities of liquid elemental mercury** pooling inside the deepest chambers—alongside thick insulating sheets of imported Brazilian **mica** found elsewhere in the city. For esoteric investigators, the pairing of **Dragon symbolism + liquid mercury + mica insulation** speaks directly to ancient alchemical or energetic temple technology.',
    summary:
      'Monumental Pyramid of the Feathered Serpent housing a sealed subterranean tunnel containing metallic pyrite dust and pools of liquid mercury.',
    significance:
      'Centers Mesoamerica’s Feathered Serpent tradition on verified subterranean alchemical-mineral anomalies.',
    facts: [
      { label: 'Deity', value: 'Quetzalcoatl (Dragon)' },
      { label: 'Sub-Tunnel', value: '103 m + liquid mercury' },
      { label: 'Mineral', value: 'Imported mica sheets' },
    ],
    placeQuery: 'Temple of the Feathered Serpent Teotihuacan Mexico',
    camera3D: { altitude: 2290, range: 1600, tilt: 60, heading: 345 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-chichen-itza',
    circuitId: 'dragon-lines',
    stopNumber: 3,
    degreeTitle: 'Vein 03 · The Equinox Shadow-Serpent',
    name: 'Chichén Itzá — Descent of Kukulkan',
    shortName: 'Kukulkan',
    region: 'Yucatán Peninsula',
    country: 'Mexico',
    lat: 20.6843,
    lng: -88.5678,
    category: 'dragon',
    correspondences: ['Equinox Light Dragon', 'Subterranean Cenote', 'Acoustic Chirp'],
    wtfHook:
      'Twice every year on the exact equinox afternoon, seven sunlit triangles slither down the pyramid’s balustrade to join the carved stone serpent head at the base—directly above a hidden subterranean cenote cavern.',
    esotericTransmission:
      'Stand before **El Castillo** at **Chichén Itzá** (`20.68°N`) on March 20 or September 22: as the afternoon sun drops, the stepped pyramid’s nine terraces cast an unmistakable **undulating serpent of golden light** descending the northern stairway to animate the giant carved stone heads of **Kukulkan** (the Mayan Feathered Dragon). Modern electrical-resistivity imaging revealed that the pyramid itself was purposefully positioned **directly over a submerged limestone cenote** filled with subterranean water—and clapping your hands in front of its steps produces a crystalline acoustic echo mimicking the call of the sacred quetzal bird. Light, sound, water, and dragon geometry fused into a single living instrument.',
    summary:
      'Astronomical Maya pyramid engineered over a subterranean cenote to project a descending serpent of sunlight every equinox.',
    significance:
      'Demonstrates precision solar-acoustic serpent architecture linking sky rhythms to underground water.',
    facts: [
      { label: 'Steps', value: '365 (solar year)' },
      { label: 'Equinox', value: '7 light triangles' },
      { label: 'Beneath', value: 'Subterranean cenote' },
    ],
    placeQuery: 'El Castillo Chichen Itza Mexico',
    camera3D: { altitude: 30, range: 1200, tilt: 60, heading: 180 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-aramu-muru',
    circuitId: 'dragon-lines',
    stopNumber: 4,
    degreeTitle: 'Vein 04 · Portal of the Andean Amaru Dragon',
    name: 'Aramu Muru & Lake Titicaca — Gate of the Gods',
    shortName: 'Aramu Muru',
    region: 'Puno, Altiplano',
    country: 'Peru',
    lat: -16.0185,
    lng: -69.5917,
    category: 'dragon',
    correspondences: ['Amaru (Andean Dragon)', 'Hayu Marca Portal', 'Golden Solar Disc'],
    wtfHook:
      'Carved seamlessly into a sheer red-sandstone cliff beside Lake Titicaca stands a 23-foot square recessed "doorway to nowhere"—named after the Lemurian-Incan priest Amaru (Serpent-Dragon) Muru.',
    esotericTransmission:
      'Ascend to 12,500 feet on the shores of **Lake Titicaca** (`16.02°S`), where the mountain backbone of the Andes forms the great **Amaru**—the subterranean-and-celestial **Andean Dragon-Serpent** connecting Earth, water, and the Milky Way. Cut cleanly into a towering wall of red sandstone at **Hayu Marca** stands the **Puerta de Aramu Muru** ("Gate of the Gods"): a seven-meter recessed stone portal enclosing a human-sized alcove with a smooth circular indentation at solar-plexus height. Local Aymara elders and esoteric keepers preserve the tradition that during the Spanish conquest, high priest **Aramu Muru** fled Cusco’s Coricancha carrying the **Golden Solar Disc of the Seven Rays**, pressed it into this circular recess, and walked straight into a tunnel of blue light—while visitors today still lean their foreheads into the stone niche reporting humming vibrations and vivid visions of star fields.',
    summary:
      'Enigmatic seven-meter stone doorway carved directly into a red sandstone cliff face above Lake Titicaca, sacred to Andean Amaru serpent-dragon lore.',
    significance:
      'Anchors the South American Andean Dragon Spine running from Peru’s sacred lakes down the Cordillera.',
    facts: [
      { label: 'Portal Size', value: '7 m × 7 m carved rock' },
      { label: 'Elevation', value: '3,850 m Altiplano' },
      { label: 'Tradition', value: 'Amaru (Andean Dragon)' },
    ],
    placeQuery: 'Aramu Muru Hayu Marca Peru',
    camera3D: { altitude: 3860, range: 1800, tilt: 62, heading: 200 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-avebury-dragon',
    circuitId: 'dragon-lines',
    stopNumber: 5,
    degreeTitle: 'Vein 05 · The Twin Intertwining British Dragons',
    name: 'Avebury Henge & Silbury Hill — Michael & Mary Current',
    shortName: 'Avebury Dragon',
    region: 'Wiltshire',
    country: 'England',
    lat: 51.4286,
    lng: -1.8542,
    category: 'dragon',
    correspondences: ['Michael & Mary Currents', 'Serpent Stone Avenues', 'Silbury Mound'],
    wtfHook:
      'The largest megalithic stone circle in the world—originally flanked by two mile-long sinuous avenues of standing stones forming a giant cosmic serpent slithering across the Wiltshire chalk.',
    esotericTransmission:
      'Enter the heart of British **Dragon Current** geomancy at **Avebury** (`51.43°N`). In the 1720s, antiquarian William Stukeley mapped Avebury’s colossal stone ring together with its twin winding stone avenues—**West Kennet** and **Beckhampton**—revealing an unmistakable **Serpent passing through a Solar Circle** (the ancient *Dracontium* temple). Centuries later, dowsers **Hamish Miller and Paul Broadhurst** (*The Sun and the Serpent*) traced two undulating planetary telluric currents—the solar masculine **Michael Line** and lunar feminine **Mary Line**—coiling around each other like a living Caduceus across all of southern England and knotting directly through Avebury’s giant sarsen stones and neighboring **Silbury Hill**.',
    summary:
      'World’s largest megalithic stone circle with winding ceremonial avenues, central node of the intertwining Michael and Mary dragon currents.',
    significance:
      'The classic Western nexus where physical megalithic serpent avenues match dowsed telluric dragon currents.',
    facts: [
      { label: 'Circle Span', value: '331 m diameter' },
      { label: 'Currents', value: 'Michael & Mary Helix' },
      { label: 'Nearby Peak', value: 'Silbury Hill (40 m)' },
    ],
    placeQuery: 'Avebury Stone Circle Wiltshire UK',
    camera3D: { altitude: 160, range: 1800, tilt: 58, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-glastonbury-tor',
    circuitId: 'dragon-lines',
    stopNumber: 6,
    degreeTitle: 'Vein 06 · Heart Chakra of the Island Dragon',
    name: 'Glastonbury Tor — The Terraced Dragon Labyrinth',
    shortName: 'Glastonbury Tor',
    region: 'Somerset',
    country: 'England',
    lat: 51.1445,
    lng: -2.6986,
    category: 'dragon',
    correspondences: ['7 Terraced Coils', 'Red & White Springs', 'Isle of Avalon'],
    wtfHook:
      'A conical hill sculpted into seven mysterious spiral terraces—crowned by St. Michael’s roofless tower right above twin red iron-rich and white calcite springs bubbling out of the earth side by side.',
    esotericTransmission:
      'Where the **Michael** and **Mary** dragon currents cross in Somerset rises **Glastonbury Tor** (`51.14°N`), the storied **Isle of Avalon**. Notice the two diametrically opposite springs emerging side by side at the Tor’s foot: the **Chalice Well (Red Spring)**, rich in iron oxide, and the **White Spring**, rich in calcium—a literal geological manifestation of the **Red Dragon and White Dragon** of Arthurian prophecy (*Merlin’s Vortigern Vision*) locked beneath the earth! Ascending the Tor’s seven symmetrical hillside terraces feels like walking a three-dimensional Cretan labyrinth straight into the solar tower of St. Michael, tamer of the telluric dragon.',
    summary:
      'Terraced conical hill crowned by St. Michael’s Tower above the twin Red and White Springs at the crossing of the Michael and Mary currents.',
    significance:
      'Embodies the alchemical Red and White Dragons of British geomancy and Arthurian sacred landscape lore.',
    facts: [
      { label: 'Terraces', value: '7 spiral earth coils' },
      { label: 'Twin Springs', value: 'Red Iron / White Calcite' },
      { label: 'Summit', value: 'St. Michael’s Tower' },
    ],
    placeQuery: 'Glastonbury Tor Somerset UK',
    camera3D: { altitude: 158, range: 1400, tilt: 60, heading: 45 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-ljubljana-dragon',
    circuitId: 'dragon-lines',
    stopNumber: 7,
    degreeTitle: 'Vein 07 · The Alpine Dragon Marsh Gate',
    name: 'Ljubljana — City of the Winged Dragon',
    shortName: 'Ljubljana',
    region: 'Central Slovenia',
    country: 'Slovenia',
    lat: 46.052,
    lng: 14.5105,
    category: 'dragon',
    correspondences: ['Jason & the Argonauts', '4 Copper Dragons', 'Alpine Telluric Gate'],
    wtfHook:
      'Four fierce copper-green winged dragons guard the crossing of the Ljubljanica River—a city whose coat of arms, hilltop castle, and founding myth all honor the dragon of the great primordial marsh.',
    esotericTransmission:
      'Follow the European Dragon Current southeast across the Alps into the misty basin of **Ljubljana** (`46.05°N`), where ancient Argonaut tradition records **Jason and his companions** sailing up the Danube and Sava rivers to encounter the great **Marsh Dragon** guarding the Ljubljana Moor. Today four dramatic Art Nouveau copper dragons stand sentinel over the **Dragon Bridge**, while geomancers mapping Central Europe’s karst limestone cave rivers note that Ljubljana sits atop a colossal subterranean aquifer nexus connecting the Adriatic to the Danube basin.',
    summary:
      'Slovenian capital guarding the Ljubljana Moor, watched over by the iconic four copper dragons of the Dragon Bridge and Castle Hill.',
    significance:
      'Marks the Alpine-Adriatic karst threshold along Europe’s eastbound telluric dragon spine.',
    facts: [
      { label: 'Emblem', value: 'Green Winged Dragon' },
      { label: 'Origin Lore', value: 'Jason & Argonauts' },
      { label: 'Terrain', value: 'Subterranean karst basin' },
    ],
    placeQuery: 'Dragon Bridge Ljubljana Slovenia',
    camera3D: { altitude: 300, range: 1400, tilt: 60, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-wawel-krakow',
    circuitId: 'dragon-lines',
    stopNumber: 8,
    degreeTitle: 'Vein 08 · The Wawel Chakra & Dragon’s Den',
    name: 'Wawel Hill — Dragon’s Den & Earth Chakra',
    shortName: 'Wawel Chakra',
    region: 'Kraków',
    country: 'Poland',
    lat: 50.054,
    lng: 19.9354,
    category: 'dragon',
    correspondences: ['Smok Wawelski Cave', '7 Planetary Chakras', 'Vistula Limestone Bend'],
    wtfHook:
      'Beneath Kraków’s royal cathedral hill yawns the Dragon’s Den (*Smocza Jama*)—and inside Wawel Castle’s courtyard sits a stone wall revered across Hindu and Western esotericism as one of Earth’s seven Chakras.',
    esotericTransmission:
      'Stand beside the bend of the Vistula River at **Wawel Hill** (`50.05°N`), where two astonishing esoteric streams converge in a single limestone outcrop. Deep beneath the hill’s western flank opens **Smocza Jama** (the cave of **Smok Wawelski**, the legendary Wawel Dragon commemorated by a fire-breathing bronze statue at its mouth). Directly above that cave, in the corner of Wawel’s arcaded courtyard near St. Gereon’s chapel, lies the famous **Wawel Chakra**—a subtle geomagnetic radiation point documented by Indian and Polish esoteric researchers as one of seven planetary energy centers alongside Delphi, Jerusalem, Rome, Mecca, Delhi, and Velehrad. Even today, visitors quietly press their palms against the warm limestone wall above the Dragon’s Den.',
    summary:
      'Royal limestone citadel overlooking the Vistula River housing both the cavernous Dragon’s Den and the revered Wawel Earth Chakra.',
    significance:
      'Unites Central European dragon-cave folklore with one of the continent’s most celebrated planetary chakra points.',
    facts: [
      { label: 'Cavern', value: 'Smocza Jama (270 m)' },
      { label: 'Energy Node', value: 'Wawel Earth Chakra' },
      { label: 'River', value: 'Vistula limestone bend' },
    ],
    placeQuery: 'Wawel Royal Castle Dragons Den Krakow Poland',
    camera3D: { altitude: 230, range: 1400, tilt: 60, heading: 45 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-delphi-python',
    circuitId: 'dragon-lines',
    stopNumber: 9,
    degreeTitle: 'Vein 09 · Sanctuary of the Earth-Dragon Python',
    name: 'Delphi — Navel Stone & Python Rift',
    shortName: 'Delphi Python',
    region: 'Mount Parnassus',
    country: 'Greece',
    lat: 38.4824,
    lng: 22.501,
    category: 'dragon',
    correspondences: ['Python Earth-Dragon', 'Omphalos (World Navel)', 'Crossed Tectonic Faults'],
    wtfHook:
      'Before Apollo ever claimed Delphi, its prophetic fissure belonged to Python—the primordial Earth-Dragon coiled around the Omphalos stone right where two active geological fault lines intersect beneath the temple.',
    esotericTransmission:
      'On the dramatic cliffs of **Mount Parnassus** (`38.48°N`) sits **Delphi**, revered throughout antiquity as the **Omphalos**—the literal navel of Earth. Long before solar Apollo arrived, this chasm belonged to Gaia and her guardian earth-dragon **Python**, whose name literally survives in the oracle’s title: the **Pythia**. Geological mapping confirmed that the Temple of Apollo sits squarely atop the **exact intersection of two deep tectonic faults** (the Delphi and Kerna faults), releasing sweet-scented subterranean ethylene vapors straight up into the *adytum* prophetic chamber. In the classical world, "slaying the dragon" was the poetic code for harnessing a raw telluric fault line and crowning it with a temple.',
    summary:
      'Ancient Greek prophetic sanctuary perched on the intersection of two active tectonic faults on Mount Parnassus, original realm of the Dragon Python.',
    significance:
      'Reveals the literal geophysical root of Mediterranean dragon-slaying myths: active earth-energy fault intersections.',
    facts: [
      { label: 'Guardian', value: 'Python (Earth-Dragon)' },
      { label: 'Geology', value: '2 crossed active faults' },
      { label: 'Relic', value: 'Omphalos Navel Stone' },
    ],
    placeQuery: 'Temple of Apollo Delphi Greece',
    camera3D: { altitude: 570, range: 1600, tilt: 64, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-bhutan-druk-yul',
    circuitId: 'dragon-lines',
    stopNumber: 10,
    degreeTitle: 'Vein 10 · Kingdom of the Thunder Dragon',
    name: 'Paro Taktsang — Druk Yul (Thunder Dragon Land)',
    shortName: 'Thunder Dragon',
    region: 'Paro Valley',
    country: 'Bhutan',
    lat: 27.4919,
    lng: 89.3635,
    category: 'dragon',
    correspondences: ['Druk Yul (Dragon Land)', '3,120 m Cliff Nest', 'Guru Rinpoche'],
    wtfHook:
      'Clinging impossibly to a sheer 3,000-foot vertical granite wall in the only nation on Earth officially named the Land of the Thunder Dragon (*Druk Yul*)—guarded by a white jewel-bearing dragon on its flag.',
    esotericTransmission:
      'Follow the great Himalayan Dragon Spine eastward from Mount Kailash into **Bhutan**—known to its own people as **Druk Yul**, the **Land of the Thunder Dragon**, where storms echoing down the alpine valleys are heard as the voice of the sky-dragon *Druk*. Clinging ten thousand feet up a sheer vertical cliff face hangs **Paro Taktsang (Tiger’s Nest)** (`27.49°N`), built around the meditation cave where tantric master **Padmasambhava** arrived riding a flaming celestial tigress in the 8th century to harmonize the local mountain spirits and seal hidden spiritual treasures (*terma*) inside the Himalayan rock.',
    summary:
      'Cliffside Himalayan monastery suspended 900 meters above Paro Valley in Bhutan, the Land of the Thunder Dragon.',
    significance:
      'Marks the eastern Himalayan dragon-vein stronghold connecting Tibet’s sacred mountains to East Asia.',
    facts: [
      { label: 'Elevation', value: '3,120 m (10,240 ft)' },
      { label: 'Nation Name', value: 'Druk Yul (Thunder Dragon)' },
      { label: 'Sanctum', value: 'Taktsang Cliff Cave' },
    ],
    placeQuery: 'Paro Taktsang Tigers Nest Bhutan',
    camera3D: { altitude: 3100, range: 1800, tilt: 66, heading: 60 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-kunlun-spine',
    circuitId: 'dragon-lines',
    stopNumber: 11,
    degreeTitle: 'Vein 11 · The Mother of All Dragon Veins',
    name: 'Kunlun Mountains — Source of the Longmai',
    shortName: 'Kunlun Longmai',
    region: 'Qinghai / Tibetan Rim',
    country: 'China',
    lat: 35.72,
    lng: 94.38,
    category: 'dragon',
    correspondences: ['Longmai Origin', 'Queen Mother of the West', 'Three Great Dragon Ridges'],
    wtfHook:
      'In five thousand years of Chinese Feng Shui geomancy, every single Dragon Vein (*Longmai*) running across East Asia—the Northern, Central, and Southern Dragons—is traced back to this towering 20,000-foot mountain womb.',
    esotericTransmission:
      'Welcome to the **Ancestor Mountain (*Zushan*)** of classical East Asian geomancy. In imperial **Feng Shui**, mountains are not dead rock—they are the living spine of the **Earth Dragon (*Long*)**, and the subtle currents of *Qi* streaming down their ridges are **Dragon Veins (*Longmai*)**. Master geomancers traced three colossal planetary Dragon Veins radiating eastward out of the snowy **Kunlun Mountains** (`35.7°N, 94.4°E`): the Northern Dragon sweeping toward Beijing and the Great Wall, the Central Dragon feeding Xi’an and Wudangshan, and the Southern Dragon running toward the Yangtze and Hong Kong. Daoist scripture likewise places the immortal palace of **Xiwangmu** (Queen Mother of the West) and the Peaches of Immortality high within these luminous jade-bearing peaks.',
    summary:
      'Vast 3,000-kilometer Tibetan-rim mountain range revered in Daoist cosmology and Feng Shui as the primordial origin of all East Asian Dragon Veins.',
    significance:
      'The true headwaters of classical *Longmai* (Dragon Vein) planetary geomancy.',
    facts: [
      { label: 'Range Span', value: '3,000 km spine' },
      { label: 'Geomancy', value: 'Source of 3 Longmai' },
      { label: 'Mineral', value: 'Sacred Kunlun Jade' },
    ],
    placeQuery: 'Kunlun Mountains Pass Qinghai China',
    camera3D: { altitude: 4800, range: 65000, tilt: 60, heading: 80 },
    defaultZoom2D: 9,
  },
  {
    id: 'dr-great-wall-ridge',
    circuitId: 'dragon-lines',
    stopNumber: 12,
    degreeTitle: 'Vein 12 · The Ten-Thousand-Mile Stone Dragon',
    name: 'Great Wall — Jinshanling Mountain Dragon Spine',
    shortName: 'Stone Dragon Wall',
    region: 'Hebei / Beijing Rim',
    country: 'China',
    lat: 40.6758,
    lng: 117.2431,
    category: 'dragon',
    correspondences: ['Northern Dragon Ridge', '21,000 km Spine', 'Imperial Feng Shui'],
    wtfHook:
      'Rather than taking the easy valley floor, the Great Wall climbs the sharpest, highest knife-edge mountain crests for thousands of miles—tracing the exact serpentine spine of China’s Northern Dragon Vein.',
    esotericTransmission:
      'Zoom into the jagged ridges of **Jinshanling** (`40.68°N`) and see why Chinese poets never called the Great Wall a fence—they called it the **Sleeping Stone Dragon**. Guided by imperial *Feng Shui* masters tracking the Northern **Longmai** sweeping east from Kunlun toward the Bohai Sea (where the wall’s easternmost terminus at Shanhaiguan literally plunges into the waves as **Laolongtou — "Old Dragon’s Head"**), builders anchored every watchtower atop geomagnetic mountain peaks to lock the empire’s terrestrial *Qi* into a continuous dragon spine.',
    summary:
      'Dramatic mountain-crest sector of the Great Wall snaking along the knife-edge Northern Dragon Vein north of Beijing.',
    significance:
      'The largest architectural tracing of a continental Dragon Vein ever constructed by human hands.',
    facts: [
      { label: 'Total Span', value: '21,196 km' },
      { label: 'Sea End', value: 'Old Dragon’s Head' },
      { label: 'Geomancy', value: 'Northern Longmai' },
    ],
    placeQuery: 'Jinshanling Great Wall China',
    camera3D: { altitude: 680, range: 3200, tilt: 64, heading: 60 },
    defaultZoom2D: 14,
  },
  {
    id: 'dr-angkor-nagas',
    circuitId: 'dragon-lines',
    stopNumber: 13,
    degreeTitle: 'Vein 13 · The Seven-Headed Naga Bridges',
    name: 'Angkor Thom — Giant Naga Serpent Causeway',
    shortName: 'Angkor Nagas',
    region: 'Siem Reap',
    country: 'Cambodia',
    lat: 13.4316,
    lng: 103.8589,
    category: 'dragon',
    correspondences: ['7-Headed Naga King', 'Churning of Ocean', 'Draco Constellation'],
    wtfHook:
      'Every bridge entering the sacred square city of Angkor Thom is flanked by 54 gods and 54 demons pulling the giant body of Vasuki, the seven-headed cosmic Serpent-Dragon—mirroring the constellation Draco overhead.',
    esotericTransmission:
      'Cross the South Gate of **Angkor Thom** (`13.43°N`), where a monumental stone causeway turns the Hindu-Buddhist creation myth of the **Churning of the Milky Ocean** into three-dimensional stone: 54 *Devas* and 54 *Asuras* (108 cosmic figures) grip the scaly body of the seven-headed **Naga Dragon-Serpent Vasuki** as a bridge between the profane earth and the sacred interior of Mount Meru. Remarkably, archaeoastronomers Graham Hancock and Robert Bauval demonstrated that the entire sprawling layout of Angkor’s temples mirrors the **constellation Draco (the Celestial Dragon)** as it stood on the spring equinox horizon of 10,500 BCE—making Angkor a terrestrial mirror of the Sky Dragon itself.',
    summary:
      'Monumental South Gate causeway of Angkor Thom lined with 108 giant figures gripping the seven-headed Naga dragon-serpent.',
    significance:
      'Directly links Southeast Asia’s sacred Naga-dragon cosmology with the celestial constellation Draco.',
    facts: [
      { label: 'Figures', value: '108 Devas & Asuras' },
      { label: 'Serpent', value: '7-headed Naga Vasuki' },
      { label: 'Sky Mirror', value: 'Constellation Draco' },
    ],
    placeQuery: 'South Gate of Angkor Thom Cambodia',
    camera3D: { altitude: 30, range: 1200, tilt: 60, heading: 0 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-mount-fuji',
    circuitId: 'dragon-lines',
    stopNumber: 14,
    degreeTitle: 'Vein 14 · The Volcanic Dragon Crown of Japan',
    name: 'Mount Fuji & Aokigahara Magnetic Forest',
    shortName: 'Mount Fuji',
    region: 'Honshu',
    country: 'Japan',
    lat: 35.3606,
    lng: 138.7274,
    category: 'dragon',
    correspondences: ['Triple Tectonic Junction', 'Iron-Rich Basalt', 'Ryūmyaku (Dragon Vein)'],
    wtfHook:
      'Rising directly above the rare triple junction of three continental tectonic plates, Japan’s supreme sacred cone sits at the focal head of East Asia’s Pacific Dragon Vein (*Ryūmyaku*)—beside a dense magnetic basalt forest.',
    esotericTransmission:
      'In Japanese geomancy (*Fūsui*), **Mount Fuji** (`35.36°N`) is the radiant crown of the archipelago’s **Ryūmyaku** (Dragon Pulse)—rising 12,389 feet straight over the rare **triple tectonic junction** where the Philippine Sea, Amurian, and Okhotsk plates grind together beneath Honshu. Just northwest of its base stretches the iron-rich volcanic lava field of **Aokigahara**, dense with magnetite basalt that deflects magnetic compass needles, while directly south off its flank opens the **Dragon’s Triangle (*Ma-no Umi*)**—linking Fuji’s fire-dragon peak straight into the pelagic Pacific vortex.',
    summary:
      'Iconic triple-plate volcanic cone anchoring Japan’s Ryūmyaku (Dragon Pulse) between magnetite lava forests and the offshore Dragon’s Sea.',
    significance:
      'Connects the East Asian continental Longmai currents directly into the Pacific Ring of Fire.',
    facts: [
      { label: 'Elevation', value: '3,776 m (12,389 ft)' },
      { label: 'Tectonics', value: 'Triple plate junction' },
      { label: 'Geomancy', value: 'Ryūmyaku Dragon Pulse' },
    ],
    placeQuery: 'Mount Fuji Japan',
    camera3D: { altitude: 3600, range: 16000, tilt: 62, heading: 320 },
    defaultZoom2D: 11,
  },
  {
    id: 'dr-dragons-triangle',
    circuitId: 'dragon-lines',
    stopNumber: 15,
    degreeTitle: 'Vein 15 · Ma-no Umi — The Abyssal Dragon’s Sea',
    name: 'Dragon’s Triangle — Miyakejima & Izu Trench',
    shortName: 'Dragon’s Triangle',
    region: 'Philippine Sea / Izu Arc',
    country: 'Japan / Pacific',
    lat: 30.0,
    lng: 140.0,
    category: 'dragon',
    correspondences: ['Ma-no Umi (Devil’s Sea)', 'Submarine Dragons', '30°N Planetary Vortex'],
    wtfHook:
      'For millennia, Japanese sea lore spoke of subterranean dragons dwelling beneath this volcanic triangle south of Tokyo—the exact Pacific mirror of the Bermuda Triangle where compass needles spin and vessels vanish.',
    esotericTransmission:
      'Plunge southward from Mount Fuji into the deep sapphire triangle bounded by **Miyakejima, Iwo Jima, and Guam** (`30.0°N, 140.0°E`): **Ma-no Umi**—the **Dragon’s Triangle (Devil’s Sea)**. Situated at the exact 30°N mirror latitude of the Bermuda Triangle, these waters sit directly over plunging nine-kilometer oceanic subduction trenches and active submarine calderas. For centuries, Japanese mariners attributed the sudden emerald sea-glows, erratic compass swings, and inexplicable disappearances of ships and aircraft—including the 1952 research vessel *Kaiyo Maru No. 5*—to immense **sea-dragons** stirring in the abyss below.',
    summary:
      'Pacific oceanic anomaly triangle south of Tokyo above the active Izu-Bonin volcanic arc and deep subduction trench.',
    significance:
      'Forms the pelagic eastern vortex twin to the Atlantic Bermuda Triangle on Earth’s planetary dragon grid.',
    facts: [
      { label: 'Center Coord', value: '30.0°N, 140.0°E' },
      { label: 'Trench Depth', value: '9,780 m Izu-Ogasawara' },
      { label: 'Twin Vortex', value: 'Bermuda Triangle' },
    ],
    placeQuery: 'Izu Islands Philippine Sea Japan',
    camera3D: { altitude: 0, range: 950000, tilt: 30, heading: 0 },
    defaultZoom2D: 5,
  },
  {
    id: 'dr-uluru-rainbow-serpent',
    circuitId: 'dragon-lines',
    stopNumber: 16,
    degreeTitle: 'Vein 16 · The Dreamtime Rainbow Serpent',
    name: 'Uluru — Heart of the Rainbow Serpent',
    shortName: 'Uluru Serpent',
    region: 'Red Centre, Northern Territory',
    country: 'Australia',
    lat: -25.3444,
    lng: 131.0369,
    category: 'dragon',
    correspondences: ['Rainbow Serpent (Wanampi)', '6 km Deep Monolith', 'Songline Nexus'],
    wtfHook:
      'What rises 1,142 feet out of Australia’s desert heart is only the tip of an iceberg—this iron-rich arkose monolith plunges nearly four miles straight down into Earth’s crust at the crossing of continental Songlines.',
    esotericTransmission:
      'Complete the global **Dragon Lines** journey in the glowing crimson heart of Australia at **Uluru** (`25.34°S`). For the Anangu traditional custodians—whose unbroken **Tjukurpa (Dreamtime)** cosmology stretches back tens of thousands of years—the continent is woven together by invisible energetic tracks (**Songlines**) carved by ancestral serpent beings, including the **Rainbow Serpent (*Wanampi*)** and the great battle of **Kuniya (the woma python)** along Uluru’s southern cliffs. Geologically, Uluru is an inverted vertical mountain tip plunging **up to 6 kilometers deep into the continental plate**, making it a planetary grounding crystal anchoring the Southern Hemisphere’s living earth-dragon web.',
    summary:
      'Colossal iron-rich sandstone monolith plunging kilometers beneath Australia’s Red Centre at the sacred nexus of Aboriginal Songlines and Rainbow Serpent cosmology.',
    significance:
      'Anchors the Southern Hemisphere’s oldest unbroken serpent-earth-grid tradition (Songlines).',
    facts: [
      { label: 'Underground Depth', value: '~5–6 km into crust' },
      { label: 'Tradition', value: 'Anangu Tjukurpa' },
      { label: 'Grid', value: 'Continental Songlines' },
    ],
    placeQuery: 'Uluru Ayers Rock Australia',
    camera3D: { altitude: 680, range: 4800, tilt: 62, heading: 45 },
    defaultZoom2D: 14,
  },
];

export const DRAGON_LINE_ARCS: CircuitArc[] = [
  {
    id: 'dr-arc-americas-serpent',
    label: 'American Plumed Serpent Spine (Serpent Mound → Chichén Itzá → Teotihuacan → Aramu Muru)',
    color: '#10b981e6',
    strokeColor2D: '#10b981',
    width: 3.2,
    geodesic: true,
    path: [
      { lat: 39.0254, lng: -83.4304 },
      { lat: 20.6843, lng: -88.5678 },
      { lat: 19.6826, lng: -98.8467 },
      { lat: -16.0185, lng: -69.5917 },
    ],
  },
  {
    id: 'dr-arc-europe-dragon',
    label: 'European Telluric Dragon Spine (Glastonbury → Avebury → Ljubljana → Wawel Chakra → Delphi)',
    color: '#34d399e6',
    strokeColor2D: '#34d399',
    width: 3.2,
    geodesic: true,
    path: [
      { lat: 51.1445, lng: -2.6986 },
      { lat: 51.4286, lng: -1.8542 },
      { lat: 46.052, lng: 14.5105 },
      { lat: 50.054, lng: 19.9354 },
      { lat: 38.4824, lng: 22.501 },
    ],
  },
  {
    id: 'dr-arc-asian-longmai',
    label: 'Great Asian Longmai Dragon Veins (Delphi → Kunlun → Bhutan → Angkor → Great Wall → Mt. Fuji)',
    color: '#f5b841e6',
    strokeColor2D: '#f5b841',
    width: 3.2,
    geodesic: true,
    path: [
      { lat: 38.4824, lng: 22.501 },
      { lat: 35.72, lng: 94.38 },
      { lat: 27.4919, lng: 89.3635 },
      { lat: 13.4316, lng: 103.8589 },
      { lat: 40.6758, lng: 117.2431 },
      { lat: 35.3606, lng: 138.7274 },
    ],
  },
  {
    id: 'dr-arc-pacific-rainbow',
    label: 'Pacific Dragon’s Sea to Rainbow Serpent (Mt. Fuji → Dragon’s Triangle → Uluru)',
    color: '#58b4d1e6',
    strokeColor2D: '#58b4d1',
    width: 3,
    geodesic: true,
    path: [
      { lat: 35.3606, lng: 138.7274 },
      { lat: 30.0, lng: 140.0 },
      { lat: -25.3444, lng: 131.0369 },
    ],
  },
];
