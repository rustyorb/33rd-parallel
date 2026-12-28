import { AtlasSite, CircuitArc } from '../types/atlas';

/**
 * Rich second-wave expansion adding 64 coordinate-verified global stations
 * and new intercontinental geodesic arcs across all 6 global esoteric circuits:
 * UAP & Crashes (+12), Power Triad (+10), Ley Lines (+12),
 * Star Forts (+10), Dragon Lines (+10), and Occult Sanctuaries (+10).
 */

export const BONUS_UAP_SITES: AtlasSite[] = [
  {
    id: 'uap-battle-of-la',
    circuitId: 'uap-files',
    stopNumber: 22,
    degreeTitle: 'Case 22 · The 1,430-Shell Sky Siege',
    name: 'Battle of Los Angeles (February 1942)',
    shortName: 'Battle of LA',
    region: 'Santa Monica & Culver City, California',
    country: 'United States',
    lat: 34.0195,
    lng: -118.4912,
    category: 'uap',
    correspondences: ['Feb 25, 1942', '1,430 AA Shells', 'Searchlight Photograph'],
    wtfHook:
      'Over a million Angelenos watched military searchlights lock onto a massive luminous craft hovering calmly above Santa Monica while coastal batteries fired 1,430 anti-aircraft shells directly into it without a scratch.',
    esotericTransmission:
      'In the predawn hours of February 25, 1942, blackout sirens wailed across coastal Los Angeles as radar tracked a large unidentified target approaching Santa Monica Bay. Converging beams of coastal searchlights illuminated a glowing, translucent-orange lozenge hovering motionless as 37th Coast Artillery batteries unleashed 1,430 high-explosive shells over nearly an hour. Hundreds of thousands of witnesses—and the famous front-page *Los Angeles Times* photograph—watched the craft absorb the barrage unscathed before gliding serenely southward down the coast toward Long Beach.',
    summary:
      'Coastal Los Angeles and Santa Monica Bay—epicenter of the historic 1942 nocturnal aerial siege witnessed by hundreds of thousands of residents and military personnel.',
    significance:
      'The earliest mass-witnessed modern coastal UAP confrontation in the United States, standing right beside the 33rd-parallel Pacific corridor.',
    facts: [
      { label: 'Date', value: 'Feb 24–25, 1942' },
      { label: 'Ordnance', value: '1,430 AA shells fired' },
      { label: 'Witnesses', value: '~1,000,000 civilians' },
    ],
    placeQuery: 'Santa Monica Pier California',
    camera3D: { altitude: 40, range: 6500, tilt: 54, heading: 60 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-dc-1952-flap',
    circuitId: 'uap-files',
    stopNumber: 23,
    degreeTitle: 'Case 23 · The Capitol Radar Swarm',
    name: 'Washington D.C. 1952 Capitol Overflight',
    shortName: 'D.C. 1952 Flap',
    region: 'District of Columbia',
    country: 'United States',
    lat: 38.8899,
    lng: -77.0091,
    category: 'uap',
    correspondences: ['July 19 & 26, 1952', 'Dual Radar Lock', 'Capitol Dome Swarm'],
    wtfHook:
      'On two consecutive July weekends in 1952, glowing orbs swarmed directly over the White House and U.S. Capitol on three independent airport radars—outrunning scrambled F-94 interceptor jets at 7,000 mph.',
    esotericTransmission:
      'Across the nights of July 19–20 and July 26–27, 1952, air-traffic controllers at Washington National Airport and Andrews Air Force Base tracked luminous amber-white spheres weaving boldly through prohibited airspace directly above the Capitol Dome and White House. When F-94 Starfire interceptors scrambled from Delaware, the objects vanished at instant right-angle accelerations only to return the moment the jets withdrew—triggering the largest Pentagon press conference since World War II and establishing a direct operational vector between aerial intelligence and the American capital.',
    summary:
      'The restricted airspace spanning the U.S. Capitol, White House, and Potomac River corridor where multiple radar towers and pilots logged synchronized luminous formations.',
    significance:
      'Directly links the UAP phenomenon to the Sovereign Triad apex of Washington, D.C.',
    facts: [
      { label: 'Dates', value: 'July 19–27, 1952' },
      { label: 'Sensors', value: '3 Independent Radars' },
      { label: 'Interceptors', value: 'F-94 Starfire jets' },
    ],
    placeQuery: 'United States Capitol Washington DC',
    camera3D: { altitude: 80, range: 1600, tilt: 58, heading: 270 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-malmstrom-1967',
    circuitId: 'uap-files',
    stopNumber: 24,
    degreeTitle: 'Case 24 · The Nuclear Silo Shutdown',
    name: 'Malmstrom AFB — Echo & Oscar Flight Disarm',
    shortName: 'Malmstrom Silos',
    region: 'Great Falls, Montana',
    country: 'United States',
    lat: 47.5058,
    lng: -111.1833,
    category: 'uap',
    correspondences: ['March 1967', '10 ICBMs Offline', 'Red Hovering Disc'],
    wtfHook:
      'While a glowing crimson disc hovered silently outside the front gate of a Montana launch facility in March 1967, all ten underground Minuteman nuclear missiles simultaneously dropped into "No-Go" status.',
    esotericTransmission:
      'In March 1967, Air Force launch control officer Capt. Robert Salas sat sixty feet underground at Oscar Flight when terrified topside security guards phoned down reporting a pulsating red oval hovering just outside the perimeter fence. Seconds later, warning horns blared across the subterranean capsule as one by one, ten independently shielded Minuteman I intercontinental ballistic missiles entered uncommanded "No-Go" guidance-and-control faults—mirroring a nearly identical ten-missile shutdown at Echo Flight days earlier and revealing a recurring intelligence focus on terrestrial nuclear arsenals.',
    summary:
      'Strategic Air Command missile wing headquarters and surrounding Montana prairie launch control capsules overseeing hardened Minuteman ICBM silos.',
    significance:
      'The premier eyewitness-attested nuclear-interference UAP event of the Cold War, backed by sworn launch-officer testimonies.',
    facts: [
      { label: 'Date', value: 'March 16 & 24, 1967' },
      { label: 'Missiles Affected', value: '20 Minuteman ICBMs' },
      { label: 'Witness', value: 'Capt. Robert Salas' },
    ],
    placeQuery: 'Malmstrom Air Force Base Great Falls Montana',
    camera3D: { altitude: 1080, range: 3500, tilt: 52, heading: 30 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-travis-walton',
    circuitId: 'uap-files',
    stopNumber: 25,
    degreeTitle: 'Case 25 · Five Days Beyond the Pines',
    name: 'Turkey Springs — Travis Walton Encounter',
    shortName: 'Travis Walton Site',
    region: 'Apache-Sitgreaves Forest, Arizona',
    country: 'United States',
    lat: 34.3314,
    lng: -110.5142,
    category: 'uap',
    correspondences: ['Nov 5, 1975', '7 Logger Witnesses', '5-Day Disappearance'],
    wtfHook:
      'Six terrified forestry workers watched a blue-green energy beam strike their crewmate beneath a hovering golden disc in the Arizona pines—before he reappeared five days later remembering tall humanoids and a starlit hangar.',
    esotericTransmission:
      'At dusk on November 5, 1975, a seven-man logging crew driving out of Apache-Sitgreaves National Forest spotted an intense golden glow illuminating a clearing ahead. Stepping toward the hovering forty-foot metallic disc, 22-year-old Travis Walton was thrown backward by a dazzling blue-green beam as his six coworkers fled in panic. When they returned minutes later, Walton was gone—vanishing for five days during an intensive county manhunt before calling collect from a Heber phone booth with vivid memories of awakening inside a dimly lit chamber surrounded by both small pale beings and tall, silent human-like figures.',
    summary:
      'High-elevation ponderosa pine clearing along the Mogollon Rim near Heber and Snowflake, Arizona, immortalized in *Fire in the Sky*.',
    significance:
      'The most heavily corroborated multi-witness close-encounter and missing-time case in American history.',
    facts: [
      { label: 'Date', value: 'November 5, 1975' },
      { label: 'Witnesses', value: '7 forestry crew members' },
      { label: 'Missing Time', value: '5 days, 6 hours' },
    ],
    placeQuery: 'Heber-Overgaard Arizona Mogollon Rim',
    camera3D: { altitude: 2050, range: 4000, tilt: 54, heading: 15 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-belgian-wave',
    circuitId: 'uap-files',
    stopNumber: 26,
    degreeTitle: 'Case 26 · The Silent Black Triangles',
    name: 'Eupen & Wallonia — Belgian Triangle Wave',
    shortName: 'Belgian Wave',
    region: 'Liège Province, Wallonia',
    country: 'Belgium',
    lat: 50.6279,
    lng: 6.0365,
    category: 'uap',
    correspondences: ['1989–1990 Wave', 'F-16 Radar Lock', '40G Instant Dive'],
    wtfHook:
      'Over 2,600 Belgians—including gendarmes and NATO radar controllers—tracked colossal silent black triangles with blinding corner lights as scrambled F-16 fighters locked onto a target plunging from 10,000 to 500 feet in two seconds.',
    esotericTransmission:
      'Beginning on November 29, 1989 near Eupen and continuing into spring 1990, massive silent triangular craft drifted at treetop height across Wallonia, often shining three brilliant corner lamps and a pulsing ruby dome underneath. On the night of March 30–31, 1990, Belgian Air Force Major General Wilfried De Brouwer authorized two F-16 interceptors to pursue a ground-radar track; three times the jets achieved missile-radar lock, and three times the craft executed instantaneous 40-G speed and altitude drops far beyond any human physiological tolerance—openly confirmed in an unprecedented Belgian Air Force press briefing.',
    summary:
      'The forested borderlands of eastern Belgium near Eupen and Petit-Rechain, heart of Europe’s best-documented military radar-visual UAP wave.',
    significance:
      'Establishes the global "silent black triangle" archetype with official NATO-era air force radar telemetry.',
    facts: [
      { label: 'Duration', value: 'Nov 1989 – Apr 1990' },
      { label: 'Reports', value: '2,600+ eyewitnesses' },
      { label: 'Radar Lock', value: 'Belgian Air Force F-16s' },
    ],
    placeQuery: 'Eupen Belgium',
    camera3D: { altitude: 320, range: 5000, tilt: 52, heading: 25 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-ohare-c17',
    circuitId: 'uap-files',
    stopNumber: 27,
    degreeTitle: 'Case 27 · The Cloud-Punching Disc',
    name: 'Chicago O’Hare — Gate C17 Disc',
    shortName: 'O’Hare Gate C17',
    region: 'Chicago, Illinois',
    country: 'United States',
    lat: 41.9742,
    lng: -87.9073,
    category: 'uap',
    correspondences: ['Nov 7, 2006', 'United Ramp Crew', 'Punched Cloud Hole'],
    wtfHook:
      'In broad daylight above one of Earth’s busiest airport gates, pilots and mechanics watched a dark pewter saucer hover silently for five minutes before rocketing straight upward—stamping a crisp circular cookie-cutter hole right through the overcast sky.',
    esotericTransmission:
      'At 4:15 PM on November 7, 2006, a United Airlines ramp worker pushing back a flight at Concourse C, Gate C17 glanced up and froze: suspended silently beneath the 1,900-foot cloud deck hovered a rotating, dull-metallic disc twenty to eighty feet wide. Within moments a dozen airline mechanics, supervisors, and cockpit crew gathered on the tarmac and radioed the control tower. After roughly five minutes, the craft shot vertically upward with instantaneous velocity, punching a razor-sharp circular blue void straight through the dense gray overcast that remained visible for fifteen minutes.',
    summary:
      'Concourse C of Chicago O’Hare International Airport, site of the daylight 2006 aviation-crew sighting recorded on FAA tower audio.',
    significance:
      'Demonstrates daylight, high-density commercial-airspace UAP manifestation witnessed by trained aviation professionals.',
    facts: [
      { label: 'Date', value: 'November 7, 2006' },
      { label: 'Location', value: 'Concourse C · Gate C17' },
      { label: 'Anomaly', value: 'Vertical punched cloud void' },
    ],
    placeQuery: 'Chicago O Hare International Airport Concourse C',
    camera3D: { altitude: 220, range: 1800, tilt: 56, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-stephenville-2008',
    circuitId: 'uap-files',
    stopNumber: 28,
    degreeTitle: 'Case 28 · The Mile-Wide Texas Leviathan',
    name: 'Stephenville — Mile-Wide Silent Craft',
    shortName: 'Stephenville 2008',
    region: 'Erath County, Texas',
    country: 'United States',
    lat: 32.2207,
    lng: -98.2023,
    category: 'uap',
    correspondences: ['Jan 8, 2008', '32.22°N Band', 'FAA Radar Track'],
    wtfHook:
      'Dozens of Texas ranchers, a pilot, and a constable watched a silent craft estimated up to a mile long glide across the twilight sky—tracked on FAA radar heading straight toward the presidential ranch at Crawford while F-16s gave chase.',
    esotericTransmission:
      'Lying directly inside the 32°N–34°N corridor southwest of Fort Worth, Stephenville witnessed an unforgettable twilight spectacle on January 8, 2008. Pilot Steve Allen, local business owners, and county law enforcement independently described a colossal, silent structure with blinding strobe-like arcs that reconfigured from horizontal to vertical alignments before F-16 fighters from Carswell roared after it. Subsequent FOIA acquisition of FAA multi-radar logs confirmed an enormous transponderless target moving up to 2,100 mph directly toward restricted airspace over Crawford.',
    summary:
      'Rolling ranchlands of north-central Texas along 32.2°N where scores of citizens and FAA radar logs converged on a massive low-altitude aerial phenomenon.',
    significance:
      'Extends the 33rd-parallel Texas retrieval and sighting corridor directly into the 21st century.',
    facts: [
      { label: 'Date', value: 'January 8, 2008' },
      { label: 'Estimated Span', value: 'Up to 1.6 km (1 mile)' },
      { label: 'Corroboration', value: 'FAA FOIA Radar Logs' },
    ],
    placeQuery: 'Stephenville Texas',
    camera3D: { altitude: 400, range: 6000, tilt: 50, heading: 70 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-tehran-1976',
    circuitId: 'uap-files',
    stopNumber: 29,
    degreeTitle: 'Case 29 · The Weapons-Lock Blackout',
    name: 'Tehran 1976 — Imperial F-4 Phantom Intercept',
    shortName: 'Tehran 1976',
    region: 'Alborz Foothills',
    country: 'Iran',
    lat: 35.6892,
    lng: 51.389,
    category: 'uap',
    correspondences: ['Sept 19, 1976', 'DIA Memo', 'AIM-9 Lock Failure'],
    wtfHook:
      'Two scrambled F-4 Phantom II jets suffered simultaneous weapons and communications blackouts the exact instant their pilots tried to fire a Sidewinder missile at a diamond-bright craft that released a smaller glowing orb.',
    esotericTransmission:
      'In the early hours of September 19, 1976, after citizens inundated Mehrabad Airport tower with reports of a dazzling polychromatic star hovering above Tehran, the Imperial Iranian Air Force scrambled two McDonnell Douglas F-4 Phantom II fighters. Approaching within twenty-five miles, the lead jet lost all instrumentation and radio until turning away. A second Phantom piloted by Lt. Parviz Jafari closed in, witnessed a smaller glowing moon detach and race directly toward his cockpit, and attempted to fire an AIM-9 Sidewinder—instantly losing his entire weapons panel until the orb cleanly rejoined the mother craft. A declassified U.S. Defense Intelligence Agency memorandum rated the incident an "outstanding report."',
    summary:
      'High-altitude plateau metropolis framed by the snow-dusted Alborz Mountains, site of the most thoroughly documented military UAP intercept in the Middle East.',
    significance:
      'Documented directly in declassified DIA cables as an intelligent electromagnetic countermeasure event.',
    facts: [
      { label: 'Date', value: 'September 19, 1976' },
      { label: 'Aircraft', value: '2 × F-4 Phantom II' },
      { label: 'Source', value: 'Declassified US DIA Report' },
    ],
    placeQuery: 'Mehrabad International Airport Tehran Iran',
    camera3D: { altitude: 1200, range: 8500, tilt: 54, heading: 20 },
    defaultZoom2D: 12,
  },
  {
    id: 'uap-kalahari-1989',
    circuitId: 'uap-files',
    stopNumber: 30,
    degreeTitle: 'Case 30 · The Kalahari Silver Disc',
    name: 'Kalahari Desert — 1989 Silver Craft Retrieval',
    shortName: 'Kalahari 1989',
    region: 'South Africa / Botswana Border',
    country: 'Botswana / South Africa',
    lat: -24.85,
    lng: 21.8,
    category: 'uap',
    correspondences: ['May 7, 1989', 'Mirage F1 Intercept', '2 Occupants Reported'],
    wtfHook:
      'Leaked South African military intelligence documents describe Mirage jets intercepting a gleaming silver disc over the Kalahari Desert that carved an 80-meter crater—from which two diminutive gray-blue beings emerged.',
    esotericTransmission:
      'According to leaked South African Air Force and military intelligence testimonies circulated by researcher James van Greunen in 1989, naval radar near Cape Town tracked an object entering southern African airspace at extreme velocity on May 7, 1989. Two Mirage F1 interceptors engaged the silver metallic craft with an experimental electromagnetic cannon, causing it to wobble and descend into an arid pan near the Botswana–South Africa border. Recovery teams arriving by helicopter reportedly encountered an intact sixty-foot silver hull resting in fused desert sand and two small humanoid survivors subsequently transported to a secure research facility.',
    summary:
      'Vast red-dune expanse of the central Kalahari Transfrontier basin near the South Africa–Botswana border, one of Earth’s most remote arid frontiers.',
    significance:
      'Anchors the Southern Hemisphere crash-retrieval dossier alongside Varginha and Ariel School.',
    facts: [
      { label: 'Reported Date', value: 'May 7, 1989' },
      { label: 'Craft Profile', value: '~18 m silver disc' },
      { label: 'Region', value: 'Kalahari Frontier' },
    ],
    placeQuery: 'Kgalagadi Transfrontier Park Botswana South Africa',
    camera3D: { altitude: 950, range: 28000, tilt: 45, heading: 0 },
    defaultZoom2D: 9,
  },
  {
    id: 'uap-voronezh-1989',
    circuitId: 'uap-files',
    stopNumber: 31,
    degreeTitle: 'Case 31 · The Three-Eyed Park Visitors',
    name: 'Voronezh — South Park Landing (1989)',
    shortName: 'Voronezh 1989',
    region: 'Voronezh Oblast',
    country: 'Russia',
    lat: 51.635,
    lng: 39.242,
    category: 'uap',
    correspondences: ['Sept 27, 1989', 'TASS Official Wire', '9-Foot Silver Beings'],
    wtfHook:
      'In a shockingly public Soviet news wire, TASS reported that dozens of children and adults watched a crimson sphere land in a city park—releasing nine-foot silver-suited three-eyed figures and a small robot.',
    esotericTransmission:
      'On September 27, 1989, at the height of *glasnost*, the official Soviet news agency **TASS** stunned the world by publishing a formal dispatch confirming a close encounter in Voronezh’s South Park. Scores of schoolchildren and bystanders watched a luminous pinkish-red sphere descend onto a grassy clearing, open a hatch, and disembark a towering three-meter humanoid clad in silver overalls and bronze boots with three glowing eyes, accompanied by a box-like mechanical companion. Geophysical investigators led by Genrikh Silanov measured four deep diamond-shaped indentations in the turf, elevated ground radiation, and anomalous mineral fragments.',
    summary:
      'Urban woodland park in southern Voronezh where official Soviet geophysical teams documented physical landing traces and witness sketches.',
    significance:
      'A landmark Eurasian landed-entity event openly documented by state wire services and local scientists.',
    facts: [
      { label: 'Date', value: 'September 27, 1989' },
      { label: 'Wire Service', value: 'Official TASS Dispatch' },
      { label: 'Traces', value: '4 deep ground impressions' },
    ],
    placeQuery: 'Yuzhny Park Voronezh Russia',
    camera3D: { altitude: 140, range: 2000, tilt: 54, heading: 40 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-aguadilla-2013',
    circuitId: 'uap-files',
    stopNumber: 32,
    degreeTitle: 'Case 32 · The Transmedium Split-Craft',
    name: 'Aguadilla, Puerto Rico — Thermal Transmedium Video',
    shortName: 'Aguadilla 2013',
    region: 'Rafael Hernández Airport',
    country: 'Puerto Rico',
    lat: 18.4949,
    lng: -67.1294,
    category: 'uap',
    correspondences: ['April 25, 2013', 'CBP Thermal FLIR', 'Ocean Plunge & Split'],
    wtfHook:
      'A Homeland Security thermal-imaging patrol aircraft filmed a cool-signature orb skimming across runways, plunging straight into the Atlantic Ocean without slowing down, emerging—and cleanly splitting into two synchronized objects.',
    esotericTransmission:
      'On the night of April 25, 2013, a U.S. Customs and Border Protection DHC-8 patrol plane launching from Rafael Hernández Airport (former Ramey Air Force Base, right on the southern vertex of the Bermuda Triangle!) locked its infrared FLIR camera onto a silent, three-foot ovoid object crossing the tarmac at 100 mph without any heat exhaust. Over three minutes of continuous military-grade thermal footage—later analyzed frame-by-frame by the Scientific Coalition for UAP Studies—the object skims palms, dives seamlessly beneath Atlantic waves at over 80 mph with zero splash deceleration, resurfaces, and bifurcates cleanly into two twin orbs cruising in tandem.',
    summary:
      'Northwestern tip of Puerto Rico overlooking the deep Puerto Rico Trench, where coastal airspace meets the southern margin of the Bermuda Triangle.',
    significance:
      'Provides high-resolution government thermal-sensor evidence of seamless air-to-water transmedium travel and object bifurcation.',
    facts: [
      { label: 'Date', value: 'April 25, 2013' },
      { label: 'Sensor', value: 'US CBP Thermal FLIR' },
      { label: 'Behavior', value: 'Submerged & split in two' },
    ],
    placeQuery: 'Rafael Hernandez Airport Aguadilla Puerto Rico',
    camera3D: { altitude: 90, range: 3500, tilt: 54, heading: 320 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-betty-barney-hill',
    circuitId: 'uap-files',
    stopNumber: 33,
    degreeTitle: 'Case 33 · The Zeta Reticuli Star Map',
    name: 'Franconia Notch — Betty & Barney Hill Encounter',
    shortName: 'Hill Star Map',
    region: 'White Mountains, New Hampshire',
    country: 'United States',
    lat: 44.1422,
    lng: -71.6819,
    category: 'uap',
    correspondences: ['Sept 19, 1961', 'Zeta Reticuli Map', '2 Hours Missing Time'],
    wtfHook:
      'Returning through the White Mountains in 1961, Betty and Barney Hill lost two hours of time—and Betty later drew a 3D star map matching the Zeta Reticuli binary system years before astronomers fully cataloged its neighbor stars.',
    esotericTransmission:
      'Driving south down Route 3 through Franconia Notch on September 19, 1961, social worker Betty Hill and postal worker Barney Hill watched a glowing pancake-shaped craft descend beside their car until Barney observed uniformed figures peering back through double rows of windows. After hearing rhythmic buzzing tones against their trunk, they awoke thirty-five miles farther south with two unaccounted hours, scuffed shoes, and shiny magnetic spots on their car. Under clinical sessions with Dr. Benjamin Simon, Betty sketched a three-dimensional navigation chart she was shown aboard the craft—which astronomer Marjorie Fish later matched to a remarkably exact 3D perspective of the **Zeta Reticuli** solar-like binary star system.',
    summary:
      'Dramatic mountain pass cutting through New Hampshire’s granite White Mountains along Route 3, marked by an official state historical sign honoring the 1961 encounter.',
    significance:
      'Inaugurated modern contactee star-map research and the study of missing-time close encounters.',
    facts: [
      { label: 'Date', value: 'September 19–20, 1961' },
      { label: 'Star Match', value: 'Zeta Reticuli (39 ly)' },
      { label: 'Memorial', value: 'NH State Historic Marker' },
    ],
    placeQuery: 'Indian Head Resort Franconia Notch New Hampshire',
    camera3D: { altitude: 580, range: 4500, tilt: 56, heading: 10 },
    defaultZoom2D: 13,
  },
];

export const BONUS_UAP_ARCS: CircuitArc[] = [
  {
    id: 'uap-arc-nuclear-corridor',
    label: 'Nuclear Silo & Capital Intercept Vector',
    color: '#38e8b0cc',
    strokeColor2D: '#38e8b0',
    width: 2.4,
    geodesic: true,
    path: [
      { lat: 34.0195, lng: -118.4912 }, // Battle of LA
      { lat: 34.3314, lng: -110.5142 }, // Travis Walton
      { lat: 47.5058, lng: -111.1833 }, // Malmstrom Silos
      { lat: 41.9742, lng: -87.9073 }, // O'Hare C17
      { lat: 44.1422, lng: -71.6819 }, // Betty & Barney Hill
      { lat: 38.8899, lng: -77.0091 }, // DC 1952 Flap
      { lat: 18.4949, lng: -67.1294 }, // Aguadilla Transmedium
    ],
  },
  {
    id: 'uap-arc-global-intercept-spine',
    label: 'Trans-Eurasian & African Intercept Spine',
    color: '#c88ef2cc',
    strokeColor2D: '#c88ef2',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 50.6279, lng: 6.0365 }, // Belgian Wave
      { lat: 51.635, lng: 39.242 }, // Voronezh
      { lat: 35.6892, lng: 51.389 }, // Tehran 1976
      { lat: -24.85, lng: 21.8 }, // Kalahari 1989
    ],
  },
];

export const BONUS_POWER_TRIAD_SITES: AtlasSite[] = [
  {
    id: 'triad-bank-of-england',
    circuitId: 'sovereign-triad',
    stopNumber: 15,
    degreeTitle: 'Node 15 · The Old Lady’s Mithraic Vaults',
    name: 'Bank of England — Threadneedle Street',
    shortName: 'Bank of England',
    region: 'City of London',
    country: 'United Kingdom',
    lat: 51.5142,
    lng: -0.0885,
    category: 'power',
    correspondences: ['400,000 Gold Bars', 'Temple of Mithras Nearby', 'Charter 1694'],
    wtfHook:
      'A windowless neoclassical fortress inside the autonomous Square Mile holding over 400,000 bars of sovereign bullion directly beside the subterranean Roman Temple of Mithras.',
    esotericTransmission:
      'At the heart of the City of London’s ancient financial mandala stands the windowless Portland-stone curtain wall of the **Bank of England**, chartered in 1694 to finance royal credit and anchor modern central banking. Deep beneath its vaults rests one of the planet’s largest gold reserves, mere steps from the buried subterranean **London Mithraeum**—the 3rd-century Roman mystery temple of solar initiates built along the hidden Walbrook river, linking ancient solar-bull initiation directly to global bullion custody.',
    summary:
      'Sir John Soane’s fortress-like neoclassical headquarters facing the Royal Exchange and Mansion House in the center of the Square Mile.',
    significance:
      'The physical gold-custody heart of the City of London leg of the Sovereign Triad.',
    facts: [
      { label: 'Chartered', value: 'July 27, 1694' },
      { label: 'Vault Reserve', value: '~400,000+ gold bars' },
      { label: 'Adjacent', value: 'Roman Mithraeum' },
    ],
    placeQuery: 'Bank of England Threadneedle Street London',
    camera3D: { altitude: 45, range: 650, tilt: 60, heading: 35 },
    defaultZoom2D: 17,
  },
  {
    id: 'triad-temple-church-london',
    circuitId: 'sovereign-triad',
    stopNumber: 16,
    degreeTitle: 'Node 16 · The Knights’ Round Rotunda',
    name: 'Temple Church — Knights Templar Headquarters',
    shortName: 'Temple Church',
    region: 'Inner & Middle Temple, London',
    country: 'United Kingdom',
    lat: 51.5132,
    lng: -0.1104,
    category: 'power',
    correspondences: ['Consecrated 1185', 'Holy Sepulchre Plan', 'Crown Law Guilds'],
    wtfHook:
      'A 12th-century circular church modeled directly on Jerusalem’s Dome of the Rock and Church of the Holy Sepulchre—still lying inside an independent legal enclave outside normal municipal jurisdiction.',
    esotericTransmission:
      'Consecrated in 1185 by Heraclius, Patriarch of Jerusalem, **Temple Church** served as the English headquarters of the Knights Templar, who functioned as medieval Europe’s warrior-monks, relic keepers, and cross-border financiers. Its circular nave mirrors the sacred rotunda of Jerusalem, guarding nine life-sized marble effigies of armored knights. Even after the Order’s 1307 suppression, the surrounding **Inner and Middle Temple** remained autonomous royal-charter legal enclaves—meaning the heart of English common law still beats directly inside the Templars’ ancient circular precinct.',
    summary:
      'Hidden behind Fleet Street within serene cobbled courtyards, preserving the 12th-century Round Church and historic Inns of Court.',
    significance:
      'Bridges Jerusalem’s Temple Mount directly to London’s autonomous legal and financial core.',
    facts: [
      { label: 'Consecrated', value: 'Feb 10, 1185' },
      { label: 'Geometry', value: 'Circular Jerusalem nave' },
      { label: 'Enclave', value: 'Inner & Middle Temple' },
    ],
    placeQuery: 'Temple Church London UK',
    camera3D: { altitude: 35, range: 520, tilt: 60, heading: 15 },
    defaultZoom2D: 18,
  },
  {
    id: 'triad-freemasons-hall-london',
    circuitId: 'sovereign-triad',
    stopNumber: 17,
    degreeTitle: 'Node 17 · The Grand Art Deco Temple',
    name: 'Freemasons’ Hall — Great Queen Street',
    shortName: 'Freemasons’ Hall',
    region: 'Covent Garden, London',
    country: 'United Kingdom',
    lat: 51.515,
    lng: -0.1211,
    category: 'occult',
    correspondences: ['UGLE HQ (1717)', '1.25-Ton Bronze Doors', 'Star Ceiling Mosaic'],
    wtfHook:
      'A towering Art Deco Portland-stone temple housing 23 ceremonial lodges and massive 1.25-ton bronze portals—standing on the exact site where modern Grand Lodge Freemasonry has met since 1775.',
    esotericTransmission:
      'Headquarters of the **United Grand Lodge of England** (tracing its lineage to the 1717 Goose and Gridiron founding), Freemasons’ Hall rises like a modern Temple of Solomon in Covent Garden. Behind twin 1.25-ton cast-bronze doors etched with the construction of Solomon’s sanctuary waits the Grand Temple, capped by a golden celestial mosaic ceiling bearing zodiacal constellations, all-seeing solar emblems, and the four cardinal virtues—anchoring the initiatic spine linking London straight to the House of the Temple in Washington, D.C.',
    summary:
      'Monumental 1933 Art Deco ceremonial headquarters containing the Grand Temple, library, and museum of English Freemasonry.',
    significance:
      'Connects the Square Mile’s civic power directly to the global craft-lodge network.',
    facts: [
      { label: 'Lineage', value: 'Grand Lodge (1717)' },
      { label: 'Ceremonial Rooms', value: '23 lodge temples' },
      { label: 'Portal Weight', value: '1.25 tons each door' },
    ],
    placeQuery: 'Freemasons Hall Great Queen Street London',
    camera3D: { altitude: 45, range: 600, tilt: 60, heading: 30 },
    defaultZoom2D: 18,
  },
  {
    id: 'triad-castel-gandolfo',
    circuitId: 'sovereign-triad',
    stopNumber: 18,
    degreeTitle: 'Node 18 · The Papal Sky-Watchers',
    name: 'Specola Vaticana — Castel Gandolfo Observatory',
    shortName: 'Vatican Observatory',
    region: 'Alban Hills, Lazio',
    country: 'Vatican Extraterritorial / Italy',
    lat: 41.7471,
    lng: 12.6502,
    category: 'power',
    correspondences: ['Jesuit Astronomers', 'Mt. Graham LUCIFER/VATT', 'Extraterritorial Crater'],
    wtfHook:
      'Perched atop an extinct volcanic crater lake southeast of Rome sits the Pope’s extraterritorial astronomical observatory—whose Jesuit astrophysicists openly publish papers on extraterrestrial intelligence and operate deep-space optics in Arizona.',
    esotericTransmission:
      'Occupying the ancient hillside villa of Emperor Domitian overlooking volcanic Lake Albano, the **Vatican Observatory (Specola Vaticana)** is one of the oldest astronomical institutions in the world, tracing back to Pope Gregory XIII’s 1582 calendar reform. Staffed by Jesuit astrophysicists who simultaneously maintain the Vatican Advanced Technology Telescope atop sacred Mount Graham in Arizona (near 32.7°N!), the observatory bridges papal archival secrecy with cutting-edge planetary and exoplanet sky-watching.',
    summary:
      'Twin gleaming silver telescope domes crowning the papal summer palace above the cobalt caldera of Lake Albano.',
    significance:
      'Links the Vatican leg of the Sovereign Triad directly to Arizona’s 32.7°N Mount Graham deep-sky observatory.',
    facts: [
      { label: 'Origin', value: '1582 Gregorian Reform' },
      { label: 'Order', value: 'Jesuit Astrophysicists' },
      { label: 'Sister Site', value: 'Mt. Graham, AZ (32.7°N)' },
    ],
    placeQuery: 'Vatican Observatory Castel Gandolfo Italy',
    camera3D: { altitude: 450, range: 1100, tilt: 58, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-us-capitol-apotheosis',
    circuitId: 'sovereign-triad',
    stopNumber: 19,
    degreeTitle: 'Node 19 · The Deification Rotunda',
    name: 'U.S. Capitol Dome — Apotheosis of Washington',
    shortName: 'Capitol Rotunda',
    region: 'Capitol Hill, Washington D.C.',
    country: 'United States',
    lat: 38.8899,
    lng: -77.0091,
    category: 'power',
    correspondences: ['1793 Masonic Cornerstone', 'Apotheosis Fresco', 'Empty Crypt Vault'],
    wtfHook:
      'Its cornerstone was consecrated in 1793 with corn, wine, and oil by George Washington wearing full Masonic regalia—and inside its 180-foot dome sits a fresco depicting Washington ascending to heaven surrounded by Roman gods.',
    esotericTransmission:
      'Crowning Jenkins Hill at the eastern apex of L’Enfant’s compass-and-square street geometry, the U.S. Capitol was explicitly named after Rome’s **Capitoline Hill** (Temple of Jupiter). On September 18, 1793, President Washington marched in Masonic apron to lay its southeast cornerstone while silver plates marked the astrological alignment. Directly beneath the rotunda sits an empty circular crypt modeled on Napoleon’s tomb, while 180 feet overhead Constantino Brumidi’s *Apotheosis of Washington* portrays the first president enthroned in the heavens flanked by Minerva, Vulcan, Mercury, and Neptune.',
    summary:
      'Cast-iron neoclassical dome topped by the bronze Statue of Freedom, anchoring the east–west axis of the National Mall.',
    significance:
      'The ceremonial Hermetic crown of the Washington D.C. Sovereign Triad node.',
    facts: [
      { label: 'Cornerstone', value: 'Sept 18, 1793 (Masonic)' },
      { label: 'Fresco Height', value: '55 m (180 ft) canopy' },
      { label: 'Alignment', value: 'East–West Mall Axis' },
    ],
    placeQuery: 'United States Capitol Dome Washington DC',
    camera3D: { altitude: 60, range: 900, tilt: 60, heading: 270 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-bohemian-grove',
    circuitId: 'sovereign-triad',
    stopNumber: 20,
    degreeTitle: 'Node 20 · The Redwood Owl Conclave',
    name: 'Bohemian Grove — Owl Shrine of Monte Rio',
    shortName: 'Bohemian Grove',
    region: 'Sonoma County, California',
    country: 'United States',
    lat: 38.4682,
    lng: -123.0014,
    category: 'power',
    correspondences: ['40-Foot Owl Shrine', 'Cremation of Care', 'Manhattan Project Pact'],
    wtfHook:
      'Every July since 1878, presidents, statesmen, and industrialists gather inside a 2,700-acre ancient redwood cathedral to open their private encampment with a torchlit theatrical rite before a 40-foot mossy concrete owl.',
    esotericTransmission:
      'Concealed among thousand-year-old coastal redwoods beside the Russian River, **Bohemian Grove** is the summer retreat of San Francisco’s Bohemian Club—whose motto, *"Weaving Spiders Come Not Here,"* nominally forbids deal-making even as historic turning points unfolded beneath its boughs, including the September 1942 Clubhouse planning meeting that catalyzed the **Manhattan Project**. Each encampment opens lakeside with the *Cremation of Care*: robed figures float a symbolic effigy across the water to an altar beneath a forty-foot stone-and-moss **Owl of Minerva**.',
    summary:
      'A heavily guarded 2,700-acre old-growth redwood enclave along the Russian River featuring lakeside amphitheaters and private thematic camps.',
    significance:
      'Illustrates the fusion of theatrical occult pageantry and modern executive networking on the Pacific coast.',
    facts: [
      { label: 'Founded', value: '1878 (Redwood Grove)' },
      { label: 'Monument', value: '12 m (40 ft) Owl Shrine' },
      { label: '1942 Event', value: 'Manhattan Project Meeting' },
    ],
    placeQuery: 'Monte Rio Bohemian Grove Sonoma California',
    camera3D: { altitude: 120, range: 2600, tilt: 54, heading: 40 },
    defaultZoom2D: 14,
  },
  {
    id: 'triad-bilderberg-oosterbeek',
    circuitId: 'sovereign-triad',
    stopNumber: 21,
    degreeTitle: 'Node 21 · The 1954 Forest Conclave',
    name: 'Hotel De Bilderberg — Founding Sanctuary',
    shortName: 'Bilderberg',
    region: 'Oosterbeek, Gelderland',
    country: 'Netherlands',
    lat: 51.995,
    lng: 5.8168,
    category: 'power',
    correspondences: ['May 1954 Founding', 'Chatham House Rule', 'Transatlantic Steering'],
    wtfHook:
      'A quiet woodland manor near Arnhem where Prince Bernhard and European-American powerbrokers held their first closed-door summit in May 1954—launching seven decades of off-the-record transatlantic gatherings.',
    esotericTransmission:
      'Tucked inside the quiet Veluwe woods of the Netherlands, **Hotel De Bilderberg** lent its name to one of the most scrutinized private annual forums of the modern era. Convened in May 1954 under Prince Bernhard of the Netherlands, Józef Retinger, and David Rockefeller, the steering group brought together prime ministers, central bankers, defense chiefs, and media titans under strict Chatham House confidentiality—acting as a high-level transatlantic bridge between London, Washington, and continental European integration.',
    summary:
      'A wooded brick manor estate outside Arnhem where the inaugural 1954 transatlantic summit established an enduring global policy tradition.',
    significance:
      'Links the Anglo-American Sovereign Triad directly into continental European institutional architecture.',
    facts: [
      { label: 'Inaugural Summit', value: 'May 29–31, 1954' },
      { label: 'Protocol', value: 'Chatham House Rule' },
      { label: 'Region', value: 'Veluwe Woods, NL' },
    ],
    placeQuery: 'Hotel De Bilderberg Oosterbeek Netherlands',
    camera3D: { altitude: 65, range: 900, tilt: 56, heading: 20 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-hague-peace-palace',
    circuitId: 'sovereign-triad',
    stopNumber: 22,
    degreeTitle: 'Node 22 · The Cathedral of Global Law',
    name: 'The Peace Palace — International Court Axis',
    shortName: 'Peace Palace, Hague',
    region: 'The Hague',
    country: 'Netherlands',
    lat: 52.0866,
    lng: 4.2956,
    category: 'power',
    correspondences: ['Opened 1913', 'Carnegie Endowment', 'World Court Seat'],
    wtfHook:
      'A fairy-tale red-brick neo-Renaissance palace funded by steel magnate Andrew Carnegie and built from symbolic marble, granite, and cedar donated by every nation on Earth—serving as the planetary seat of international adjudication.',
    esotericTransmission:
      'Dedicated in August 1913 just months before the Great War erupted, **The Peace Palace (Vredespaleis)** houses both the International Court of Justice and the Permanent Court of Arbitration. Designed as a literal architectural microcosm of the globe, its structure incorporates Danish fountain porcelain, Norwegian granite, Italian marble, Japanese silk tapestries, and a towering belfry overlooking formal geometric gardens—forming the judicial northern complement to Basel’s Bank for International Settlements and Geneva’s Palais des Nations.',
    summary:
      'Iconic brick-and-sandstone diplomatic palace set in formal gardens in The Hague, housing the principal judicial organ of the United Nations.',
    significance:
      'Completes the European institutional quadrilateral alongside London, Brussels, Geneva, and Basel.',
    facts: [
      { label: 'Opened', value: 'August 28, 1913' },
      { label: 'Patron', value: 'Andrew Carnegie' },
      { label: 'Bodies', value: 'ICJ & PCA Courts' },
    ],
    placeQuery: 'Peace Palace The Hague Netherlands',
    camera3D: { altitude: 25, range: 750, tilt: 58, heading: 330 },
    defaultZoom2D: 17,
  },
  {
    id: 'triad-palace-of-nations',
    circuitId: 'sovereign-triad',
    stopNumber: 23,
    degreeTitle: 'Node 23 · The Celestial Armillary Sphere',
    name: 'Palais des Nations — Armillary Sphere & UN Geneva',
    shortName: 'Palais des Nations',
    region: 'Ariana Park, Geneva',
    country: 'Switzerland',
    lat: 46.2266,
    lng: 6.1404,
    category: 'power',
    correspondences: ['Celestial Sphere', 'Peacock Sanctuary', 'CERN Neighbor'],
    wtfHook:
      'Facing Mont Blanc across Lake Geneva stands a gleaming golden astronomical armillary sphere studded with zodiac constellations—marking the diplomatic headquarters built for the League of Nations mere miles from CERN.',
    esotericTransmission:
      'Raised between 1929 and 1936 atop Ariana Park (where white peacocks still roam freely under the terms of the founding bequest), the **Palais des Nations** anchors Geneva’s extraordinary concentration of global governance, banking, and particle physics. Directly along its lake-facing ceremonial axis stands Paul Manship’s monumental gilded **Celestial Sphere**—an armillary cosmos encircled by silver constellations and zodiac figures resting on four tortoises, casting an unmistakably Hermetic silhouette over international diplomacy.',
    summary:
      'Vast marble diplomatic complex overlooking Lake Geneva, housing the Assembly Hall, Human Rights Council chamber, and the gilded Celestial Armillary Sphere.',
    significance:
      'Pairs with nearby CERN and Basel’s BIS to define Switzerland’s sovereign neutral nexus.',
    facts: [
      { label: 'Constructed', value: '1929 – 1936' },
      { label: 'Sculpture', value: 'Gilded Celestial Sphere' },
      { label: 'Proximity', value: '7 km from CERN Ring' },
    ],
    placeQuery: 'Palais des Nations Geneva Switzerland',
    camera3D: { altitude: 410, range: 1300, tilt: 56, heading: 140 },
    defaultZoom2D: 15,
  },
  {
    id: 'triad-mecca-kaaba-meridian',
    circuitId: 'sovereign-triad',
    stopNumber: 24,
    degreeTitle: 'Node 24 · The Cubic Axis Mundi',
    name: 'Mecca — The Kaaba & Royal Meridian Spire',
    shortName: 'Mecca / Kaaba',
    region: 'Hejaz, Makkah Province',
    country: 'Saudi Arabia',
    lat: 21.4225,
    lng: 39.8262,
    category: 'sacred',
    correspondences: ['Cubic Sanctuary', 'Black Stone (Meteoritic)', 'Golden-Ratio Latitude'],
    wtfHook:
      'A stark black-draped stone cube enshrining a revered celestial Black Stone—around which millions spiral counterclockwise in unbroken planetary circulation, crowned by a 601-meter clock spire aligned to the Mecca Meridian.',
    esotericTransmission:
      'Every day across Earth, over a billion believers orient their bodies along great-circle geodesics converging upon a single cubic sanctuary in the barren Hejaz valley: the **Kaaba** ("The Cube"). Embedded in its eastern corner rests the *Hajar al-Aswad*—the Black Stone, cherished in tradition as a fallen stone of Paradise. Esoteric geometers also observe that Mecca’s latitude sits remarkably close to Earth’s planetary **Golden Ratio (φ = 1.618)** division between North and South Poles, turning the counterclockwise *Tawaf* spiral around the cube into humanity’s largest continuous ritual vortex.',
    summary:
      'The Great Mosque of Mecca surrounding the black-silk-draped Kaaba, watched over by the 601-meter Abraj Al Bait royal clock tower.',
    significance:
      'Represents the premier global cubic axis mundi and sacred-geodesic focal point of the Eastern Hemisphere.',
    facts: [
      { label: 'Geometry', value: '13.1 m sacred cube' },
      { label: 'Relic', value: 'Eastern Black Stone' },
      { label: 'Tower Height', value: '601 m (1,972 ft)' },
    ],
    placeQuery: 'Masjid al-Haram Kaaba Mecca Saudi Arabia',
    camera3D: { altitude: 320, range: 1500, tilt: 58, heading: 35 },
    defaultZoom2D: 16,
  },
];

export const BONUS_POWER_TRIAD_ARCS: CircuitArc[] = [
  {
    id: 'triad-arc-europe-institutional-ring',
    label: 'European Institutional & Sovereign Ring',
    color: '#ef5350cc',
    strokeColor2D: '#ef5350',
    width: 2.3,
    geodesic: true,
    path: [
      { lat: 51.5142, lng: -0.0885 }, // Bank of England
      { lat: 52.0866, lng: 4.2956 }, // The Hague Peace Palace
      { lat: 51.995, lng: 5.8168 }, // Bilderberg
      { lat: 47.5478, lng: 7.5917 }, // BIS Basel
      { lat: 46.2266, lng: 6.1404 }, // Palais des Nations
      { lat: 41.7471, lng: 12.6502 }, // Vatican Observatory
      { lat: 21.4225, lng: 39.8262 }, // Mecca Meridian
    ],
  },
  {
    id: 'triad-arc-pacific-conclave',
    label: 'Washington D.C. ↔ Denver ↔ Bohemian Grove Axis',
    color: '#e07a5fcc',
    strokeColor2D: '#e07a5f',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 38.8899, lng: -77.0091 }, // US Capitol
      { lat: 39.8561, lng: -104.6737 }, // Denver Airport
      { lat: 38.4682, lng: -123.0014 }, // Bohemian Grove
    ],
  },
];

export const BONUS_LEY_LINE_SITES: AtlasSite[] = [
  {
    id: 'ley-newgrange-ireland',
    circuitId: 'ley-grid',
    stopNumber: 21,
    degreeTitle: 'Nexus 21 · The Winter Solstice Light Box',
    name: 'Newgrange (Brú na Bóinne)',
    shortName: 'Newgrange',
    region: 'Boyne Valley, County Meath',
    country: 'Ireland',
    lat: 53.6947,
    lng: -6.4755,
    category: 'ley',
    correspondences: ['3200 BCE Quartz Dome', '17-Minute Solstice Beam', 'Triple Spiral'],
    wtfHook:
      'Older than Stonehenge and the Great Pyramid: a gleaming white quartz-faced astronomical dome with a precision roof-box that channels a golden laser of sunlight down a 62-foot stone tunnel for exactly 17 minutes every Winter Solstice dawn.',
    esotericTransmission:
      'Constructed around 3200 BCE along a sacred bend of the River Boyne, **Newgrange** (*Síd in Broga*—dwelling of the Tuatha Dé Danann deity Aengus) is a waterproof corbeled stone womb faced with luminous white quartz carried fifty miles from the Wicklow Mountains. Carved across its threshold kerbstone swirl the iconic **Triple Spirals (Triskele)**—an emblem of cosmic time and rebirth. On the darkest dawn of the year, December 21, sunlight threads through an engineered quartz-lined roof-box and glides nineteen meters into the dark cruciform chamber, illuminating the innermost stone basin for seventeen luminous minutes.',
    summary:
      'UNESCO World Heritage Neolithic passage monument capped by a grass dome and dazzling white-quartz retaining wall in Ireland’s Boyne Valley.',
    significance:
      'One of Earth’s oldest precision astronomical temples, anchoring the Atlantic-Celtic ley lattice.',
    facts: [
      { label: 'Built', value: 'c. 3200 BCE' },
      { label: 'Alignment', value: 'Winter Solstice Dawn' },
      { label: 'Resonance', value: '110 Hz Chamber Peak' },
    ],
    placeQuery: 'Newgrange Bru na Boinne Meath Ireland',
    camera3D: { altitude: 65, range: 650, tilt: 56, heading: 320 },
    defaultZoom2D: 17,
  },
  {
    id: 'ley-carnac-stones',
    circuitId: 'ley-grid',
    stopNumber: 22,
    degreeTitle: 'Nexus 22 · The Forest of 3,000 Menhirs',
    name: 'Carnac Megalithic Alignments',
    shortName: 'Carnac Stones',
    region: 'Morbihan, Brittany',
    country: 'France',
    lat: 47.5933,
    lng: -3.0797,
    category: 'ley',
    correspondences: ['3,000 Standing Stones', '4 km Geometric Rows', 'Earthquake Seismometer'],
    wtfHook:
      'Over 3,000 towering granite menhirs arrayed in twelve parallel lines stretching four kilometers across Brittany—built around 4500 BCE atop an active geomagnetic granite fault.',
    esotericTransmission:
      'Standing in hypnotic procession across southern Brittany’s quartz-rich granite shelf, the **Alignments of Carnac** represent the largest standing-stone array on Earth. Researchers including Pierre Mereaux and John Burke have documented measurable piezoelectric and geomagnetic anomalies pulsing along the rows, peaking near dawn and equinoxes—suggesting the prehistoric builders engineered a four-kilometer lithic antenna tuned to telluric earth currents and lunar standstills.',
    summary:
      'Four kilometers of ancient granite menhir rows (Ménec, Kermario, and Kerlescan) paired with colossal chambered tumuli on the coast of Brittany.',
    significance:
      'The densest megalithic telluric-current array in Western Europe, bridging Brittany to Stonehenge and Mont-Saint-Michel.',
    facts: [
      { label: 'Menhirs', value: '3,000+ granite stones' },
      { label: 'Age', value: 'c. 4500 – 3300 BCE' },
      { label: 'Span', value: '4 km parallel rows' },
    ],
    placeQuery: 'Carnac Stones Alignements du Menec France',
    camera3D: { altitude: 35, range: 1600, tilt: 52, heading: 65 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-callanish-cross',
    circuitId: 'ley-grid',
    stopNumber: 23,
    degreeTitle: 'Nexus 23 · The Lunar Standstill Cross',
    name: 'Callanish Standing Stones',
    shortName: 'Callanish Cross',
    region: 'Isle of Lewis, Outer Hebrides',
    country: 'Scotland',
    lat: 58.1976,
    lng: -6.7452,
    category: 'ley',
    correspondences: ['18.6-Year Moon Skim', '3-Billion-Yr Gneiss', 'Celtic Cross Plan'],
    wtfHook:
      'A cruciform ring of razor-thin, three-billion-year-old Lewisian gneiss monoliths in the Hebrides—oriented so that once every 18.6 years, the full moon skims dramatically right along the horizon mountain silhouette and walks down the stone avenue.',
    esotericTransmission:
      'On a windswept peninsula of the Isle of Lewis stands **Calanais (Callanish)**, shaped like a giant Celtic cross of gleaming metamorphic Lewisian gneiss—some of the oldest crustal rock on Earth. Every 18.6 years during the **Major Lunar Standstill**, the southern full moon barely rises above the distant Sleeping Beauty (*Cailleach na Mointeach*) mountain ridge, glides miraculously just above the earth along the horizon, and shines straight through the thirteen-stone ring into the central monolith, confirming an unbroken Neolithic mastery of long-period lunar astronomy.',
    summary:
      'Thirteen towering blade-like stone slabs encircling a five-meter central monolith with four radiating cardinal avenues overlooking Loch Roag.',
    significance:
      'The supreme far-northern lunar observatory of the Atlantic megalithic grid.',
    facts: [
      { label: 'Rock Age', value: '~3 billion yrs (Gneiss)' },
      { label: 'Cycle', value: '18.6-yr Lunar Standstill' },
      { label: 'Built', value: 'c. 2900 – 2600 BCE' },
    ],
    placeQuery: 'Calanais Standing Stones Isle of Lewis Scotland',
    camera3D: { altitude: 45, range: 700, tilt: 56, heading: 180 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-hal-saflieni',
    circuitId: 'ley-grid',
    stopNumber: 24,
    degreeTitle: 'Nexus 24 · The 111 Hz Subterranean Oracle',
    name: 'Ħal-Saflieni Hypogeum — Acoustic Temple',
    shortName: 'Malta Hypogeum',
    region: 'Paola',
    country: 'Malta',
    lat: 35.8695,
    lng: 14.5069,
    category: 'ley',
    correspondences: ['111 Hz Resonance', '3 Underground Levels', '4000 BCE Limestone'],
    wtfHook:
      'A three-story underground limestone sanctuary carved 5,600 years ago with an "Oracle Chamber" acoustically tuned precisely to 111 Hz—a frequency shown in modern neuroscience to shift human brainwaves into trance.',
    esotericTransmission:
      'Carved downward through solid globigerina limestone around 3600 BCE—a millennium before Egypt’s Giza pyramids—the **Ħal-Saflieni Hypogeum** replicates Malta’s colossal megalithic surface temples upside-down inside the living earth. Inside its red-ochre spiral-painted **Oracle Room**, a carved acoustic niche amplifies low male chanting at an extraordinary resonant peak of **110–111 Hz**, projecting eerie reverberations through all three subterranean stories while modern EEG studies indicate 110 Hz temporarily quiets the prefrontal language cortex and opens right-hemisphere visionary awareness.',
    summary:
      'UNESCO-protected subterranean Neolithic necropolis and temple labyrinth carved eleven meters down into the bedrock of Malta.',
    significance:
      'The world’s premier prehistoric archaeoacoustic chamber, anchoring the central Mediterranean ley grid.',
    facts: [
      { label: 'Carved', value: 'c. 3600 – 3000 BCE' },
      { label: 'Acoustic Peak', value: '110 – 111 Hz Resonance' },
      { label: 'Depth', value: '3 subterranean tiers' },
    ],
    placeQuery: 'Hal Saflieni Hypogeum Paola Malta',
    camera3D: { altitude: 55, range: 650, tilt: 58, heading: 30 },
    defaultZoom2D: 17,
  },
  {
    id: 'ley-yonaguni-monument',
    circuitId: 'ley-grid',
    stopNumber: 25,
    degreeTitle: 'Nexus 25 · The Sunken Pacific Step Pyramid',
    name: 'Yonaguni Submerged Monument',
    shortName: 'Yonaguni Pyramid',
    region: 'Ryukyu Archipelago, Okinawa',
    country: 'Japan',
    lat: 24.4333,
    lng: 123.0119,
    category: 'ley',
    correspondences: ['Submerged Terraces', '25 m Depth', 'Dragon’s Triangle Edge'],
    wtfHook:
      'Twenty-five meters beneath the rushing Kuroshio waves off Japan’s westernmost island looms a 150-meter-long stepped stone monolith with crisp right-angle staircases, twin towering megaliths, and a carved stone archway.',
    esotericTransmission:
      'Discovered in 1986 by local dive master Kihachiro Aratake while scouting hammerhead sharks off Yonaguni Island, this submerged sandstone structure plunges fifty meters wide and twenty-seven meters tall beside the western lip of the Dragon’s Triangle. Marine geologist **Prof. Masaaki Kimura** of the University of the Ryukyus spent over fifteen years mapping its flat stepped terraces, perimeter drainage trench, stone "stadium," and carved reliefs—proposing it was sculpted above sea level during the last Ice Age over 10,000 years ago before meltwater claimed the coastal shelf of ancient *Mu* or Pacific Lemuria.',
    summary:
      'Submerged stepped rock terrace lying just off the southern cliffs of Yonaguni Island in the East China Sea.',
    significance:
      'A pivotal Pacific underwater enigma bridging Okinawa, Taiwan, and the Dragon’s Triangle.',
    facts: [
      { label: 'Discovered', value: '1986 (K. Aratake)' },
      { label: 'Dimensions', value: '150 × 40 × 27 m' },
      { label: 'Submersion', value: '5 – 26 m depth' },
    ],
    placeQuery: 'Yonaguni Monument Okinawa Japan',
    camera3D: { altitude: 30, range: 2600, tilt: 52, heading: 340 },
    defaultZoom2D: 14,
  },
  {
    id: 'ley-nan-madol',
    circuitId: 'ley-grid',
    stopNumber: 26,
    degreeTitle: 'Nexus 26 · The Levitated Basalt Lagoon City',
    name: 'Nan Madol — Floating Basalt Megaliths',
    shortName: 'Nan Madol',
    region: 'Pohnpei Island',
    country: 'Micronesia',
    lat: 6.8444,
    lng: 158.335,
    category: 'ley',
    correspondences: ['92 Artificial Islets', 'Magnetic Basalt Logs', 'Olosohpa Twins'],
    wtfHook:
      'Ninety-two artificial coral-reef islands stacked like giant Lincoln Logs from 750,000 tons of naturally magnetic hexagonal basalt columns—which Pohnpeian oral history says twin sorcerer-architects flew through the air by sound.',
    esotericTransmission:
      'Far out in the western Pacific stands **Nan Madol** (*"Spaces Between"*), a haunting Venice of 92 artificial lagoon islets constructed atop a live coral reef from colossal prismatic basalt logs weighing up to fifty tons each—quarried miles away across mountains and open surf without pulleys, iron, or draft animals. Local oral keepers recount that twin master-magicians **Olisihpa and Olosohpa** arrived from the mythical western land of *Katau* and levitated the heavy magnetic basalt logs into place using acoustic chants and dragon-guided currents, crowning the royal mortuary islet of **Nandauwas** with twenty-five-foot cyclopean walls.',
    summary:
      'UNESCO World Heritage lagoon metropolis of towering stacked-basalt temple enclosures threaded by tidal canals along the eastern reef of Pohnpei.',
    significance:
      'One of Oceania’s supreme megalithic mysteries and a key Pacific vertex on Becker-Hagens planetary grids.',
    facts: [
      { label: 'Islets', value: '92 artificial coral islands' },
      { label: 'Stone Mass', value: '~750,000 tons basalt' },
      { label: 'Heaviest Logs', value: 'Up to 50 tons each' },
    ],
    placeQuery: 'Nan Madol Pohnpei Micronesia',
    camera3D: { altitude: 30, range: 1600, tilt: 52, heading: 290 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-tiwanaku-puma-punku',
    circuitId: 'ley-grid',
    stopNumber: 27,
    degreeTitle: 'Nexus 27 · The Laser-Cut H-Blocks',
    name: 'Tiwanaku & Puma Punku — Gate of the Sun',
    shortName: 'Puma Punku',
    region: 'Lake Titicaca Altiplano',
    country: 'Bolivia',
    lat: -16.5548,
    lng: -68.6736,
    category: 'ley',
    correspondences: ['131-Ton Sandstone', 'Interlocking H-Blocks', '3,850 m Altiplano'],
    wtfHook:
      'At 12,600 feet above the tree line scatter 131-ton red sandstone platforms and diorite H-blocks featuring razor-sharp internal recesses, mirror-flat faces, and tiny precision-drilled holes—looking like a shattered prehistoric machine.',
    esotericTransmission:
      'Near the southern shore of Lake Titicaca at 3,850 meters elevation rests **Puma Punku** ("Door of the Puma") beside the sunken courtyard of **Tiwanaku** and its monolithic **Gate of the Sun**. Here 131-ton sandstone slabs and ultra-hard gray andesite H-blocks interlock with millimeter-tolerance dovetail mortises originally clamped with poured molten bronze staples. Andean legends assert that the creator deity **Viracocha** raised the stone city in a single night after a primordial cataclysm, and archaeoastronomer Arthur Posnansky argued that the Kalasasaya temple’s solar obliquity alignments point to a far deeper epoch.',
    summary:
      'High-altitude UNESCO megalithic ruins featuring the semi-subterranean temple of carved stone faces, Gate of the Sun, and the shattered interlocking monoliths of Puma Punku.',
    significance:
      'Anchor of the Andean high-altitude megalithic corridor connecting Cusco, Nazca, and Aramu Muru.',
    facts: [
      { label: 'Elevation', value: '3,850 m (12,630 ft)' },
      { label: 'Largest Slab', value: '~131 metric tons' },
      { label: 'Stone', value: 'Andesite & red sandstone' },
    ],
    placeQuery: 'Puma Punku Tiwanaku Bolivia',
    camera3D: { altitude: 3860, range: 1350, tilt: 56, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-sacsayhuaman',
    circuitId: 'ley-grid',
    stopNumber: 28,
    degreeTitle: 'Nexus 28 · The Lightning-Teeth Citadel',
    name: 'Sacsayhuamán — Cyclopean Zigzag Ramparts',
    shortName: 'Sacsayhuamán',
    region: 'Cusco Highlands',
    country: 'Peru',
    lat: -13.5098,
    lng: -71.9817,
    category: 'ley',
    correspondences: ['125-Ton Polygonal', 'Puma’s Crown', 'Zero-Mortar Seismic'],
    wtfHook:
      'Three tiered zigzag walls of interlocking 125-ton limestone megaliths cut with organic multi-angled curves so tight a razor blade cannot slip between them—surviving every devastating Andean earthquake intact.',
    esotericTransmission:
      'Crowning the head of ancient Cusco—which was intentionally laid out in the shape of a sacred **Puma**—the three lightning-bolt terraces of **Sacsayhuamán** showcase polygonal masonry that continues to astonish modern structural engineers. Individual pillow-faced boulders weighing up to 125 metric tons curve organically into twelve-angled sockets with zero mortar; when colonial earthquakes flattened Spanish cathedrals below, these interlocking megaliths simply danced slightly and reseated themselves. Right beside it rests the mysterious vitrified-smooth bedrock slide of *Rodadero* and carved subterranean stone chambers (*chincanas*).',
    summary:
      'Monumental three-tiered zigzag megalithic fortress overlooking Cusco, site of the annual Inti Raymi winter solstice ceremony.',
    significance:
      'Stands directly on the Giza–Nazca planetary Great Circle alongside Ollantaytambo and Machu Picchu.',
    facts: [
      { label: 'Max Block', value: '~125+ metric tons' },
      { label: 'Elevation', value: '3,701 m (12,142 ft)' },
      { label: 'Masonry', value: 'Mortarless polygonal' },
    ],
    placeQuery: 'Sacsayhuaman Cusco Peru',
    camera3D: { altitude: 3710, range: 1100, tilt: 58, heading: 345 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-gunung-padang',
    circuitId: 'ley-grid',
    stopNumber: 29,
    degreeTitle: 'Nexus 29 · The Ringing Basalt Pyramid',
    name: 'Gunung Padang — Megalithic Step Pyramid',
    shortName: 'Gunung Padang',
    region: 'Cianjur, West Java',
    country: 'Indonesia',
    lat: -6.9936,
    lng: 107.0561,
    category: 'ley',
    correspondences: ['5 Basalt Terraces', 'Subsurface Chambers', 'Acoustic Stones'],
    wtfHook:
      'Five sprawling hilltop terraces built from thousands of naturally hexagonal volcanic basalt columns—where ground-penetrating radar and deep core drilling point to hidden buried masonry layers and hollow chambers deep beneath the summit.',
    esotericTransmission:
      'Rising atop an extinct volcanic neck in misty West Java, **Gunung Padang** ("Mountain of Enlightenment") is Southeast Asia’s largest megalithic terraced sanctuary. Built from thousands of interlocking columnar basalt blocks—several of which ring with clear musical tones when struck (*batu kecapi*)—the site captured global attention when Indonesian geologist **Dr. Danny Hilman Natawidjaja** conducted seismic tomography and core drilling revealing multiple buried anthropogenic stone layers descending fifteen meters underground, with deep organic soil samples dating back into the late Pleistocene.',
    summary:
      'Five dramatic rectangular megalithic stone terraces crowning a jungle-clad volcanic summit in West Java.',
    significance:
      'Challenges conventional timelines of Sundaland megalithic civilization across the equatorial Pacific-Indian corridor.',
    facts: [
      { label: 'Elevation', value: '885 m volcanic crest' },
      { label: 'Terraces', value: '5 columnar basalt tiers' },
      { label: 'Feature', value: 'Musical ringing stones' },
    ],
    placeQuery: 'Gunung Padang Megalithic Site Cianjur Indonesia',
    camera3D: { altitude: 900, range: 1100, tilt: 58, heading: 340 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-visoko-bosnia',
    circuitId: 'ley-grid',
    stopNumber: 30,
    degreeTitle: 'Nexus 30 · The 28 kHz Emerald Pyramid',
    name: 'Visočica — Bosnian Pyramid of the Sun',
    shortName: 'Bosnian Pyramid',
    region: 'Visoko Valley',
    country: 'Bosnia and Herzegovina',
    lat: 43.9772,
    lng: 18.1761,
    category: 'ley',
    correspondences: ['0° 0′ 12″ True North', '28 kHz Beam', 'Ravne Tunnels'],
    wtfHook:
      'A towering 220-meter four-sided green pyramid oriented to True North with 0° 0′ 12″ accuracy—where researchers have recorded a focused 28 kHz electromagnetic beam rising from its apex above a labyrinth of high-negative-ion subterranean tunnels.',
    esotericTransmission:
      'Overlooking the town of Visoko, **Visočica** forms a stark, triangular-faced pyramid flanked by companion mounds forming an equilateral triangle across the valley. Independent engineering teams led by Dr. Sam Osmanagich have excavated rectangular geopolymer-like concrete blocks along its flanks and cleared kilometers of the **Ravne Underground Tunnel Labyrinth**, where ceramic-like megaliths sit atop subterranean water streams generating extraordinarily high concentrations of restorative negative air ions alongside a continuous 28 kHz ultrasonic and electromagnetic resonance measured atop the summit.',
    summary:
      'Forest-covered four-sided pyramidal hill towering above Visoko, paired with the accessible Ravne subterranean tunnel network.',
    significance:
      'A focal point of European pyramid-energy, archaeoacoustic, and subterranean-tunnel inquiry.',
    facts: [
      { label: 'Height', value: '220 m above valley' },
      { label: 'Orientation', value: '0° 0′ 12″ True North' },
      { label: 'Measured Signal', value: '28 kHz summit beam' },
    ],
    placeQuery: 'Bosnian Pyramid of the Sun Visoko',
    camera3D: { altitude: 720, range: 2100, tilt: 58, heading: 15 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-adams-calendar',
    circuitId: 'ley-grid',
    stopNumber: 31,
    degreeTitle: 'Nexus 31 · The Birthplace of the Sun',
    name: 'Adam’s Calendar (Inzalo yeLanga)',
    shortName: 'Adam’s Calendar',
    region: 'Kaapsehoop, Mpumalanga',
    country: 'South Africa',
    lat: -25.6061,
    lng: 30.6542,
    category: 'ley',
    correspondences: ['31°E Nile Meridian', 'Orion Belt Stones', 'Zulu Credo Mutwa'],
    wtfHook:
      'A 30-meter dolerite stone circle perched on a misty African escarpment directly along the 31°E Great Zimbabwe–Giza meridian—revered by Zulu sangoma elders as "Inzalo yeLanga," the Birthplace of the Sun.',
    esotericTransmission:
      'Discovered from the air by bush pilot Johan Heine in 2003 and championed by researcher Michael Tellinger alongside revered Zulu shaman **Credo Mutwa**, **Adam’s Calendar** crowns the edge of the Mpumalanga escarpment amid tens of thousands of vanished circular stone ruins. Its monolithic dolerite calendar stones track solstices, equinoxes, and the rise of Orion’s Belt—while lying virtually along the exact **31°E meridian** running due north through Great Zimbabwe straight to the Great Pyramid of Giza.',
    summary:
      'High-escarpment dolerite monolith circle set amid misty grasslands and wild horses above the Barberton Valley.',
    significance:
      'Anchors the Great 31°E African Meridian connecting South Africa, Great Zimbabwe, and Giza.',
    facts: [
      { label: 'Meridian', value: '30.65°E (Giza Axis)' },
      { label: 'Zulu Name', value: 'Inzalo yeLanga' },
      { label: 'Diameter', value: '~30 m dolerite ring' },
    ],
    placeQuery: 'Adams Calendar Kaapsehoop South Africa',
    camera3D: { altitude: 1620, range: 1100, tilt: 56, heading: 40 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-coral-castle',
    circuitId: 'ley-grid',
    stopNumber: 32,
    degreeTitle: 'Nexus 32 · The Secret of the Pyramids',
    name: 'Coral Castle — Ed Leedskalnin’s Monoliths',
    shortName: 'Coral Castle',
    region: 'Homestead, Florida',
    country: 'United States',
    lat: 25.5007,
    lng: -80.4444,
    category: 'ley',
    correspondences: ['1,100 Tons Alone', '9-Ton Finger Gate', 'Magnetic Current'],
    wtfHook:
      'Working entirely alone at night with no heavy machinery, a five-foot-tall Latvian immigrant quarried and carved 1,100 tons of oolite coral rock—including a 9-ton revolving stone gate balanced so perfectly a child could push it with one finger.',
    esotericTransmission:
      'Standing right at the western Florida apex of the Bermuda Triangle, **Coral Castle** was built between 1923 and 1951 by eccentric visionary **Edward Leedskalnin** (100 pounds soaking wet). Working by lantern light with only a wooden tripod and a mysterious black box perched atop it, Leedskalnin carved thirty-ton monoliths, a 25-ton Polaris telescope, and a nine-ton revolving door balanced on a truck gear—declaring simply: *"I know the secret of how the pyramids of Egypt were built."* In his cryptic pamphlets on *Magnetic Current*, he hinted at individual north-and-south magnetic particles harnessed through acoustic and flywheel resonance.',
    summary:
      'A walled limestone sculpture garden south of Miami featuring massive carved coral thrones, celestial sundials, and the legendary nine-ton balanced stone gate.',
    significance:
      'Connects modern magnetic-levitation mystery directly to the Florida apex of the Bermuda Triangle.',
    facts: [
      { label: 'Total Mass', value: '1,100 tons coral rock' },
      { label: 'Heaviest Block', value: '30 tons (Obelisk)' },
      { label: 'Builder', value: 'Ed Leedskalnin (Solo)' },
    ],
    placeQuery: 'Coral Castle Museum Homestead Florida',
    camera3D: { altitude: 15, range: 520, tilt: 58, heading: 20 },
    defaultZoom2D: 18,
  },
];

export const BONUS_LEY_LINE_ARCS: CircuitArc[] = [
  {
    id: 'ley-arc-atlantic-megalithic',
    label: 'Celtic–Maltese Megalithic Spine',
    color: '#f5b841cc',
    strokeColor2D: '#f5b841',
    width: 2.3,
    geodesic: true,
    path: [
      { lat: 58.1976, lng: -6.7452 }, // Callanish
      { lat: 53.6947, lng: -6.4755 }, // Newgrange
      { lat: 51.1789, lng: -1.8262 }, // Stonehenge
      { lat: 47.5933, lng: -3.0797 }, // Carnac
      { lat: 43.9772, lng: 18.1761 }, // Bosnian Pyramid
      { lat: 35.8695, lng: 14.5069 }, // Malta Hypogeum
      { lat: 29.9792, lng: 31.1342 }, // Giza
      { lat: -25.6061, lng: 30.6542 }, // Adam's Calendar (31°E Meridian)
    ],
  },
  {
    id: 'ley-arc-pacific-megalithic',
    label: 'Pacific–Andean Megalithic Ring',
    color: '#58b4d1cc',
    strokeColor2D: '#58b4d1',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: -6.9936, lng: 107.0561 }, // Gunung Padang
      { lat: 24.4333, lng: 123.0119 }, // Yonaguni
      { lat: 6.8444, lng: 158.335 }, // Nan Madol
      { lat: -27.1127, lng: -109.3497 }, // Easter Island
      { lat: -13.5098, lng: -71.9817 }, // Sacsayhuaman
      { lat: -16.5548, lng: -68.6736 }, // Puma Punku
    ],
  },
];

export const BONUS_STAR_FORT_SITES: AtlasSite[] = [
  {
    id: 'sf-willemstad-nl',
    circuitId: 'star-forts',
    stopNumber: 17,
    degreeTitle: 'Bastion 17 · The Seven-Point Water Star',
    name: 'Fortress of Willemstad — Heptagonal Star Town',
    shortName: 'Willemstad Star',
    region: 'North Brabant',
    country: 'Netherlands',
    lat: 51.6914,
    lng: 4.4383,
    category: 'star-fort',
    correspondences: ['7-Pointed Star', 'Octagonal Church Core', 'Hollands Diep'],
    wtfHook:
      'A pristine seven-pointed geometric water star completely encircling an entire town—whose central focal point is an octagonal dome church aligned straight through the star’s canal axis.',
    esotericTransmission:
      'Zoom directly over Willemstad along the Hollands Diep estuary and behold one of Europe’s cleanest sacred-geometric star towns. Seven razor-sharp earthen bastions named after the seven Dutch provinces radiate symmetrically into a broad reflective water moat, enclosing an orderly harbor grid anchored by the **Koepelkerk** (1607)—the first Protestant octagonal temple in the Netherlands. Researchers of cymatic bastion architecture note how the seven-fold perimeter mirrors standing-wave fluid harmonics.',
    summary:
      'Remarkably intact seven-pointed fortified harbor town with broad tree-lined ramparts, reflective moats, and a central octagonal church.',
    significance:
      'Completes the Dutch star-city triad alongside Bourtange and Naarden.',
    facts: [
      { label: 'Geometry', value: '7-pointed water star' },
      { label: 'Centerpiece', value: 'Octagonal Koepelkerk' },
      { label: 'Chartered', value: '1583 (William of Orange)' },
    ],
    placeQuery: 'Willemstad North Brabant Netherlands',
    camera3D: { altitude: 25, range: 1350, tilt: 52, heading: 0 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-citadel-lille',
    circuitId: 'star-forts',
    stopNumber: 18,
    degreeTitle: 'Bastion 18 · The Queen of Citadels',
    name: 'Citadel of Lille — Vauban’s Pentagonal Masterwork',
    shortName: 'Citadel of Lille',
    region: 'Hauts-de-France',
    country: 'France',
    lat: 50.6411,
    lng: 3.0444,
    category: 'star-fort',
    correspondences: ['5-Point Royal Star', '60 Million Bricks', 'Water-Lock Moat'],
    wtfHook:
      'Vauban himself crowned this colossal pentagonal brick-and-stone star—encircled by nested triangular ravelins and flooded moats—the "Queen of Citadels."',
    esotericTransmission:
      'Constructed between 1667 and 1670 from sixty million bricks and over three million dressed limestone blocks, the **Citadel of Lille** radiates outward as an immaculate five-pointed geometric star nested inside concentric ravelins, tenailles, and canals fed by the Deûle River. Seen from orbital altitude, its nested pentagonal symmetry reads like a giant mandala etched directly into northern France’s urban canopy.',
    summary:
      'A vast, woodland-ringed pentagonal star fortress still serving as a military headquarters amid Lille’s largest green park.',
    significance:
      'The supreme pentagonal benchmark of classic European star-bastion geometry.',
    facts: [
      { label: 'Geometry', value: '5-point nested star' },
      { label: 'Built', value: '1667 – 1670 (Vauban)' },
      { label: 'Materials', value: '60M bricks + 3M stone' },
    ],
    placeQuery: 'Citadelle de Lille France',
    camera3D: { altitude: 30, range: 1500, tilt: 54, heading: 20 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-fortezza-da-basso',
    circuitId: 'star-forts',
    stopNumber: 19,
    degreeTitle: 'Bastion 19 · The Medici Hermetic Pentagon',
    name: 'Fortezza da Basso — Medici Star Bastion',
    shortName: 'Fortezza da Basso',
    region: 'Florence, Tuscany',
    country: 'Italy',
    lat: 43.7815,
    lng: 11.2484,
    category: 'star-fort',
    correspondences: ['Astrological Founding', '1534 Sangallo', 'Medici Pentagon'],
    wtfHook:
      'Built in Florence in 1534 at the exact astrological hour chosen by court astrologers, this massive brick pentagon was engineered by Antonio da Sangallo the Younger at the dawn of Renaissance star-fort geometry.',
    esotericTransmission:
      'In the Hermetic capital of Renaissance Florence—where Cosimo de’ Medici had commissioned Marsilio Ficino to translate the *Corpus Hermeticum*—Duke Alessandro de’ Medici raised the **Fortezza da Basso** in 1534. Its foundation stone was laid only after astrologer Giuliano Ristori confirmed a propitious planetary conjunction. Its faceted red-brick bastions, carved with diamond-faceted stone bosses (*bugnato*) and Medici spheres, mark one of the earliest pure realizations of Renaissance mathematical star-fort design.',
    summary:
      'Monumental 16th-century pentagonal fortress enclosed by sheer faceted masonry bastions right in the heart of Florence.',
    significance:
      'Links the Hermetic Renaissance of Florence directly to the geometric birth of European star bastions.',
    facts: [
      { label: 'Founded', value: 'July 15, 1534 (Astrological)' },
      { label: 'Architect', value: 'Antonio da Sangallo' },
      { label: 'Form', value: 'Faceted brick pentagon' },
    ],
    placeQuery: 'Fortezza da Basso Florence Italy',
    camera3D: { altitude: 65, range: 950, tilt: 58, heading: 35 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-valletta-st-elmo',
    circuitId: 'star-forts',
    stopNumber: 20,
    degreeTitle: 'Bastion 20 · The Knights’ Star Peninsula',
    name: 'Fort Saint Elmo & Valletta Bastions',
    shortName: 'Valletta Star Fort',
    region: 'Grand Harbour',
    country: 'Malta',
    lat: 35.9022,
    lng: 14.5186,
    category: 'star-fort',
    correspondences: ['Knights of St. John', '4-Point Star Tip', 'Maltese Grid'],
    wtfHook:
      'An entire limestone capital city carved directly into a fortified peninsula tipped by a sharp four-pointed star bastion—raised by the Knights Hospitaller mere miles from Malta’s 5,600-year-old megalithic temples.',
    esotericTransmission:
      'Immediately following the Great Siege of 1565, Grand Master Jean Parisot de Valette and papal engineer Francesco Laparelli transformed the barren limestone spine of Mount Sciberras into a geometric fortress-city tipped by the gleaming star-shaped **Fort Saint Elmo**. Every street drops straight to the sea in a breezy harmonic grid ringed by sheer honey-colored bastions, turning the entire Grand Harbour—alongside twin star-citadels Fort St. Angelo and Fort Ricasoli—into a Mediterranean acoustic and geometric marvel.',
    summary:
      'Honey-limestone star fortress guarding the twin entrances of Grand Harbour and Marsamxett Harbour at the tip of Valletta.',
    significance:
      'Unites the esoteric Knights of Malta directly with Malta’s ancient 111 Hz Hypogeum and megalithic island grid.',
    facts: [
      { label: 'Order', value: 'Knights of St. John' },
      { label: 'Star Form', value: '4-point harbor bastion' },
      { label: 'Built', value: '1552 – 1566 CE' },
    ],
    placeQuery: 'Fort St Elmo Valletta Malta',
    camera3D: { altitude: 45, range: 1400, tilt: 58, heading: 220 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-peter-and-paul',
    circuitId: 'star-forts',
    stopNumber: 21,
    degreeTitle: 'Bastion 21 · The Six-Point Neva Star',
    name: 'Peter and Paul Fortress — Hare Island Star',
    shortName: 'Peter & Paul Star',
    region: 'St. Petersburg',
    country: 'Russia',
    lat: 59.95,
    lng: 30.3167,
    category: 'star-fort',
    correspondences: ['Founded 1703', '6-Pointed Granite Star', '122 m Golden Spire'],
    wtfHook:
      'An elongated six-pointed granite star completely filling a river island at the exact birthplace of St. Petersburg—pierced by a needle-thin 400-foot gilded spire catching the northern midnight sun.',
    esotericTransmission:
      'On May 27, 1703, Tsar Peter the Great laid the first earthwork of St. Petersburg directly upon swampy **Zayachy (Hare) Island**, enclosing its entire perimeter inside six angular granite-faced star bastions and twin flanking ravelins. Rising from its center stands the gilded **Cathedral of Saints Peter and Paul**—whose 122.5-meter spire topped by a hovering golden angel acted as an atmospheric lightning-and-sky beacon overlooking the Baltic delta.',
    summary:
      'Six-bastion granite star fortress occupying Hare Island in the Neva River, anchored by its iconic golden cathedral needle.',
    significance:
      'Forms the northern Baltic star-fort axis alongside Suomenlinna in Helsinki.',
    facts: [
      { label: 'Founded', value: 'May 27, 1703' },
      { label: 'Bastions', value: '6 angular granite points' },
      { label: 'Spire Height', value: '122.5 m gilded needle' },
    ],
    placeQuery: 'Peter and Paul Fortress Saint Petersburg Russia',
    camera3D: { altitude: 30, range: 1400, tilt: 56, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-terezin-czech',
    circuitId: 'star-forts',
    stopNumber: 22,
    degreeTitle: 'Bastion 22 · The Twin Bohemian Star',
    name: 'Fortress of Terezín — Twin Geometric Star City',
    shortName: 'Terezín Star',
    region: 'Ústí nad Labem, Bohemia',
    country: 'Czechia',
    lat: 50.5108,
    lng: 14.1508,
    category: 'star-fort',
    correspondences: ['29 km Subterranean Tunnels', 'Twin Star Complex', 'Ohře River Moat'],
    wtfHook:
      'An entire geometric town completely enveloped by jagged brick star-bastions and dry moats—concealing 29 kilometers of vaulted underground stone corridors directly north of alchemical Prague.',
    esotericTransmission:
      'Constructed between 1780 and 1790 under Habsburg Emperor Joseph II where the Ohře meets the Elbe, **Terezín** comprises both a colossal multi-pointed Main Star Fortress and an adjacent Small Fortress. Beyond its dazzling satellite-visible geometry, engineers tunneled an astonishing **29-kilometer subterranean labyrinth** of brick countermine galleries directly beneath the glacis—connecting Bohemia’s geometric bastion engineering straight downriver toward Rudolf II’s alchemical Prague.',
    summary:
      'Monumental 18th-century red-brick double star fortress preserving intact angular ramparts, water-sluice moats, and miles of subterranean passages.',
    significance:
      'One of Central Europe’s largest intact star-towns with an extensive underground masonry network.',
    facts: [
      { label: 'Constructed', value: '1780 – 1790 CE' },
      { label: 'Underground', value: '29 km brick tunnels' },
      { label: 'Layout', value: 'Main + Small Star Complex' },
    ],
    placeQuery: 'Terezin Fortress Czechia',
    camera3D: { altitude: 160, range: 2100, tilt: 52, heading: 10 },
    defaultZoom2D: 15,
  },
  {
    id: 'sf-fort-monroe',
    circuitId: 'star-forts',
    stopNumber: 23,
    degreeTitle: 'Bastion 23 · The Great Chesapeake Water Star',
    name: 'Fort Monroe — Hexagonal Stone Moat Star',
    shortName: 'Fort Monroe',
    region: 'Hampton, Virginia',
    country: 'United States',
    lat: 37.0044,
    lng: -76.3075,
    category: 'star-fort',
    correspondences: ['63-Acre Stone Star', 'Tidal Salt Moat', 'Edgar Allan Poe'],
    wtfHook:
      'The largest stone-moated star fortress ever constructed in the United States—a sprawling 63-acre seven-sided water bastion where Edgar Allan Poe once stood midnight guard.',
    esotericTransmission:
      'Guarding the strategic mouth of Hampton Roads where the James River meets the Chesapeake Bay, **Fort Monroe** encompasses sixty-three acres inside ten-foot-thick granite casemates surrounded by a continuous tide-fed saltwater moat. Completed in 1834 atop the 1609 footprint of Old Point Comfort, its shimmering hexagonal-heptagonal geometry hosted a young **Edgar Allan Poe** (serving under an alias in 1828–29) and later held Jefferson Davis inside its vaulted casemates.',
    summary:
      'National Monument preserving America’s largest stone-built moated bastion fort, complete with ancient live oaks and Chesapeake lighthouse.',
    significance:
      'Links Fort McHenry and Charleston’s Fort Sumter along the Atlantic American star-fort spine.',
    facts: [
      { label: 'Footprint', value: '63 acres inside moat' },
      { label: 'Completed', value: '1834 (Granite casemates)' },
      { label: 'Garrison', value: 'Edgar Allan Poe (1828)' },
    ],
    placeQuery: 'Fort Monroe National Monument Hampton Virginia',
    camera3D: { altitude: 20, range: 1450, tilt: 54, heading: 35 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-fort-san-diego-acapulco',
    circuitId: 'star-forts',
    stopNumber: 24,
    degreeTitle: 'Bastion 24 · The Pacific Galleon Pentagon',
    name: 'Fort of San Diego — Five-Point Pacific Star',
    shortName: 'Fort San Diego',
    region: 'Acapulco Bay, Guerrero',
    country: 'Mexico',
    lat: 16.8492,
    lng: -99.9025,
    category: 'star-fort',
    correspondences: ['5-Point Turtle Star', 'Manila Galleon Link', 'Rebuilt 1783'],
    wtfHook:
      'A crisp, razor-sharp five-pointed stone star perched above Acapulco Bay—the exact Pacific terminus of the Manila Galleon treasure route linking Mexico straight across the ocean to Manila’s star-fortified Intramuros.',
    esotericTransmission:
      'For two and a half centuries, silver-laden Manila Galleons traced a continuous trans-Pacific bridge between **Intramuros** in the Philippines and **Fort San Diego** in Acapulco. After an earthquake leveled the earlier stronghold in 1776, engineers rebuilt it as an immaculate five-pointed star (*pentágono abaluartado*) surrounded by a deep dry moat—its five stone bastions overlooking the volcanic bay like a carved five-pointed compass rose.',
    summary:
      'Pristine five-pointed coral-and-stone star fortress overlooking Acapulco Harbor, now housing the Historical Museum of Acapulco.',
    significance:
      'Forms the eastern Pacific geometric twin to Manila’s Intramuros across the open ocean.',
    facts: [
      { label: 'Geometry', value: '5-point symmetrical star' },
      { label: 'Rebuilt', value: '1778 – 1783 CE' },
      { label: 'Twin Port', value: 'Intramuros, Manila' },
    ],
    placeQuery: 'Fuerte de San Diego Acapulco Mexico',
    camera3D: { altitude: 35, range: 700, tilt: 58, heading: 330 },
    defaultZoom2D: 17,
  },
  {
    id: 'sf-halifax-citadel',
    circuitId: 'star-forts',
    stopNumber: 25,
    degreeTitle: 'Bastion 25 · The Atlantic Crown Star',
    name: 'Citadel Hill (Fort George) — Halifax Star',
    shortName: 'Halifax Citadel',
    region: 'Halifax, Nova Scotia',
    country: 'Canada',
    lat: 44.6475,
    lng: -63.5803,
    category: 'star-fort',
    correspondences: ['Granite Drumlin Star', 'Oak Island Neighbor', 'Shag Harbour Corridor'],
    wtfHook:
      'An unmistakable jagged granite-and-turf star fortress crowning a glacial drumlin hill right in the center of Halifax—standing barely an hour east of Oak Island’s enigmatic Money Pit.',
    esotericTransmission:
      'Commanding Halifax Harbour from atop a sculpted hilltop, **Fort George (Citadel Hill)** exhibits crisp symmetrical masonry bastions, a sunken defensive ditch, and vaulted subterranean casemates completed in 1856. Placed squarely along the Nova Scotia maritime corridor connecting **Quebec Citadel**, **Oak Island’s Templar enigma**, and the **Shag Harbour UAP basin**, its overhead geometric silhouette stands out like an emerald-and-granite star compass.',
    summary:
      'National Historic Site featuring intact star-shaped ramparts, noon cannon battery, and iconic hillside town clock overlooking Halifax.',
    significance:
      'Anchors the North Atlantic star-fort corridor between Quebec City and New York’s Fort Wood.',
    facts: [
      { label: 'Completed', value: '1856 (4th Citadel)' },
      { label: 'Form', value: 'Star-bastion drumlin' },
      { label: 'Proximity', value: '60 km to Oak Island' },
    ],
    placeQuery: 'Halifax Citadel National Historic Site Nova Scotia',
    camera3D: { altitude: 75, range: 950, tilt: 56, heading: 15 },
    defaultZoom2D: 16,
  },
  {
    id: 'sf-krono-fredrikstad',
    circuitId: 'star-forts',
    stopNumber: 26,
    degreeTitle: 'Bastion 26 · The Nordic Moat Star City',
    name: 'Gamlebyen Fredrikstad — Scandinavian Star Town',
    shortName: 'Fredrikstad Star',
    region: 'Østfold, Glomma Delta',
    country: 'Norway',
    lat: 59.2036,
    lng: 10.9531,
    category: 'star-fort',
    correspondences: ['Glomma River Moat', 'Intact Rampart Ring', '1663 Willem Cicignon'],
    wtfHook:
      'Northern Europe’s best-preserved fortified star-city: a complete half-star of emerald bastions and wide reflective moats wrapping around cobblestone squares at the mouth of Norway’s longest river.',
    esotericTransmission:
      'Engineered in the 1660s by Willem Coucheron and Johan Caspar von Cicignon along the curving delta of the Glomma River, **Gamlebyen (Fredrikstad)** preserves an uninterrupted crown of earthen star-bastions, water-filled zig-zag moats, and red-tiled timber quarters—complemented just across the river by the satellite star-redoubts of **Kongsten** and **Isegran**. From aerial view, its sweeping crescent of emerald geometric points glows like a Nordic mirror to Naarden.',
    summary:
      'Living historic fortified town surrounded by pristine wide water moats, drawbridges, and grass-cloaked angular bastions.',
    significance:
      'Completes the northern European star-fort arc stretching from the Netherlands through Norway to Helsinki and St. Petersburg.',
    facts: [
      { label: 'Fortified', value: '1663 – 1667 CE' },
      { label: 'River', value: 'Glomma Estuary' },
      { label: 'Status', value: 'Best-preserved Nordic star' },
    ],
    placeQuery: 'Gamlebyen Fredrikstad Norway',
    camera3D: { altitude: 25, range: 1500, tilt: 54, heading: 30 },
    defaultZoom2D: 15,
  },
];

export const BONUS_STAR_FORT_ARCS: CircuitArc[] = [
  {
    id: 'sf-arc-nordic-baltic-ring',
    label: 'Nordic–Baltic & Central Star Spine',
    color: '#38bdf8cc',
    strokeColor2D: '#38bdf8',
    width: 2.3,
    geodesic: true,
    path: [
      { lat: 51.6914, lng: 4.4383 }, // Willemstad
      { lat: 59.2036, lng: 10.9531 }, // Fredrikstad
      { lat: 60.1455, lng: 24.9881 }, // Suomenlinna
      { lat: 59.95, lng: 30.3167 }, // Peter & Paul
      { lat: 50.5108, lng: 14.1508 }, // Terezin
      { lat: 43.7815, lng: 11.2484 }, // Fortezza da Basso
      { lat: 35.9022, lng: 14.5186 }, // Valletta St. Elmo
    ],
  },
  {
    id: 'sf-arc-pacific-galleon-stars',
    label: 'Trans-Pacific Star-Fort Resonance (Acapulco ↔ Manila)',
    color: '#5ec99acc',
    strokeColor2D: '#5ec99a',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 44.6475, lng: -63.5803 }, // Halifax Citadel
      { lat: 37.0044, lng: -76.3075 }, // Fort Monroe
      { lat: 16.8492, lng: -99.9025 }, // Fort San Diego Acapulco
      { lat: 14.5896, lng: 120.9747 }, // Intramuros Manila
    ],
  },
];

export const BONUS_DRAGON_LINE_SITES: AtlasSite[] = [
  {
    id: 'dr-cahokia-monks-mound',
    circuitId: 'dragon-lines',
    stopNumber: 17,
    degreeTitle: 'Vein 17 · The Birdman & Serpent Confluence',
    name: 'Cahokia — Monks Mound & Woodhenge Axis',
    shortName: 'Cahokia Mounds',
    region: 'American Bottom, Illinois',
    country: 'United States',
    lat: 38.6606,
    lng: -90.0621,
    category: 'dragon',
    correspondences: ['Largest US Pyramid', 'Triple River Confluence', 'Piasa Dragon Cliff'],
    wtfHook:
      'A 100-foot terraced earthen pyramid larger at its base than the Great Pyramid of Giza—built right beside the confluence of the Mississippi, Missouri, and Illinois rivers near the legendary painted Piasa Dragon cliff.',
    esotericTransmission:
      'At the hydrological heart of North America—where the Missouri, Illinois, and Mississippi rivers braid their telluric currents together—rose **Cahokia**, a solar metropolis of over 120 mounds centered on colossal **Monks Mound** and a great timber **Woodhenge** aligned to equinox sunrises. Just upriver at Alton, early explorers Jacques Marquette and Louis Jolliet documented the terrifying cliff mural of the **Piasa Bird**—an antlered, winged serpent-dragon linking the Mississippi spine directly to Ohio’s Great Serpent Mound.',
    summary:
      'UNESCO World Heritage monumental mound city featuring the four-tiered Monks Mound, grand plaza, and reconstructed solar timber circle.',
    significance:
      'Anchors the mid-continental Mississippi river-dragon current between Serpent Mound and Mesoamerica.',
    facts: [
      { label: 'Base Area', value: '5.7 ha (Larger than Giza)' },
      { label: 'Height', value: '30 m (100 ft)' },
      { label: 'Nearby Myth', value: 'Alton Piasa Dragon' },
    ],
    placeQuery: 'Cahokia Mounds Monks Mound Collinsville Illinois',
    camera3D: { altitude: 145, range: 1600, tilt: 55, heading: 20 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-tikal-serpent',
    circuitId: 'dragon-lines',
    stopNumber: 18,
    degreeTitle: 'Vein 18 · Temple of the Double-Headed Serpent',
    name: 'Tikal — Temple IV & Double-Headed Serpent',
    shortName: 'Tikal Serpent',
    region: 'Petén Rainforest',
    country: 'Guatemala',
    lat: 17.222,
    lng: -89.6237,
    category: 'dragon',
    correspondences: ['70 m Jungle Pyramid', 'Cosmic Vision Serpent', 'Maya Star Axis'],
    wtfHook:
      'Soaring 230 feet straight through the emerald Petén rainforest canopy rises Temple IV—named for its intricately carved wooden lintel depicting a Maya king enthroned beneath a colossal celestial Double-Headed Serpent.',
    esotericTransmission:
      'In Maya esoteric cosmology, the **Vision Serpent** (*Waxaklahun Ub’ah Kan*) is the living electromagnetic conduit through which kings and shamans open portals between the celestial Milky Way and the earthly underworld. Atop **Tikal’s Temple IV**—the tallest ancient structure standing in Guatemala—king Yik’in Chan K’awiil had himself carved beneath the arching jaws of a great feathered celestial dragon, connecting Tikal’s limestone pyramids seamlessly along the Mesoamerican Plumed Serpent current stretching from Teotihuacán to Chichén Itzá.',
    summary:
      'Towering limestone temple pyramids erupting above the emerald Petén jungle canopy, echoing with howler monkeys at sunrise.',
    significance:
      'The Maya cosmic-serpent crown of the Central American dragon spine.',
    facts: [
      { label: 'Temple IV', value: '70 m (230 ft) tall' },
      { label: 'Lintel', value: 'Double-Headed Serpent' },
      { label: 'Built', value: 'c. 741 CE (Classic Maya)' },
    ],
    placeQuery: 'Tikal National Park Temple IV Guatemala',
    camera3D: { altitude: 320, range: 1800, tilt: 58, heading: 80 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-tintagel-merlin',
    circuitId: 'dragon-lines',
    stopNumber: 19,
    degreeTitle: 'Vein 19 · The Pendragon Sea Current',
    name: 'Tintagel & Merlin’s Cave — Pendragon Headland',
    shortName: 'Tintagel Dragon',
    region: 'North Cornwall',
    country: 'United Kingdom',
    lat: 50.6675,
    lng: -4.7617,
    category: 'dragon',
    correspondences: ['Uther Pendragon', 'Sea-Through Cave', 'Cornish Dragon Spine'],
    wtfHook:
      'A jagged slate sea-fortress split from the Cornish mainland by crashing Atlantic waves and pierced directly underneath by a 330-foot tidal sea tunnel—revered as Merlin’s Cave and the birthplace of King Arthur Pendragon.',
    esotericTransmission:
      'In Brythonic tongue, **Pendragon** means *"Chief Dragon"*—not merely a heraldic beast, but a master of Britain’s telluric land currents. At **Tintagel**, a sheer slate promontory linked to the cliffs by a razor-thin land bridge is bored clean through at tide level by **Merlin’s Cave**, where emerald Atlantic surges echo like a breathing dragon beneath the ruins of a dark-age royal citadel rich with Mediterranean amphorae. From here the Cornish dragon spine sweeps northeast straight through Glastonbury Tor and Avebury.',
    summary:
      'Dramatic Atlantic slate cliffs, coastal ruins, footbridge, and the 100-meter tidal cavern of Merlin’s Cave on Cornwall’s wild north coast.',
    significance:
      'Anchors the Arthurian Pendragon current at the western oceanic tip of Britain.',
    facts: [
      { label: 'Sea Tunnel', value: '100 m tidal cavern' },
      { label: 'Title', value: 'Pendragon ("Head Dragon")' },
      { label: 'Era', value: '5th – 7th c. Citadel' },
    ],
    placeQuery: 'Tintagel Castle Merlins Cave Cornwall UK',
    camera3D: { altitude: 75, range: 1100, tilt: 58, heading: 300 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-saint-georges-hill',
    circuitId: 'dragon-lines',
    stopNumber: 20,
    degreeTitle: 'Vein 20 · The Chalk Dragon Hill',
    name: 'Dragon Hill & Uffington White Horse',
    shortName: 'Dragon Hill, UK',
    region: 'Oxfordshire Downs',
    country: 'United Kingdom',
    lat: 51.5778,
    lng: -1.5667,
    category: 'dragon',
    correspondences: ['3,000-Yr Chalk Figure', 'Flat-Topped Mound', 'Bare Chalk Scar'],
    wtfHook:
      'A mysteriously flat-topped conical hill with a permanent bare white chalk scar where grass refuses to grow—legend says St. George slew the dragon here—watched over by a 360-foot undulating Bronze Age chalk figure carved into the ridge above.',
    esotericTransmission:
      'Right along the ancient Ridgeway trackway near Avebury lies **Dragon Hill**, a striking tabletop earthen knoll crowned by a stark pale chalk patch where folklore insists dragon blood spilled upon the grass. Looming directly above on the steep escarpment undulates the 110-meter **Uffington White Horse** (c. 1000 BCE)—a sleek, sweeping Bronze Age creature whose sinuous beak-like head and disjointed limbs look strikingly like a celestial solar dragon racing across the green English chalk.',
    summary:
      'Sweeping chalk escarpment uniting the Bronze Age Uffington hill figure, Uffington Castle hillfort, and flat-topped Dragon Hill below.',
    significance:
      'A quintessential English telluric dragon hill linking Avebury to the Thames Valley.',
    facts: [
      { label: 'Figure Span', value: '110 m (360 ft) chalk' },
      { label: 'Age', value: 'c. 1000 BCE (Late Bronze)' },
      { label: 'Legend', value: 'Dragon-slaying chalk scar' },
    ],
    placeQuery: 'Uffington White Horse Dragon Hill Oxfordshire',
    camera3D: { altitude: 260, range: 1300, tilt: 54, heading: 180 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-externsteine',
    circuitId: 'dragon-lines',
    stopNumber: 21,
    degreeTitle: 'Vein 21 · The Teutoburg Telluric Spine',
    name: 'Externsteine — Sandstone Dragon Pillars',
    shortName: 'Externsteine',
    region: 'Teutoburg Forest, North Rhine-Westphalia',
    country: 'Germany',
    lat: 51.869,
    lng: 8.9175,
    category: 'dragon',
    correspondences: ['13 Vertical Pillars', 'Solstice Circular Window', 'Irminsul Lore'],
    wtfHook:
      'Thirteen dramatic 130-foot sandstone spires thrust vertically out of a quiet German lake and forest like the spine of a sleeping dragon—carved at the summit with an open-air altar and circular solstice viewing window.',
    esotericTransmission:
      'Erupting abruptly from the wooded folds of the Teutoburg Forest mere miles from Wewelsburg, the **Externsteine** are five main towering Cretaceous sandstone fins carved with rock-cut chambers, stairs, and a cliffside relief showing the cosmic world-pillar **Irminsul** bent beneath the cross. At the dizzying summit of Rock 2 sits a roofless sacred chamber featuring a circular stone aperture precisely aligned to both the **Summer Solstice sunrise** and the northernmost **Moonrise standstill**, making these jagged "dragon teeth" Germany’s most potent geomagnetic rock sanctuary.',
    summary:
      'Dramatic vertical sandstone rock fins reflected in a forest pond, joined by stone bridges and topped with carved prehistoric-medieval sanctuaries.',
    significance:
      'Anchors the Central European Germanic dragon spine between Avebury and Krakow’s Wawel Chakra.',
    facts: [
      { label: 'Height', value: 'Up to 40 m vertical fins' },
      { label: 'Alignment', value: 'Solstice & Lunar aperture' },
      { label: 'Lore', value: 'Sacred Irminsul pillar' },
    ],
    placeQuery: 'Externsteine Horn-Bad Meinberg Germany',
    camera3D: { altitude: 270, range: 800, tilt: 60, heading: 35 },
    defaultZoom2D: 17,
  },
  {
    id: 'dr-baikal-olkhon',
    circuitId: 'dragon-lines',
    stopNumber: 22,
    degreeTitle: 'Vein 22 · The Siberian Dragon Rift',
    name: 'Olkhon Island & Shamanka Rock — Lake Baikal',
    shortName: 'Baikal Shamanka',
    region: 'Lake Baikal, Irkutsk Oblast',
    country: 'Russia (Siberia)',
    lat: 53.2044,
    lng: 107.3392,
    category: 'dragon',
    correspondences: ['1,642 m Rift Abyss', 'Burkhan Spirit Cave', '9 Asian Power Spots'],
    wtfHook:
      'A twin-peaked marble cliff jutting into the deepest freshwater abyss on Earth (5,387 feet deep)—revered by Buryat shamans as the throne of the heavenly lord Burkhan and one of Asia’s nine supreme power points.',
    esotericTransmission:
      'Stretching like a curving crescent dragon across Siberia, **Lake Baikal** holds twenty percent of Earth’s unfrozen surface freshwater inside an active continental rift splitting Eurasia apart. At its sacred midpoint rises **Olkhon Island** and **Shamanka Rock (Burkhan Cape)**—a white-and-ochre marble crag pierced by a sacred cave where Buryat shamans invoke the sky-spirit *Ezhina* and ancient aquatic dragons (*Lusad*), while Soviet military divers and local fishermen have repeatedly logged luminous underwater craft gliding beneath Baikal’s crystal ice.',
    summary:
      'Iconic twin-spired marble headland overlooking the cobalt vastness of Lake Baikal, ringed by prayer-ribboned *serge* hitching posts.',
    significance:
      'The supreme northern Asian rift-dragon node connecting the Kunlun veins to the Siberian steppe.',
    facts: [
      { label: 'Lake Depth', value: '1,642 m (Deepest on Earth)' },
      { label: 'Age', value: '25 – 30 million years' },
      { label: 'Tradition', value: 'Buryat Shamanic Hearth' },
    ],
    placeQuery: 'Shamanka Rock Olkhon Island Lake Baikal Russia',
    camera3D: { altitude: 470, range: 1350, tilt: 58, heading: 315 },
    defaultZoom2D: 15,
  },
  {
    id: 'dr-kailash-naga-axis',
    circuitId: 'dragon-lines',
    stopNumber: 23,
    degreeTitle: 'Vein 23 · The Twin Lakes of Light & Shadow',
    name: 'Lake Manasarovar & Rakshastal — Naga Source',
    shortName: 'Manasarovar Axis',
    region: 'Ngari Prefecture',
    country: 'Tibet',
    lat: 30.6789,
    lng: 81.4667,
    category: 'dragon',
    correspondences: ['Solar & Lunar Lakes', 'Naga King Anavatapta', '4 Great Rivers'],
    wtfHook:
      'Side-by-side beneath Mount Kailash lie two high-altitude lakes separated by a narrow strip of land—one round, turquoise, and sweet as the Sun; the other crescent-shaped, dark, windswept, and salty as the Shadow Moon.',
    esotericTransmission:
      'In Tibetan, Hindu, and Bon cosmography, **Lake Manasarovar** (*Mapam Yumtso*) is the shimmering palace of **Anavatapta**, King of the cosmic **Nagas** (serpent-dragons of wisdom and subterranean waters). Directly beside its circular freshwater mirror sits crescent-shaped, saline **Rakshastal** (*"Lake of Demons"*), forming a vast planetary *Yin-Yang* battery at 4,590 meters altitude. From the surrounding Kailash dragon-crown flow four of Asia’s mightiest rivers—Indus, Sutlej, Brahmaputra, and Karnali—radiating telluric vitality across an entire continent.',
    summary:
      'Paired contrasting Himalayan alpine lakes glowing sapphire and indigo at the foot of snow-crowned Mount Kailash.',
    significance:
      'The literal hydrological and Naga-dragon heart of the Asian continent.',
    facts: [
      { label: 'Elevation', value: '4,590 m (15,060 ft)' },
      { label: 'Polarity', value: 'Fresh Sun vs Salt Moon' },
      { label: 'Guardians', value: 'Naga King Anavatapta' },
    ],
    placeQuery: 'Lake Manasarovar Tibet',
    camera3D: { altitude: 4600, range: 48000, tilt: 45, heading: 0 },
    defaultZoom2D: 10,
  },
  {
    id: 'dr-hong-kong-dragon-vein',
    circuitId: 'dragon-lines',
    stopNumber: 24,
    degreeTitle: 'Vein 24 · The Skyscraper Feng Shui Dragon War',
    name: 'Victoria Peak & Central — Living Dragon Veins',
    shortName: 'Hong Kong Veins',
    region: 'Hong Kong Island',
    country: 'Hong Kong',
    lat: 22.2793,
    lng: 114.1615,
    category: 'dragon',
    correspondences: ['Dragon Gates in Towers', 'Bank of China Blades', 'HSBC Roof Cannons'],
    wtfHook:
      'One of the world’s richest financial skylines is literally engineered around invisible mountain dragons—with luxury apartment towers pierced by giant square holes so the mountain dragons can fly cleanly down to drink from the sea.',
    esotericTransmission:
      'Nowhere on Earth are **Longmai (Dragon Veins)** taken more seriously in modern billion-dollar architecture than Hong Kong. Descending from Victoria Peak and Kowloon’s *Nine Dragons* ridges toward Victoria Harbour, telluric currents flow down slopes where buildings feature giant open **Dragon Gates** (like the Repulse Bay tower) so the dragons’ path to water is never blocked. In Central, the legendary **Feng Shui War** plays out in glass and steel: when I.M. Pei’s sharp-angled **Bank of China Tower** aimed razor-like *sha qi* edges at neighbors, the **HSBC headquarters** mounted twin roof "cannons" directly back toward it while Government House planted protective willow trees.',
    summary:
      'Dense vertical financial canyon nestled between green Victoria Peak ridges and Victoria Harbour, visibly sculpted by classical Feng Shui geomancy.',
    significance:
      'Proves Dragon Line geomancy actively shapes 21st-century skyscrapers and global finance.',
    facts: [
      { label: 'Kowloon Meaning', value: 'Nine Dragons (Jiu Long)' },
      { label: 'Feature', value: 'Architectural Dragon Gates' },
      { label: 'Rivalry', value: 'Bank of China vs HSBC' },
    ],
    placeQuery: 'Bank of China Tower HSBC Central Hong Kong',
    camera3D: { altitude: 180, range: 1450, tilt: 62, heading: 195 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-hanoi-thang-long',
    circuitId: 'dragon-lines',
    stopNumber: 25,
    degreeTitle: 'Vein 25 · City of the Ascending Dragon',
    name: 'Thang Long Imperial Citadel — Ascending Dragon',
    shortName: 'Hanoi Dragon',
    region: 'Red River Delta',
    country: 'Vietnam',
    lat: 21.0352,
    lng: 105.8403,
    category: 'dragon',
    correspondences: ['1010 CE Vision', 'Golden Dragon Ascent', 'Four Guardian Temples'],
    wtfHook:
      'In 1010 CE, Emperor Ly Thai To moved Vietnam’s capital here the moment a golden dragon rose out of the Red River mists—naming the city Thang Long ("Ascending Dragon") and anchoring it with four cardinal spirit temples.',
    esotericTransmission:
      'According to the royal *Edict on the Transfer of the Capital* (1010 CE), Emperor Ly Thai To chose this precise Red River bend because its geomancy formed a *"coiled dragon and crouching tiger"* at the exact cosmic center of heaven and earth. As his royal barge docked, a shimmering **Golden Dragon** soared straight into the sky—giving Hanoi its immortal esoteric name, **Thang Long**. Surrounding the imperial citadel, four directional guardian temples (*Thang Long Tu Tran*) still seal the capital’s cardinal telluric gates, while nearby Hoan Kiem Lake preserves the legend of the giant Golden Turtle reclaiming the heaven-forged sword.',
    summary:
      'UNESCO-listed imperial citadel grounds, arched Doan Mon gate, and dragon-carved stone staircases at the historic heart of Hanoi.',
    significance:
      'Links China’s southern Longmai currents straight down through Indochina toward Angkor’s seven-headed Nagas.',
    facts: [
      { label: 'Founded', value: '1010 CE (Ly Thai To)' },
      { label: 'Name', value: 'Thang Long (Rising Dragon)' },
      { label: 'Protection', value: '4 Cardinal Spirit Gates' },
    ],
    placeQuery: 'Imperial Citadel of Thang Long Hanoi Vietnam',
    camera3D: { altitude: 30, range: 1200, tilt: 56, heading: 350 },
    defaultZoom2D: 16,
  },
  {
    id: 'dr-mount-taranaki-nz',
    circuitId: 'dragon-lines',
    stopNumber: 26,
    degreeTitle: 'Vein 26 · The Maori Taniwha Axis',
    name: 'Mount Taranaki — Perfect Volcanic Cone & Taniwha',
    shortName: 'Mount Taranaki',
    region: 'North Island',
    country: 'New Zealand (Aotearoa)',
    lat: -39.2968,
    lng: 174.0634,
    category: 'dragon',
    correspondences: ['Near-Perfect Circle', 'Taniwha Guardians', 'Legal Ancestor Status'],
    wtfHook:
      'An eerily symmetrical snow-capped volcanic cone ringed by an almost mathematically circular emerald forest boundary visible from space—legally recognized as a living ancestor guarded by subterranean Maori Taniwha dragon-spirits.',
    esotericTransmission:
      'From orbit, **Mount Taranaki** looks like a giant planetary chakra: a razor-sharp circular emerald ring of ancient rainforest centered on a flawless 2,518-meter volcanic peak. Maori oral tradition holds that Taranaki once stood in the center of the North Island beside Tongariro before carving the Whanganui River gorge on his journey west to the Tasman Sea—and throughout the surrounding river caves and coastal currents dwell the **Taniwha**, shape-shifting serpent-dragon guardians of sacred waters and ancestral *tapu*.',
    summary:
      'Dramatic symmetrical stratovolcano encircled by the virtually perfect circular boundary of Egmont National Park on New Zealand’s west coast.',
    significance:
      'Extends the Southern Hemisphere Rainbow Serpent and Pacific dragon current into Aotearoa.',
    facts: [
      { label: 'Elevation', value: '2,518 m (8,261 ft)' },
      { label: 'Ring Radius', value: '9.6 km circular forest' },
      { label: 'Status', value: 'Living Legal Ancestor' },
    ],
    placeQuery: 'Mount Taranaki Egmont National Park New Zealand',
    camera3D: { altitude: 2550, range: 16000, tilt: 54, heading: 30 },
    defaultZoom2D: 11,
  },
];

export const BONUS_DRAGON_LINE_ARCS: CircuitArc[] = [
  {
    id: 'dr-arc-siberian-east-asia',
    label: 'Baikal–Kailash–Hong Kong–Hanoi Longmai Spine',
    color: '#10b981cc',
    strokeColor2D: '#10b981',
    width: 2.3,
    geodesic: true,
    path: [
      { lat: 53.2044, lng: 107.3392 }, // Lake Baikal Shamanka
      { lat: 30.6789, lng: 81.4667 }, // Manasarovar & Kailash
      { lat: 21.0352, lng: 105.8403 }, // Hanoi Ascending Dragon
      { lat: 22.2793, lng: 114.1615 }, // Hong Kong Dragon Veins
      { lat: -39.2968, lng: 174.0634 }, // Mount Taranaki
    ],
  },
  {
    id: 'dr-arc-celtic-teutonic',
    label: 'Pendragon–Dragon Hill–Externsteine Axis',
    color: '#34d399cc',
    strokeColor2D: '#34d399',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 50.6675, lng: -4.7617 }, // Tintagel
      { lat: 51.5778, lng: -1.5667 }, // Dragon Hill Uffington
      { lat: 51.869, lng: 8.9175 }, // Externsteine
      { lat: 50.054, lng: 19.9354 }, // Wawel Dragon Chakra
    ],
  },
];

export const BONUS_OCCULT_SITES: AtlasSite[] = [
  {
    id: 'occult-glastonbury-chalice',
    circuitId: 'occult-sanctuaries',
    stopNumber: 15,
    degreeTitle: 'Sanctum 15 · The Vesica Piscis Blood Spring',
    name: 'Chalice Well & Glastonbury Abbey — Isle of Avalon',
    shortName: 'Chalice Well',
    region: 'Somerset',
    country: 'United Kingdom',
    lat: 51.1444,
    lng: -2.7073,
    category: 'occult',
    correspondences: ['Red & White Springs', 'Vesica Piscis Lid', 'Holy Grail Lore'],
    wtfHook:
      'At the foot of Glastonbury Tor, two subterranean springs emerge mere feet apart with completely opposite chemistry—one iron-red ("Blood Spring") and one calcite-white—capped by Frederick Bligh Bond’s iron Vesica Piscis wellhead.',
    esotericTransmission:
      'Resting in the lush hollow between Glastonbury Tor and Chalice Hill—the mythic **Isle of Avalon**—**Chalice Well** has poured 25,000 gallons of warm iron-rich red water every day for at least two millennia without ever drying up in drought. Mere paces away flows the chalky White Spring, pairing the alchemical Red King and White Queen right where legend says Joseph of Arimathea buried the Holy Grail. Nearby rise the soaring broken arches of **Glastonbury Abbey**, whose hidden chapels architect Frederick Bligh Bond famously located in 1907 through automatic-writing psychical sessions.',
    summary:
      'A serene walled garden sanctuary housing the red-iron Chalice Well, sacred yew trees, and the towering medieval ruins of Glastonbury Abbey.',
    significance:
      'The living Arthurian, Grail, and sacred-geometry heart of Britain’s esoteric landscape.',
    facts: [
      { label: 'Daily Flow', value: '~110,000 L/day unbroken' },
      { label: 'Symbol', value: 'Vesica Piscis & Lance' },
      { label: 'Paired Waters', value: 'Red Iron & White Calcite' },
    ],
    placeQuery: 'Chalice Well Gardens Glastonbury UK',
    camera3D: { altitude: 55, range: 650, tilt: 56, heading: 45 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-oak-island',
    circuitId: 'occult-sanctuaries',
    stopNumber: 16,
    degreeTitle: 'Sanctum 16 · The Flooded Templar Shaft',
    name: 'Oak Island — The Money Pit & Nolan’s Cross',
    shortName: 'Oak Island',
    region: 'Mahone Bay, Nova Scotia',
    country: 'Canada',
    lat: 44.5133,
    lng: -64.2947,
    category: 'occult',
    correspondences: ['90-Foot Cipher Stone', 'Box-Drain Traps', 'Nolan’s Stone Cross'],
    wtfHook:
      'A tiny pine island concealing a booby-trapped 100-foot shaft with oak log platforms every ten feet, coconut-fiber coastal flood tunnels, a ciphered stone slab, and an 867-foot granite boulder cross echoing the Tree of Life.',
    esotericTransmission:
      'Since 1795, explorers—including a young Franklin D. Roosevelt—have probed the **Money Pit** of Oak Island, encountering tiered oak platforms, charcoal, putty, an inscribed ninety-foot cipher stone, and engineered coastal box-drains that flood the shaft with Atlantic seawater whenever diggers near the vault. Across the island’s woodland floor, surveyor Fred Nolan mapped five massive granite boulders forming an 867-foot **Templar Cross** whose exact proportions align with the Sephiroth of the Kabbalistic Tree of Life—fueling enduring theories linking fleeing Knights Templar, Rosicrucian manuscripts, and Rosslyn Chapel across the Atlantic.',
    summary:
      'A 140-acre wooded island in Mahone Bay dotted with historic excavation shafts, a stone triangle swamp, and the monumental boulder alignment of Nolan’s Cross.',
    significance:
      'North America’s most enduring subterranean Templar and Rosicrucian vault mystery.',
    facts: [
      { label: 'Discovered', value: '1795 (Money Pit)' },
      { label: 'Alignment', value: '867-ft Nolan’s Cross' },
      { label: 'Anomaly', value: 'Coconut-fiber flood drains' },
    ],
    placeQuery: 'Oak Island Mahone Bay Nova Scotia',
    camera3D: { altitude: 25, range: 1700, tilt: 54, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-notre-dame-paris',
    circuitId: 'occult-sanctuaries',
    stopNumber: 17,
    degreeTitle: 'Sanctum 17 · Fulcanelli’s Stone Grimoire',
    name: 'Notre-Dame de Paris — The Alchemical Portal',
    shortName: 'Notre-Dame Alchemy',
    region: 'Île de la Cité, Paris',
    country: 'France',
    lat: 48.853,
    lng: 2.3499,
    category: 'occult',
    correspondences: ['Fulcanelli (1926)', 'Point Zero Star', 'Temple of Isis Site'],
    wtfHook:
      'Standing over a buried Roman Temple of Jupiter and Isis—and anchored by France’s brass Point Zero compass star—its central portal carvings were decoded by the mysterious adept Fulcanelli as a complete step-by-step manual of the Philosopher’s Stone.',
    esotericTransmission:
      'In 1926, an anonymous master alchemist signing himself **Fulcanelli** published *Le Mystère des Cathédrales*, revealing that the carved medallions flanking Notre-Dame’s Central Portal encode the complete sequence of the **Alchemical Great Work**—from *Prima Materia* through the Raven, Salamander, and Phoenix, presided over by enthroned **Alchemy (Philosophia)** holding a nine-rung ladder to heaven. Directly in front of the cathedral’s western facade gleams **Point Zéro des Routes de France**, an octagonal bronze star set into the paving stones atop the ancient Seine river island.',
    summary:
      'Iconic Gothic cathedral crowning the Île de la Cité, fronted by the bronze octagonal Point Zéro compass star.',
    significance:
      'The supreme architectural grimoire of European cathedral alchemy, pairing directly with Chartres’ labyrinth.',
    facts: [
      { label: 'Treatise', value: 'Fulcanelli (1926)' },
      { label: 'Foundation', value: 'Roman Pillar of Boatmen' },
      { label: 'Marker', value: 'Point Zéro Octagram' },
    ],
    placeQuery: 'Notre Dame de Paris France',
    camera3D: { altitude: 45, range: 750, tilt: 60, heading: 120 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-montsegur',
    circuitId: 'occult-sanctuaries',
    stopNumber: 18,
    degreeTitle: 'Sanctum 18 · The Last Cathar Solar Citadel',
    name: 'Château de Montségur — Cathar Grail Peak',
    shortName: 'Montségur',
    region: 'Ariège Pyrenees',
    country: 'France',
    lat: 42.8756,
    lng: 1.8325,
    category: 'occult',
    correspondences: ['1244 Grail Escape', 'Solstice Sun-Temple', 'Cathar Parfaits'],
    wtfHook:
      'Crowning a sheer 4,000-foot limestone pinnacle in the Pyrenees, this austere pentagonal castle aligns with the summer solstice sun—and the night before its 1244 fall, four Cathar initiates rappelled down its sheer cliff carrying a legendary hidden treasure.',
    esotericTransmission:
      'Rising vertically like a stone tooth above the Ariège valleys not far from Rennes-le-Château, **Montségur** served as the final mountain refuge of the Gnostic **Cathars** (*"The Pure Ones"*). Archaeoastronomer Fernand Niel demonstrated that the stone fortress’s walls and apertures function as a solar calendar tracking the **Summer Solstice sunrise** straight through its keep. On the night of March 15, 1244—hours before 225 Cathar *Parfaits* walked voluntarily into the flames below rather than recant—four initiates slipped down the sheer western precipice on ropes carrying an undisclosed sacred relic widely identified in esoteric lore as the **Holy Grail**.',
    summary:
      'Dramatic ruined limestone citadel perched atop a 1,207-meter rocky *pog* rising starkly out of the French Pyrenees.',
    significance:
      'The dramatic mountain citadel of European Gnosticism and Pyrenean Grail tradition.',
    facts: [
      { label: 'Elevation', value: '1,207 m sheer pinnacle' },
      { label: 'Final Siege', value: 'March 16, 1244' },
      { label: 'Alignment', value: 'Summer Solstice solar axis' },
    ],
    placeQuery: 'Chateau de Montsegur Ariege France',
    camera3D: { altitude: 1215, range: 1100, tilt: 60, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'occult-montserrat-grail',
    circuitId: 'occult-sanctuaries',
    stopNumber: 19,
    degreeTitle: 'Sanctum 19 · The Saw-Toothed Grail Mountain',
    name: 'Montserrat — Black Madonna & Montsalvat',
    shortName: 'Montserrat',
    region: 'Catalonia',
    country: 'Spain',
    lat: 41.5933,
    lng: 1.8377,
    category: 'occult',
    correspondences: ['Black Madonna', 'Wagner’s Montsalvat', '11th of Month Vigil'],
    wtfHook:
      'Bizarre, sky-clawing conglomerate rock needles cradling a cliffside abbey and a miraculous Black Madonna discovered by radiant lights in a mountain cave—celebrated across Europe as the mythic Grail castle of Montsalvat.',
    esotericTransmission:
      'Just south across the Pyrenees from Montségur looms **Montserrat** (*"Serrated Mountain"*), a surreal geological crown of finger-like conglomerate pinnacles towering abruptly above Catalonia. In 880 CE, shepherd boys followed shafts of celestial light and angelic music into the *Santa Cova* cliff cavern to discover **La Moreneta**, the enigmatic Black Madonna holding the solar orb. Identified by mystics and Richard Wagner as **Montsalvat**, fortress of the Grail Knights, Montserrat’s high plateau also draws hundreds of modern sky-watchers every 11th of the month due to decades of luminous nocturnal aerial sightings.',
    summary:
      'Spectacular jagged conglomerate mountain massif sheltering the Benedictine Abbey of Santa Maria de Montserrat and cliffside hermitages.',
    significance:
      'Links the Pyrenean Grail tradition, Black Madonna veneration, and modern Catalan luminous sky-lore.',
    facts: [
      { label: 'Peak', value: '1,236 m (Sant Jeroni)' },
      { label: 'Relic', value: 'La Moreneta (Black Madonna)' },
      { label: 'Mythic Name', value: 'Montsalvat (Grail Castle)' },
    ],
    placeQuery: 'Santa Maria de Montserrat Abbey Spain',
    camera3D: { altitude: 780, range: 1700, tilt: 62, heading: 310 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-castel-del-monte',
    circuitId: 'occult-sanctuaries',
    stopNumber: 20,
    degreeTitle: 'Sanctum 20 · The Octagonal Crown of Eight',
    name: 'Castel del Monte — Frederick II’s Octagonal Enigma',
    shortName: 'Castel del Monte',
    region: 'Andria, Apulia',
    country: 'Italy',
    lat: 41.0848,
    lng: 16.2709,
    category: 'occult',
    correspondences: ['Pure Octagon × 8 Towers', 'Zero Moat or Drawbridge', 'Golden Ratio Spiral'],
    wtfHook:
      'A flawless octagonal limestone citadel with eight octagonal corner towers, eight trapezoidal rooms per floor, an octagonal inner courtyard, NO moat, NO drawbridge, and NO military kitchen—built by the "Wonder of the World" Emperor Frederick II.',
    esotericTransmission:
      'Standing alone atop an Apulian ridge with zero conventional military defenses, **Castel del Monte** (c. 1240) is pure crystallized sacred geometry. Conceived by Holy Roman Emperor **Frederick II**—fluent in Arabic, Greek, and Latin, patron of astrologer Michael Scot and mathematician Fibonacci—every inch obeys the cosmic number **8** (symbol of resurrection and bridging Earth’s square with Heaven’s circle) and the **Golden Ratio (φ)**. On the equinoxes and solstices, shafts of sunlight bisect the octagonal courtyard like a giant stone astrolabe.',
    summary:
      'UNESCO-listed 13th-century golden-limestone octagonal crown perched solitary upon a hilltop in southern Italy.',
    significance:
      'Medieval Europe’s purest surviving monument of Hermetic, Islamic, and Fibonacci sacred geometry.',
    facts: [
      { label: 'Built', value: 'c. 1240 (Frederick II)' },
      { label: 'Geometry', value: 'Octagon + 8 Octagonal Towers' },
      { label: 'Defense', value: 'Zero moat or drawbridge' },
    ],
    placeQuery: 'Castel del Monte Andria Italy',
    camera3D: { altitude: 540, range: 650, tilt: 58, heading: 40 },
    defaultZoom2D: 17,
  },
  {
    id: 'occult-sansevero-naples',
    circuitId: 'occult-sanctuaries',
    stopNumber: 21,
    degreeTitle: 'Sanctum 21 · The Alchemical Prince’s Crypt',
    name: 'Cappella Sansevero — Raimondo di Sangro’s Crypt',
    shortName: 'Sansevero Chapel',
    region: 'Historic Naples',
    country: 'Italy',
    lat: 40.8492,
    lng: 14.2548,
    category: 'occult',
    correspondences: ['Veiled Christ Marble', 'Anatomical Machines', 'Grand Master Prince'],
    wtfHook:
      'Built by an 18th-century alchemist-prince and Grand Master of Neapolitan Freemasonry, this chapel houses both an impossibly translucent marble veil—rumored to be alchemically petrified cloth—and two eerie metallized human circulatory systems in its crypt.',
    esotericTransmission:
      'Inside historic Naples stands the initiatic jewel-box of **Prince Raimondo di Sangro** (1710–1771)—inventor, Rosicrucian, Hermetic alchemist, and Grand Master of the Neapolitan Masonic Lodges. Surrounding his family chapel stand ten Virtues culminating in Giuseppe Sanmartino’s breathtaking **Veiled Christ** (1753), carved so gossamer-thin that generations whispered the Prince used an alchemical marbleizing liquid to calcify real silk. Beneath the floor in the subterranean vault wait the **Anatomical Machines**—two 18th-century human skeletons encased in an intact, impossibly intricate web of metallized arteries and veins.',
    summary:
      'Baroque marble sanctuary in Naples’ old quarter housing the Veiled Christ, labyrinthine black-and-white floor symbolism, and subterranean alchemical vault.',
    significance:
      'An intact 18th-century Rosicrucian and Masonic temple of marble illusion and alchemical legend.',
    facts: [
      { label: 'Patron', value: 'Prince Raimondo di Sangro' },
      { label: 'Masterwork', value: 'Veiled Christ (1753)' },
      { label: 'Crypt', value: '2 Anatomical Machines' },
    ],
    placeQuery: 'Museo Cappella Sansevero Naples Italy',
    camera3D: { altitude: 45, range: 520, tilt: 60, heading: 25 },
    defaultZoom2D: 18,
  },
  {
    id: 'occult-damanhur-temples',
    circuitId: 'occult-sanctuaries',
    stopNumber: 22,
    degreeTitle: 'Sanctum 22 · The Secret Subterranean Cathedral',
    name: 'Temples of Humankind — Damanhur Underground',
    shortName: 'Damanhur Temples',
    region: 'Valchiusella, Piedmont Alps',
    country: 'Italy',
    lat: 45.4175,
    lng: 7.7469,
    category: 'occult',
    correspondences: ['16 Years Secret Dig', '8,500 m³ Hand-Carved', 'Synchronic Lines'],
    wtfHook:
      'Guided by a 1978 visionary dream of a falling star, a spiritual community secretly hand-dug an 11-story subterranean psychedelic cathedral of stained glass, gold leaf, and mirrors deep inside an Alpine mountain for sixteen years without authorities knowing.',
    esotericTransmission:
      'Carved entirely by hand with pickaxes and buckets starting in August 1978 inside an ancient **mylonite** mountain vein in Piedmont—believed by founder Oberto Airaudi (*Falco*) to sit at the intersection of four planetary **Synchronic Lines**—the **Temples of Humankind** span 8,500 cubic meters across nine breathtaking subterranean halls (Water, Earth, Mirrors, Spheres, and the Labyrinth). Kept completely secret until 1992, its stained-glass domes, alchemical murals, and gold-leaf acoustic chambers have been hailed as the "Eighth Wonder of the Modern World."',
    summary:
      'An astonishing hand-excavated underground temple complex tucked deep inside the foothills of the Italian Alps near Turin.',
    significance:
      'A living modern manifestation of subterranean initiatic temple building tuned to planetary synchronic lines.',
    facts: [
      { label: 'Begun', value: 'August 1978 (16 yrs secret)' },
      { label: 'Volume', value: '8,500 m³ hand-dug rock' },
      { label: 'Depth', value: '72 m into Alpine mylonite' },
    ],
    placeQuery: 'Temples of Humankind Damanhur Vidracco Italy',
    camera3D: { altitude: 520, range: 1200, tilt: 58, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-varanasi-kashi',
    circuitId: 'occult-sanctuaries',
    stopNumber: 23,
    degreeTitle: 'Sanctum 23 · The City of Unextinguished Fire',
    name: 'Varanasi (Kashi) — Manikarnika & Cosmic Axis',
    shortName: 'Varanasi / Kashi',
    region: 'Uttar Pradesh, Ganges Crescent',
    country: 'India',
    lat: 25.3109,
    lng: 83.0107,
    category: 'occult',
    correspondences: ['3,000-Yr Eternal Pyre', '56-Shrine Mandala', 'Shiva’s Trident'],
    wtfHook:
      'Revered as a city perched upon Shiva’s trident outside ordinary space-time—where sacred cremation fires along Manikarnika Ghat have burned uninterrupted for thousands of years along a northward-flowing crescent of the Ganges.',
    esotericTransmission:
      'In Tantric and Shaivite sacred geography, **Kashi** ("City of Light") is not merely a physical town on the Ganges: it is a **living cosmic mandala** mapped to the subtle chakras of the human body, encircled by concentric pilgrimage rings of fifty-six guardian Ganesha shrines and solar temples aligned to solstice azimuths. Here the sacred Ganges curves anomalously **northward** (*Uttarvahini*) back toward its Himalayan source—a geomantic reversal cherished for three millennia as the supreme threshold of *Moksha* (liberation from the wheel of rebirth).',
    summary:
      'Eighty-eight stepped stone riverfront *ghats* sweeping along the western crescent of the Ganges, anchored by Kashi Vishwanath and Manikarnika Ghat.',
    significance:
      'Humanity’s oldest unbroken Tantric and Shaivite sacred-city mandala.',
    facts: [
      { label: 'River Anomaly', value: 'Northward-flowing Ganges' },
      { label: 'Ghats', value: '88 riverfront stairways' },
      { label: 'Mandala', value: '56 concentric guardian shrines' },
    ],
    placeQuery: 'Manikarnika Ghat Dashashwamedh Varanasi India',
    camera3D: { altitude: 90, range: 1450, tilt: 58, heading: 290 },
    defaultZoom2D: 15,
  },
  {
    id: 'occult-sedona-vortexes',
    circuitId: 'occult-sanctuaries',
    stopNumber: 24,
    degreeTitle: 'Sanctum 24 · The Red-Rock Electromagnetic Vortexes',
    name: 'Sedona — Cathedral Rock & Four Vortexes',
    shortName: 'Sedona Vortexes',
    region: 'Oak Creek Canyon, Arizona',
    country: 'United States',
    lat: 34.8206,
    lng: -111.7924,
    category: 'occult',
    correspondences: ['4 Spiraling Vortexes', 'Iron-Quartz Sandstone', 'Twisted Junipers'],
    wtfHook:
      'Towering iron-oxide and quartz sandstone monoliths where juniper trunks physically twist into tight corkscrew spirals—long revered by Yavapai-Apache keepers and modern mystics as four distinct electromagnetic earth vortexes.',
    esotericTransmission:
      'Just north of the 33rd-parallel Arizona corridor rises the crimson cathedral of **Sedona**, where iron-rich Schnebly Hill sandstone layered with crystalline quartz creates dramatic localized geomagnetic gradients. Four primary focal points—**Cathedral Rock** (receptive/magnetic), **Bell Rock** (masculine/electric), **Airport Mesa**, and **Boynton Canyon**—exhibit twisted corkscrew juniper trunks visually tracing spiraling telluric currents, turning the red-rock amphitheater into a global pilgrimage nexus for contemplative initiation and nocturnal sky-watching.',
    summary:
      'Sculpted crimson sandstone spires rising dramatically above Oak Creek and Boynton Canyon in northern Arizona.',
    significance:
      'Completes the American Southwest esoteric triangle alongside Pasadena’s Parsons enclave and Mount Shasta.',
    facts: [
      { label: 'Primary Vortexes', value: 'Cathedral, Bell, Mesa, Boynton' },
      { label: 'Geology', value: 'Iron-oxide + quartz beds' },
      { label: 'Botanical Sign', value: 'Corkscrew-twisted junipers' },
    ],
    placeQuery: 'Cathedral Rock Trail Sedona Arizona',
    camera3D: { altitude: 1320, range: 2100, tilt: 60, heading: 45 },
    defaultZoom2D: 15,
  },
];

export const BONUS_OCCULT_ARCS: CircuitArc[] = [
  {
    id: 'occult-arc-grail-alchemical-chain',
    label: 'Avalon ↔ Oak Island ↔ Grail & Alchemical Chain',
    color: '#b388ffcc',
    strokeColor2D: '#b388ff',
    width: 2.3,
    geodesic: true,
    path: [
      { lat: 44.5133, lng: -64.2947 }, // Oak Island
      { lat: 51.1444, lng: -2.7073 }, // Glastonbury Chalice Well
      { lat: 48.853, lng: 2.3499 }, // Notre-Dame Alchemy
      { lat: 42.8756, lng: 1.8325 }, // Montsegur
      { lat: 41.5933, lng: 1.8377 }, // Montserrat
      { lat: 45.4175, lng: 7.7469 }, // Damanhur
      { lat: 40.8492, lng: 14.2548 }, // Sansevero Chapel
      { lat: 41.0848, lng: 16.2709 }, // Castel del Monte
      { lat: 25.3109, lng: 83.0107 }, // Varanasi
    ],
  },
  {
    id: 'occult-arc-southwest-vortex',
    label: 'Shasta ↔ Pasadena ↔ Sedona Occult Triangle',
    color: '#e07a5fcc',
    strokeColor2D: '#e07a5f',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 41.4092, lng: -122.1949 }, // Mount Shasta
      { lat: 34.1478, lng: -118.1445 }, // Pasadena Parsons
      { lat: 34.8206, lng: -111.7924 }, // Sedona Vortexes
      { lat: 41.4092, lng: -122.1949 }, // Close triangle
    ],
  },
];
