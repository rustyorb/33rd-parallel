import { AtlasSite, CircuitArc } from '../types/atlas';

/**
 * Wave 3 Global Expansion — Part 1:
 * +14 UAP & Crash Retrieval cases (→ 47 total)
 * +12 Sovereign Triad nodes (→ 36 total)
 * +14 Ley Lines & Great Circle nexuses (→ 46 total)
 * Plus new intercontinental geodesic arcs.
 */

export const WAVE3_UAP_SITES: AtlasSite[] = [
  {
    id: 'uap-kingman-1953',
    circuitId: 'uap-files',
    stopNumber: 34,
    degreeTitle: 'Case 34 · The 1953 Teardrop Hull',
    name: 'Kingman, Arizona — 1953 Desert Craft Retrieval',
    shortName: 'Kingman 1953',
    region: 'Mohave County, Arizona',
    country: 'United States',
    lat: 35.1894,
    lng: -114.053,
    category: 'uap',
    correspondences: ['May 21, 1953', 'Arthur Stancil Testimony', '30-Foot Metallic Craft'],
    wtfHook:
      'Engineer Arthur Stancil signed a notarized affidavit testifying he was bused in blacked-out windows to the desert near Kingman in May 1953 to measure impact momentum on an intact 30-foot brushed-aluminum disc—and glimpsed a 4-foot metallic-suited occupant inside a tent.',
    esotericTransmission:
      'In May 1953, following Operation Upshot-Knothole atomic detonations at the Nevada Test Site just northwest, thermodynamic engineer **Arthur Stancil** (alias Fritz Werner) recounted being flown from Dayton, Ohio to Phoenix and driven in a blacked-out military bus into the desert northeast of **Kingman**. Under floodlights sat an undamaged 30-foot silvery teardrop-disc embedded twenty inches in desert sand with an open oval hatch displaying seamless curved interior consoles—connecting the Nevada atomic proving range directly into the Southwest retrieval triangle.',
    summary:
      'Arid Mohave desert plateau flanked by the Hualapai and Cerbat Mountains between Phoenix, Las Vegas, and Area 51.',
    significance:
      'Bridges the Nevada atomic test range and Arizona’s 1950s crash-retrieval witness dossiers.',
    facts: [
      { label: 'Date', value: 'May 21, 1953' },
      { label: 'Craft Span', value: '9 m (30 ft) silver disc' },
      { label: 'Witness', value: 'Arthur Stancil (Affidavit)' },
    ],
    placeQuery: 'Kingman Arizona',
    camera3D: { altitude: 1050, range: 7500, tilt: 52, heading: 45 },
    defaultZoom2D: 12,
  },
  {
    id: 'uap-socorro-lonnie-zamora',
    circuitId: 'uap-files',
    stopNumber: 35,
    degreeTitle: 'Case 35 · The Red-Insignia Egg Craft',
    name: 'Socorro, New Mexico — Officer Lonnie Zamora Landing',
    shortName: 'Socorro 1964',
    region: 'Rio Grande Valley, New Mexico',
    country: 'United States',
    lat: 34.0584,
    lng: -106.8914,
    category: 'uap',
    correspondences: ['April 24, 1964', 'Red Arrow Insignia', '2 White-Coverall Figures'],
    wtfHook:
      'Pursuing a speeding car just outside Socorro, police officer Lonnie Zamora heard a roaring blue flame and rounded an arroyo—spotting a gleaming white egg-shaped craft on four legs bearing a crimson geometric insignia beside two small figures in white coveralls.',
    esotericTransmission:
      'Right beside Trinity Site and Magdalena Ridge sits the arroyo south of **Socorro**, home to Project Blue Book’s single most unassailable physical-trace landing. On April 24, 1964, Patrolman **Lonnie Zamora** watched a shiny aluminum-white ovoid standing on girder-like struts while two small figures in white suits stood beside it; startled by his cruiser, they climbed inside, ignited a deafening blue-orange exhaust cone that scorched creosote bushes, and rose silently away. FBI agents, Air Force Major Hector Quintanilla, and astronomer **J. Allen Hynek** arrived within hours to document four deep rectangular landing-pad depressions and fused glass-like sand.',
    summary:
      'Desert arroyo south of historic Socorro, New Mexico, where official FBI and Project Blue Book investigators recorded physical landing indentations.',
    significance:
      'Considered by astronomer J. Allen Hynek the gold-standard multi-agency physical-trace UAP landing case.',
    facts: [
      { label: 'Date', value: 'April 24, 1964' },
      { label: 'Physical Evidence', value: '4 pad impressions + scorched brush' },
      { label: 'Investigator', value: 'FBI & Dr. J. Allen Hynek' },
    ],
    placeQuery: 'Socorro New Mexico',
    camera3D: { altitude: 1420, range: 3500, tilt: 54, heading: 190 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-cash-landrum-1980',
    circuitId: 'uap-files',
    stopNumber: 36,
    degreeTitle: 'Case 36 · The Diamond & 23 Chinooks',
    name: 'Huffman / Dayton, Texas — Cash-Landrum Encounter',
    shortName: 'Cash-Landrum 1980',
    region: 'East Texas Piney Woods',
    country: 'United States',
    lat: 30.0569,
    lng: -95.0861,
    category: 'uap',
    correspondences: ['Dec 29, 1980', '23 Twin-Rotor Helicopters', 'Ionizing Heat Exposure'],
    wtfHook:
      'Two Texas women and a seven-year-old boy stopped their car before a blazing diamond-shaped metallic craft hovering low over a dark pine road—immediately surrounded by a formation of 23 unmarked military Chinook helicopters.',
    esotericTransmission:
      'On the cold night of December 29, 1980—the exact same week as England’s Rendlesham Forest incident—Betty Cash, Vickie Landrum, and young Colby Landrum encountered a colossal, fiercely radiant diamond-shaped craft spitting intermittent downward jets of flame just above FM 1485. Stepping out to see it, Betty felt blistering radiant heat soften her car dashboard before twenty-three dark dual-rotor helicopters swept in to shepherd the struggling object away. All three witnesses suffered acute medical radiation-like burns and blistering documented by physicians.',
    summary:
      'Pine-lined rural highway corridor northeast of Houston near Huffman and Dayton, site of the heavily documented 1980 medical-trace encounter.',
    significance:
      'Raises profound questions regarding joint military tracking, exotic propulsion, and biological radiation effects.',
    facts: [
      { label: 'Date', value: 'December 29, 1980' },
      { label: 'Escort', value: '23 Chinook helicopters' },
      { label: 'Documentation', value: 'Clinical hospital records' },
    ],
    placeQuery: 'Huffman Texas FM 1485',
    camera3D: { altitude: 45, range: 4500, tilt: 52, heading: 30 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-hudson-valley-boomerang',
    circuitId: 'uap-files',
    stopNumber: 37,
    degreeTitle: 'Case 37 · The City-Sized Boomerang Wave',
    name: 'Hudson Valley — 1983–86 Silent Boomerangs',
    shortName: 'Hudson Valley Wave',
    region: 'Putnam & Westchester, New York',
    country: 'United States',
    lat: 41.4326,
    lng: -73.7949,
    category: 'uap',
    correspondences: ['7,000+ Eyewitnesses', 'Indian Point Nuclear', 'Silent V-Wing Span'],
    wtfHook:
      'Over 7,000 New Yorkers—including police dispatchers and nuclear-plant guards at Indian Point—watched football-field-wide silent black V-shaped craft ringed with brilliant colored lights hover motionless above highways and reservoirs.',
    esotericTransmission:
      'Between 1983 and 1986, the Hudson River corridor experienced one of the densest multi-year UAP waves in American history, meticulously cataloged by astronomer Dr. J. Allen Hynek and Philip Imbrogno in *Night Siege*. On July 24, 1984, security officers at the **Indian Point Nuclear Power Plant** watched a massive triangular structure hover silently 300 feet directly above Reactor Unit 3 while plant communication lines temporarily glitched—echoing the persistent global affinity between silent geometric craft, nuclear facilities, and ancient magnetic river valleys.',
    summary:
      'Rolling forested hills, reservoirs, and river bluffs north of New York City spanning Carmel, Brewster, and the Hudson River corridor.',
    significance:
      'Links thousands of civilian, police, and nuclear-security testimonies across a four-year East Coast flap.',
    facts: [
      { label: 'Reports', value: '7,000+ independent witnesses' },
      { label: 'Span', value: 'Estimated 100 – 300 m V-wing' },
      { label: 'Key Site', value: 'Indian Point Nuclear (1984)' },
    ],
    placeQuery: 'Carmel New York Hudson Valley',
    camera3D: { altitude: 220, range: 8500, tilt: 50, heading: 210 },
    defaultZoom2D: 12,
  },
  {
    id: 'uap-pascagoula-1973',
    circuitId: 'uap-files',
    stopNumber: 38,
    degreeTitle: 'Case 38 · The Hidden Police-Room Tape',
    name: 'Pascagoula River — Hickson & Parker Craft',
    shortName: 'Pascagoula 1973',
    region: 'Jackson County, Mississippi',
    country: 'United States',
    lat: 30.3658,
    lng: -88.5561,
    category: 'uap',
    correspondences: ['Oct 11, 1973', 'Secret Sheriff Recording', '3 Floating Entities'],
    wtfHook:
      'Two shaken shipyard workers burst into the sheriff’s station reporting a glowing blue oval craft and wrinkled elephant-skinned beings—and when deputies secretly left a tape recorder running while leaving them alone, their raw whispered terror convinced every investigator on site.',
    esotericTransmission:
      'Fishing off an abandoned pier along the **Pascagoula River** on October 11, 1973, Charles Hickson (42) and Calvin Parker (19) heard a zipping hum and watched a football-shaped craft glowing electric blue descend just above the water. Three hovering five-foot beings with pale wrinkled skin and pincer-like hands glided out and drew both men aboard for a brief floating examination via a hovering optical eye. Leaving the men alone in an interrogation room with a concealed microphone, Sheriff Fred Diamond expected them to laugh—instead, the secret tape captured Hickson praying aloud in genuine trembling shock.',
    summary:
      'Gulf Coast riverfront piers along the Pascagoula River near the historic Ingalls shipbuilding docks.',
    significance:
      'One of the most emotionally corroborated close-encounter cases of the 1973 nationwide UAP wave.',
    facts: [
      { label: 'Date', value: 'October 11, 1973' },
      { label: 'Evidence', value: 'Secret interrogation tape' },
      { label: 'Investigator', value: 'Dr. Hynek & Dr. Harder' },
    ],
    placeQuery: 'Pascagoula Riverfront Mississippi',
    camera3D: { altitude: 25, range: 2600, tilt: 52, heading: 330 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-kelly-hopkinsville-1955',
    circuitId: 'uap-files',
    stopNumber: 39,
    degreeTitle: 'Case 39 · The Silver-Eyed Farmhouse Siege',
    name: 'Kelly–Hopkinsville — 1955 Farmhouse Encounter',
    shortName: 'Hopkinsville 1955',
    region: 'Christian County, Kentucky',
    country: 'United States',
    lat: 36.9356,
    lng: -87.4936,
    category: 'uap',
    correspondences: ['Aug 21, 1955', '11 Family Witnesses', 'Luminous 3-Foot Beings'],
    wtfHook:
      'Eleven terrified members of a Kentucky farm family fled to police headquarters at midnight after spending four hours peering at glowing, large-eared, three-foot metallic-skinned beings floating softly around their roof and windows.',
    esotericTransmission:
      'On the evening of August 21, 1955, after Billy Ray Taylor witnessed a bright silvery disc descend into a wooded gully behind the Sutton farmhouse near Kelly, Kentucky, seven adults and four children found themselves surrounded for hours by glowing three-and-a-half-foot creatures with huge luminous yellow eyes, oversized pointed ears, and long slender arms. When shotgun blasts struck them, witnesses heard a metallic ringing like hitting a galvanized bucket—yet the creatures merely floated backward gently unharmed, returning again to peer curiously through the darkened windows.',
    summary:
      'Quiet rural farmland north of Hopkinsville, Kentucky, site of one of the most iconic multi-witness entity encounters in American folklore.',
    significance:
      'Birthed the enduring archetype of the close-range nocturnal entity visitation across multiple independent family witnesses.',
    facts: [
      { label: 'Date', value: 'August 21–22, 1955' },
      { label: 'Witnesses', value: '11 adults & children' },
      { label: 'Response', value: 'State Police & Military Police' },
    ],
    placeQuery: 'Kelly Hopkinsville Kentucky',
    camera3D: { altitude: 190, range: 4500, tilt: 50, heading: 15 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-minot-afb-1968',
    circuitId: 'uap-files',
    stopNumber: 40,
    degreeTitle: 'Case 40 · The B-52 Scope Photographs',
    name: 'Minot AFB — 1968 B-52 Radar & Missile Base Event',
    shortName: 'Minot AFB 1968',
    region: 'Ward County, North Dakota',
    country: 'United States',
    lat: 48.4156,
    lng: -101.358,
    category: 'uap',
    correspondences: ['Oct 24, 1968', '14 Radar-Scope Photos', 'Silo Outer Alarm'],
    wtfHook:
      'A Strategic Air Command B-52 bomber crew photographed an enormous glowing object pacing their wing at 3,000 mph on cockpit radar—before flying directly over a massive illuminated crescent resting near a Minuteman nuclear silo whose outer security alarm had just tripped.',
    esotericTransmission:
      'In the predawn darkness of October 24, 1968, fourteen Minuteman missile maintenance personnel on the ground around **Minot Air Force Base** simultaneously watched a blazing fiery-orange object maneuver near Oscar-7 launch facility, where inner and outer intrusion alarms suddenly triggered. Overhead, a returning B-52H nuclear bomber crew was vectored to inspect: their UHF radios cut out the instant a colossal echo leaped three miles in a single radar sweep—captured across **fourteen official Air Force radar-scope photographs** before the crew visually overflew a luminous 200-foot crescent glowing on the prairie below.',
    summary:
      'Northern prairie Strategic Air Command B-52 and Minuteman ICBM stronghold housing one of the best-documented radar-visual nuclear-base encounters.',
    significance:
      'Pairs with Malmstrom AFB to establish the northern Great Plains nuclear-corridor UAP pattern.',
    facts: [
      { label: 'Date', value: 'October 24, 1968' },
      { label: 'Evidence', value: '14 B-52 radar-scope photos' },
      { label: 'Ground Teams', value: '14 missile-wing personnel' },
    ],
    placeQuery: 'Minot Air Force Base North Dakota',
    camera3D: { altitude: 520, range: 4500, tilt: 52, heading: 35 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-jal-1628-alaska',
    circuitId: 'uap-files',
    stopNumber: 41,
    degreeTitle: 'Case 41 · The Twice-Carrier-Sized Craft',
    name: 'Alaska — Japan Air Lines Flight 1628',
    shortName: 'JAL 1628 Alaska',
    region: 'Fort Yukon / Fairbanks Airspace',
    country: 'United States (Alaska)',
    lat: 66.5647,
    lng: -145.2739,
    category: 'uap',
    correspondences: ['Nov 17, 1986', 'FAA & NORAD Radar', 'Walnut-Shaped Mothership'],
    wtfHook:
      'Veteran 747 Captain Kenju Terauchi and his cockpit crew were paced for 50 minutes across Arctic Alaska by two glowing escort craft and a gigantic walnut-shaped mothership twice the size of an aircraft carrier—confirmed simultaneously on FAA and NORAD military radar.',
    esotericTransmission:
      'Cruising at 35,000 feet over eastern Alaska on November 17, 1986, **Japan Air Lines Cargo Flight 1628** suddenly found two rectangular arrays of pulsing amber-green thrusters leaping directly in front of the Boeing 747 nose so bright their glow warmed Captain Terauchi’s face. Minutes later, an immense ringed walnut-shaped structure—confirmed by both Anchorage FAA radar and Elmendorf Air Force Base military radar—shadowed the jumbo jet through a full 360-degree evasive turn across 400 miles. FAA Division Chief **John Callahan** later went public with thirty minutes of radar printouts and audio tapes.',
    summary:
      'Sub-Arctic Yukon River basin airspace northeast of Fairbanks where JAL 1628 logged its fifty-minute multi-radar aerial pursuit.',
    significance:
      'Provides rare sworn FAA executive testimony paired with civilian cockpit, FAA, and NORAD radar confirmation.',
    facts: [
      { label: 'Date', value: 'November 17, 1986' },
      { label: 'Duration', value: '50 min · 640 km track' },
      { label: 'Official Witness', value: 'FAA Chief John Callahan' },
    ],
    placeQuery: 'Fort Yukon Alaska',
    camera3D: { altitude: 250, range: 18000, tilt: 45, heading: 180 },
    defaultZoom2D: 10,
  },
  {
    id: 'uap-falcon-lake-1967',
    circuitId: 'uap-files',
    stopNumber: 42,
    degreeTitle: 'Case 42 · The Geometric Grid Burn',
    name: 'Falcon Lake — Stefan Michalak Physical Trace',
    shortName: 'Falcon Lake 1967',
    region: 'Whiteshell Park, Manitoba',
    country: 'Canada',
    lat: 49.7064,
    lng: -95.3247,
    category: 'uap',
    correspondences: ['May 20, 1967', 'Grid-Pattern Chest Burns', 'Radioactive Silver Slag'],
    wtfHook:
      'An amateur Canadian geologist walked up to a landed silvery craft on a granite outcrop, touched its hot seamless hull—and was blasted backward by an exhaust vent that branded a razor-sharp geometric checkerboard burn pattern across his chest.',
    esotericTransmission:
      'Prospecting quartz veins near **Falcon Lake** on May 20, 1967, industrial mechanic **Stefan Michalak** watched two glowing crimson discs descend; one hovered away while the second landed cleanly on flat Precambrian bedrock. Hearing muffled voices inside an open hatch radiating warm sulfur-electric air, Michalak touched the smooth hull—melting his rubberized glove—before the craft rotated and emitted a scalding gas jet through a grid-like vent, igniting his shirt and imprinting a haunting **geometric polka-dot grid of burns** onto his abdomen. RCMP and Canadian military investigators later recovered anomalous radioactive molten silver fragments directly from the rock fissure.',
    summary:
      'Granite shield wilderness and glacial lakes of Whiteshell Provincial Park in southeastern Manitoba.',
    significance:
      'Canada’s premier physical-and-medical-trace UAP case, honored on a 2018 Royal Canadian Mint collector coin.',
    facts: [
      { label: 'Date', value: 'May 20, 1967' },
      { label: 'Physical Evidence', value: 'Grid burns + radioactive slag' },
      { label: 'Investigators', value: 'RCMP & RCAF Teams' },
    ],
    placeQuery: 'Falcon Lake Whiteshell Provincial Park Manitoba',
    camera3D: { altitude: 340, range: 3500, tilt: 52, heading: 20 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-broad-haven-1977',
    circuitId: 'uap-files',
    stopNumber: 43,
    degreeTitle: 'Case 43 · The Welsh Triangle Schoolyard',
    name: 'Broad Haven — 1977 Welsh Triangle Wave',
    shortName: 'Broad Haven 1977',
    region: 'Pembrokeshire, Wales',
    country: 'United Kingdom',
    lat: 51.7828,
    lng: -5.1022,
    category: 'uap',
    correspondences: ['Feb 4, 1977', '14 Separated Sketches', 'Silver-Suited Figure'],
    wtfHook:
      'Fourteen Welsh schoolchildren ran inside shouting they saw a landed silver cigar-craft and a tall silver-suited figure behind their playground—and when the skeptical headmaster separated every child to draw it alone, all fourteen drew the exact same craft.',
    esotericTransmission:
      'During the astonishing 1977 **"Welsh Triangle"** wave across St. Brides Bay, fourteen ten-year-old pupils at **Broad Haven Primary School** watched a forty-foot silvery domed craft resting in a field right beyond the fence alongside a tall figure clad in a shimmering silver suit. Headmaster Ralph Llewellyn immediately separated the children into isolated rooms to draw what they saw—expecting wild contradictions—only to be stunned by fourteen virtually identical technical renderings. Weeks later, local hotelier Rosa Granville witnessed a glowing upside-down saucer and two faceless luminous beings outside nearby Haven Fort Hotel.',
    summary:
      'Sweeping coastal bay and verdant Pembrokeshire headlands on the southwestern edge of Wales, heart of the 1977 sighting cluster.',
    significance:
      'Parallels Zimbabwe’s Ariel School and Australia’s Westall as a landmark separated-drawing schoolyard UAP event.',
    facts: [
      { label: 'Date', value: 'February 4, 1977' },
      { label: 'Witnesses', value: '14 primary pupils' },
      { label: 'Region', value: 'The Welsh Triangle' },
    ],
    placeQuery: 'Broad Haven Pembrokeshire Wales UK',
    camera3D: { altitude: 45, range: 1800, tilt: 54, heading: 290 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-trans-en-provence-1981',
    circuitId: 'uap-files',
    stopNumber: 44,
    degreeTitle: 'Case 44 · The Official Botanical Trace',
    name: 'Trans-en-Provence — 1981 GEPAN Physical Landing',
    shortName: 'Trans-en-Provence',
    region: 'Var, Provence',
    country: 'France',
    lat: 43.5036,
    lng: 6.4864,
    category: 'uap',
    correspondences: ['Jan 8, 1981', 'French CNES/GEPAN', '50% Chlorophyll Drop'],
    wtfHook:
      'The French national space agency scientifically verified a 2-meter circular landing ring on a terraced hillside where wild alfalfa suffered an unmistakable, radial 30–50% biochemical chlorophyll drop matching intense pulsed microwave radiation.',
    esotericTransmission:
      'On January 8, 1981, Provençal contractor **Renato Nicolai** watched an eight-foot lead-gray double-saucer whistle down onto his stone garden terrace, hover briefly, and shoot upward over the olive trees. Gendarmes collected soil and wild alfalfa samples the very next morning for France’s official space-agency UAP bureau (**GEPAN / CNES**). Leading biochemist **Dr. Michel Bounias** of INRA conducted blind laboratory spectroscopy revealing an unmistakable radial trauma gradient—chlorophyll and pigment loss decreasing linearly with exact distance from the ring’s center—that remained measurable weeks later.',
    summary:
      'Sun-drenched terraced limestone hillside in southern Provence, site of France’s most rigorously lab-verified UAP physical-trace investigation.',
    significance:
      'Stands as the premier peer-level government biochemical trace analysis of a landed UAP.',
    facts: [
      { label: 'Date', value: 'January 8, 1981' },
      { label: 'Agency', value: 'French CNES / GEPAN' },
      { label: 'Lab Finding', value: 'Radial 50% pigment trauma' },
    ],
    placeQuery: 'Trans en Provence France',
    camera3D: { altitude: 180, range: 1600, tilt: 56, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-petrozavodsk-1977',
    circuitId: 'uap-files',
    stopNumber: 45,
    degreeTitle: 'Case 45 · The Karelian Sky Jellyfish',
    name: 'Petrozavodsk — 1977 Luminous Jellyfish Phenomenon',
    shortName: 'Petrozavodsk 1977',
    region: 'Lake Onega, Karelia',
    country: 'Russia',
    lat: 61.785,
    lng: 34.3469,
    category: 'uap',
    correspondences: ['Sept 20, 1977', 'Soviet Academy Study', 'Circular Window Holes'],
    wtfHook:
      'At 4 AM on September 20, 1977, thousands across northwestern Russia and Finland watched a colossal golden-violet jellyfish hover above Lake Onega, raining shimmering filaments of light—prompting the USSR to launch its secret 13-year Setka-AN UAP research program.',
    esotericTransmission:
      'In the predawn silence of September 20, 1977, an immense radiant "star" drifted over **Petrozavodsk**, unfurling into a glowing crimson-and-gold celestial jellyfish pulsing thin vertical beams of light straight down onto the city and harbor. Eyewitnesses, meteorologists, and port captains across Karelia and Finland logged the spectacle for over twelve minutes—while several upper-story windowpanes were found pierced by razor-clean circular holes with fused edges. The event stunned Soviet leadership into launching **Setka-AN**, an unprecedented classified thirteen-year scientific UAP investigation across the USSR Academy of Sciences and Ministry of Defense.',
    summary:
      'Northern lakeside port on the western shore of Lake Onega in Karelia, epicenter of the historic 1977 Soviet atmospheric anomaly.',
    significance:
      'Catalyzed the largest state-funded UAP research program in Soviet scientific history.',
    facts: [
      { label: 'Date', value: 'September 20, 1977' },
      { label: 'Program Launched', value: 'USSR Setka-AN (13 yrs)' },
      { label: 'Span', value: 'Seen across Russia & Finland' },
    ],
    placeQuery: 'Petrozavodsk Lake Onega Karelia Russia',
    camera3D: { altitude: 65, range: 5500, tilt: 50, heading: 60 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-kaikoura-1978',
    circuitId: 'uap-files',
    stopNumber: 46,
    degreeTitle: 'Case 46 · The Filmed Pacific Orbs',
    name: 'Kaikōura Coast — 1978 TV Crew & Radar Intercept',
    shortName: 'Kaikōura 1978',
    region: 'South Island Coast',
    country: 'New Zealand',
    lat: -42.4008,
    lng: 173.6814,
    category: 'uap',
    correspondences: ['Dec 31, 1978', '16mm Film Footage', 'Wellington ATC Radar'],
    wtfHook:
      'Aboard a cargo plane flying over New Zealand’s dramatic Kaikōura coast on New Year’s Eve 1978, an Australian television news crew captured blazing, shape-shifting orbs on 16mm color film while Wellington air-traffic radar simultaneously locked onto the objects pacing their wing.',
    esotericTransmission:
      'Ten days after commercial freight pilots reported blinding aerial lights pacing them along Cook Strait, reporter Quentin Fogarty and a professional **Channel 0 television camera crew** boarded a Safe Air Argosy cargo plane on December 31, 1978. Minutes past **Kaikōura**, brilliant spherical lights materialized alongside the aircraft, plunging beneath the clouds and matching speed in real time while **Wellington Air Traffic Control** confirmed multiple solid radar targets directly flanking the plane on live recorded radio—yielding some of the clearest broadcast-era color UAP film ever shot from the air.',
    summary:
      'Dramatic snow-peaked coastal peninsula plunging straight into the deep Kaikōura submarine canyon along New Zealand’s South Island.',
    significance:
      'Anchors the South Pacific aviation-radar and 16mm film-corroborated UAP archive.',
    facts: [
      { label: 'Date', value: 'December 30–31, 1978' },
      { label: 'Evidence', value: '16mm color film + ATC radar' },
      { label: 'Crew', value: 'Safe Air Argosy + TV Crew' },
    ],
    placeQuery: 'Kaikoura Peninsula New Zealand',
    camera3D: { altitude: 90, range: 6500, tilt: 54, heading: 300 },
    defaultZoom2D: 12,
  },
  {
    id: 'uap-catalina-uss-omaha-2019',
    circuitId: 'uap-files',
    stopNumber: 47,
    degreeTitle: 'Case 47 · The Pacific Swarm & Submersion',
    name: 'USS Omaha & Catalina Basin — 2019 Transmedium Swarm',
    shortName: 'USS Omaha 2019',
    region: 'Southern California Bight',
    country: 'United States',
    lat: 32.95,
    lng: -118.45,
    category: 'uap',
    correspondences: ['July 15, 2019', '32.95°N Navy Range', 'Pentagon-Confirmed Video'],
    wtfHook:
      'Over several nights right inside the 32.9°N California naval range, up to fourteen luminous spherical objects swarmed U.S. Navy warships on AEGIS radar—before USS Omaha’s infrared camera filmed one hovering above the waves and plunging cleanly underwater leaving zero wreckage.',
    esotericTransmission:
      'Directly off Point Loma and San Clemente Island at `32.95°N`—the very western marine threshold of Parallel 33!—U.S. Navy Littoral Combat Ship **USS Omaha** and nearby destroyers logged multi-night swarms of up to fourteen transponderless spheres cruising at 160 knots inside restricted maritime airspace in July 2019. Leaked Combat Information Center radar displays and **Pentagon-authenticated thermal video** captured a six-foot metallic sphere pacing the warship before dropping smoothly straight into the Pacific Ocean, where a dispatched submarine found nothing on the seabed.',
    summary:
      'Deep submarine escarpment and U.S. Navy Pacific training waters between San Clemente Island and San Diego at 32.95°N.',
    significance:
      'Directly links the 2004 Nimitz Tic-Tac encounter, Pentagon-confirmed transmedium video, and the 33rd parallel ocean gateway.',
    facts: [
      { label: 'Date', value: 'July 14–15, 2019' },
      { label: 'Sensors', value: 'AEGIS Radar + Naval FLIR' },
      { label: 'Exact Lat', value: '32.95°N (Parallel 33)' },
    ],
    placeQuery: 'San Clemente Island California',
    camera3D: { altitude: 0, range: 48000, tilt: 42, heading: 70 },
    defaultZoom2D: 10,
  },
  // Sources: UFO Report, October 1980 (through ICCRA); WTTV Channel 4 news, November 1978; the
  // Greenfield Daily Reporter, 24 November 1978. The farm is not located publicly, so the marker
  // is on the town. Some accounts give 3 November.
  {
    id: 'uap-greenfield-1978',
    circuitId: 'uap-files',
    stopNumber: 48,
    degreeTitle: 'Case 48 · The Woven Circle',
    name: 'Greenfield — 1978 Farm Field Encounter',
    shortName: 'Greenfield 1978',
    region: 'Hancock County, Indiana',
    country: 'United States',
    lat: 39.785,
    lng: -85.7694,
    category: 'uap',
    correspondences: ['November 8, 1978', '44-Foot Circle', 'CUFOS Field Case'],
    wtfHook:
      'Two sisters watched a huge, silent, grey-green craft hang over the field behind their farmhouse. By morning there was a 44-foot circle below where it had been, the weeds woven together and bent over six inches off the ground.',
    esotericTransmission:
      'Around nine in the evening on November 8, 1978, **Cindy Bridges** stepped out for firewood and saw a fiery light coming down toward the bean field. She screamed for her sister, **Cathy Wilfong**, and the dog went wild. They described three sections like a rectangle, its two ends angled at the ground, with two white lights and one red, moving sideways over the barn *as if in slow motion* and making no sound at all. The power had already failed around seven. Their mother, driving over, reported seeing the lights from miles away. The sheriff’s men arrived after it had gone and suggested a helicopter. Then came daylight and the circle: weeds unbroken, matted so tightly that lifting one part lifted the rest, and close by a path of the same kind that **began and ended nowhere**. The Center for UFO Studies sent investigator **Allan Hendry**, and called it one of its two most significant sightings of the year.',
    summary:
      'Farm country in Hancock County, east of Indianapolis. The marker stands on the town; the farm itself was in the north-central part of the county.',
    significance:
      'Two witnesses at close range, a trace on the ground, a CUFOS investigation and television footage of the sisters from the same month, in the middle of the 1978 Indiana wave.',
    facts: [
      { label: 'Date', value: 'November 8, 1978' },
      { label: 'Ground Trace', value: '44 ft circle, woven' },
      { label: 'Investigated By', value: 'CUFOS & MUFON' },
    ],
    placeQuery: 'Greenfield Indiana',
    camera3D: { altitude: 270, range: 6500, tilt: 50, heading: 0 },
    defaultZoom2D: 13,
  },
];

export const WAVE3_UAP_ARCS: CircuitArc[] = [
  {
    id: 'uap-arc-pacific-arctic-bridge',
    label: 'Kaikōura ↔ USS Omaha ↔ Kingman ↔ JAL 1628 Pacific-Arctic Vector',
    color: '#38e8b0cc',
    strokeColor2D: '#38e8b0',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: -42.4008, lng: 173.6814 }, // Kaikoura NZ
      { lat: 32.95, lng: -118.45 }, // USS Omaha
      { lat: 35.1894, lng: -114.053 }, // Kingman 1953
      { lat: 34.0584, lng: -106.8914 }, // Socorro 1964
      { lat: 48.4156, lng: -101.358 }, // Minot AFB
      { lat: 66.5647, lng: -145.2739 }, // JAL 1628 Alaska
    ],
  },
  {
    id: 'uap-arc-atlantic-europe-traces',
    label: 'Gulf → Hudson Valley → Welsh Triangle → Provence → Karelia Trace Spine',
    color: '#58b4d1cc',
    strokeColor2D: '#58b4d1',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 30.0569, lng: -95.0861 }, // Cash-Landrum
      { lat: 30.3658, lng: -88.5561 }, // Pascagoula
      { lat: 36.9356, lng: -87.4936 }, // Hopkinsville
      { lat: 41.4326, lng: -73.7949 }, // Hudson Valley
      { lat: 51.7828, lng: -5.1022 }, // Broad Haven
      { lat: 43.5036, lng: 6.4864 }, // Trans-en-Provence
      { lat: 61.785, lng: 34.3469 }, // Petrozavodsk
    ],
  },
];

export const WAVE3_POWER_TRIAD_SITES: AtlasSite[] = [
  {
    id: 'triad-buckingham-victoria-axis',
    circuitId: 'sovereign-triad',
    stopNumber: 25,
    degreeTitle: 'Node 25 · The Solar Processional Mall',
    name: 'Buckingham Palace & The Mall — Royal Axis',
    shortName: 'Buckingham Axis',
    region: 'Westminster, London',
    country: 'United Kingdom',
    lat: 51.5014,
    lng: -0.1419,
    category: 'power',
    correspondences: ['Golden Winged Victory', 'Crimson Solar Avenue', 'Crown Ceremonial Axis'],
    wtfHook:
      'A crimson-surfaced ceremonial avenue linking Admiralty Arch straight to a gilded Winged Victory monument before the sovereign’s balcony—oriented to catch the golden rise of the equinox-axis approach toward the Square Mile.',
    esotericTransmission:
      'Forming the royal western counterpart to the autonomous City of London Square Mile, **The Mall** sweeps from **Trafalgar Square** through **Admiralty Arch** straight to the gilded **Victoria Memorial** and **Buckingham Palace**. Laid out in Edwardian times as an explicit imperial processional theatre, its crimson tarmac simulates an unbroken royal red carpet binding Crown sovereignty, naval command, and the financial Square Mile along the north bank of the Thames.',
    summary:
      'Grand ceremonial boulevard, gilded marble Victoria Memorial, and royal residence anchoring Westminster’s ceremonial geometry.',
    significance:
      'Completes London’s ceremonial triad linking Crown, Parliament, and the autonomous City.',
    facts: [
      { label: 'Avenue', value: '0.93 km crimson Mall' },
      { label: 'Centerpiece', value: 'Gilded Winged Victory' },
      { label: 'Axis', value: 'Trafalgar ↔ Palace' },
    ],
    placeQuery: 'Buckingham Palace Victoria Memorial London',
    camera3D: { altitude: 35, range: 950, tilt: 58, heading: 60 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-greenwich-prime-meridian',
    circuitId: 'sovereign-triad',
    stopNumber: 26,
    degreeTitle: 'Node 26 · Zero Degrees Planetary Time',
    name: 'Royal Observatory Greenwich — 0°00′00″ Prime Meridian',
    shortName: 'Prime Meridian 0°',
    region: 'Greenwich, London',
    country: 'United Kingdom',
    lat: 51.4769,
    lng: -0.0005,
    category: 'power',
    correspondences: ['0°00′00″ Longitude', 'Planetary Time Origin', '1884 Washington Accord'],
    wtfHook:
      'A thin brass line set into a hilltop London courtyard—chosen at an 1884 Washington conference to slice the entire planet into East and West and govern every clock, satellite, and GPS coordinate on Earth.',
    esotericTransmission:
      'To control the origin of **Time and Longitude** is to command the invisible grid of the planet. Founded by King Charles II in 1675 atop Flamsteed House, the **Royal Observatory Greenwich** was crowned Earth’s **0° Prime Meridian** at the 1884 International Meridian Conference held in Washington, D.C.—literally fusing the London and Washington legs of the Sovereign Triad into the planetary coordinate system every GPS satellite still obeys. Every night, a bright green laser shoots northward out of its dome along 0° longitude.',
    summary:
      'Historic hilltop observatory overlooking the Thames and Canary Wharf, home to the brass Prime Meridian line and red Time Ball.',
    significance:
      'The literal zero-point of modern global cartography, navigation, and Universal Time.',
    facts: [
      { label: 'Longitude', value: '0° 00′ 00″ Prime Line' },
      { label: 'Codified', value: 'Oct 1884 (Washington)' },
      { label: 'Beacon', value: 'Green meridian laser' },
    ],
    placeQuery: 'Royal Observatory Greenwich Prime Meridian London',
    camera3D: { altitude: 55, range: 850, tilt: 58, heading: 350 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-vatican-obelisk-circus',
    circuitId: 'sovereign-triad',
    stopNumber: 27,
    degreeTitle: 'Node 27 · The 331-Ton Solar Gnomon',
    name: 'St. Peter’s Square — Heliopolis Obelisk & Wind Rose',
    shortName: 'Vatican Obelisk',
    region: 'Vatican City',
    country: 'Vatican City',
    lat: 41.9022,
    lng: 12.4573,
    category: 'power',
    correspondences: ['331-Ton Red Granite', 'Solar Sundial Meridian', '1586 Fontana Lift'],
    wtfHook:
      'Quarried in ancient Egypt, hauled to Rome by Caligula, and hoisted to the exact center of St. Peter’s colonnaded sun-wheel in 1586—this 331-ton obelisk casts a live astronomical shadow across inlaid zodiac meridian markers.',
    esotericTransmission:
      'Standing dead-center inside Bernini’s colossal 284-column elliptical embrace—an architectural keyhole framing the basilica dome—the **Vatican Obelisk** is the sole Egyptian obelisk in Rome that has never toppled since antiquity. In 1586, Pope Sixtus V tasked Domenico Fontana, 900 men, and 40 capstans under penalty of death for breaking silence to move the 331-ton Heliopolitan granite needle to its focal point, turning the entire marble pavement into a vast **compass rose and solar sundial** tracking equinoxes and solstices.',
    summary:
      'Bernini’s travertine colonnade embracing the 25.5-meter uninscribed red-granite Egyptian obelisk and inlaid marble meridian line.',
    significance:
      'Anchors the Egyptian obelisk lineage uniting Heliopolis, Rome, London, Paris, and Washington.',
    facts: [
      { label: 'Mass', value: '331 metric tons granite' },
      { label: 'Relocated', value: 'Sept 10, 1586 (Fontana)' },
      { label: 'Pavement', value: 'Inlaid solar zodiac dial' },
    ],
    placeQuery: 'Vatican Obelisk St Peters Square Vatican City',
    camera3D: { altitude: 45, range: 650, tilt: 60, heading: 270 },
    defaultZoom2D: 17,
  },
  {
    id: 'triad-pantheon-rome-oculus',
    circuitId: 'sovereign-triad',
    stopNumber: 28,
    degreeTitle: 'Node 28 · The 43.3-Meter Celestial Sphere',
    name: 'The Pantheon of Rome — Open-Sky Oculus Temple',
    shortName: 'Rome Pantheon',
    region: 'Campus Martius, Rome',
    country: 'Italy',
    lat: 41.8986,
    lng: 12.4769,
    category: 'sacred',
    correspondences: ['43.3 m Perfect Sphere', 'April 21 Solar Portal', 'Unreinforced Concrete'],
    wtfHook:
      'Still the world’s largest unreinforced concrete dome after 1,900 years—engineered around an exact 43.3-meter hidden sphere whose open-sky oculus projects a blazing spotlight directly onto the bronze entrance doorway every April 21, Rome’s mythic birthday.',
    esotericTransmission:
      'Built by Emperor Hadrian around 126 CE to honor all planetary gods (*Pan-Theos*), the **Pantheon** is pure Hermetic cosmology cast in graded volcanic concrete: its internal diameter equals its exact height (`43.3 m`), cradling an invisible celestial sphere beneath a 9-meter open-air **Oculus** ("Eye of Heaven"). Every noon on **April 21**—the anniversary of Rome’s founding—the descending beam of sunlight strikes the grand entrance portal dead-on, bathing the entering sovereign in an unmistakable halo of solar fire.',
    summary:
      'Immaculately preserved Roman rotunda fronted by sixteen monolithic Egyptian granite portico columns and crowned by its sky-open oculus.',
    significance:
      'The classical Roman architectural blueprint echoed directly in Washington’s Capitol, Jefferson Memorial, and London’s neoclassical temples.',
    facts: [
      { label: 'Inner Sphere', value: '43.3 × 43.3 m exact' },
      { label: 'Oculus', value: '8.7 m open sky ring' },
      { label: 'Solar Alignment', value: 'April 21 (Rome Founding)' },
    ],
    placeQuery: 'Pantheon Piazza della Rotonda Rome Italy',
    camera3D: { altitude: 35, range: 520, tilt: 60, heading: 180 },
    defaultZoom2D: 18,
  },
  {
    id: 'triad-federal-reserve-dc',
    circuitId: 'sovereign-triad',
    stopNumber: 29,
    degreeTitle: 'Node 29 · The Marble Temple of Credit',
    name: 'Marriner S. Eccles Building — Federal Reserve HQ',
    shortName: 'Federal Reserve HQ',
    region: 'Constitution Avenue, Washington D.C.',
    country: 'United States',
    lat: 38.8926,
    lng: -77.0459,
    category: 'power',
    correspondences: ['1913 Reserve Act', 'Stripped Classical Temple', 'Constitution Axis'],
    wtfHook:
      'A stark white Georgia-marble neoclassical temple facing the National Mall—headquarters of the central monetary authority conceived in total secrecy on a private Georgia island in 1910.',
    esotericTransmission:
      'Designed by Paul Philippe Cret and dedicated in 1937 along Constitution Avenue directly facing the Lincoln Memorial, the **Eccles Building** houses the Board of Governors of the Federal Reserve System. Its austere stripped-classical white marble facade, bronze eagle seal, and serene interior atrium anchor the American monetary leg of the global central-banking lattice connecting New York’s Liberty Street vaults, London’s Threadneedle Street, and Basel’s Bank for International Settlements.',
    summary:
      'Monumental white Georgia-marble headquarters overlooking the National Mall and Potomac approach in Washington, D.C.',
    significance:
      'Direct financial nexus tying Washington’s sovereign architecture to London and Basel.',
    facts: [
      { label: 'System Founded', value: 'Dec 23, 1913' },
      { label: 'Dedicated', value: 'Oct 20, 1937 (FDR)' },
      { label: 'Material', value: 'White Georgia marble' },
    ],
    placeQuery: 'Marriner S Eccles Federal Reserve Building Washington DC',
    camera3D: { altitude: 35, range: 650, tilt: 58, heading: 10 },
    defaultZoom2D: 17,
  },
  {
    id: 'triad-jekyll-island-1910',
    circuitId: 'sovereign-triad',
    stopNumber: 30,
    degreeTitle: 'Node 30 · The Secret Duck-Hunt Conclave',
    name: 'Jekyll Island Club — 1910 Monetary Birthplace',
    shortName: 'Jekyll Island 1910',
    region: 'Golden Isles, Georgia',
    country: 'United States',
    lat: 31.0593,
    lng: -81.4216,
    category: 'power',
    correspondences: ['Nov 1910 Conclave', 'First-Names Only', 'One-Sixth World Wealth'],
    wtfHook:
      'In November 1910, six Wall Street titans and a U.S. Senator boarded a shuttered private railcar using only first names under cover of a "duck hunting trip"—and inside this mossy Georgia resort drafted the blueprint of the Federal Reserve System.',
    esotericTransmission:
      'Slipping out of New Jersey in Senator Nelson Aldrich’s private railcar with blinds drawn in November 1910, representatives of the Morgan, Rockefeller, Kuhn-Loeb, and Warburg banking houses—together wielding an estimated one-sixth of the planet’s wealth—gathered in strict secrecy inside the turreted **Jekyll Island Club**. Addressing one another solely by first names so even resort servants never learned who was present, the group spent nine days drafting the **Aldrich Plan**, the structural prototype for the 1913 Federal Reserve Act.',
    summary:
      'Historic 1888 Queen Anne turreted resort hotel draped in live oaks and Spanish moss on Georgia’s coastal barrier island.',
    significance:
      'A documented historical turning point where private island seclusion birthed modern American central banking.',
    facts: [
      { label: 'Conclave', value: 'November 22–30, 1910' },
      { label: 'Cover Story', value: 'Private duck hunt' },
      { label: 'Outcome', value: 'Federal Reserve Blueprint' },
    ],
    placeQuery: 'Jekyll Island Club Resort Georgia',
    camera3D: { altitude: 25, range: 800, tilt: 56, heading: 60 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-un-headquarters-nyc',
    circuitId: 'sovereign-triad',
    stopNumber: 31,
    degreeTitle: 'Node 31 · The 6.5-Ton Magnetic Altar',
    name: 'United Nations Plaza — Meditation Room Monolith',
    shortName: 'UN Meditation Monolith',
    region: 'Turtle Bay, Manhattan',
    country: 'International Territory / USA',
    lat: 40.7489,
    lng: -73.968,
    category: 'power',
    correspondences: ['International Territory', '6.5-Ton Iron Monolith', 'Hammarskjöld Vault'],
    wtfHook:
      'Inside the United Nations’ extraterritorial glass monolith sits a dimly lit trapezoidal chamber personally designed by Dag Hammarskjöld—containing zero religious symbols except a stark 6.5-ton rectangular block of solid crystalline iron ore struck by a single vertical shaft of light.',
    esotericTransmission:
      'Occupying eighteen acres of extraterritorial international land gifted along the East River by John D. Rockefeller Jr., the **United Nations Headquarters** conceals one of the 20th century’s most haunting esoteric chambers: **"A Room of Quiet."** Personally designed by mystical Secretary-General **Dag Hammarskjöld**, the windowless trapezoid narrows toward a single **6.5-ton rectangular monolith of Swedish magnetite iron ore** illuminated from above by one piercing shaft of light—described by Hammarskjöld as an altar to the silent, unnamable center of cosmos and earth.',
    summary:
      'Iconic International Style Secretariat slab, General Assembly dome, and extraterritorial plaza overlooking Manhattan’s East River.',
    significance:
      'Links extraterritorial global diplomacy directly to stark modern Hermetic temple symbolism.',
    facts: [
      { label: 'Status', value: 'Extraterritorial Zone' },
      { label: 'Altar', value: '6.5-ton magnetite iron' },
      { label: 'Designer', value: 'Dag Hammarskjöld (1957)' },
    ],
    placeQuery: 'United Nations Headquarters New York',
    camera3D: { altitude: 85, range: 1100, tilt: 60, heading: 300 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-fort-knox-bullion',
    circuitId: 'sovereign-triad',
    stopNumber: 32,
    degreeTitle: 'Node 32 · The Granite Bullion Citadel',
    name: 'Fort Knox — U.S. Bullion Depository',
    shortName: 'Fort Knox Vault',
    region: 'Bullion Boulevard, Kentucky',
    country: 'United States',
    lat: 37.8834,
    lng: -85.9652,
    category: 'power',
    correspondences: ['4,580 Metric Tons Gold', '22-Ton Blast Door', '1936 Granite Fortress'],
    wtfHook:
      'A stark Art Deco granite-and-steel vault built in 1936 behind a 22-ton blast door whose full combination no single living human possesses—reportedly holding 147.3 million troy ounces of sovereign gold bullion.',
    esotericTransmission:
      'Constructed from 16,000 cubic feet of solid granite, 750 tons of reinforcing steel, and a 22-ton blast door opened only when multiple staff members enter separate memorized segments of the combination, the **United States Bullion Depository** is America’s inland counterpart to the Bank of England’s subterranean vaults. During World War II, its subterranean chambers simultaneously guarded the Magna Carta, the Declaration of Independence, the U.S. Constitution, and the Holy Crown of Hungary.',
    summary:
      'Fortified neoclassical granite bullion depository ringed by layered perimeter defenses beside Fort Knox military installation.',
    significance:
      'Represents the inland continental bullion anchor of the Sovereign Triad financial architecture.',
    facts: [
      { label: 'Completed', value: 'December 1936' },
      { label: 'Gold Reserve', value: '~147.3M troy ounces' },
      { label: 'Vault Door', value: '22-ton blast steel' },
    ],
    placeQuery: 'United States Bullion Depository Fort Knox Kentucky',
    camera3D: { altitude: 240, range: 900, tilt: 56, heading: 20 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-davos-congress',
    circuitId: 'sovereign-triad',
    stopNumber: 33,
    degreeTitle: 'Node 33 · The Alpine Conclave Amphitheater',
    name: 'Davos — Alpine Global Conclave Valley',
    shortName: 'Davos Conclave',
    region: 'Graubünden Alps',
    country: 'Switzerland',
    lat: 46.8027,
    lng: 9.836,
    category: 'power',
    correspondences: ['1,560 m Alpine Bowl', 'Thomas Mann Magic Mountain', 'Annual January Summit'],
    wtfHook:
      'Every January, heads of state, central bankers, and corporate chiefs ascend into a single snow-locked 5,100-foot Swiss alpine valley—once famous as Thomas Mann’s "Magic Mountain" sanatorium—sealed beneath fighter-jet no-fly rings.',
    esotericTransmission:
      'Perched high in the Landwasser valley at 1,560 meters elevation, **Davos** first entered European mythic consciousness through Thomas Mann’s *The Magic Mountain*—a high-altitude realm where ordinary time seems suspended above the flatlands below. Since 1971, the valley’s Congress Centre has hosted the annual winter **World Economic Forum**, uniting sovereign leaders, central bankers, and industrial architects inside Switzerland’s neutral alpine fortress alongside Basel and Geneva.',
    summary:
      'Europe’s highest alpine town nestled in a dramatic snow-rimmed Swiss valley, hosting annual global economic and diplomatic summits.',
    significance:
      'Completes Switzerland’s sovereign alpine triad alongside Geneva (UN/CERN) and Basel (BIS).',
    facts: [
      { label: 'Elevation', value: '1,560 m (5,118 ft)' },
      { label: 'Forum Begun', value: '1971 CE' },
      { label: 'Literary Myth', value: 'The Magic Mountain' },
    ],
    placeQuery: 'Davos Congress Centre Switzerland',
    camera3D: { altitude: 1600, range: 2600, tilt: 58, heading: 35 },
    defaultZoom2D: 14,
  },
  {
    id: 'triad-kremlin-red-square',
    circuitId: 'sovereign-triad',
    stopNumber: 34,
    degreeTitle: 'Node 34 · The Ruby-Starred Citadel & Ziggurat',
    name: 'Moscow Kremlin & Red Square — Triangular Fortress',
    shortName: 'Moscow Kremlin',
    region: 'Moskva River, Moscow',
    country: 'Russia',
    lat: 55.752,
    lng: 37.6175,
    category: 'power',
    correspondences: ['Triangular Brick Citadel', '5 Rotating Ruby Stars', 'Stepped Granite Ziggurat'],
    wtfHook:
      'A colossal red-brick triangular citadel crowned by five glowing three-meter ruby-glass pentagrams—facing a stark stepped black-and-crimson granite ziggurat modeled directly on ancient Mesopotamia’s Pergamon Altar.',
    esotericTransmission:
      'Crowning Borovitsky Hill above the curving Moskva River, the **Moscow Kremlin** is an imposing triangular fortress enclosing gilded onion-domed cathedrals and imperial palaces behind twenty towers topped with glowing rotating **ruby-glass five-pointed stars** installed in 1937. Directly against its eastern wall on Red Square sits **Lenin’s Mausoleum**—architect Alexey Shchusev’s unmistakable stepped crimson-porphyry and black-labradorite **ziggurat**, fusing ancient Mesopotamian stepped-temple geometry with modern Eurasian statecraft.',
    summary:
      'UNESCO World Heritage fortified triangular citadel, gilded Cathedral Square, St. Basil’s polychrome domes, and Red Square.',
    significance:
      'The primary northern Eurasian geopolitical counterbalance node on the global sovereign map.',
    facts: [
      { label: 'Plan', value: 'Triangular 2.2 km walls' },
      { label: 'Spires', value: '5 illuminated ruby stars' },
      { label: 'Mausoleum', value: 'Stepped porphyry ziggurat' },
    ],
    placeQuery: 'Moscow Kremlin Red Square Russia',
    camera3D: { altitude: 160, range: 1350, tilt: 58, heading: 310 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-forbidden-city-axis',
    circuitId: 'sovereign-triad',
    stopNumber: 35,
    degreeTitle: 'Node 35 · The Purple Forbidden Meridian',
    name: 'Beijing Forbidden City — Central Cosmic Axis',
    shortName: 'Forbidden City',
    region: 'Central Beijing',
    country: 'China',
    lat: 39.9163,
    lng: 116.3972,
    category: 'power',
    correspondences: ['Purple Star (Polaris)', '9,999.5 Rooms Lore', '7.8 km Imperial Axis'],
    wtfHook:
      'Built as an exact terrestrial reflection of the **Purple Forbidden Enclosure** surrounding the North Star Polaris—anchored on a razor-straight 7.8-kilometer meridian axis guarded by a man-made Geomantic Hill to its north.',
    esotericTransmission:
      'In classical Chinese astronomy, the circumpolar star cluster around Polaris is called **Ziwei**—the *Purple Forbidden Enclosure*, celestial throne of the Sovereign of Heaven. Raising the **Forbidden City (Gugong)** between 1406 and 1420, Ming master geomancers mirrored that exact stellar mandala on Earth inside 980 golden-roofed pavilions ringed by a 52-meter moat and backed north by artificial **Jingshan (Prospect Hill)** piled from moat earth to block cold northern winds and anchor the imperial dragon spine.',
    summary:
      'World’s largest surviving imperial palace complex stretching across 72 hectares along Beijing’s UNESCO-listed Central Meridian Axis.',
    significance:
      'The supreme East Asian realization of celestial-mandate sovereign urban geometry.',
    facts: [
      { label: 'Constructed', value: '1406 – 1420 CE (Ming)' },
      { label: 'Celestial Mirror', value: 'Polaris Purple Enclosure' },
      { label: 'Axis Length', value: '7.8 km straight meridian' },
    ],
    placeQuery: 'Forbidden City Palace Museum Beijing China',
    camera3D: { altitude: 65, range: 1850, tilt: 56, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'triad-canberra-parliament',
    circuitId: 'sovereign-triad',
    stopNumber: 36,
    degreeTitle: 'Node 36 · The Southern Esoteric Capital',
    name: 'Canberra — Parliamentary Triangle & Sacred Axes',
    shortName: 'Canberra Triangle',
    region: 'Australian Capital Territory',
    country: 'Australia',
    lat: -35.3082,
    lng: 149.1244,
    category: 'power',
    correspondences: ['1912 Griffin Plan', 'Land & Water Axes', 'Hexagonal Capitol Hill'],
    wtfHook:
      'A purpose-built 20th-century capital laid out by esoteric Theosophist-influenced architects Walter and Marion Mahony Griffin around an exact equilateral Parliamentary Triangle, concentric circles, and celestial Land-and-Water sightlines.',
    esotericTransmission:
      'Just as Pierre L’Enfant inscribed Washington, D.C. with compass-and-square geometry in 1791, Chicago visionary architects **Walter Burley Griffin** and **Marion Mahony Griffin**—deeply immersed in Anthroposophy, Theosophy, and sacred proportion—designed Australia’s capital **Canberra** in 1912 around a soaring **Land Axis** aligning Mount Ainslie straight through Capital Hill to Mount Bimberi, bisected perpendicularly by a shimmering **Water Axis** across Lake Burley Griffin inside a pure equilateral triangle.',
    summary:
      'Grass-roofed Parliament House crowned by an 81-meter stainless-steel spire anchoring Canberra’s geometric concentric avenues.',
    significance:
      'Extends the Washington-style sacred-geometry capital blueprint directly into the Southern Hemisphere.',
    facts: [
      { label: 'Designed', value: '1912 (W. & M. Griffin)' },
      { label: 'Plan', value: 'Equilateral Triangle + Rings' },
      { label: 'Spire', value: '81 m four-legged pyramid' },
    ],
    placeQuery: 'Parliament House Canberra Australia',
    camera3D: { altitude: 620, range: 2600, tilt: 54, heading: 35 },
    defaultZoom2D: 14,
  },
];

export const WAVE3_POWER_TRIAD_ARCS: CircuitArc[] = [
  {
    id: 'triad-arc-global-meridian-capitals',
    label: 'Greenwich 0° ↔ Rome ↔ Moscow ↔ Beijing ↔ Canberra Sovereign Axis',
    color: '#e8b959cc',
    strokeColor2D: '#e8b959',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 51.4769, lng: -0.0005 }, // Greenwich 0°
      { lat: 41.8986, lng: 12.4769 }, // Rome Pantheon
      { lat: 46.8027, lng: 9.836 }, // Davos
      { lat: 55.752, lng: 37.6175 }, // Moscow Kremlin
      { lat: 39.9163, lng: 116.3972 }, // Beijing Forbidden City
      { lat: -35.3082, lng: 149.1244 }, // Canberra
    ],
  },
  {
    id: 'triad-arc-us-monetary-spine',
    label: 'UN Plaza ↔ Fed D.C. ↔ Fort Knox ↔ Jekyll Island Monetary Spine',
    color: '#ef5350cc',
    strokeColor2D: '#ef5350',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 40.7489, lng: -73.968 }, // UN Plaza NYC
      { lat: 38.8926, lng: -77.0459 }, // Federal Reserve DC
      { lat: 37.8834, lng: -85.9652 }, // Fort Knox
      { lat: 31.0593, lng: -81.4216 }, // Jekyll Island
    ],
  },
];

export const WAVE3_LEY_LINE_SITES: AtlasSite[] = [
  {
    id: 'ley-machu-picchu',
    circuitId: 'ley-grid',
    stopNumber: 33,
    degreeTitle: 'Nexus 33 · The Hitching Post of the Sun',
    name: 'Machu Picchu — Intihuatana Cloud Citadel',
    shortName: 'Machu Picchu',
    region: 'Urubamba Gorge, Cusco',
    country: 'Peru',
    lat: -13.1631,
    lng: -72.545,
    category: 'ley',
    correspondences: ['Giza–Nazca Great Circle', 'Intihuatana Stone', '2,430 m Granite Saddle'],
    wtfHook:
      'Perched on a dizzying cloud-wrapped granite ridge right on the Giza–Nazca Great Circle, its carved Intihuatana monolith casts zero shadow at noon on both equinoxes—literally "tethering the Sun" to the mountain.',
    esotericTransmission:
      'Cradled within a dramatic 270-degree horseshoe bend of the sacred **Urubamba (Vilcanota)** river—earthly mirror of the Milky Way (*Mayu*)—**Machu Picchu** sits directly along the 360-degree Giza–Easter Island Great Circle. At its highest terraced acropolis rises the sculpted granite **Intihuatana** ("Hitching Post of the Sun"), whose four corners lock onto the cardinal directions and eliminate all shadow at solar equinox noon, while sixty percent of the citadel’s master engineering hides underground in deep layered drainage foundations immune to Andean quakes.',
    summary:
      'Iconic 15th-century Andean granite citadel floating above emerald cloud-forest cliffs between Huayna Picchu and Machu Picchu peaks.',
    significance:
      'Anchors the Sacred Valley segment of the planetary Giza–Nazca Great Circle.',
    facts: [
      { label: 'Elevation', value: '2,430 m (7,972 ft)' },
      { label: 'Solar Stone', value: 'Intihuatana Equinox Pillar' },
      { label: 'Alignment', value: 'Giza–Nazca Great Circle' },
    ],
    placeQuery: 'Machu Picchu Citadel Peru',
    camera3D: { altitude: 2450, range: 1100, tilt: 62, heading: 340 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-derinkuyu-underground',
    circuitId: 'ley-grid',
    stopNumber: 34,
    degreeTitle: 'Nexus 34 · The 18-Level Subterranean Metropolis',
    name: 'Derinkuyu — 20,000-Person Underground City',
    shortName: 'Derinkuyu City',
    region: 'Cappadocia, Nevşehir',
    country: 'Turkey',
    lat: 38.3736,
    lng: 34.7351,
    category: 'ley',
    correspondences: ['85 m Deep · 18 Tiers', 'Rolling Millstone Doors', '15,000 Air Shafts'],
    wtfHook:
      'Carved 280 feet straight down through volcanic tuff into eighteen interconnected underground stories—complete with ventilation chimneys, stables, temples, wine presses, and 1,000-pound rolling stone blast doors designed to shelter 20,000 people from surface cataclysms.',
    esotericTransmission:
      'Discovered accidentally in 1963 when a homeowner knocked down a basement wall and found a vanished room leading to a labyrinth, **Derinkuyu** is the deepest of over thirty-six subterranean cities honeycombing **Cappadocia**—linked by an eight-kilometer tunnel straight to neighboring Kaymaklı. Its colossal rolling stone doors could only be sealed from the inside, prompting esoteric researchers to compare Derinkuyu to the ancient Zoroastrian *Vendidad* chronicle of **Yima’s Var**—a great subterranean sanctuary hollowed out to preserve humanity and livestock through a great planetary winter.',
    summary:
      'Astonishing multi-level rock-cut underground metropolis descending 85 meters beneath the volcanic plateau of central Anatolia.',
    significance:
      'Earth’s premier intact ancient subterranean refuge, connecting Anatolian megaliths like Göbekli Tepe to deep-earth sanctuary lore.',
    facts: [
      { label: 'Depth', value: '85 m (18 subterranean levels)' },
      { label: 'Capacity', value: '~20,000 inhabitants' },
      { label: 'Security', value: '500 kg rolling stone doors' },
    ],
    placeQuery: 'Derinkuyu Underground City Cappadocia Turkey',
    camera3D: { altitude: 1360, range: 1200, tilt: 54, heading: 25 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-karahan-tepe',
    circuitId: 'ley-grid',
    stopNumber: 35,
    degreeTitle: 'Nexus 35 · The Older Twin of Göbekli Tepe',
    name: 'Karahan Tepe — 250 Bedrock-Carved T-Pillars',
    shortName: 'Karahan Tepe',
    region: 'Tek Tek Mountains, Şanlıurfa',
    country: 'Turkey',
    lat: 37.0956,
    lng: 39.3022,
    category: 'ley',
    correspondences: ['11,400+ Years Old', '250+ T-Shaped Pillars', 'Solstice Rock Head'],
    wtfHook:
      'Possibly even OLDER than Göbekli Tepe: over 250 mysterious T-shaped limestone pillars and a dramatic sunken chamber carved straight out of living bedrock featuring a sculpted human head watching the Winter Solstice sun beam through a stone channel.',
    esotericTransmission:
      'Barely thirty-five kilometers east of Göbekli Tepe across the arid limestone ridges of **Taş Tepeler** ("Stone Hills"), excavations at **Karahan Tepe** have uncovered an astonishing 11,400-year-old sister sanctuary carved directly into solid limestone bedrock. Inside its deep circular Chamber AB, eleven sculpted rock columns surround a haunting three-dimensional human head emerging from the living rock wall—positioned so the **Winter Solstice sunrise** pierces a carved window to illuminate the face before the entire complex was deliberately buried beneath tons of earth.',
    summary:
      'Active Pre-Pottery Neolithic megalithic excavation site showcasing bedrock-hewn ritual chambers, serpent reliefs, and hundreds of T-shaped obelisks.',
    significance:
      'Proves Göbekli Tepe was not an isolated fluke, but part of an entire 11,500-year-old Upper Mesopotamian megalithic civilization.',
    facts: [
      { label: 'Age', value: '~9400 BCE (11,400 yrs)' },
      { label: 'Pillars', value: '250+ T-shaped monoliths' },
      { label: 'Alignment', value: 'Winter Solstice Head Beam' },
    ],
    placeQuery: 'Karahan Tepe Sanliurfa Turkey',
    camera3D: { altitude: 720, range: 1100, tilt: 56, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-avebury-silbury-hill',
    circuitId: 'ley-grid',
    stopNumber: 36,
    degreeTitle: 'Nexus 36 · Europe’s Giant Chalk Pyramid',
    name: 'Silbury Hill — 40-Meter Artificial Chalk Mound',
    shortName: 'Silbury Hill',
    region: 'Wiltshire, Avebury Complex',
    country: 'United Kingdom',
    lat: 51.4156,
    lng: -1.8572,
    category: 'ley',
    correspondences: ['2400 BCE Chalk Cone', 'Zero Burials Found', '18 Million Work Hours'],
    wtfHook:
      'Standing 130 feet tall—comparable in height to Giza’s third pyramid—Europe’s largest prehistoric artificial mound contains NO tomb, NO bones, and NO treasure, despite taking an estimated 18 million hours to build in concentric chalk spirals.',
    esotericTransmission:
      'Rising smoothly out of the lush Wiltshire valley directly between **Avebury’s Great Circle** and **West Kennet Long Barrow**, **Silbury Hill** (c. 2400 BCE) defies conventional tomb explanations: three centuries of tunnels dug right to its exact geometric heart found zero burials—only meticulously layered rings of turf, gravel, and dazzling white chalk encircled by a water-filled ceremonial moat that once reflected the white cone like a shining silver mirror along the St. Michael–Mary dragon currents.',
    summary:
      'Iconic 40-meter stepped prehistoric artificial chalk mound rising symmetrically beside the River Kennet in Wiltshire.',
    significance:
      'Anchors the heart of Britain’s Avebury–Stonehenge sacred geomantic triangle.',
    facts: [
      { label: 'Height', value: '39.3 m (129 ft)' },
      { label: 'Built', value: 'c. 2400 BCE (Chalk)' },
      { label: 'Burials', value: 'None ever discovered' },
    ],
    placeQuery: 'Silbury Hill Avebury Wiltshire UK',
    camera3D: { altitude: 175, range: 650, tilt: 58, heading: 15 },
    defaultZoom2D: 17,
  },
  {
    id: 'ley-ring-of-brodgar',
    circuitId: 'ley-grid',
    stopNumber: 37,
    degreeTitle: 'Nexus 37 · The Northern Megalithic Cathedral',
    name: 'Ring of Brodgar & Ness of Brodgar — Orkney',
    shortName: 'Ring of Brodgar',
    region: 'Mainland, Orkney Islands',
    country: 'Scotland',
    lat: 59.002,
    lng: -3.2294,
    category: 'ley',
    correspondences: ['104 m True Circle', '59°N Sub-Arctic Ring', 'Painted Stone Temple'],
    wtfHook:
      'At 59°N on a narrow strip of land between two shimmering lochs stands a 104-meter stone circle of 60 megaliths—beside the newly unearthed Ness of Brodgar, a massive 5,000-year-old walled temple complex with painted walls older than Stonehenge.',
    esotericTransmission:
      'Long thought to be a remote fringe of prehistoric Europe, **Orkney** is now emerging as the veritable intellectual capital of Neolithic Britain. On the thin isthmus separating salt Loch Stenness from fresh Loch Harray stands the monumental **Ring of Brodgar** (a razor-true 104-meter circle ringed by a rock-cut ditch) right beside the **Ness of Brodgar**—a sprawling 3200 BCE cathedral of finely dressed flagstones painted in red, yellow, and orange pigments, aligned directly to the nearby chambered solstice dome of **Maeshowe**.',
    summary:
      'UNESCO World Heritage Neolithic heartland featuring towering dagger-like sandstone monoliths framed between twin Orkney lochs.',
    significance:
      'Anchors the northernmost 59°N apex of the British Isles megalithic grid.',
    facts: [
      { label: 'Circle Span', value: '104 m (60 original stones)' },
      { label: 'Built', value: 'c. 2500 – 3200 BCE' },
      { label: 'Latitude', value: '59.00°N Orkney' },
    ],
    placeQuery: 'Ring of Brodgar Orkney Scotland',
    camera3D: { altitude: 25, range: 700, tilt: 54, heading: 30 },
    defaultZoom2D: 17,
  },
  {
    id: 'ley-karahunj-armenia',
    circuitId: 'ley-grid',
    stopNumber: 38,
    degreeTitle: 'Nexus 38 · The Singing Star Stones',
    name: 'Karahunj (Zorats Karer) — Armenian Observatory',
    shortName: 'Karahunj Stones',
    region: 'Syunik Highlands',
    country: 'Armenia',
    lat: 39.5517,
    lng: 46.0289,
    category: 'ley',
    correspondences: ['223 Basalt Monoliths', '80+ Sighting Holes', 'Cygnus & Solstice'],
    wtfHook:
      'Over 220 towering basalt standing stones on a windy Armenian plateau—more than eighty of which are cleanly bored through the top with smooth 5-centimeter viewing tubes aimed straight at key solstice and stellar horizons.',
    esotericTransmission:
      'Known locally as **Karahunj** (*"Speaking Stones"* because mountain winds whistle hauntingly through their bore-holes), this 1,770-meter-high megalithic complex in southern Armenia features 223 vertical basalt slabs arranged in an egg-shaped oval with curving celestial arms. Armenian astrophysicist **Prof. Paris Herouni** measured over eighty precision-drilled viewing apertures bored straight through the hard volcanic stone—aligning with solstices, equinoxes, and the bright star **Deneb** in the constellation Cygnus thousands of years ago.',
    summary:
      'Wind-swept highland basalt stone array featuring scores of pierced megalithic sighting stones overlooking Armenia’s Zangezur mountains.',
    significance:
      'Bridges Anatolia’s Göbekli Tepe and Mount Ararat directly into the Caucasian astronomical stone tradition.',
    facts: [
      { label: 'Monoliths', value: '223 vertical basalt stones' },
      { label: 'Sighting Tubes', value: '80+ bored 5 cm holes' },
      { label: 'Elevation', value: '1,770 m highland' },
    ],
    placeQuery: 'Zorats Karer Karahunj Sisian Armenia',
    camera3D: { altitude: 1780, range: 900, tilt: 56, heading: 35 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-arkaime-urals',
    circuitId: 'ley-grid',
    stopNumber: 39,
    degreeTitle: 'Nexus 39 · The Solar Mandala of the Urals',
    name: 'Arkaim — Concentric Steppe Observatory City',
    shortName: 'Arkaim Mandala',
    region: 'Chelyabinsk Steppe, Southern Urals',
    country: 'Russia',
    lat: 52.6494,
    lng: 59.5711,
    category: 'ley',
    correspondences: ['170 m Concentric Rings', '4 Swastika-Spiral Gates', '18 Celestial Alignments'],
    wtfHook:
      'Discovered from aerial spy photos in 1987 just before a dam would have drowned it: a razor-geometric 4,000-year-old circular Bronze Age fortress city built in two concentric rings and four spiral gateways encoding 18 solar and lunar horizon events.',
    esotericTransmission:
      'Hidden on the remote southern Ural steppe at the exact same latitude as Stonehenge (`52.6°N`), **Arkaim** (c. 2000 BCE) was engineered all at once from a single unified geometric blueprint: two concentric circular ramparts divided into wedge-shaped timber dwellings with copper-smelting furnaces inside every home, surrounding a central square cosmic plaza pierced by four cardinal gateways. Archaeoastronomer K.K. Bystrushkin documented eighteen distinct solar and lunar horizon sightlines woven into its rings, earning Arkaim fame across Eurasia as the mythic Indo-Iranian **Mandala City**.',
    summary:
      'Concentric Bronze Age archaeological reserve and sacred steppe hills nestled in the southern Ural watershed.',
    significance:
      'Reveals an ultra-planned circular astronomical civilization flourishing across the Eurasian steppe contemporaneous with Stonehenge.',
    facts: [
      { label: 'Diameter', value: '170 m concentric rings' },
      { label: 'Built', value: 'c. 2050 – 1900 BCE' },
      { label: 'Alignments', value: '18 solar/lunar sightlines' },
    ],
    placeQuery: 'Arkaim Archaeological Reserve Chelyabinsk Russia',
    camera3D: { altitude: 340, range: 1400, tilt: 52, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-plain-of-jars',
    circuitId: 'ley-grid',
    stopNumber: 40,
    degreeTitle: 'Nexus 40 · The 2,100 Giant Chalices',
    name: 'Plain of Jars — Megalithic Stone Vessels',
    shortName: 'Plain of Jars',
    region: 'Xiangkhouang Plateau',
    country: 'Laos',
    lat: 19.4314,
    lng: 103.1525,
    category: 'ley',
    correspondences: ['2,100+ Stone Jars', 'Up to 14-Ton Vessels', 'King Khun Cheung Myth'],
    wtfHook:
      'Over 2,100 colossal hollow sandstone, granite, and conglomerate jars weighing up to 14 tons each—quarried miles away and scattered across ninety misty highland ridges in Laos, with local legends attributing them to an ancient race of giants.',
    esotericTransmission:
      'Clustered across ninety elevated limestone-and-granite ridges at 1,100 meters altitude, the **Plain of Jars** remains one of Southeast Asia’s deepest prehistoric enigmas. Carved from solid rock up to three meters tall and weighing up to fourteen metric tons—some fitted with heavy stone lids carved with mysterious circular bosses and human figures—the vessels were hauled kilometers across hills from distant quarries. Lao oral keepers remember them as the celebratory chalices of **King Khun Cheung’s giant warriors**, while archaeo-researchers note their commanding visual sightlines linking mountain passes across Indochina.',
    summary:
      'UNESCO-listed misty plateau dotted with hundreds of monumental tubular stone jars surrounding the central limestone cavern of Site 1.',
    significance:
      'Links Indochina’s prehistoric megalithic highland tradition directly between Angkor Wat and Hanoi’s dragon delta.',
    facts: [
      { label: 'Vessel Count', value: '2,100+ carved jars' },
      { label: 'Heaviest Jar', value: '14 metric tons' },
      { label: 'Sites', value: '90+ ridge clusters' },
    ],
    placeQuery: 'Plain of Jars Site 1 Phonsavan Laos',
    camera3D: { altitude: 1120, range: 1350, tilt: 56, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'ley-borobudur-mandala',
    circuitId: 'ley-grid',
    stopNumber: 41,
    degreeTitle: 'Nexus 41 · The 3D Tantric Stone Mandala',
    name: 'Borobudur — 72 Bell-Stupa Cosmic Mountain',
    shortName: 'Borobudur',
    region: 'Kedu Plain, Central Java',
    country: 'Indonesia',
    lat: -7.6079,
    lng: 110.2038,
    category: 'ley',
    correspondences: ['2 Million Andesite Blocks', '72 Perforated Stupas', 'Zero Mortar Interlock'],
    wtfHook:
      'Earth’s largest Buddhist monument: two million interlocking volcanic stone blocks stacked without a drop of mortar into a colossal 3D Tantric mandala—crowned by 72 lattice-stone bell stupas concealing hidden meditating Buddhas.',
    esotericTransmission:
      'Engineered in the 9th century CE atop a hill flanked by smoking Mount Merapi and Mount Sumbing, **Borobudur** is a walkable three-dimensional diagram of awakening (*Vajradhatu Mandala*). Pilgrims spiral clockwise up six square lower galleries symbolizing the world of form before emerging onto three concentric circular upper terraces where **72 perforated bell-shaped stupas** surround a single sealed central stupa representing pure non-dual Emptiness (*Shunyata*). Precisely aligned along a razor-straight ceremonial line with Mendut and Pawon temples, Borobudur was swallowed by volcanic ash and jungle for centuries until its 1814 rediscovery.',
    summary:
      'UNESCO World Heritage nine-tiered volcanic andesite pyramid mandala overlooking misty Central Javanese palm valleys and smoking volcanoes.',
    significance:
      'The supreme Southeast Asian architectural mandala bridging Gunung Padang and Angkor Wat.',
    facts: [
      { label: 'Blocks', value: '~2 million mortarless' },
      { label: 'Upper Stupas', value: '72 bell stupas + 1 apex' },
      { label: 'Built', value: 'c. 800 CE (Shailendra)' },
    ],
    placeQuery: 'Borobudur Temple Magelang Central Java Indonesia',
    camera3D: { altitude: 280, range: 750, tilt: 58, heading: 35 },
    defaultZoom2D: 17,
  },
  {
    id: 'ley-great-zimbabwe',
    circuitId: 'ley-grid',
    stopNumber: 42,
    degreeTitle: 'Nexus 42 · The Mortarless 31°E Granite Tower',
    name: 'Great Zimbabwe — Conical Tower & Great Enclosure',
    shortName: 'Great Zimbabwe',
    region: 'Masvingo Province',
    country: 'Zimbabwe',
    lat: -20.2674,
    lng: 30.9338,
    category: 'ley',
    correspondences: ['30.93°E Giza Meridian', '11 m Dry-Stone Walls', 'Soapstone Birds'],
    wtfHook:
      'Sweeping 36-foot-high curved granite walls stacked entirely without mortar—enclosing an enigmatic solid 33-foot Conical Tower aligned with celestial Venus and standing right on the 31°E meridian linking Adam’s Calendar straight north to Giza.',
    esotericTransmission:
      'Standing virtually along the exact **31°E African Meridian** linking South Africa’s Adam’s Calendar straight northward to the Great Pyramid of Giza, **Great Zimbabwe** (*Dzimba dza Mabwe*—"Houses of Stone") showcases over a million hand-split granite blocks curved organically around natural boulder formations without a gram of mortar. Inside the massive **Great Enclosure**, a double chevron frieze catches solstice rays above the solid ten-meter **Conical Tower**—while eight carved soapstone **Zimbabwe Birds** embodied ancestral messengers bridging earth and sky.',
    summary:
      'UNESCO World Heritage granite-walled medieval African metropolis comprising the Hill Complex, Valley Ruins, and sweeping Great Enclosure.',
    significance:
      'Anchors the exact midpoint of the Great 31°E African Meridian between Mpumalanga and Egypt.',
    facts: [
      { label: 'Meridian', value: '30.93°E (Giza Axis)' },
      { label: 'Wall Height', value: '11 m mortarless granite' },
      { label: 'Enigma', value: '10 m solid Conical Tower' },
    ],
    placeQuery: 'Great Zimbabwe National Monument Masvingo',
    camera3D: { altitude: 1120, range: 1200, tilt: 56, heading: 45 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-lalibela-rock-churches',
    circuitId: 'ley-grid',
    stopNumber: 43,
    degreeTitle: 'Nexus 43 · The Eleven Sunken Monoliths',
    name: 'Lalibela — Bete Giyorgis Monolithic Cross Church',
    shortName: 'Lalibela Churches',
    region: 'Amhara Highlands',
    country: 'Ethiopia',
    lat: 12.0319,
    lng: 39.0411,
    category: 'ley',
    correspondences: ['Carved Top-Down', 'Templar Angel Lore', '11 Monolithic Sanctuaries'],
    wtfHook:
      'Eleven complete multi-story stone churches—including a razor-exact cruciform cathedral—carved straight DOWNWARD out of a single solid sheet of red volcanic scoria bedrock, which Ethiopian legend says angels helped double in height every single night.',
    esotericTransmission:
      'At 2,500 meters altitude in the Ethiopian highlands, King Gebre Mesqel Lalibela created a symbolic **"New Jerusalem"** around 1200 CE by excavating eleven complete churches downward out of living volcanic rock—culminating in **Bete Giyorgis (Church of St. George)**, a flawless fifteen-meter-deep Greek-cross monolith sitting inside its own sunken bedrock trench. Unbroken Ethiopian oral chronicles state that artisans worked by day while **luminous angelic builders**—some esoteric historians suggest exiled Knights Templar master masons!—doubled their stone-carving progress each night.',
    summary:
      'UNESCO World Heritage pilgrimage town famous for eleven interconnected subterranean monolithic rock-hewn churches and trenches.',
    significance:
      'One of Earth’s boldest feats of subtractive sacred architecture along the East African Rift corridor.',
    facts: [
      { label: 'Monoliths', value: '11 carved top-down' },
      { label: 'Bete Giyorgis', value: '15 m deep solid cross' },
      { label: 'Elevation', value: '2,500 m highlands' },
    ],
    placeQuery: 'Church of Saint George Bete Giyorgis Lalibela Ethiopia',
    camera3D: { altitude: 2510, range: 600, tilt: 58, heading: 40 },
    defaultZoom2D: 17,
  },
  {
    id: 'ley-axum-ark-sanctuary',
    circuitId: 'ley-grid',
    stopNumber: 44,
    degreeTitle: 'Nexus 44 · Guardian of the Ark of the Covenant',
    name: 'Axum — 500-Ton Obelisks & Chapel of the Tablet',
    shortName: 'Axum & The Ark',
    region: 'Tigray Highlands',
    country: 'Ethiopia',
    lat: 14.1297,
    lng: 38.72,
    category: 'ley',
    correspondences: ['520-Ton Fallen Stele', 'Ark of the Covenant', 'Single Guardian Monk'],
    wtfHook:
      'Towering 100-foot carved granite skyscraper-obelisks weighing up to 520 tons—standing steps from a fiercely guarded small chapel where a single lifetime-bound monk watches over what the Ethiopian Orthodox Church solemnly affirms is the literal Ark of the Covenant.',
    esotericTransmission:
      'In the ancient royal capital of **Axum**, master builders quarried the **Great Stele**—a breathtaking 33-meter, **520-ton single slab of solid granite** carved with thirteen false architectural stories, rivaling Baalbek and Aswan among the heaviest monoliths ever moved by human hands. Directly beside the stelae field sits the fenced **Chapel of the Tablet** within St. Mary of Zion, where the *Kebra Nagast* recounts Menelik I (son of King Solomon and the Queen of Sheba) brought the **Ark of the Covenant** from Jerusalem—guarded continuously by one anointed virgin monk who never leaves the precinct until death.',
    summary:
      'Ancient Ethiopian sacred city showcasing giant carved granite stelae, subterranean royal tombs, and the Sanctuary of St. Mary of Zion.',
    significance:
      'Connects Jerusalem’s Solomonic lore, Elephantine Island, and Lalibela into an unbroken Red Sea–Nile sacred axis.',
    facts: [
      { label: 'Great Stele', value: '33 m · ~520 metric tons' },
      { label: 'Relic', value: 'Ark of the Covenant Chapel' },
      { label: 'Chronicle', value: 'Kebra Nagast Lineage' },
    ],
    placeQuery: 'Northern Stelae Park Church of Our Lady Mary of Zion Axum Ethiopia',
    camera3D: { altitude: 2150, range: 950, tilt: 58, heading: 15 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-chaco-canyon',
    circuitId: 'ley-grid',
    stopNumber: 45,
    degreeTitle: 'Nexus 45 · The Great North Meridian Road',
    name: 'Chaco Canyon — Pueblo Bonito & Fajada Butte',
    shortName: 'Chaco Canyon',
    region: 'San Juan Basin, New Mexico',
    country: 'United States',
    lat: 36.0606,
    lng: -107.9617,
    category: 'ley',
    correspondences: ['Exact Cardinal Axis', 'Sun Dagger Spiral', '65 km Straight Road'],
    wtfHook:
      'A colossal D-shaped 600-room sandstone palace aligned with razor precision to True North and the 18.6-year lunar standstill—connected by a baffling 30-foot-wide engineered road shooting dead-straight north over cliffs and canyons for 40 miles.',
    esotericTransmission:
      'Between 850 and 1150 CE, Ancestral Puebloan astronomer-architects transformed arid **Chaco Canyon** into a continental cosmic clockwork. **Pueblo Bonito** splits cleanly along a True North–South bisecting wall while its companion **Casa Rinconada** Great Kiva locks onto solstice rays; high atop **Fajada Butte**, three leaning stone slabs slice sunlight into a razor-sharp **Sun Dagger** piercing a carved spiral at exact solstices, equinoxes, and lunar standstills. Most astonishing of all, the **Great North Road** strikes out dead-straight along the **107.95°W meridian** regardless of terrain—stair-stepping up vertical cliffs simply to preserve celestial alignment.',
    summary:
      'UNESCO World Heritage high-desert canyon housing monumental multi-story masonry Great Houses, subterranean Great Kivas, and ancient engineered roads.',
    significance:
      'North America’s supreme prehistoric meridian-and-lunar astronomical grid center.',
    facts: [
      { label: 'Great House', value: '600+ rooms (4 stories)' },
      { label: 'Meridian Road', value: '65 km dead-straight North' },
      { label: 'Alignment', value: 'Solar + 18.6-yr Lunar' },
    ],
    placeQuery: 'Pueblo Bonito Chaco Culture National Historical Park New Mexico',
    camera3D: { altitude: 1920, range: 1400, tilt: 54, heading: 0 },
    defaultZoom2D: 16,
  },
  {
    id: 'ley-richat-eye-of-sahara',
    circuitId: 'ley-grid',
    stopNumber: 46,
    degreeTitle: 'Nexus 46 · The 40-Kilometer Bullseye of Atlantis',
    name: 'Richat Structure — The Eye of the Sahara',
    shortName: 'Eye of the Sahara',
    region: 'Ouadane, Adrar Plateau',
    country: 'Mauritania',
    lat: 21.124,
    lng: -11.402,
    category: 'ley',
    correspondences: ['40 km Concentric Rings', 'Plato’s Concentric Measure', 'Orbital Landmark'],
    wtfHook:
      'A staggering 25-mile-wide bullseye of concentric circular rings staring straight up at astronauts from the Mauritanian desert—whose exact nested diameters and ancient dried riverbeds leading to the Atlantic mirror Plato’s description of Atlantis.',
    esotericTransmission:
      'Invisible to desert nomads walking across its floor until Gemini astronauts gasped at it from orbit in 1965, the **Richat Structure** spans forty kilometers in eerie concentric bands of quartz, rhyolite, and salt flats. Independent researchers comparing Plato’s *Critias* measurements note uncanny correspondences: a central concentric island-ring layout (~23.5 km inner rings), mountains shielding the north, ancient Paleolithic river channels (*Tamanrasset River*) once draining straight west into the Atlantic during the Green Sahara epoch, and rich Neolithic stone artifacts scattered across its ridges.',
    summary:
      'Colossal 40-kilometer concentric geological bullseye visible effortlessly from orbital altitude in the western Sahara.',
    significance:
      'Earth’s most visually striking orbital concentric landmark and premier focus of West African Atlantis inquiry.',
    facts: [
      { label: 'Diameter', value: '40 km (25 miles)' },
      { label: 'Spotted', value: '1965 (Gemini IV Orbit)' },
      { label: 'Inquiry', value: 'Plato’s Concentric Rings' },
    ],
    placeQuery: 'Richat Structure Eye of the Sahara Mauritania',
    camera3D: { altitude: 450, range: 85000, tilt: 38, heading: 0 },
    defaultZoom2D: 10,
  },
];

export const WAVE3_LEY_LINE_ARCS: CircuitArc[] = [
  {
    id: 'ley-arc-east-african-rift-ark',
    label: 'Adam’s Calendar → Great Zimbabwe → Lalibela → Axum → Giza 31°–39°E Spine',
    color: '#e8b959cc',
    strokeColor2D: '#e8b959',
    width: 2.3,
    geodesic: true,
    path: [
      { lat: -25.6061, lng: 30.6542 }, // Adam's Calendar
      { lat: -20.2674, lng: 30.9338 }, // Great Zimbabwe
      { lat: 12.0319, lng: 39.0411 }, // Lalibela
      { lat: 14.1297, lng: 38.72 }, // Axum
      { lat: 29.9792, lng: 31.1342 }, // Giza
    ],
  },
  {
    id: 'ley-arc-eurasian-steppe-mandala',
    label: 'Orkney → Silbury → Derinkuyu → Karahan Tepe → Karahunj → Arkaim → Borobudur',
    color: '#b388ffcc',
    strokeColor2D: '#b388ff',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 59.002, lng: -3.2294 }, // Ring of Brodgar
      { lat: 51.4156, lng: -1.8572 }, // Silbury Hill
      { lat: 38.3736, lng: 34.7351 }, // Derinkuyu
      { lat: 37.0956, lng: 39.3022 }, // Karahan Tepe
      { lat: 39.5517, lng: 46.0289 }, // Karahunj
      { lat: 52.6494, lng: 59.5711 }, // Arkaim
      { lat: 19.4314, lng: 103.1525 }, // Plain of Jars
      { lat: -7.6079, lng: 110.2038 }, // Borobudur
    ],
  },
  {
    id: 'ley-arc-atlantic-sahara-chaco',
    label: 'Chaco Meridian ↔ Bermuda ↔ Eye of the Sahara Transatlantic Arc',
    color: '#38e8b0cc',
    strokeColor2D: '#38e8b0',
    width: 2.1,
    geodesic: true,
    path: [
      { lat: 36.0606, lng: -107.9617 }, // Chaco Canyon
      { lat: 25.5007, lng: -80.4444 }, // Coral Castle
      { lat: 32.3078, lng: -64.7505 }, // Bermuda
      { lat: 21.124, lng: -11.402 }, // Richat Eye of Sahara
    ],
  },
];
