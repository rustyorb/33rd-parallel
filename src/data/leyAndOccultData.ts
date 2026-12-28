import { AtlasSite, CircuitArc } from '../types/atlas';

/**
 * Generates an exact 360-degree mathematical Great Circle on a sphere defined by two anchor points
 * (here: Great Pyramid of Giza & Nazca Lines), split into clean 60-degree arcs so it wraps smoothly
 * around Google's 3D globe without antimeridian glitches.
 */
function buildGreatCircleArcs(
  p1: { lat: number; lng: number },
  p2: { lat: number; lng: number },
  idPrefix: string,
  label: string,
  color: string,
  strokeColor2D: string,
  width: number
): CircuitArc[] {
  const toVec = (latDeg: number, lngDeg: number): [number, number, number] => {
    const lat = (latDeg * Math.PI) / 180;
    const lng = (lngDeg * Math.PI) / 180;
    return [
      Math.cos(lat) * Math.cos(lng),
      Math.cos(lat) * Math.sin(lng),
      Math.sin(lat),
    ];
  };

  const cross = (
    a: [number, number, number],
    b: [number, number, number]
  ): [number, number, number] => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];

  const norm = (v: [number, number, number]): [number, number, number] => {
    const m = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / m, v[1] / m, v[2] / m];
  };

  const u = toVec(p1.lat, p1.lng);
  const vRaw = toVec(p2.lat, p2.lng);
  const n = norm(cross(u, vRaw));
  const w = norm(cross(n, u));

  // Sample 72 points around the 360° circle and split into 6 clean 60° segments
  const arcs: CircuitArc[] = [];
  const totalSteps = 72;
  const segCount = 6;
  const stepsPerSeg = totalSteps / segCount;

  for (let s = 0; s < segCount; s++) {
    const path: Array<{ lat: number; lng: number }> = [];
    for (let k = 0; k <= stepsPerSeg; k++) {
      const idx = s * stepsPerSeg + k;
      const theta = (idx / totalSteps) * 2 * Math.PI;
      const x = u[0] * Math.cos(theta) + w[0] * Math.sin(theta);
      const y = u[1] * Math.cos(theta) + w[1] * Math.sin(theta);
      const z = u[2] * Math.cos(theta) + w[2] * Math.sin(theta);
      const lat = (Math.asin(Math.max(-1, Math.min(1, z))) * 180) / Math.PI;
      const lng = (Math.atan2(y, x) * 180) / Math.PI;
      path.push({ lat, lng });
    }
    arcs.push({
      id: `${idPrefix}-${s}`,
      label,
      color,
      strokeColor2D,
      width,
      geodesic: true,
      path,
    });
  }

  return arcs;
}

// ============================================================================
// CIRCUIT 4: PLANETARY LEY LINES & THE GREAT CIRCLE (18 MEGALITHIC NEXUSES)
// ============================================================================

export const LEY_LINE_SITES: AtlasSite[] = [
  {
    id: 'ley-giza-pyramid',
    circuitId: 'ley-grid',
    stopNumber: 1,
    degreeTitle: 'Nexus 01 · The Geodetic Anchor',
    name: 'Great Pyramid of Giza',
    shortName: 'Giza Pyramid',
    region: 'Giza Plateau',
    country: 'Egypt',
    lat: 29.9792,
    lng: 31.1342,
    category: 'ley',
    correspondences: ['0.05° True North', 'Speed-of-Light Lat', 'Great Circle Anchor'],
    wtfHook:
      '2.3 million limestone blocks aligned to True North within 3/60ths of a single degree, standing near Earth’s land-mass center—and anchoring a single tilted Great Circle that slices straight through Petra, Persepolis, Angkor Wat, Easter Island, and Machu Picchu.',
    esotericTransmission:
      'Rotate the 3D globe and witness the mathematical shock of the **Ancient Megalithic Great Circle** glowing gold across the planet. Set a tilted equator inclined ~30° around Earth anchored here at **Giza** (`29.9792°N`—a coordinate whose decimal digits uncannily echo the speed of light in meters/second: `299,792,458`!). Follow that single unbroken geodesic ring eastward and westward: within a whisper of a degree, it links **Petra, Persepolis, Mohenjo-daro, Angkor Wat, Easter Island, Nazca, Ollantaytambo, and Machu Picchu**. Even more astonishing, the Great Pyramid’s perimeter divided by twice its height yields **π (3.14159)**, and its 1:43,200 scale models the polar radius and equatorial circumference of the Northern Hemisphere.',
    summary:
      'The 146-meter-original Great Pyramid of Khufu, flanked by Khafre, Menkaure, and the limestone Great Sphinx facing due east toward the equinoctial sunrise.',
    significance:
      'The premier geodetic benchmark of antiquity and the primary anchor of the planetary megalithic Great Circle.',
    facts: [
      { label: 'True North Error', value: '0.05° (3 arcminutes)' },
      { label: 'Mass', value: '~6 million metric tons' },
      { label: 'Scale Ratio', value: '1 : 43,200 Earth N. Hem.' },
    ],
    placeQuery: 'Great Pyramid of Giza Egypt',
    camera3D: { altitude: 65, range: 1200, tilt: 62, heading: 330 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-petra-jordan',
    circuitId: 'ley-grid',
    stopNumber: 2,
    degreeTitle: 'Nexus 02 · The Rose-Red Solar Canyon',
    name: 'Petra — Al-Khazneh & Monastery Axis',
    shortName: 'Petra',
    region: 'Ma’an Governorate',
    country: 'Jordan',
    lat: 30.3285,
    lng: 35.4444,
    category: 'ley',
    correspondences: ['Great Circle Line', 'Solstice Light-Box', 'Nabataean Hydraulics'],
    wtfHook:
      'A cliff-carved rose-sandstone metropolis hidden behind a mile-long chasm—sitting squarely on the Giza–Easter Island Great Circle while its mountain Monastery aligns to cast a winter-solstice sunbeam directly onto its inner altar.',
    esotericTransmission:
      'Follow the golden Great Circle just 415 kilometers east of Giza across Sinai and it pierces **Petra**—capital of the enigmatic Nabataean caravan kings. Archaeoastronomer Juan Antonio Belmonte proved that Petra’s monumental rock-cut shrines—especially the hilltop **Ad-Deir (Monastery)** and the Urn Tomb—were sculpted as giant stone solar clocks: on the winter solstice, light floods straight through the Monastery’s portal to illuminate the sacred *motab* podium of Dushara, while opposite on the cliff face the shadow forms the profile of a crouching lion.',
    summary:
      'Nabataean capital carved directly into rose-red sandstone cliffs, hidden behind the narrow Siq gorge and fed by an ingenious network of rock-cut cisterns and ceramic pipes.',
    significance:
      'Second major ancient sanctuary falling squarely along the Giza–Angkor–Nazca planetary Great Circle.',
    facts: [
      { label: 'Great Circle Offset', value: '< 12 km from line' },
      { label: 'Peak Era', value: '300 BCE – 106 CE' },
      { label: 'Alignment', value: 'Winter Solstice shrines' },
    ],
    placeQuery: 'Petra Archaeological Park Jordan',
    camera3D: { altitude: 900, range: 1600, tilt: 60, heading: 20 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-persepolis-iran',
    circuitId: 'ley-grid',
    stopNumber: 3,
    degreeTitle: 'Nexus 03 · The Equinox Throne of Darius',
    name: 'Persepolis (Takht-e Jamshid)',
    shortName: 'Persepolis',
    region: 'Fars Province',
    country: 'Iran',
    lat: 29.9352,
    lng: 52.8914,
    category: 'ley',
    correspondences: ['Nowruz Equinox', 'Great Circle Line', 'Apadana Bull-Lion'],
    wtfHook:
      'A colossal stone terrace carved into the Mountain of Mercy specifically as a ceremonial spring-equinox observatory—lying dead-on the exact same tilted Great Circle connecting Giza, Petra, and Angkor Wat.',
    esotericTransmission:
      'Travel 1,680 kilometers east along the golden Great Circle from Petra and you strike the monumental stone terrace of **Persepolis**. Built around 515 BCE by Darius the Great, Persepolis was not a bustling administrative metropolis—it was a sacred **Equinox Sanctuary** used primarily for *Nowruz* (Persian New Year). On its staircases, bas-reliefs show a roaring Lion (Leo) devouring a Bull (Taurus)—an astronomical emblem marking the exact moment the Vernal Equinox sky turned—while the Great Circle passes straight across its Apadana columns toward the Indus Valley.',
    summary:
      'UNESCO-listed Achaemenid ceremonial terrace featuring the 72-column Apadana Hall, Gate of All Nations, and royal cliff tombs of Naqsh-e Rustam nearby.',
    significance:
      'Third great imperial sanctuary locking directly onto the Giza–Nazca planetary circle.',
    facts: [
      { label: 'Founded', value: 'c. 518 BCE (Darius I)' },
      { label: 'Ritual Date', value: 'Vernal Equinox (Nowruz)' },
      { label: 'Destroyed', value: '330 BCE (Alexander)' },
    ],
    placeQuery: 'Persepolis Fars Province Iran',
    camera3D: { altitude: 1630, range: 1200, tilt: 58, heading: 75 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-mohenjo-daro',
    circuitId: 'ley-grid',
    stopNumber: 4,
    degreeTitle: 'Nexus 04 · The Undeciphered Indus Grid',
    name: 'Mohenjo-daro — Mound of the Dead',
    shortName: 'Mohenjo-daro',
    region: 'Sindh',
    country: 'Pakistan',
    lat: 27.3243,
    lng: 68.1357,
    category: 'ley',
    correspondences: ['Great Bath', 'Undeciphered Script', 'Great Circle Line'],
    wtfHook:
      'A 4,500-year-old brick metropolis with flush indoor plumbing, cardinal street grids, standardized weights, NO visible palaces or armies, and an undeciphered script—sitting squarely along the Giza–Angkor Great Circle.',
    esotericTransmission:
      'Continue east along the golden arc to the Indus plain. **Mohenjo-daro** ("Mound of the Dead") preserves one of antiquity’s deepest enigmas: at 2500 BCE, it housed 40,000 citizens in an egalitarian urban grid with covered street drains and a bitumen-waterproofed **Great Bath**—yet excavators found no royal tombs, no war monuments, and a crisp geometric script of 400+ glyphs that remains completely unbroken. Researchers examining the site’s vitrified black clay shards and high-temperature glazed surfaces connect Mohenjo-daro to the radiant *Astra* chronicles of the **Mahabharata**—and its razor-exact placement on the Giza–Easter Island Great Circle amplifies the mystery even further.',
    summary:
      'Vast fired-brick archaeological complex on the west bank of the Indus River comprising the elevated Citadel (Great Bath, Granary) and cardinal Lower City.',
    significance:
      'The most advanced urban civilization of the Bronze Age and a striking Indus Valley waypoint on the Megalithic Great Circle.',
    facts: [
      { label: 'Flourished', value: '2500 – 1900 BCE' },
      { label: 'Script Status', value: 'Still undeciphered' },
      { label: 'Centerpiece', value: 'Bitumen-lined Great Bath' },
    ],
    placeQuery: 'Mohenjo-daro Sindh Pakistan',
    camera3D: { altitude: 55, range: 1400, tilt: 56, heading: 15 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-angkor-wat',
    circuitId: 'ley-grid',
    stopNumber: 5,
    degreeTitle: 'Nexus 05 · The Draco Mirror in Stone',
    name: 'Angkor Wat & Angkor Thom',
    shortName: 'Angkor Wat',
    region: 'Siem Reap',
    country: 'Cambodia',
    lat: 13.4125,
    lng: 103.867,
    category: 'ley',
    correspondences: ['Draco Constellation', 'Precession 10,500 BCE', 'Great Circle Line'],
    wtfHook:
      'The largest religious monument ever built—oriented anomalously WEST toward the setting sun, mirroring the constellation Draco on the ground, and falling right on the Giza–Easter Island Great Circle.',
    esotericTransmission:
      'Look straight down on Angkor’s five lotus-bud towers framed by its 5-kilometer rectangular moat: it is a literal **cosmological computer in sandstone**. Researchers Eleanor Mannikka and Graham Hancock revealed that Angkor’s internal axial measurements encode the exact Hindu *Yuga* time cycles (432,000 / 864,000 / 1,296,000 / 1,728,000 years) in Khmer cubits, while the broader temple cluster across the jungle maps the stars of **Draco** at the vernal equinox of 10,500 BCE—matching Giza’s Orion-Belt mirror across the exact same **Great Circle** 7,700 kilometers away!',
    summary:
      'Colossal 12th-century sandstone temple-mountain built by Suryavarman II as a miniature Mount Meru, surrounded by a vast hydraulic city mapped by modern LiDAR.',
    significance:
      'Southeast Asia’s supreme sacred-geometry masterwork and the primary Asian lock-point of the Megalithic Great Circle.',
    facts: [
      { label: 'Complex Area', value: '162.6 hectares (402 ac)' },
      { label: 'Orientation', value: 'Due West (Vishnu)' },
      { label: 'Cosmic Code', value: 'Yuga cycles in cubits' },
    ],
    placeQuery: 'Angkor Wat Siem Reap Cambodia',
    camera3D: { altitude: 40, range: 1600, tilt: 58, heading: 90 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-easter-island',
    circuitId: 'ley-grid',
    stopNumber: 6,
    degreeTitle: 'Nexus 06 · The Navel of the World',
    name: 'Easter Island (Rapa Nui) — Rano Raraku & Ahu Tongariki',
    shortName: 'Easter Island',
    region: 'Southeastern Pacific',
    country: 'Chile',
    lat: -27.1258,
    lng: -109.277,
    category: 'ley',
    correspondences: ['Te Pito o te Henua', '900+ Buried Moai', 'Great Circle Antipode'],
    wtfHook:
      'Nearly 1,000 volcanic stone giants—many with full carved bodies buried thirty feet deep—perched on Earth’s most isolated inhabited island, sitting DEAD-ON the Great Circle directly antipodal to Mohenjo-daro.',
    esotericTransmission:
      'Cross the entire Pacific Ocean along our glowing golden ring and it slices directly over **Rapa Nui**—called by its own inhabitants *Te Pito o te Henua* ("The Navel of the World"). Nearly a thousand *moai* carved from Rano Raraku’s volcanic tuff—some weighing 82 tons with intricate dorsal carvings buried beneath centuries of sediment—watch over an island 3,500 kilometers from mainland South America. Here too rests the magnetic round stone *Te Pito Kura* (which deflects compasses) and the enigmatic **Rongorongo** wooden tablets whose boustrophedon script bears an uncanny visual resemblance to the undeciphered seals of **Mohenjo-daro**—sitting almost **precisely antipodal** on the opposite side of Earth along this exact same Great Circle!',
    summary:
      'Triangular volcanic island crowned by three extinct craters, the Rano Raraku moai quarry, and the 15-statue solstice platform of Ahu Tongariki.',
    significance:
      'The lone mid-Pacific anchor of the Megalithic Great Circle and the geographic antipode of the Indus Valley.',
    facts: [
      { label: 'Moai Count', value: '~900 – 1,000 statues' },
      { label: 'Largest Moai', value: '21 m / ~150 tons (unfinished)' },
      { label: 'Script', value: 'Undeciphered Rongorongo' },
    ],
    placeQuery: 'Ahu Tongariki Easter Island Chile',
    camera3D: { altitude: 50, range: 1200, tilt: 60, heading: 300 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-ollantaytambo-cusco',
    circuitId: 'ley-grid',
    stopNumber: 7,
    degreeTitle: 'Nexus 07 · The Andean Polygonal Lock',
    name: 'Ollantaytambo & Sacsayhuamán (Sacred Valley)',
    shortName: 'Ollantaytambo',
    region: 'Cusco Region (Andes)',
    country: 'Peru',
    lat: -13.2584,
    lng: -72.2634,
    category: 'ley',
    correspondences: ['50-Ton Pink Granite', 'Great Circle Line', 'Andean Ceque Rays'],
    wtfHook:
      'Six monolithic 50-ton rose-granite slabs hauled across a raging river and up a sheer mountain cliff—fitted so tightly without mortar that a razor blade cannot slip between them—locking right onto the Giza–Easter Island Great Circle.',
    esotericTransmission:
      'Climb 2,792 meters up into Peru’s Sacred Valley where the golden Great Circle sweeps inland from Nazca straight through **Ollantaytambo, Machu Picchu, and Cusco**. At the summit of Ollantaytambo’s terraces stands the **Wall of the Six Monoliths**—pink rhyolite blocks quarried across the Urubamba River four kilometers away, fitted with interlocking shim-stones and sculpted with the stepped **Chakana (Andean Cross)**. Just up the valley in Cusco, the Inca organized their entire empire along **41 invisible *Ceque* ley-lines** radiating straight outward from the gold-plated *Coricancha* (Temple of the Sun) through 328 sacred *huacas* across the Andes.',
    summary:
      'Monumental terraced fortress-sanctuary overlooking the Urubamba River, combining fine-fitted megalithic granite blocks with Inca agricultural amphitheaters.',
    significance:
      'The high-Andean megalithic lock-point of the Great Circle and heart of the Inca *Ceque* sacred-line system.',
    facts: [
      { label: 'Monoliths', value: '6 slabs up to 50+ tons' },
      { label: 'Elevation', value: '2,792 m (9,160 ft)' },
      { label: 'Inca System', value: '41 Ceque ray lines' },
    ],
    placeQuery: 'Ollantaytambo Archaeological Site Peru',
    camera3D: { altitude: 2850, range: 1100, tilt: 62, heading: 260 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-skellig-michael',
    circuitId: 'ley-grid',
    stopNumber: 8,
    degreeTitle: 'Michael Line 01 · The Atlantic Spire',
    name: 'Skellig Michael (Sceilg Mhichíl)',
    shortName: 'Skellig Michael',
    region: 'County Kerry (Atlantic)',
    country: 'Ireland',
    lat: 51.7711,
    lng: -10.5406,
    category: 'ley',
    correspondences: ['St. Michael Sword', '600-Step Beehive', '4,100 km Straight Line'],
    wtfHook:
      'A jagged 714-foot oceanic pyramid off Ireland’s stormiest coast crowned by 6th-century dry-stone beehive huts—serving as the western hilt of a 4,100-kilometer straight geodesic line piercing seven Archangel Michael sanctuaries all the way to Israel.',
    esotericTransmission:
      'Now trace the **luminous violet St. Michael–Apollo Line** cutting razor-straight across Europe from this sheer Atlantic crag! Medieval legends call it the **Sword-Strike of Archangel Michael**—where the Archangel struck down the Dragon—yet in pre-Christian antiquity it was the **Axis of Apollo**, aligned directly to the Summer Solstice sunset. Starting here at **Skellig Michael**, follow the unbroken 4,100 km geodesic southeast: it strikes **St. Michael’s Mount** (Cornwall), **Mont-Saint-Michel** (Normandy), **Sacra di San Michele** (Alps), **Monte Sant’Angelo** (Italy), **Symi / Delos** (Greece), and terminates at **Mount Carmel** (Israel)—seven towering sanctuaries dedicated to the exact same Archangel lined up like beads on a single planetary laser!',
    summary:
      'Sheer twin-peaked sandstone crag 12 km off Ireland’s Iveragh Peninsula, reachable only by climbing 618 hand-cut stone steps to an early Celtic monastic enclosure.',
    significance:
      'Western Atlantic anchor of the 4,100-kilometer St. Michael–Apollo trans-European alignment.',
    facts: [
      { label: 'Founded', value: '6th – 8th century CE' },
      { label: 'Line Length', value: '4,100 km to Mt. Carmel' },
      { label: 'Stone Steps', value: '618 cliff stairs' },
    ],
    placeQuery: 'Skellig Michael Ireland',
    camera3D: { altitude: 180, range: 1100, tilt: 62, heading: 35 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-st-michaels-mount',
    circuitId: 'ley-grid',
    stopNumber: 9,
    degreeTitle: 'Michael Line 02 · The Cornish Tidal Anchor',
    name: 'St. Michael’s Mount — Cornwall',
    shortName: 'St. Michael Mount',
    region: 'Mount’s Bay, Cornwall',
    country: 'United Kingdom',
    lat: 50.1167,
    lng: -5.4774,
    category: 'ley',
    correspondences: ['Tidal Causeway', 'Michael–Mary Axis', 'Cassiterides Tin'],
    wtfHook:
      'A granite castle-island linked to Cornwall only at low tide—marking the exact crossroads where the trans-European St. Michael Sword Line intersects Britain’s own 350-mile St. Michael–Mary dragon current.',
    esotericTransmission:
      'Two separate legendary energy grids lock together right atop this Cornish granite tor. First, it is Station 2 along the 4,100 km **St. Michael–Apollo Line** descending from Skellig Michael toward Mont-Saint-Michel. Second, it is the western landfall of England’s celebrated **St. Michael–Mary Line** (mapped by Hamish Miller and Paul Broadhurst), which pulses diagonally across southern Britain through **Glastonbury Tor, Avebury, and Bury St. Edmunds**—two intertwined telluric currents named after the Archangel and the Virgin.',
    summary:
      'Tidal granite island crowned by a medieval Benedictine priory and castle, reachable on foot across a submerged stone causeway when the Atlantic tide retreats.',
    significance:
      'Crucial double-intersection of both the trans-European Apollo–Michael Axis and the British Michael–Mary ley system.',
    facts: [
      { label: 'Apparition Lore', value: '495 CE (Fishermen)' },
      { label: 'Crossroads', value: '2 major ley systems' },
      { label: 'Geology', value: 'Granite pluton island' },
    ],
    placeQuery: 'St Michaels Mount Marazion Cornwall UK',
    camera3D: { altitude: 60, range: 950, tilt: 60, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-mont-saint-michel',
    circuitId: 'ley-grid',
    stopNumber: 10,
    degreeTitle: 'Michael Line 03 · The Gothic Pyramid of the Sea',
    name: 'Mont-Saint-Michel — Normandy',
    shortName: 'Mont-St-Michel',
    region: 'Normandy',
    country: 'France',
    lat: 48.6361,
    lng: -1.5115,
    category: 'ley',
    correspondences: ['14 m Tidal Bore', 'Abbey of La Merveille', 'Michael Sword'],
    wtfHook:
      'A fairy-tale Gothic abbey spire crowned by a gilded statue of Archangel Michael piercing the sky 515 feet above Europe’s fiercest quicksand tidal bay—standing dead-on the Skellig–Carmel geodesic line.',
    esotericTransmission:
      'Before Bishop Aubert of Avranches dreamed three times of Archangel Michael burning a finger-hole into his skull in 708 CE, this tidal granite peak was sacred to Celtic druids as *Mont Tombe* ("Mount of the Tomb") and Roman shrines of Belenus/Apollo. Medieval master masons wrapped an impossible multi-story Gothic cathedral around the pointed rock peak, creating an artificial stone pyramid capped by a golden Archangel holding sword and scales—precisely aligned with Cornwall behind it and the Alpine Sacra di San Michele straight ahead.',
    summary:
      'UNESCO-listed fortified tidal island abbey rising dramatically out of vast sandy flats swept by Europe’s highest tidal range.',
    significance:
      'The most iconic architectural crown along the European St. Michael–Apollo alignment.',
    facts: [
      { label: 'Founded', value: '708 CE (Bishop Aubert)' },
      { label: 'Spire Height', value: '157 m above sea' },
      { label: 'Tidal Swing', value: 'Up to 14 meters' },
    ],
    placeQuery: 'Mont-Saint-Michel Normandy France',
    camera3D: { altitude: 70, range: 850, tilt: 62, heading: 140 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-sacra-san-michele',
    circuitId: 'ley-grid',
    stopNumber: 11,
    degreeTitle: 'Michael Line 04 · The Alpine Sentinel',
    name: 'Sacra di San Michele — Mount Pirchiriano',
    shortName: 'Sacra S. Michele',
    region: 'Val di Susa, Piedmont',
    country: 'Italy',
    lat: 45.098,
    lng: 7.3433,
    category: 'ley',
    correspondences: ['1,000 km Midpoint', 'Stairway of the Dead', 'Name of the Rose'],
    wtfHook:
      'A colossal fortified abbey welded directly onto a sheer 3,150-foot Alpine precipice—positioned almost exactly 1,000 kilometers from BOTH Mont-Saint-Michel behind it and Monte Sant’Angelo ahead of it.',
    esotericTransmission:
      'Check the spacing along the violet Sword Line: **Sacra di San Michele** sits at the exact Alpine hinge—almost equidistant (within a few percent of 1,000 km) between Normandy’s Mont-Saint-Michel and Puglia’s Cave of the Archangel! Visitors ascend its dizzying **Stairway of the Dead** (*Scalone dei Morti*) carved straight through living mountain rock beneath the sculpted **Portal of the Zodiac** (1128 CE), a medieval stone wheel mapping the twelve constellations—inspiration for Umberto Eco’s gothic mystery *The Name of the Rose*.',
    summary:
      'Monumental 10th-century Benedictine abbey perched atop Monte Pirchiriano commanding the strategic Susa Valley gateway into northern Italy.',
    significance:
      'The dramatic Alpine keystone locking the St. Michael–Apollo line between northern Europe and the Mediterranean.',
    facts: [
      { label: 'Elevation', value: '962 m precipice' },
      { label: 'Built', value: '983 – 987 CE' },
      { label: 'Portal', value: '1128 Zodiac Carving' },
    ],
    placeQuery: 'Sacra di San Michele Piedmont Italy',
    camera3D: { altitude: 960, range: 950, tilt: 64, heading: 220 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-monte-sant-angelo',
    circuitId: 'ley-grid',
    stopNumber: 12,
    degreeTitle: 'Michael Line 05 · The Unconsecrated Cave',
    name: 'Monte Sant’Angelo — Cave of the Archangel',
    shortName: 'Monte S. Angelo',
    region: 'Gargano Peninsula, Puglia',
    country: 'Italy',
    lat: 41.7077,
    lng: 15.9547,
    category: 'ley',
    correspondences: ['Celestial Basilica', 'Calchas Oracle Cave', 'Crusader Waypoint'],
    wtfHook:
      'A dripping subterranean limestone cavern never consecrated by any human hand because medieval tradition held Archangel Michael sanctified it himself—built directly over a pre-Christian oracle grotto of Apollo’s seer Calchas.',
    esotericTransmission:
      'Here the hidden continuity between pagan Apollo and Christian Archangel Michael stands completely unveiled. Long before 490 CE—when a bull strayed into this mountaintop Gargano grotto and an arrow fired at it reversed mid-air to strike the archer—pilgrims slept on black ramskins inside this exact cavern to receive dream-prophecies from **Calchas**, seer of Apollo! Over the cave grew the only basilica in Christendom titled *Celestial Basilica*—a mandatory initiation stop for Templars and Crusaders embarking from southern Italy toward Jerusalem.',
    summary:
      'UNESCO-listed subterranean cave sanctuary carved into the karst summit of the Gargano spur overlooking the Adriatic Sea.',
    significance:
      'Proves how Europe’s St. Michael ley line directly inherited and Christianized an older Bronze/Classical Mediterranean Apollo–oracle network.',
    facts: [
      { label: 'Founded', value: '490 CE (Apparition)' },
      { label: 'Precursor', value: 'Oracle of Calchas / Apollo' },
      { label: 'Title', value: 'The Celestial Basilica' },
    ],
    placeQuery: 'Sanctuary of Monte Sant Angelo Italy',
    camera3D: { altitude: 800, range: 1100, tilt: 60, heading: 180 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-symi-delos',
    circuitId: 'ley-grid',
    stopNumber: 13,
    degreeTitle: 'Michael Line 06 · The Aegean Solar Sea-Gate',
    name: 'Symi Monastery of Archangel Michael & Delos Axis',
    shortName: 'Symi / Aegean',
    region: 'Dodecanese, Aegean Sea',
    country: 'Greece',
    lat: 36.5483,
    lng: 27.8472,
    category: 'ley',
    correspondences: ['Panormitis Icon', 'Apollo’s Aegean', 'Michael Sword'],
    wtfHook:
      'In a sheltered emerald cove on Symi, a towering Baroque monastery enshrines a 2-meter silver-armored icon of Archangel Michael—locking the Aegean segment of the 4,100 km Sword Line straight toward Mount Carmel.',
    esotericTransmission:
      'Watch the violet geodesic leap across the Ionian and Aegean seas, brushing past Apollo’s birthplace at **Delos** and landing directly upon **Panormitis Monastery** on Symi Island—revered by Greek sailors as the supreme protector of the sea, where bottled prayers tossed into the Mediterranean miraculously drift into this exact horseshoe bay. From Symi’s bell tower, a single straight oceanic sightline crosses Cyprus and strikes the final eastern hilt of the Sword at Mount Carmel.',
    summary:
      '18th-century whitewashed monastery complex encircling a tranquil cove on the southern coast of Symi, built atop an ancient temple foundation of Poseidon/Apollo.',
    significance:
      'The Greek maritime hinge connecting Italy’s Gargano cave directly to the Levantine coast.',
    facts: [
      { label: 'Shrine', value: 'Taxiarches Michael Panormitis' },
      { label: 'Icon Height', value: '2 meters (silver relief)' },
      { label: 'Line Link', value: 'Gargano → Mt. Carmel' },
    ],
    placeQuery: 'Monastery of Archangel Michael Panormitis Symi Greece',
    camera3D: { altitude: 25, range: 1100, tilt: 58, heading: 45 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-mount-carmel',
    circuitId: 'ley-grid',
    stopNumber: 14,
    degreeTitle: 'Michael Line 07 · The Eastern Blade Tip',
    name: 'Mount Carmel — Stella Maris & Elijah’s Cave',
    shortName: 'Mount Carmel',
    region: 'Haifa',
    country: 'Israel',
    lat: 32.8275,
    lng: 34.9701,
    category: 'ley',
    correspondences: ['Elijah’s Grotto', 'Parallel 33 Junction', '4,100 km Terminus'],
    wtfHook:
      'Where the 4,100-kilometer St. Michael–Apollo Line strikes the Levantine shore—and remarkably intersects our 33rd Parallel corridor at 32.83°N right above the prehistoric cave of Prophet Elijah.',
    esotericTransmission:
      'Look at the double-crossing you just unlocked, initiate! The **St. Michael–Apollo Sword Line**—4,100 kilometers dead-straight from Skellig Michael off Ireland—terminates right here at **Stella Maris Monastery on Mount Carmel**, sitting at `32.8275°N` **inside Parallel 33**! Even the Greek philosopher **Pythagoras** is recorded by his biographer Iamblichus as spending solitary contemplative retreats on this exact sacred headland above the Mediterranean before sailing to Egypt, while beneath the Carmelite altar lies the ancient grotto of Prophet Elijah.',
    summary:
      'Forested coastal limestone ridge plunging straight into Haifa Bay, crowned by Stella Maris Monastery and flanked by the terraced Baha’i Gardens.',
    significance:
      'Eastern terminus of the St. Michael–Apollo Line and a dramatic geometric crossroad with the 33rd Parallel.',
    facts: [
      { label: 'Line Span', value: '4,100 km from Skellig' },
      { label: 'Latitude', value: '32.83°N (Inside Band 33)' },
      { label: 'Ancient Visitor', value: 'Pythagoras (Iamblichus)' },
    ],
    placeQuery: 'Stella Maris Monastery Haifa Israel',
    camera3D: { altitude: 160, range: 1400, tilt: 60, heading: 120 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-stonehenge-avebury',
    circuitId: 'ley-grid',
    stopNumber: 15,
    degreeTitle: 'Nexus 15 · The Solstice Machine & Dragon Line',
    name: 'Stonehenge, Avebury & Glastonbury Tor',
    shortName: 'Stonehenge / Tor',
    region: 'Wiltshire / Somerset',
    country: 'United Kingdom',
    lat: 51.1789,
    lng: -1.8262,
    category: 'ley',
    correspondences: ['Solstice Heel Stone', 'Acoustic Bluestones', 'Michael–Mary Current'],
    wtfHook:
      '25-ton sarsen trilithons and Welsh Preseli bluestones hauled 150 miles across Neolithic Britain to build a ringing acoustic-and-solstice observatory anchored straight onto England’s St. Michael–Mary ley axis.',
    esotericTransmission:
      'Beyond the postcard lies a masterwork of Neolithic acoustic and geodetic engineering. The inner **Preseli bluestones**—hauled 240 kilometers from Wales—ring like bronze bells when struck (a property geologists call *lithophonic resonance*), while the outer sarsen horseshoe locks onto both the **Summer Solstice sunrise** and **Winter Solstice sunset**. Trace our emerald British ley-line just west and north: it sweeps straight from **St. Michael’s Mount** through **Glastonbury Tor** (crowned by a ruined St. Michael tower atop a terraced hillside labyrinth) and **Avebury**—the largest stone circle in Europe, enclosing an entire living village.',
    summary:
      'Prehistoric ring of lintel-capped sarsen monoliths and Welsh bluestones surrounded by hundreds of Bronze Age barrows on Salisbury Plain.',
    significance:
      'The iconic British megalithic observatory anchoring the historic study of ley lines pioneered by Alfred Watkins in 1921.',
    facts: [
      { label: 'Built', value: '3000 – 2000 BCE' },
      { label: 'Bluestone Haul', value: '240 km from Wales' },
      { label: 'Ley Pioneer', value: 'Alfred Watkins (1921)' },
    ],
    placeQuery: 'Stonehenge Wiltshire UK',
    camera3D: { altitude: 105, range: 650, tilt: 60, heading: 45 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-gobekli-tepe',
    circuitId: 'ley-grid',
    stopNumber: 16,
    degreeTitle: 'Nexus 16 · The 11,600-Year-Old Zero Point',
    name: 'Göbekli Tepe — Potbelly Hill',
    shortName: 'Göbekli Tepe',
    region: 'Şanlıurfa (Upper Mesopotamia)',
    country: 'Turkey',
    lat: 37.2232,
    lng: 38.9224,
    category: 'ley',
    correspondences: ['9600 BCE', 'Pillar 43 Comet', 'Deliberately Buried'],
    wtfHook:
      'Carved 16-ton T-shaped limestone pillars erected 7,000 years BEFORE the Great Pyramid by Ice Age hunter-gatherers—depicting what astrophysicists read as the Younger Dryas comet impact—and then deliberately buried under tons of earth.',
    esotericTransmission:
      'Göbekli Tepe blew a crater straight through conventional timelines of human civilization. Dating to **9600 BCE** (the exact end of the Younger Dryas freeze), concentric subterranean stone enclosures hold twin 5.5-meter T-pillars carved in high-relief with scorpions, vultures, foxes, and headless figures. Edinburgh engineers Martin Sweatman and Dimitrios Tsikritsis decoded **Pillar 43 (The Vulture Stone)** as a date stamp showing the Summer Solstice sky of **10,950 BCE**—memorializing a catastrophic Taurid comet impact that reset the ancient world. Then, after a millennium of use, its builders carefully backfilled the entire sanctuary beneath an artificial hill, preserving it intact for 11,000 years—with 90% still unexcavated underground.',
    summary:
      'Hilltop archaeological site overlooking the Harran Plain in southeastern Anatolia, sheltered by a modern white tension canopy over Enclosures A–D.',
    significance:
      'The oldest monumental megalithic temple complex yet discovered on Earth, rewriting the origin of civilization and astronomy.',
    facts: [
      { label: 'Age', value: '~11,600 years old' },
      { label: 'Unexcavated', value: '~90% still buried' },
      { label: 'Key Carving', value: 'Pillar 43 (Vulture Stone)' },
    ],
    placeQuery: 'Gobekli Tepe Sanliurfa Turkey',
    camera3D: { altitude: 760, range: 700, tilt: 60, heading: 25 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-teotihuacan',
    circuitId: 'ley-grid',
    stopNumber: 17,
    degreeTitle: 'Nexus 17 · The Mercury Underworld',
    name: 'Teotihuacan — Avenue of the Dead & Liquid Mercury',
    shortName: 'Teotihuacan',
    region: 'State of Mexico',
    country: 'Mexico',
    lat: 19.6925,
    lng: -98.8439,
    category: 'ley',
    correspondences: ['15.5° Pleiades Grid', 'Liquid Mercury Pool', 'Mica Floors'],
    wtfHook:
      'An anonymous pre-Aztec metropolis ("Where Men Become Gods") whose colossal pyramids sit atop insulated sheets of Brazilian mica—and in 2015 archaeologists found literal pools of liquid mercury flowing in a sealed tunnel beneath the Feathered Serpent Temple.',
    esotericTransmission:
      'Even the Aztecs arrived centuries after Teotihuacan was already abandoned, naming it *"The Place Where the Gods Were Born."* Its entire 20-square-kilometer urban grid is rotated **15.5° east of true north** to lock onto the setting of the **Pleiades** star cluster and zenith sun passages. Inside its **Mica Temple**, builders laid thick, electrically insulating sheets of muscovite mica hauled 3,000 kilometers from Brazil; and in April 2015, Mexican archaeologist Sergio Gómez penetrated a 1,800-year-old sealed tunnel beneath the Temple of Quetzalcoatl and discovered **large quantities of liquid mercury** shimmering at the end of a subterranean miniature cosmos coated in pyrite star-dust.',
    summary:
      'Monumental Mesoamerican avenue flanked by the Pyramid of the Sun (65 m), Pyramid of the Moon, and Ciudadela Temple of the Feathered Serpent.',
    significance:
      'Mesoamerica’s supreme enigma of anomalous materials (mica, liquid mercury) and astronomical urban grid alignment.',
    facts: [
      { label: 'Grid Tilt', value: '15.5° E of North' },
      { label: '2015 Find', value: 'Liquid mercury tunnel' },
      { label: 'Mica Source', value: '3,000 km away (Brazil)' },
    ],
    placeQuery: 'Teotihuacan Pyramids Mexico',
    camera3D: { altitude: 2300, range: 2200, tilt: 58, heading: 20 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-mount-kailash',
    circuitId: 'ley-grid',
    stopNumber: 18,
    degreeTitle: 'Nexus 18 · The Unclimbed Axis Mundi',
    name: 'Mount Kailash (Kang Rinpoche)',
    shortName: 'Mount Kailash',
    region: 'Ngari Prefecture, Tibet',
    country: 'China (Tibet)',
    lat: 31.0675,
    lng: 81.3119,
    category: 'ley',
    correspondences: ['6,638 m Pyramid Peak', '4 Sacred Rivers', 'Axis Mundi'],
    wtfHook:
      'A startlingly symmetrical four-faced black-rock pyramid rising 21,778 feet in western Tibet—held sacred as the cosmic axis by four religions, strictly unclimbed by any human in history, and birthing four of Asia’s mightiest rivers.',
    esotericTransmission:
      'Stand before the cosmic hub of Asia. **Mount Kailash** (*Mount Meru*, throne of Shiva, and heart of ancient Bön Zhang Zhung) presents four almost cardinal rock faces bisected by a natural shadow-cross on its southern wall, flanked by twin high-altitude lakes of stark polarity: sunlit freshwater **Manasarovar** and crescent-shaped saltwater **Rakshastal** (Lake of Demons). From its flanks spring the **Indus, Sutlej, Brahmaputra, and Karnali (Ganges)** rivers—flowing out to the four quarters of the compass like a living terrestrial mandala. Notice its uncanny distance echoes cited by planetary-grid researchers: roughly 6,666 km from Stonehenge and from the North Pole.',
    summary:
      'Isolated, snow-capped four-sided conglomerate peak in the Gangdise Range of western Tibet, encircled by a grueling 52-kilometer high-altitude *kora* pilgrimage circuit.',
    significance:
      'Humanity’s ultimate unclimbed *Axis Mundi*—sacred simultaneously to Hinduism, Buddhism, Jainism, and Bön.',
    facts: [
      { label: 'Elevation', value: '6,638 m (21,778 ft)' },
      { label: 'Summits', value: 'Zero (strictly forbidden)' },
      { label: 'Kora Circuit', value: '52 km pilgrimage loop' },
    ],
    placeQuery: 'Mount Kailash Tibet',
    camera3D: { altitude: 5800, range: 12000, tilt: 62, heading: 355 },
    defaultZoom2D: 12,
  },
  {
    id: 'ley-bermuda-triangle-bimini',
    circuitId: 'ley-grid',
    stopNumber: 19,
    degreeTitle: 'Nexus 19 · Atlantic Vile Vortex & Bimini Megaliths',
    name: 'Bermuda Triangle — Bimini Road & Sargasso Vortex',
    shortName: 'Bermuda Vortex',
    region: 'Bimini / Sargasso Sea',
    country: 'Bahamas / Atlantic',
    lat: 25.7644,
    lng: -79.2817,
    category: 'ley',
    correspondences: ['Planetary Grid Node #18', 'Submerged Bimini Wall', 'Agonic Compass Line'],
    wtfHook:
      'Where Ivan Sanderson’s planetary icosahedral grid locks onto the Atlantic seafloor: submerged rows of rectangular limestone blocks off Bimini sit at the western vertex of the glowing Bermuda Triangle.',
    esotericTransmission:
      'Look across the western Atlantic on our Ley Grid and observe the glowing crimson-cyan triangle connecting **Bimini/Miami, Bermuda, and San Juan**: the **Bermuda Triangle**. In planetary-grid geometry (the Becker–Hagens / Sanderson *Twelve Vile Vortices* model), this exact marine zone forms a major **planetary energy vortex** where magnetic north and true north periodically align (*agonic line*), electronic fogs envelop aircraft, and Flight 19’s five Avenger bombers vanished in 1945. Just twenty feet beneath the clear turquoise shallows of North Bimini lies the **Bimini Road**—a half-mile linear alignment of fitted rectangular limestone megaliths that psychic **Edgar Cayce** predicted would surface off Bimini in 1968–69 as a remnant of the lost Atlantic temple civilization. Toggle on the **UAP & Crashes** overlay to see how Atlantic transmedium sightings converge directly on this vertex.',
    summary:
      'Submerged megalithic stone alignment off North Bimini anchoring the western vertex of the Bermuda Triangle planetary grid vortex.',
    significance:
      'Links the Becker–Hagens planetary grid directly to submerged Atlantic megaliths and high-strangeness navigational anomalies.',
    facts: [
      { label: 'Triangle Vertices', value: 'Bimini · Bermuda · PR' },
      { label: 'Submerged Wall', value: '800 m Bimini Road' },
      { label: 'Grid Role', value: 'Atlantic Vortex Node' },
    ],
    placeQuery: 'Bimini Road North Bimini Bahamas',
    camera3D: { altitude: 0, range: 26000, tilt: 48, heading: 30 },
    defaultZoom2D: 11,
  },
  {
    id: 'ley-montauk-camp-hero',
    circuitId: 'ley-grid',
    stopNumber: 20,
    degreeTitle: 'Nexus 20 · The Sage Radar & Temporal Ley Intersection',
    name: 'Montauk Project — Camp Hero Radar Nexus',
    shortName: 'Montauk / Hero',
    region: 'Montauk Point, Long Island, NY',
    country: 'United States',
    lat: 41.0628,
    lng: -71.8712,
    category: 'ley',
    correspondences: ['AN/FPS-35 Radar Tower', 'Philadelphia Experiment Link', 'Atlantic Ley Convergence'],
    wtfHook:
      'At the easternmost tip of Long Island stands a towering 120-foot AN/FPS-35 phased radar dish perched over sealed concrete bunkers—focal point of the Montauk Project accounts of electromagnetic consciousness and time-vortex experiments.',
    esotericTransmission:
      'Follow the glowing Atlantic intersection vector straight north from the **Bermuda Triangle** to the stark granite bluffs of **Camp Hero, Montauk Point** (`41.06°N`). Towering above the coastal pines stands the colossal **AN/FPS-35 SAGE radar antenna**—an enormous 425–450 MHz electromagnetic transmitter operating on the exact harmonic frequency band linked in esoteric bio-electromagnetics to human consciousness resonance. According to insider testimonies recorded by Preston Nichols, Al Bielek, and Peter Moon, deep subterranean chambers beneath Camp Hero continued the electromagnetic stealth and spacetime research begun aboard the USS *Eldridge* (**The Philadelphia Experiment**, 1943)—deliberately siting the transmitter on **sacred Montaukett ancestral earth** where coastal geomagnetic ley lines converge before shooting straight across the North Atlantic toward **Stonehenge** and the **St. Michael Axis**.',
    summary:
      'Decommissioned coastal Air Force radar station at the tip of Long Island crowned by the giant AN/FPS-35 dish and subterranean concrete bunkers.',
    significance:
      'Marks the premier North American intersection of geomagnetic ley lines, electromagnetic consciousness lore, and the Atlantic anomaly corridor.',
    facts: [
      { label: 'Transmitter', value: 'AN/FPS-35 SAGE Dish' },
      { label: 'Frequency', value: '425–450 MHz band' },
      { label: 'Axis Link', value: 'Bermuda ↔ Stonehenge' },
    ],
    placeQuery: 'Camp Hero State Park Montauk New York',
    camera3D: { altitude: 45, range: 1800, tilt: 60, heading: 300 },
    defaultZoom2D: 15,
  },
];

export const LEY_LINE_ARCS: CircuitArc[] = [
  // Exact 360-degree mathematical Great Circle through Giza (29.9792, 31.1342) and Nazca (-14.739, -75.13)
  ...buildGreatCircleArcs(
    { lat: 29.9792, lng: 31.1342 },
    { lat: -14.739, lng: -75.13 },
    'ley-great-circle',
    'Ancient Megalithic Great Circle (Giza · Petra · Persepolis · Angkor · Easter Island · Nazca)',
    '#f5b841e6',
    '#f5b841',
    3.2
  ),
  {
    id: 'ley-michael-apollo-line',
    label: 'St. Michael – Apollo Sacred Axis (4,100 km)',
    color: '#b388ffee',
    strokeColor2D: '#b388ff',
    width: 3.4,
    geodesic: true,
    path: [
      { lat: 51.7711, lng: -10.5406 }, // Skellig Michael
      { lat: 50.1167, lng: -5.4774 }, // St. Michael's Mount
      { lat: 48.6361, lng: -1.5115 }, // Mont-Saint-Michel
      { lat: 45.098, lng: 7.3433 }, // Sacra di San Michele
      { lat: 41.7077, lng: 15.9547 }, // Monte Sant'Angelo
      { lat: 36.5483, lng: 27.8472 }, // Symi Panormitis
      { lat: 32.8275, lng: 34.9701 }, // Mount Carmel
    ],
  },
  {
    id: 'ley-bermuda-triangle-perimeter',
    label: 'Bermuda Triangle Planetary Vortex (Bimini ↔ Bermuda ↔ Puerto Rico)',
    color: '#38e8b0ee',
    strokeColor2D: '#38e8b0',
    width: 3.2,
    geodesic: true,
    path: [
      { lat: 25.7644, lng: -79.2817 }, // Bimini / Miami Apex
      { lat: 32.3078, lng: -64.7505 }, // Bermuda Seamount
      { lat: 18.4655, lng: -66.1057 }, // San Juan / Puerto Rico Trench
      { lat: 25.7644, lng: -79.2817 }, // Close Triangle
    ],
  },
  {
    id: 'ley-atlantic-montauk-axis',
    label: 'Atlantic Anomaly Intersection (Bermuda Vortex → Montauk Project → Skellig Michael → Stonehenge)',
    color: '#58b4d1e6',
    strokeColor2D: '#58b4d1',
    width: 2.8,
    geodesic: true,
    path: [
      { lat: 25.7644, lng: -79.2817 }, // Bimini / Bermuda Triangle
      { lat: 41.0628, lng: -71.8712 }, // Montauk Project (Camp Hero)
      { lat: 51.7711, lng: -10.5406 }, // Skellig Michael
      { lat: 51.1789, lng: -1.8262 }, // Stonehenge
    ],
  },
  {
    id: 'ley-britain-michael-mary',
    label: 'British St. Michael–Mary Dragon Line',
    color: '#5ec99ae6',
    strokeColor2D: '#5ec99a',
    width: 2.6,
    geodesic: true,
    path: [
      { lat: 50.1167, lng: -5.4774 }, // St. Michael's Mount
      { lat: 51.1445, lng: -2.6985 }, // Glastonbury Tor
      { lat: 51.1789, lng: -1.8262 }, // Stonehenge
      { lat: 51.4286, lng: -1.854 }, // Avebury
    ],
  },
  {
    id: 'ley-kailash-gobekli-spine',
    label: 'Eurasian Axis Mundi (Stonehenge → Göbekli Tepe → Kailash)',
    color: '#64b5f6bf',
    strokeColor2D: '#64b5f6',
    width: 2.0,
    geodesic: true,
    path: [
      { lat: 51.1789, lng: -1.8262 }, // Stonehenge
      { lat: 37.2232, lng: 38.9224 }, // Göbekli Tepe
      { lat: 31.0675, lng: 81.3119 }, // Mount Kailash
    ],
  },
];

// ============================================================================
// CIRCUIT 5: OCCULT, ALCHEMICAL & MAGICKAL SANCTUARIES (14 GRIMOIRE NODES)
// ============================================================================

export const OCCULT_SITES: AtlasSite[] = [
  {
    id: 'occult-sintra-regaleira',
    circuitId: 'occult-sanctuaries',
    stopNumber: 1,
    degreeTitle: 'Sanctum 01 · The Inverted Masonic Tower',
    name: 'Quinta da Regaleira — Initiation Well (Sintra)',
    shortName: 'Sintra Well',
    region: 'Sintra (Serra da Lua)',
    country: 'Portugal',
    lat: 38.7963,
    lng: -9.3961,
    category: 'occult',
    correspondences: ['27 m Spiral Abyss', '9 Dante Circles', 'Templar Cross Floor'],
    wtfHook:
      'A 27-meter moss-lined stone tower built UPSIDE DOWN into the earth—descending nine spiral flights of 15 steps each straight onto a marble Templar Cross before opening into flooded subterranean grottoes.',
    esotericTransmission:
      'Built in 1904 by Brazilian-Portuguese esotericist António Augusto Carvalho Monteiro ("Monteiro the Millionaire") and Italian theatrical architect Luigi Manini, **Quinta da Regaleira** is a literal 4-hectare playable initiation ritual. Descend its famous **Poço Iniciático** (Initiation Well)—never meant to hold water—passing nine spiral landings echoing Dante’s *Inferno*, Masonic degrees, and the Knights Templar (*Order of Christ*). At the bottom, an eight-pointed compass-rose inlaid with a Templar Cross leads through pitch-black rock tunnels beneath a waterfall to emerge into sunlight beside a hidden emerald lake—enacting the classical Mystery death-and-rebirth rite in carved limestone.',
    summary:
      'UNESCO-listed Neo-Manueline palace and labyrinthine estate nestled in the misty forested hills of Sintra (ancient *Mons Lunae*, Mountain of the Moon).',
    significance:
      'The world’s most intact modern physical initiation garden synthesizing Hermetic alchemy, Rosicrucianism, and Templar symbolism.',
    facts: [
      { label: 'Well Depth', value: '27 m (9 spiral tiers)' },
      { label: 'Completed', value: '1910 (Manini)' },
      { label: 'Roman Name', value: 'Mons Lunae (Moon Mtn)' },
    ],
    placeQuery: 'Quinta da Regaleira Sintra Portugal',
    camera3D: { altitude: 230, range: 650, tilt: 62, heading: 20 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-rennes-le-chateau',
    circuitId: 'occult-sanctuaries',
    stopNumber: 2,
    degreeTitle: 'Sanctum 02 · The Priest’s Forbidden Cipher',
    name: 'Rennes-le-Château — Tour Magdala',
    shortName: 'Rennes-le-Château',
    region: 'Aude (Languedoc / Cathar Country)',
    country: 'France',
    lat: 42.9277,
    lng: 2.2636,
    category: 'occult',
    correspondences: ['"Terrible Is This Place"', 'Asmodeus Stoup', 'Cathar Heartland'],
    wtfHook:
      'A destitute 19th-century village priest suddenly spent millions renovating his hilltop church with a grotesque demon holding the holy-water basin, a Latin warning ("This Place Is Terrible"), and an occult library tower overlooking Cathar ruins.',
    esotericTransmission:
      'Perched high in Languedoc—the blood-soaked hearth of the medieval **Cathar heretics** (just miles from Montségur)—stands the tiny village of **Rennes-le-Château**. In 1891, impoverished parish priest Bérenger Saunière allegedly uncovered coded parchments inside a hollow Visigothic altar pillar, traveled to Paris’s Saint-Sulpice, and returned fantastically wealthy. Over his church door he carved **TERRIBILIS EST LOCUS ISTE** (*"This place is terrible"*), installed a scowling red devil (**Asmodeus**, guardian of Solomon’s treasure) gripping the baptismal font, and built the crenellated **Tour Magdala** library overhanging the valley—spawning a century of Grail, Templar, and *Priory of Sion* lore.',
    summary:
      'Hilltop Occitan village crowned by the Church of St. Mary Magdalene, Villa Béthania, and the cliff-edge neo-Gothic Tour Magdala.',
    significance:
      'The modern fountainhead of European Grail-cipher, Cathar, and Magdalene esoteric literature.',
    facts: [
      { label: 'Priest', value: 'Bérenger Saunière (1885)' },
      { label: 'Inscription', value: 'Terribilis Est Locus Iste' },
      { label: 'Nearby Citadel', value: 'Montségur (Cathars)' },
    ],
    placeQuery: 'Rennes-le-Chateau Aude France',
    camera3D: { altitude: 430, range: 700, tilt: 62, heading: 300 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-chartres-labyrinth',
    circuitId: 'occult-sanctuaries',
    stopNumber: 3,
    degreeTitle: 'Sanctum 03 · The Gothic Sacred Geometry Engine',
    name: 'Chartres Cathedral — 11-Circuit Labyrinth',
    shortName: 'Chartres',
    region: 'Eure-et-Loir',
    country: 'France',
    lat: 48.4478,
    lng: 1.4878,
    category: 'occult',
    correspondences: ['11-Circuit Labyrinth', 'Druid Well Crypt', 'Chartres Blue'],
    wtfHook:
      'Built directly atop a pre-Christian Druidic grotto and deep telluric well, its stone nave embeds a 42-foot, 11-circuit unicursal labyrinth whose center matches the exact diameter of the West Rose Window—so if the façade folded inward, the Rose would kiss the Labyrinth.',
    esotericTransmission:
      'Master occultist Fulcanelli (*The Mystery of the Cathedrals*) taught that Gothic cathedrals are **books of alchemy written in stone**, and Chartres is their crown jewel. Constructed in a burst of brilliance between 1194 and 1220 over the ancient *Well of the Strong* (*Puits des Saints-Forts*), Chartres hides an impossible structural harmony: its massive stone nave **Labyrinth** (261.5 meters of winding path) sits at the exact distance from the western wall equal to the height of the **West Rose Window**, both sharing a 12.89-meter diameter. On June 21 each year, a brass nail inlaid in the floor traps a single noon solstice beam shining through an intentionally clear glass pane in St. Apollinaire’s stained window.',
    summary:
      'High Gothic UNESCO cathedral famed for its asymmetrical twin spires, luminous cobalt "Chartres Blue" stained glass, subterranean crypt well, and intact 13th-century nave labyrinth.',
    significance:
      'The supreme surviving textbook of medieval sacred geometry, Platonic proportion, and cathedral alchemy.',
    facts: [
      { label: 'Labyrinth Path', value: '261.5 m (11 circuits)' },
      { label: 'Solstice Nail', value: 'June 21 noon sunbeam' },
      { label: 'Crypt Relic', value: 'Black Madonna / Druid Well' },
    ],
    placeQuery: 'Chartres Cathedral France',
    camera3D: { altitude: 145, range: 650, tilt: 62, heading: 55 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-rosslyn-chapel',
    circuitId: 'occult-sanctuaries',
    stopNumber: 4,
    degreeTitle: 'Sanctum 04 · The Musical Stone Codex',
    name: 'Rosslyn Chapel — Apprentice Pillar',
    shortName: 'Rosslyn Chapel',
    region: 'Midlothian (Near Edinburgh)',
    country: 'Scotland',
    lat: 55.8554,
    lng: -3.1604,
    category: 'occult',
    correspondences: ['213 Musical Cubes', 'Pre-1492 Maize?', '110 Green Men'],
    wtfHook:
      'A 1446 Scottish chapel crammed with over 110 pagan "Green Men," carvings resembling New World maize and aloe carved decades BEFORE Columbus sailed, and 213 ceiling stone cubes that translate into an actual medieval musical score.',
    esotericTransmission:
      'Founded by Sir William St Clair in 1446—hereditary patron of Scottish Freemasonry—**Rosslyn Chapel** is an exuberant, coded stone reliquary. Its spiral-carved **Apprentice Pillar** preserves the bloody craft-guild legend of a master mason murdering his gifted pupil in jealousy (mirroring Hiram Abiff of Tyre, Parallel 33 Stop 19). Look upward at the vaulted ceiling: 213 carved stone cubes display geometric Chladni acoustic patterns that composer Thomas Mitchell decoded in 2006 into a haunting four-part motet (*The Rosslyn Motet*), while beneath the sacristy lies a sealed subterranean burial vault of armored St Clair knights never opened since the 17th century.',
    summary:
      'Intricately carved 15th-century collegiate stone chapel perched above Roslin Glen seven miles south of Edinburgh.',
    significance:
      'Scotland’s supreme link between medieval craft-guild architecture, Templar legend, and acoustic stone encoding.',
    facts: [
      { label: 'Founded', value: '1446 (William St Clair)' },
      { label: 'Green Men', value: '110+ pagan foliate heads' },
      { label: 'Ceiling Code', value: '213 Chladni music cubes' },
    ],
    placeQuery: 'Rosslyn Chapel Roslin Scotland',
    camera3D: { altitude: 165, range: 500, tilt: 62, heading: 25 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-boleskine-house',
    circuitId: 'occult-sanctuaries',
    stopNumber: 5,
    degreeTitle: 'Sanctum 05 · The Unfinished Abramelin Conjuration',
    name: 'Boleskine House — Loch Ness',
    shortName: 'Boleskine House',
    region: 'Foyers, Scottish Highlands',
    country: 'Scotland',
    lat: 57.267,
    lng: -4.4586,
    category: 'occult',
    correspondences: ['Aleister Crowley', 'Abramelin Ritual', 'Jimmy Page'],
    wtfHook:
      'An isolated 18th-century manor overlooking Loch Ness bought specifically by Aleister Crowley in 1899 to execute the six-month Abramelin magical operation—abandoned halfway through, and later owned by Led Zeppelin’s Jimmy Page.',
    esotericTransmission:
      'According to the medieval grimoire *The Book of the Sacred Magic of Abramelin the Mage*, an initiate must isolate themselves in a house with a door opening directly onto a terrace facing North, and spend six months invoking their Holy Guardian Angel before binding the Twelve Kings and Dukes of Hell. **Aleister Crowley** bought Boleskine House on Loch Ness’s southeastern shore because it satisfied every exact directional specification—then abruptly departed for Paris midway through the rite without banishing the summoned forces, sparking a century of bizarre fires, hauntings, and rock-and-roll occult history after **Jimmy Page** bought the manor in 1970 (and filmed his *Song Remains the Same* Hermit sequence right up the hill).',
    summary:
      'Historic Highland estate perched above Loch Ness beside an old graveyard, currently undergoing architectural restoration after devastating fires in 2015 and 2019.',
    significance:
      'The most infamous modern ceremonial-magick house in the Western esoteric tradition.',
    facts: [
      { label: 'Crowley Era', value: '1899 – 1913' },
      { label: 'Grimoire', value: 'Sacred Magic of Abramelin' },
      { label: 'Later Owner', value: 'Jimmy Page (1970–1992)' },
    ],
    placeQuery: 'Boleskine House Foyers Loch Ness Scotland',
    camera3D: { altitude: 90, range: 1100, tilt: 58, heading: 300 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-prague-golden-lane',
    circuitId: 'occult-sanctuaries',
    stopNumber: 6,
    degreeTitle: 'Sanctum 06 · The Alchemical Imperial Court',
    name: 'Prague — Rudolf II’s Castle & Old-New Synagogue',
    shortName: 'Alchemical Prague',
    region: 'Hradčany & Josefov, Prague',
    country: 'Czech Republic',
    lat: 50.092,
    lng: 14.404,
    category: 'occult',
    correspondences: ['John Dee & Kelley', 'Enochian Angelic', 'Golem of Prague'],
    wtfHook:
      'In the late 1500s, Holy Roman Emperor Rudolf II turned Prague into the occult capital of Europe—inviting Queen Elizabeth’s magus John Dee, Edward Kelley, Tycho Brahe, Kepler, and Kabbalist Rabbi Loew (creator of the clay Golem) onto the same hillside.',
    esotericTransmission:
      'No European city radiates Hermetic electricity like **Prague**. Under melancholic occult Emperor **Rudolf II**, Prague Castle’s tiny pastel **Golden Lane** and royal laboratories hosted a dazzling convergence: **Dr. John Dee** and scryer **Edward Kelley** arrived here transmitting the complex **Enochian Angelic Language** from black obsidian mirrors; royal astronomers **Tycho Brahe** and **Johannes Kepler** decoded planetary orbits while casting imperial horoscopes; and down across the Vltava River in the attic of the 1270 **Old-New Synagogue**, Maharal **Rabbi Judah Loew** allegedly animated the clay **Golem** using the sacred *Shem* name of God—a secret attic still barred to the public today.',
    summary:
      'Prague Castle’s historic Golden Lane (*Zlatá ulička*), St. Vitus Cathedral, and the nearby Josefov Jewish Quarter housing Europe’s oldest active synagogue.',
    significance:
      'The supreme historical intersection of Renaissance alchemy, Enochian angel magick, astronomy, and practical Kabbalah.',
    facts: [
      { label: 'Golden Age', value: '1583 – 1612 (Rudolf II)' },
      { label: 'Magicians', value: 'Dee, Kelley, Sendivogius' },
      { label: 'Forbidden Attic', value: 'Old-New Synagogue (1270)' },
    ],
    placeQuery: 'Golden Lane Prague Castle Czech Republic',
    camera3D: { altitude: 260, range: 850, tilt: 60, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-wewelsburg',
    circuitId: 'occult-sanctuaries',
    stopNumber: 7,
    degreeTitle: 'Sanctum 07 · The Dark Camelot & Black Sun',
    name: 'Wewelsburg Castle — North Tower Hall',
    shortName: 'Wewelsburg',
    region: 'North Rhine-Westphalia',
    country: 'Germany',
    lat: 51.6064,
    lng: 8.6519,
    category: 'occult',
    correspondences: ['Triangular Castle', '12-Spoke Sunwheel', 'Vault of the Dead'],
    wtfHook:
      'Germany’s only triangular Renaissance castle—remodeled by Heinrich Himmler into an occult Round Table headquarters containing a twelve-spoke dark-green marble "Black Sun" mosaic directly above a domed subterranean crypt.',
    esotericTransmission:
      'Initiates must also examine the shadow side of political occultism as a sobering warning. Leasing this rare **triangular fortress** in 1934 for one Reichsmark a year, SS chief Heinrich Himmler envisioned Wewelsburg as the "Center of the World"—an inverted Grail Castle built with concentration-camp labor. Inside the massive **North Tower**, marble masons inlaid a 12-spoked dark-green *Schwarze Sonne* sunwheel into the Generals’ Hall (*Obergruppenführersaal*), standing directly over a vaulted subterranean **Crypt** with twelve stone pedestals and an eternal-flame chimney rising up through the tower’s spine. Today the castle serves as a stark historical museum documenting how esoteric myth was weaponized by totalitarianism.',
    summary:
      'Unique triangular 17th-century hilltop castle overlooking the Alme valley near Paderborn, preserved as a historical memorial and museum.',
    significance:
      'The starkest surviving architectural monument of 20th-century dark political esotericism.',
    facts: [
      { label: 'Geometry', value: 'Triangular Renaissance plan' },
      { label: 'North Tower', value: '12-spoke floor mosaic' },
      { label: 'Current Role', value: 'Historical Memorial Museum' },
    ],
    placeQuery: 'Wewelsburg Castle Buren Germany',
    camera3D: { altitude: 220, range: 600, tilt: 62, heading: 190 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-cefalu-thelema',
    circuitId: 'occult-sanctuaries',
    stopNumber: 8,
    degreeTitle: 'Sanctum 08 · The Abbey of Thelema',
    name: 'Cefalù — Abbey of Thelema',
    shortName: 'Abbey of Thelema',
    region: 'Sicily',
    country: 'Italy',
    lat: 38.0344,
    lng: 14.0322,
    category: 'occult',
    correspondences: ['"Do What Thou Wilt"', 'Chambre des Cauchemars', '1920–1923'],
    wtfHook:
      'A crumbling Sicilian hillside farmhouse perched beneath the sheer Rocca cliff—still hiding faded occult frescoes painted by Aleister Crowley inside his infamous 1920s magical commune until Mussolini expelled him from Italy.',
    esotericTransmission:
      'Named after Rabelais’s utopian *Abbaye de Thélème*, this unassuming Mediterranean villa above Cefalù served from 1920 to 1923 as **Aleister Crowley’s** real-world laboratory of Thelemic magick (*"Do what thou wilt shall be the whole of the Law"*). Inside its central ritual room—the *Chambre des Cauchemars* ("Chamber of Nightmares")—Crowley covered the walls with vivid expressionist paintings of Pan, Scarlet Women, and Tarot archetypes, forcing students into relentless solar adorations (*Liber Resh*) and psychological ordeal until the sudden fever death of young Oxford initiate Raoul Loveday prompted Benito Mussolini to shut the Abbey down.',
    summary:
      'Weathered private hillside villa on the eastern slope of La Rocca overlooking the Tyrrhenian Sea and Cefalù’s Norman cathedral.',
    significance:
      'The landmark 20th-century countercultural experiment in communal Western ceremonial magick.',
    facts: [
      { label: 'Active Years', value: '1920 – 1923' },
      { label: 'Founder', value: 'Aleister Crowley' },
      { label: 'Mural Room', value: 'Chambre des Cauchemars' },
    ],
    placeQuery: 'Cefalu Sicily Italy',
    camera3D: { altitude: 110, range: 1100, tilt: 60, heading: 320 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-eleusis-greece',
    circuitId: 'occult-sanctuaries',
    stopNumber: 9,
    degreeTitle: 'Sanctum 09 · The 2,000-Year Visionary Mystery',
    name: 'Eleusis — Telesterion & Plutonion Cave',
    shortName: 'Eleusis',
    region: 'Attica (West of Athens)',
    country: 'Greece',
    lat: 38.0411,
    lng: 23.5376,
    category: 'occult',
    correspondences: ['Kykeon Elixir', '2,000-Yr Silence', 'Persephone Gate'],
    wtfHook:
      'For TWO THOUSAND unbroken years, Plato, Sophocles, Cicero, and Marcus Aurelius walked the Sacred Way here to drink the psychoactive Kykeon in darkness—and virtually not a single initiate ever broke the vow of silence.',
    esotericTransmission:
      'If there is one undisputed fountainhead of Western initiation, it is **Eleusis**. Every autumn from c. 1500 BCE until 396 CE, pilgrims marched twenty kilometers along the Sacred Way from Athens, fasted, drank the barley-and-mint **Kykeon** (which ethnobotanists Albert Hofmann, R. Gordon Wasson, and Carl Ruck proposed contained water-soluble ergot alkaloids), and entered the dark pillared hall of the **Telesterion** beside the cliff-grotto of Hades (**Plutonion**). Whatever blinding revelation of Persephone’s return unfolded inside stripped initiates of the fear of death forever—Cicero wrote that Eleusis *"taught us not only how to live with joy, but how to die with a better hope."* Even more remarkable: under penalty of death, its core ritual secret stayed unbroken for two millennia.',
    summary:
      'Archaeological sanctuary overlooking the Bay of Elefsina containing the carved Plutonion entrance to the Underworld and the rock-cut stepped benches of the Telesterion initiation hall.',
    significance:
      'The longest-running, most influential initiatic mystery school of the classical Western world.',
    facts: [
      { label: 'Continuity', value: '~2,000 years unbroken' },
      { label: 'Initiates', value: 'Plato, Cicero, Hadrian' },
      { label: 'Elixir', value: 'Barley-mint Kykeon' },
    ],
    placeQuery: 'Archaeological Site of Eleusis Greece',
    camera3D: { altitude: 35, range: 850, tilt: 60, heading: 340 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-alexandria-hermetica',
    circuitId: 'occult-sanctuaries',
    stopNumber: 10,
    degreeTitle: 'Sanctum 10 · The Cradle of Hermes Trismegistus',
    name: 'Alexandria — Serapeum & Hermetic Crucible',
    shortName: 'Alexandria',
    region: 'Mediterranean Delta',
    country: 'Egypt',
    lat: 31.1825,
    lng: 29.8964,
    category: 'occult',
    correspondences: ['Corpus Hermeticum', 'Emerald Tablet', 'Subterranean Serapeum'],
    wtfHook:
      'Beneath Pompey’s Pillar stretch dark basalt tunnels of the ancient Serapeum—daughter archive of the Great Library—in the exact Greco-Egyptian crucible that birthed Alchemy, Gnosticism, and the Corpus Hermeticum.',
    esotericTransmission:
      'Every thread of Western occultism—from Renaissance Florence’s Medici translations to Prague’s alchemists and modern ceremonial orders—was forged in **Alexandria**. Here Greek Platonic philosophy fused with ancient Egyptian temple magic (*Heka*) and Jewish mysticism to produce the **Corpus Hermeticum**, the **Greek Magical Papyri**, and the lineage of **Hermes Trismegistus** ("Thrice-Greatest Hermes," synthesis of Thoth and Hermes). Walk beneath the 27-meter red granite **Pompey’s Pillar** into the rock-cut galleries of the **Serapeum**, where the last scrolls of the Great Library’s daughter collection were sheltered before its destruction in 391 CE.',
    summary:
      'Ancient acropolis hill in Alexandria preserving the towering granite Pompey’s Pillar, twin sphinxes, and subterranean stone tunnels of the Serapeum.',
    significance:
      'The intellectual birthplace of Western alchemy, astrology, Gnosticism, and Hermetic philosophy.',
    facts: [
      { label: 'Pillar Height', value: '26.85 m Aswan granite' },
      { label: 'Legacy Texts', value: 'Corpus Hermeticum' },
      { label: 'Key Figure', value: 'Hypatia / Hermes Thoth' },
    ],
    placeQuery: 'Pompey Pillar Serapeum Alexandria Egypt',
    camera3D: { altitude: 25, range: 800, tilt: 60, heading: 20 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-harran-sabians',
    circuitId: 'occult-sanctuaries',
    stopNumber: 11,
    degreeTitle: 'Sanctum 11 · The Last Star-Worshipping Hermetics',
    name: 'Harran — Temple of Sin & Sabian Star Academy',
    shortName: 'Harran',
    region: 'Şanlıurfa (Near Göbekli Tepe)',
    country: 'Turkey',
    lat: 36.865,
    lng: 39.0314,
    category: 'occult',
    correspondences: ['Picatrix Grimoire', '7 Planetary Temples', 'Hermes Prophet'],
    wtfHook:
      'Just 25 miles south of Göbekli Tepe, this beehive-domed desert town sheltered the last open Hermetic star-worshippers on Earth well into the 11th century—preserving the astral magic that became the medieval Picatrix grimoire.',
    esotericTransmission:
      'When Emperor Justinian closed pagan philosophy schools across Byzantium, the ancient city of **Harran**—home to the Moon God **Sin**—remained an open sanctuary of Hermetic astral religion for another five hundred years! Calling themselves **Sabians** to claim Quranic protection as a "People of the Book" whose prophet was **Hermes Trismegistus**, Harran’s philosopher-priests erected seven geometrically distinct temples corresponding to the seven classical planets (a hexagon for Saturn, a triangle for Mars, a square for the Sun), translated Euclid and Ptolemy into Arabic in Baghdad, and transmitted the talismanic star-magic codified in the **Ghayat al-Hakim (Picatrix)**—the mother grimoire of European Renaissance magic.',
    summary:
      'Ancient walled Mesopotamian plains city famous for its mud-brick conical "beehive" houses and the towering square minaret of the 8th-century Great Mosque/University of Harran.',
    significance:
      'The crucial hidden bridge carrying ancient Babylonian, Hermetic, and Neoplatonic astral magic straight into both the Islamic Golden Age and Renaissance Europe.',
    facts: [
      { label: 'Proximity', value: '40 km S of Göbekli Tepe' },
      { label: 'Grimoire Link', value: 'Picatrix (Ghayat al-Hakim)' },
      { label: 'Survived Until', value: 'c. 1033 – 1271 CE' },
    ],
    placeQuery: 'Harran Ruins Sanliurfa Turkey',
    camera3D: { altitude: 380, range: 1200, tilt: 58, heading: 40 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-alamut-castle',
    circuitId: 'occult-sanctuaries',
    stopNumber: 12,
    degreeTitle: 'Sanctum 12 · The Eagle’s Nest of the Old Man',
    name: 'Alamut Castle — Fortress of Hassan-i Sabbah',
    shortName: 'Alamut Castle',
    region: 'Alborz Mountains, Qazvin',
    country: 'Iran',
    lat: 36.4445,
    lng: 50.5861,
    category: 'occult',
    correspondences: ['"Nothing Is True"', 'Nizari Ismaili', 'Lost Library'],
    wtfHook:
      'A sheer 7,000-foot razor-rock fortress in the Persian Alborz Mountains from which the "Old Man of the Mountain" commanded an elite esoteric order of philosophers, astronomers, and feared covert agents for 166 years.',
    esotericTransmission:
      'High above a narrow valley in northern Iran juts **Alamut** ("The Eagle’s Teaching"). Captured without bloodshed in 1090 by brilliant Nizari Ismaili strategist and mystic **Hassan-i Sabbah**, this impregnable mountain aerie was far more than the origin of the word *Assassin*: it housed one of the greatest esoteric, astronomical, and alchemical libraries of the medieval world—attracting polymath astronomer **Nasir al-Din al-Tusi**—until Mongol conqueror Hulagu Khan razed its vaults in 1256. Its legendary final maxim—*"Nothing is true, everything is permitted"* (popularized via Vladimir Bartol and William S. Burroughs)—still reverberates through chaos magick and modern counterculture.',
    summary:
      'Dramatic cliff-top stone ruins crowning a 200-meter sheer volcanic outcrop deep inside Iran’s rugged Alborz mountain range.',
    significance:
      'The archetype of the hidden mountain initiatic citadel linking Islamic esotericism, scientific patronage, and asymmetric stealth craft.',
    facts: [
      { label: 'Elevation', value: '2,163 m (7,096 ft)' },
      { label: 'Reign', value: '1090 – 1256 CE' },
      { label: 'Founder', value: 'Hassan-i Sabbah' },
    ],
    placeQuery: 'Alamut Castle Qazvin Iran',
    camera3D: { altitude: 2150, range: 1400, tilt: 64, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-pasadena-parsons',
    circuitId: 'occult-sanctuaries',
    stopNumber: 13,
    degreeTitle: 'Sanctum 13 · Rocket Fuel & The Babalon Working',
    name: 'Pasadena — Jack Parsons’ Arroyo Seco & JPL Birthplace',
    shortName: 'Arroyo Seco / JPL',
    region: 'Pasadena, California',
    country: 'United States',
    lat: 34.2013,
    lng: -118.1714,
    category: 'occult',
    correspondences: ['Jet Propulsion Lab', 'Babalon Working (1946)', 'Rocketry + Thelema'],
    wtfHook:
      'The exact canyon where solid-fuel rocketry (NASA’s Jet Propulsion Laboratory) was born in 1936—co-founded by occultist Jack Parsons, who chanted Aleister Crowley’s Hymn to Pan before rocket tests and performed the 1946 Babalon Working with L. Ron Hubbard.',
    esotericTransmission:
      'Stand in Arroyo Seco canyon—just 12 miles north of Parallel 33—and witness the wildest true intersection of hard space-age physics and ritual occultism in American history. Self-taught chemist **Jack Parsons** invented the castable composite solid rocket fuel that literally lifted humanity to the Moon, co-founding **NASA’s Jet Propulsion Laboratory** right in this wash (originally nicknamed the "Suicide Squad"). By night, Parsons headed Aleister Crowley’s Agape Lodge of the **O.T.O.** on nearby Orange Grove Boulevard ("The Parsonage"), where in early 1946 he and a young science-fiction writer named **L. Ron Hubbard** executed the Enochian **Babalon Working**—intended to tear open a dimensional doorway to incarnate a lunar goddess—just one year before the 1947 modern UAP wave erupted across the American Southwest.',
    summary:
      'Dry boulder-strewn canyon at the foot of the San Gabriel Mountains where Caltech’s original 1936 rocket tests evolved into NASA’s Jet Propulsion Laboratory.',
    significance:
      'Proves that the birth of American spaceflight was directly intertwined with 20th-century ceremonial Thelemic magick.',
    facts: [
      { label: 'First Test', value: 'Halloween, Oct 31, 1936' },
      { label: 'Founder', value: 'Jack Parsons (JPL / OTO)' },
      { label: 'Lunar Tribute', value: 'Parsons Crater (Far Side)' },
    ],
    placeQuery: 'NASA Jet Propulsion Laboratory Pasadena California',
    camera3D: { altitude: 360, range: 1800, tilt: 58, heading: 350 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-mount-shasta',
    circuitId: 'occult-sanctuaries',
    stopNumber: 14,
    degreeTitle: 'Sanctum 14 · The Lemurian Root-Chakra Peak',
    name: 'Mount Shasta — Telos & Lenticular Vortex',
    shortName: 'Mount Shasta',
    region: 'Cascade Range, Northern California',
    country: 'United States',
    lat: 41.4092,
    lng: -122.1949,
    category: 'occult',
    correspondences: ['4,322 m Stratovolcano', 'Lemurian Telos', 'Root Chakra'],
    wtfHook:
      'A towering 14,179-foot solitary volcano frequently crowned by eerie saucer-shaped lenticular cloud stacks—revered across esoteric lore as Earth’s planetary Root Chakra and the entrance to the subterranean crystal city of Telos.',
    esotericTransmission:
      'Rising three vertical kilometers straight above northern California’s valley floor, **Mount Shasta** acts as a natural atmospheric and mythic magnet. Its standing **lenticular clouds**—stacked like glowing metallic motherships over the snowy cone—mesmerized 19th-century Rosicrucians (*A Dweller on Two Planets*, 1894), Ascended Master "I AM" founders (Guy Ballard’s 1930 Saint Germain encounter on its slopes), and modern seekers of **Telos**, a rumored subterranean Lemurian sanctuary hidden inside volcanic lava tubes beneath the peak. Indigenous Wintu, Shasta, and Modoc nations held its upper snowfields strictly sacred for millennia as the dwelling of the Creator spirit.',
    summary:
      'Potentially active 4,322-meter Cascade stratovolcano surrounded by glacial springs, lava-tube caves, and towering lenticular cloud formations.',
    significance:
      'North America’s premier mystical mountain archetype, linking indigenous sacred geography, Rosicrucian/Ascended Master lore, and Cascade volcanic grandeur.',
    facts: [
      { label: 'Elevation', value: '4,322 m (14,179 ft)' },
      { label: 'Lore Text', value: 'Dweller on Two Planets (1894)' },
      { label: 'Phenomenon', value: 'Standing lenticular caps' },
    ],
    placeQuery: 'Mount Shasta California',
    camera3D: { altitude: 4100, range: 14000, tilt: 60, heading: 25 },
    defaultZoom2D: 12,
  },
];

export const OCCULT_ARCS: CircuitArc[] = [
  {
    id: 'occult-hermetic-east-west',
    label: 'Hermetic Transmission (Alexandria → Eleusis → Harran → Alamut)',
    color: '#b388ffe6',
    strokeColor2D: '#b388ff',
    width: 3.0,
    geodesic: true,
    path: [
      { lat: 31.1825, lng: 29.8964 }, // Alexandria
      { lat: 38.0411, lng: 23.5376 }, // Eleusis
      { lat: 36.865, lng: 39.0314 }, // Harran
      { lat: 36.4445, lng: 50.5861 }, // Alamut
    ],
  },
  {
    id: 'occult-grail-templar-spine',
    label: 'Grail, Cathedral & Templar Spine (Sintra → Rennes → Chartres → Rosslyn → Boleskine)',
    color: '#e8b959e6',
    strokeColor2D: '#e8b959',
    width: 2.8,
    geodesic: true,
    path: [
      { lat: 38.7963, lng: -9.3961 }, // Sintra
      { lat: 42.9277, lng: 2.2636 }, // Rennes-le-Château
      { lat: 48.4478, lng: 1.4878 }, // Chartres
      { lat: 55.8554, lng: -3.1604 }, // Rosslyn
      { lat: 57.267, lng: -4.4586 }, // Boleskine
    ],
  },
  {
    id: 'occult-alchemical-thelema',
    label: 'Alchemical & Thelemic Axis (Boleskine → Wewelsburg → Prague → Cefalù)',
    color: '#c88ef2cc',
    strokeColor2D: '#c88ef2',
    width: 2.4,
    geodesic: true,
    path: [
      { lat: 57.267, lng: -4.4586 }, // Boleskine
      { lat: 51.6064, lng: 8.6519 }, // Wewelsburg
      { lat: 50.092, lng: 14.404 }, // Prague
      { lat: 38.0344, lng: 14.0322 }, // Cefalù
    ],
  },
  {
    id: 'occult-transatlantic-thelema',
    label: 'Transatlantic O.T.O. / California Vortex (Cefalù → Pasadena → Shasta)',
    color: '#e07a5fcc',
    strokeColor2D: '#e07a5f',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 38.0344, lng: 14.0322 }, // Cefalù
      { lat: 34.2013, lng: -118.1714 }, // Pasadena JPL / Parsons
      { lat: 41.4092, lng: -122.1949 }, // Mount Shasta
    ],
  },
];
