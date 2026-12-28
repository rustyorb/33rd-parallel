import { AtlasSite, CircuitArc } from '../types/atlas';

// ============================================================================
// CIRCUIT 2: UAP, CRASH RETRIEVALS & HIGH-STRANGENESS HOTSPOTS (20 CASES)
// ============================================================================

export const UAP_SITES: AtlasSite[] = [
  {
    id: 'uap-roswell-foster',
    circuitId: 'uap-files',
    stopNumber: 1,
    degreeTitle: 'Case 01 · The 1947 Disc Recovery',
    name: 'Roswell — Foster Ranch Debris Field',
    shortName: 'Roswell Debris',
    region: 'Corona / Lincoln County, New Mexico',
    country: 'United States',
    lat: 33.9472,
    lng: -105.3133,
    category: 'uap',
    correspondences: ['509th Atomic Wing', 'Memory Foil', 'July 1947'],
    wtfHook:
      'Rancher Mac Brazel rode out after a July 1947 thunderstorm and found a 3/4-mile gouge littered with weightless metallic foil that sprang flat after being crumpled—prompting the world’s only nuclear bomber wing to announce a captured "flying disc."',
    esotericTransmission:
      'Every retrieval lineage in the Western hemisphere traces back to this high-desert pasture 75 miles northwest of Roswell. Intelligence officer **Major Jesse Marcel** personally examined weightless structural beams embossed with delicate violet geometric symbols and indestructible memory-foil before Eighth Air Force headquarters redirected the public announcement overnight. Follow the glowing vectors radiating across our globe from this pasture: witness and insider accounts trace the recovered craft through Roswell Army Air Field to Fort Worth and **Wright Field (Hangar 18)**—while radiating high-level intelligence vectors link this desert nexus directly to **Washington D.C., London, and the Vatican**.',
    summary:
      'High-altitude rangeland near Corona, New Mexico where extraordinary structural debris was recovered across a wide pastoral basin in July 1947.',
    significance:
      'The foundational crash-retrieval point of the modern era, situated along the 33rd parallel nuclear corridor.',
    facts: [
      { label: 'Date', value: 'July 2–8, 1947' },
      { label: 'Unit', value: '509th Bomb Group' },
      { label: 'Material', value: 'Memory foil & glyphs' },
    ],
    placeQuery: 'Roswell New Mexico',
    camera3D: { altitude: 1650, range: 6000, tilt: 54, heading: 30 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-area-51',
    circuitId: 'uap-files',
    stopNumber: 2,
    degreeTitle: 'Case 02 · Dreamland & Papoose S-4',
    name: 'Area 51 — Groom Lake & Papoose Basin',
    shortName: 'Area 51 / S-4',
    region: 'Nevada Test & Training Range',
    country: 'United States',
    lat: 37.235,
    lng: -115.8111,
    category: 'uap',
    correspondences: ['Groom Dry Lake', 'Skunk Works', 'Element 115 Lore'],
    wtfHook:
      'A dry alkali lakebed hidden inside the most restricted airspace on Earth, officially denied by the US government for 58 years while testing black-triangle stealth craft—and rumored to house subterranean hangars at Papoose Lake.',
    esotericTransmission:
      'Zoom straight down onto Groom Lake’s gleaming salt-flat runways—some stretching over 12,000 feet—carved beside the Nevada nuclear proving grounds. Kept strictly off public maps for 58 years while testing exotic high-altitude vehicles, Groom Lake became the global citadel of non-human propulsion research in 1989 when physicist **Bob Lazar** described nine disc-shaped craft housed inside camouflaged hangar doors built directly into the mountain beside neighboring **Papoose Lake (Site S-4)**, operating through gravity-wave amplifiers and stable **Element 115**. Follow the glowing lines radiating eastward from Dreamland straight toward **The Pentagon, Washington D.C., London, and Vatican City**.',
    summary:
      'Highly classified desert proving facility inside the Nevada Test and Training Range, ringed by motion sensors, restricted R-4808N airspace, and neighboring Papoose Lake.',
    significance:
      'The western apex of the American aerospace reverse-engineering and non-human craft study network.',
    facts: [
      { label: 'Declassified', value: 'August 2013 (CIA)' },
      { label: 'Airspace', value: 'R-4808N "The Box"' },
      { label: 'Neighbor Site', value: 'Papoose Lake (S-4)' },
    ],
    placeQuery: 'Groom Lake Area 51 Nevada',
    camera3D: { altitude: 1360, range: 6500, tilt: 55, heading: 340 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-wright-patterson',
    circuitId: 'uap-files',
    stopNumber: 3,
    degreeTitle: 'Case 03 · Hangar 18 & Foreign Technology',
    name: 'Wright-Patterson AFB — Hangar 18 & NASIC',
    shortName: 'Wright-Pat / H-18',
    region: 'Dayton, Ohio',
    country: 'United States',
    lat: 39.8231,
    lng: -84.0483,
    category: 'uap',
    correspondences: ['Project Blue Book', 'Hangar 18', 'NASIC Vaults'],
    wtfHook:
      'Home to Project Sign, Project Grudge, Project Blue Book, and the National Air & Space Intelligence Center—where Barry Goldwater was famously denied access to the "Blue Room" vault.',
    esotericTransmission:
      'Follow the glowing retrieval vector northeast from Roswell and Aztec straight to Dayton, Ohio. Since 1947, Wright-Patterson’s Foreign Technology Division (now **NASIC**) has served as the primary U.S. repository for exotic aerospace hardware and recovered craft materials. It was here that Senator **Barry Goldwater** requested access to the classified "Blue Room" from General Curtis LeMay—receiving an emphatic refusal that Goldwater recalled for the rest of his life. From 1952 to 1969, Project Blue Book cataloged 12,618 encounters in these offices while insider testimony describes deep subterranean vaults beneath **Building 18**.',
    summary:
      'Massive USAF research, logistics, and intelligence complex housing the National Museum of the U.S. Air Force and the National Air and Space Intelligence Center.',
    significance:
      'The institutional heart of official American UFO investigation and foreign aerospace exploitation for nearly eight decades.',
    facts: [
      { label: 'Blue Book', value: '12,618 cases (1952–69)' },
      { label: 'Key Agency', value: 'NASIC / FTD' },
      { label: 'Lore Site', value: 'Building 18 / Blue Room' },
    ],
    placeQuery: 'Wright-Patterson Air Force Base Ohio',
    camera3D: { altitude: 250, range: 3200, tilt: 56, heading: 45 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-aztec-1948',
    circuitId: 'uap-files',
    stopNumber: 4,
    degreeTitle: 'Case 04 · The 99-Foot Hart Canyon Disc',
    name: 'Aztec 1948 Crash — Hart Canyon Mesa',
    shortName: 'Aztec 1948',
    region: 'San Juan County, New Mexico',
    country: 'United States',
    lat: 36.8839,
    lng: -107.8825,
    category: 'uap',
    correspondences: ['99.9-ft Disc', 'FBI Memo 1950', 'Four Corners'],
    wtfHook:
      'Twelve miles northeast of Aztec, a remote sandstone mesa hosted the March 1948 recovery of a nearly intact 99-foot metallic disc—complete with a concentric ring cabin and sixteen small occupants.',
    esotericTransmission:
      'Anchored by the FBI’s declassified 1950 **Guy Hottel memo**—the Bureau’s single most-viewed public file—the Aztec recovery sits squarely along the uranium-rich Four Corners corridor. Through decades of archival interviews and field documentation compiled by investigator Scott Ramsey, eyewitness accounts describe oilfield workers responding to a brush fire atop Hart Canyon Mesa and discovering a seamless 99.9-foot silver craft resting intact on the plateau, before specialized recovery convoys carefully disassembled the craft along modular concentric seams and transported it north and east toward Los Alamos and Wright-Patterson.',
    summary:
      'High-desert piñon and juniper mesa intersected by oil-and-gas access roads north of Aztec Ruins National Monument.',
    significance:
      'The second pillar of the New Mexico 1947–1948 crash corridor linking Trinity, Roswell, and Los Alamos.',
    facts: [
      { label: 'Reported Date', value: 'March 25, 1948' },
      { label: 'Craft Size', value: '99.9 ft diameter' },
      { label: 'FBI Archive', value: 'Hottel Memo (1950)' },
    ],
    placeQuery: 'Aztec New Mexico',
    camera3D: { altitude: 1850, range: 4500, tilt: 54, heading: 15 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-aurora-1897',
    circuitId: 'uap-files',
    stopNumber: 5,
    degreeTitle: 'Case 05 · The Victorian Airship Pilot',
    name: 'Aurora 1897 Airship Crash & Cemetery',
    shortName: 'Aurora 1897',
    region: 'Wise County, Texas',
    country: 'United States',
    lat: 33.0598,
    lng: -97.515,
    category: 'uap',
    correspondences: ['April 17, 1897', 'Judge Proctor’s Well', 'Unmarked Grave'],
    wtfHook:
      'Six years BEFORE the Wright Brothers flew, the Dallas Morning News reported a cigar-shaped silver airship smashing into Judge Proctor’s windmill—and the townsfolk burying its "not of this world" pilot in the local cemetery.',
    esotericTransmission:
      'Before "flying saucers" even entered English vocabulary, the Great Mystery Airship wave of 1896–1897 swept across America. On April 17, 1897—dead on `33.06°N`—correspondent S.E. Haydon filed a sober report in the *Dallas Morning News* describing a damaged silver vessel colliding with a windmill, scattering tons of aluminum-silver wreckage dumped into Judge Proctor’s well, and leaving a single small pilot whose papers bore unknown hieroglyphs. In 1973, metal detectors located anomalous metallic readings inside an unmarked corner of Aurora Cemetery, right before the crude sandstone headstone vanished overnight. The Texas Historical Commission still displays an official marker mentioning the 1897 crash.',
    summary:
      'Quiet historic cemetery in rural Wise County northwest of Dallas, marked by a Texas Historical Commission plaque referencing the 1897 airship legend.',
    significance:
      'The earliest documented American crash-retrieval legend—occurring half a century before Roswell, on the very same 33rd parallel.',
    facts: [
      { label: 'Date', value: 'April 17, 1897' },
      { label: 'Source', value: 'Dallas Morning News' },
      { label: 'Pre-Aviation', value: '6 yrs before Kitty Hawk' },
    ],
    placeQuery: 'Aurora Cemetery Aurora Texas',
    camera3D: { altitude: 250, range: 950, tilt: 58, heading: 10 },
    defaultZoom2D: 16,
  },
  {
    id: 'uap-kecksburg-1965',
    circuitId: 'uap-files',
    stopNumber: 6,
    degreeTitle: 'Case 06 · The Pennsylvania Acorn-Bell',
    name: 'Kecksburg 1965 Acorn Retrieval',
    shortName: 'Kecksburg Bell',
    region: 'Westmoreland County, Pennsylvania',
    country: 'United States',
    lat: 40.1845,
    lng: -79.4614,
    category: 'uap',
    correspondences: ['Bronze Acorn', 'Hieroglyphic Band', 'Dec 9, 1965'],
    wtfHook:
      'Thousands across six states watched a blazing fireball execute a controlled turn and descend into Pennsylvania woods—where locals reported a Volkswagen-sized bronze acorn inscribed with strange symbols hauled away on a flatbed truck.',
    esotericTransmission:
      'On December 9, 1965, radar and thousands of witnesses from Michigan to Ontario tracked a luminous object slowing down before settling into a wooded ravine outside Kecksburg. Volunteer firefighters and local radio director John Murphy reached the ravine first and described a seamless metallic bell/acorn with a raised bumper band etched with characters resembling Egyptian hieroglyphs—before armed Army personnel sealed off the forest and allegedly rolled a tarped load out on a flatbed straight toward Lockbourne AFB and Wright-Patterson. Notice the eerie silhouette echo with Mussolini’s 1933 Magenta "bell" (Case 14) and Nazi *Die Glocke* lore.',
    summary:
      'Rural Appalachian hollow near Mount Pleasant, Pennsylvania, today commemorated by a full-scale stainless-steel replica of the acorn-shaped object beside the fire hall.',
    significance:
      'One of the highest-credibility multi-state fireball & rapid military-cordon incidents of the 1960s.',
    facts: [
      { label: 'Date', value: 'December 9, 1965' },
      { label: 'Shape', value: 'Bronze bell / acorn' },
      { label: 'Witness Reach', value: '6 US states + Ontario' },
    ],
    placeQuery: 'Kecksburg Pennsylvania',
    camera3D: { altitude: 360, range: 2200, tilt: 56, heading: 25 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-shag-harbour',
    circuitId: 'uap-files',
    stopNumber: 7,
    degreeTitle: 'Case 07 · Canada’s Official USO Crash',
    name: 'Shag Harbour 1967 Underwater Crash',
    shortName: 'Shag Harbour',
    region: 'Nova Scotia',
    country: 'Canada',
    lat: 43.4936,
    lng: -65.7186,
    category: 'uap',
    correspondences: ['RCMP Official Report', 'Yellow Foam', 'Shelburne Base'],
    wtfHook:
      'On October 4, 1967, RCMP officers, commercial pilots, and fishermen watched a 60-foot lit object plunge into the Atlantic leaving glowing yellow foam—before moving underwater 25 miles toward a secret NATO submarine listening post.',
    esotericTransmission:
      'Unlike murky hearsay, Shag Harbour is recorded in official **Canadian Department of National Defence and RCMP archives** explicitly using the words "Unidentified Flying Object." Multiple Mounties stood on shore watching a blazing amber-lit craft impact the harbor, drift across the surface leaving sulfurous yellow foam, and submerge cleanly without wreckage. According to researcher Chris Styles’s military interviews, Royal Canadian Navy sonar then tracked the submerged object traveling 25 nautical miles to **HMCS Shelburne**—a top-secret SOSUS acoustic submarine tracking station—where a second submerged object allegedly met it before both rose out of the sea and vanished.',
    summary:
      'A rugged Atlantic fishing harbor on the southwestern tip of Nova Scotia facing the Gulf of Maine.',
    significance:
      'North America’s premier documented Unidentified Submerged Object (USO) case with official federal police and naval documentation.',
    facts: [
      { label: 'Date', value: 'October 4, 1967' },
      { label: 'Witnesses', value: 'RCMP + Air Canada crew' },
      { label: 'Follow-up', value: 'HMCS Shelburne sonar' },
    ],
    placeQuery: 'Shag Harbour Nova Scotia Canada',
    camera3D: { altitude: 15, range: 3500, tilt: 55, heading: 210 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-skinwalker-ranch',
    circuitId: 'uap-files',
    stopNumber: 8,
    degreeTitle: 'Case 08 · The Uinta Basin Anomaly',
    name: 'Skinwalker Ranch — Uinta Basin',
    shortName: 'Skinwalker Ranch',
    region: 'Ballard, Utah',
    country: 'United States',
    lat: 40.258,
    lng: -109.888,
    category: 'uap',
    correspondences: ['DIA AAWSAP', '1.6 GHz Signal', 'High Strangeness'],
    wtfHook:
      'A 512-acre Utah cattle ranch beneath a reddish sandstone mesa that triggered a $22 million Pentagon Defense Intelligence Agency program investigating orbs, cattle mutilations, 1.6 GHz RF spikes, and apparent sky portals.',
    esotericTransmission:
      'Here the technological UAP narrative dissolves straight into ancient shamanic dread. Bordering Ute ancestral lands steeped in *Yee Naaldlooshii* taboo, this quiet ranch below a sheer red-rock mesa became the field laboratory for billionaire Robert Bigelow’s NIDS team and later the Pentagon’s **AAWSAP / AATIP** program led by Dr. James Lacatski and Colm Kelleher. Scientists documented acute electromagnetic anomalies, unexplained biological radiation injuries, and "hitchhiker" poltergeist phenomena following investigators home—suggesting that whatever operates in the Uinta Basin interacts directly with human consciousness as well as radar.',
    summary:
      'Private 512-acre property tucked against a long sandstone ridge southeast of Roosevelt in Utah’s isolated Uinta Basin.',
    significance:
      'The modern touchstone where Pentagon aerospace intelligence formally confronted folkloric, paranormal, and geomagnetic high strangeness.',
    facts: [
      { label: 'Program', value: 'DIA AAWSAP ($22M)' },
      { label: 'Area', value: '512 acres + Mesa' },
      { label: 'RF Anomaly', value: '1.6 GHz telemetry spikes' },
    ],
    placeQuery: 'Ballard Utah',
    camera3D: { altitude: 1550, range: 3200, tilt: 58, heading: 350 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-chilca-peru',
    circuitId: 'uap-files',
    stopNumber: 9,
    degreeTitle: 'Case 09 · The Peruvian Coastal Portal',
    name: 'Chilca & Las Salinas — Peru UAP Corridor',
    shortName: 'Chilca, Peru',
    region: 'Cañete Province, Lima',
    country: 'Peru',
    lat: -12.5175,
    lng: -76.7372,
    category: 'uap',
    correspondences: ['Rama Contactees', 'Mineral Lagoons', 'Andean Corridor'],
    wtfHook:
      'A barren desert plain south of Lima dotted with healing hypersaline lagoons where Peruvian Air Force jets, fishermen, and thousands of witnesses have tracked glowing discs emerging straight out of the Pacific since the 1970s.',
    esotericTransmission:
      'Enter the **Andean UAP Axis** of Peru—one of the most active aerial anomaly zones on Earth. Along the desert pampa of **Chilca** (home to the three miraculous mineral lagoons of Las Salinas), mass sightings erupted in January 1974 around Sixto Paz Wells’s *Misión Rahma* group, drawing international journalists who photographed luminous craft descending silently out of clear skies. Farther down the same Peruvian coast at **La Joya Air Base (Arequipa)** in April 1980, Peruvian Air Force pilot Oscar Santa María Huertas famously fired 64 rounds of 30mm cannon shells directly into a hovering enameled balloon-shaped craft that absorbed every hit without a scratch before accelerating straight into the stratosphere.',
    summary:
      'Coastal desert plains and mineral lagoons 65 km south of Lima, flanked by the cold Humboldt Current and sheer foothills of the Andes.',
    significance:
      'The epicenter of Peruvian contact lore and a key waypoint along South America’s Pacific oceanic-Andean UAP corridor.',
    facts: [
      { label: 'Active Era', value: '1974 – Present' },
      { label: 'Air Force Case', value: 'La Joya 1980 (FAP)' },
      { label: 'Geography', value: 'Saline desert lagoons' },
    ],
    placeQuery: 'Chilca Lima Peru',
    camera3D: { altitude: 40, range: 6500, tilt: 54, heading: 60 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-nazca-peru',
    circuitId: 'uap-files',
    stopNumber: 10,
    degreeTitle: 'Case 10 · The Peruvian Plateau & Sky Glyphs',
    name: 'Nazca Plains & Palpa — Peruvian Enigma',
    shortName: 'Nazca, Peru',
    region: 'Ica Department',
    country: 'Peru',
    lat: -14.739,
    lng: -75.13,
    category: 'uap',
    correspondences: ['450 km² Runway Lines', 'Great Circle Node', 'High-Strangeness'],
    wtfHook:
      'Laser-straight geometric trapezoids slicing clean across leveled mountain ridges beside giant hummingbirds, spiders, and the hillside "Astronaut"—sitting dead-on both the Andean UAP corridor and the Planetary Great Circle.',
    esotericTransmission:
      'Wait until you switch to the **Ley Lines** circuit and see where Nazca sits on Earth’s geometry: this exact hyper-arid pampa lies **within 0.1 degrees of the Giza–Easter Island–Angkor Wat Great Circle**! While archaeologists link the 2,000-year-old lines to water rituals and solstice processions, pilots flying over neighboring **Palpa** still marvel at mountain tops sheared razor-flat into kilometer-long geometric trapezoids—while local Peruvian folklore and modern UAP reports describe silent glowing spheres hovering over the iron-oxide plateau at night, making Nazca a double-junction of ancient sky-cartography and contemporary mystery.',
    summary:
      'Over 800 straight lines, 300 geometric trapezoids, and 70 giant biomorphic geoglyphs preserved for two millennia in one of Earth’s driest rain-shadow deserts.',
    significance:
      'Unites ancient Peruvian aerial geometry, persistent Andean UAP lore, and exact planetary Great Circle alignment.',
    facts: [
      { label: 'Extent', value: '450+ km² plateau' },
      { label: 'Longest Line', value: '48 km straight' },
      { label: 'Great Circle', value: 'Aligned with Giza' },
    ],
    placeQuery: 'Nazca Lines Peru',
    camera3D: { altitude: 580, range: 8500, tilt: 52, heading: 30 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-varginha-1996',
    circuitId: 'uap-files',
    stopNumber: 11,
    degreeTitle: 'Case 11 · The Brazilian Retrieval ("Brazil’s Roswell")',
    name: 'Varginha 1996 Crash & Capture',
    shortName: 'Varginha 1996',
    region: 'Minas Gerais',
    country: 'Brazil',
    lat: -21.5558,
    lng: -45.4364,
    category: 'uap',
    correspondences: ['Jan 20, 1996', 'Ammonia Scent', 'Red-Eyed Being'],
    wtfHook:
      'After NORAD allegedly alerted Brazil to a descending object in January 1996, three young women stumbled upon a crouching, oily-brown, red-eyed creature with three cranial ridges—minutes before military trucks sealed off local hospitals.',
    esotericTransmission:
      'Known across Latin America as *O Incidente de Varginha*, this January 1996 crisis in Minas Gerais remains arguably the richest multi-witness crash-and-biological-recovery case since 1947. Following sightings of a smoking, bus-sized cigar craft struggling over coffee farms, three local women (Liliane, Valquíria, and Kátia) encountered a terrified, thin humanoid emitting an overwhelming sulfurous-ammonia stench crouching beside a garden wall in Jardim Andere. Military police officer Marco Eli Chereze allegedly captured a second being bare-handed and died weeks later from an unexplained generalized infection, while neurosurgeons and hospital staff quietly confirmed a locked-down military cordon before a USAF C-5 cargo jet allegedly flew out of Campinas.',
    summary:
      'Coffee-trading hill city in southern Minas Gerais, where the Jardim Andere encounter site and Hospital Humanitas sit minutes apart.',
    significance:
      'South America’s landmark modern crash-retrieval and non-human biological encounter dossier.',
    facts: [
      { label: 'Date', value: 'January 20, 1996' },
      { label: 'Witnesses', value: 'Civilians, MPs, doctors' },
      { label: 'Key Trace', value: 'Sulfur/ammonia odor' },
    ],
    placeQuery: 'Varginha Minas Gerais Brazil',
    camera3D: { altitude: 920, range: 4200, tilt: 56, heading: 40 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-colares-1977',
    circuitId: 'uap-files',
    stopNumber: 12,
    degreeTitle: 'Case 12 · Operação Prato (Amazon Beam Siege)',
    name: 'Colares Island — 1977 "Operação Prato"',
    shortName: 'Colares 1977',
    region: 'Pará (Amazon Estuary)',
    country: 'Brazil',
    lat: -0.9372,
    lng: -48.2822,
    category: 'uap',
    correspondences: ['Chupa-Chupa', 'FAB Col. Hollanda', '500+ Photos'],
    wtfHook:
      'For four terrifying months in 1977, luminous craft emerged from the Amazon estuary and fired pencil-thin light beams at villagers—leaving twin puncture burns and prompting a formal Brazilian Air Force combat-intelligence expedition.',
    esotericTransmission:
      'This is no folklore: **Operação Prato** ("Operation Saucer") is an officially declassified Brazilian Air Force (FAB) military dossier containing over 500 photographs, hours of 8mm film, and hundreds of pages of sketches compiled by Captain Uyrangê Hollanda’s intelligence unit. Local physician Dr. Wellaide Cecim Carvalho treated dozens of terrified fishermen struck by silent beams of light—locally nicknamed *Chupa-Chupa*—displaying anemia, hair loss, and radiation-like pinprick marks. Twenty years later, after giving a candid taped confession describing a silent 100-meter-long craft hovering directly above his Air Force team on the river, retired Colonel Hollanda was found dead in his home.',
    summary:
      'Lush mangrove-fringed river island at the mouth of the Amazon and Pará rivers north of Belém.',
    significance:
      'The most extensively documented military field investigation of direct physical UAP-human medical interactions in history.',
    facts: [
      { label: 'Operation', value: 'FAB Operação Prato (1977)' },
      { label: 'Archive', value: '500+ photos / 2,000+ pages' },
      { label: 'Medical Cases', value: 'Dr. Wellaide Carvalho' },
    ],
    placeQuery: 'Colares Para Brazil',
    camera3D: { altitude: 25, range: 6500, tilt: 52, heading: 300 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-rendlesham-1980',
    circuitId: 'uap-files',
    stopNumber: 13,
    degreeTitle: 'Case 13 · The Nuclear Forest Binary Code',
    name: 'Rendlesham Forest — RAF Woodbridge / Bentwaters',
    shortName: 'Rendlesham 1980',
    region: 'Suffolk, England',
    country: 'United Kingdom',
    lat: 52.0914,
    lng: 1.4342,
    category: 'uap',
    correspondences: ['Halt Tape', 'Binary Coordinates', 'Nuclear Depot'],
    wtfHook:
      'Over three December nights in 1980, USAF security officers guarding NATO’s largest tactical nuclear stockpile walked up to a glowing obsidian triangular craft landed in pine woods—and recorded live audio of beams scanning the weapon bunkers.',
    esotericTransmission:
      'Listen to the famous **Halt Memo and live cassette tape** recorded by Deputy Base Commander Lt. Col. Charles Halt as his patrol tracked red pulsing objects firing laser-like beams straight down into the NATO nuclear Weapons Storage Area at RAF Woodbridge. On the first night, Sergeant Jim Penniston touched warm, smooth black glass etched with glyphs on a nine-foot triangular craft resting on tripod depressions that spiked Geiger counters—later recording pages of **binary code** in his notebook that, when decoded decades later, read *"EXPLORATION OF HUMANITY"* followed by precise coordinates of Hy-Brasil, Giza, Nazca, and Sedona.',
    summary:
      'Dense Forestry England pine plantation directly beside the former twin Cold War USAF runways of RAF Bentwaters and RAF Woodbridge.',
    significance:
      'Britain’s premier military UAP case, highlighting the persistent global pattern of unknown craft surveilling nuclear weapons storage sites.',
    facts: [
      { label: 'Dates', value: 'Dec 26–28, 1980' },
      { label: 'Evidence', value: 'Halt Memo + Audio Tape' },
      { label: 'Site Context', value: 'NATO Nuclear Bunkers' },
    ],
    placeQuery: 'Rendlesham Forest UFO Trail Suffolk UK',
    camera3D: { altitude: 30, range: 2600, tilt: 55, heading: 75 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-magenta-1933',
    circuitId: 'uap-files',
    stopNumber: 14,
    degreeTitle: 'Case 14 · Mussolini’s RS/33 Bell Craft',
    name: 'Magenta, Lombardy — 1933 "RS/33" Retrieval',
    shortName: 'Magenta 1933',
    region: 'Lombardy (Near Milan)',
    country: 'Italy',
    lat: 45.465,
    lng: 8.8819,
    category: 'uap',
    correspondences: ['Gabinetto RS/33', 'Vatican Backchannel', 'OSS 1945'],
    wtfHook:
      'Fourteen years before Roswell, a bell-shaped non-human craft came down near Milan—prompting Benito Mussolini to convene the secret "Gabinetto RS/33" before a Vatican intelligence channel facilitated its transfer to the U.S. in 1945.',
    esotericTransmission:
      'In July 2023, former U.S. intelligence officer **David Grusch** testified under oath before the U.S. Congress referencing this exact pre-WWII Italian recovery—first brought to light through 1933 archival telegrams researched by Italian investigator **Roberto Pinotti**. On June 13, 1933, an unconventional bell-shaped craft came down near Magenta/Vergiate in Lombardy and was placed inside the SIAI-Marchetti aircraft hangars under a secret scientific commission (**Gabinetto RS/33**) linked in Italian esoteric history to radio pioneer Guglielmo Marconi. According to Grusch’s sworn briefing, Pope Pius XII’s **Vatican intelligence channel** alerted American OSS officers at war’s end to extract the craft—forging a direct luminous vector between the **UAP Files** and the **Vatican Sovereign Triad**.',
    summary:
      'Historic Lombardy town west of Milan near the Ticino River and the historic Vergiate aviation hangars of SIAI-Marchetti.',
    significance:
      'The earliest documented modern nation-state craft recovery—predating Roswell by 14 years and connecting intelligence archives directly to Vatican City.',
    facts: [
      { label: 'Event Date', value: 'June 13, 1933' },
      { label: 'Commission', value: 'Gabinetto RS/33' },
      { label: 'Testimony', value: 'US Congress (2023)' },
    ],
    placeQuery: 'Magenta Metropolitan City of Milan Italy',
    camera3D: { altitude: 140, range: 4500, tilt: 54, heading: 20 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-hessdalen-norway',
    circuitId: 'uap-files',
    stopNumber: 15,
    degreeTitle: 'Case 15 · The Repeatable Plasma Valley',
    name: 'Hessdalen Valley — Persistent Light Anomaly',
    shortName: 'Hessdalen Lights',
    region: 'Trøndelag',
    country: 'Norway',
    lat: 62.8208,
    lng: 11.1986,
    category: 'uap',
    correspondences: ['Project Hessdalen', 'Radar-Locked Orbs', 'Natural Battery'],
    wtfHook:
      'A lonely sub-Arctic valley in central Norway where luminous white, yellow, and crimson spheres appear so reliably that European physicists built a permanent automated observatory just to capture them on radar and spectroscopy.',
    esotericTransmission:
      'For the scientific initiate, Hessdalen is priceless: it proves anomalous aerial plasma/light phenomena are *repeatable, measurable, and physically real*. Beginning in 1981 with up to twenty sightings a week, glowing balls have hovered silently above the valley floor, split into pairs, clocked radar speeds above 30,000 km/h, and vanished instantaneously. Project Hessdalen’s permanent automated station (run by Østfold University and Italian radio astronomers from Medicina) hypothesizes a giant geological "valley battery"—copper-zinc-iron sulfide mines flanking a sulfuric river—generating buoyant dusty-plasma clusters, yet spectra and solid-target radar returns still defy complete explanation.',
    summary:
      'A 12-kilometer glacial valley surrounded by mineral-rich Scandinavian mountains in central Norway, home to the automated Hessdalen AMS observatory.',
    significance:
      'The world’s foremost continuously instrumented outdoor laboratory for anomalous aerial light phenomena.',
    facts: [
      { label: 'Peak Wave', value: '1981 – 1984 (20/wk)' },
      { label: 'Observatory', value: 'Automated since 1998' },
      { label: 'Radar Peaks', value: 'Up to 8,000 m/s' },
    ],
    placeQuery: 'Hessdalen Norway',
    camera3D: { altitude: 720, range: 6000, tilt: 58, heading: 180 },
    defaultZoom2D: 13,
  },
  {
    id: 'uap-dalnegorsk-611',
    circuitId: 'uap-files',
    stopNumber: 16,
    degreeTitle: 'Case 16 · The Soviet Height 611 Sphere',
    name: 'Dalnegorsk — Height 611 (1986 Crash)',
    shortName: 'Height 611',
    region: 'Primorsky Krai (Far East)',
    country: 'Russia',
    lat: 44.5578,
    lng: 135.5814,
    category: 'uap',
    correspondences: ['Jan 29, 1986', 'Gold-Carbon Mesh', 'Soviet Academy'],
    wtfHook:
      'Hundreds of Siberian townsfolk watched a silent reddish metallic sphere bounce off Izvestkovaya Mountain in 1986 and burn in silence—leaving microscopic braided carbon-gold-molybdenum filaments that baffled Soviet metallurgists.',
    esotericTransmission:
      'Known in Russian ufology as the **Soviet Roswell**, the Height 611 impact on January 29, 1986 unfolded in plain sight of Dalnegorsk’s mining town. A glowing reddish-copper orb about three meters across descended noiselessly, struck the rocky ridge of Height 611, and flared with blinding white fire for an hour without a single sonic boom. Soviet physicist Dr. Valery Dvuzhilny led expeditions recovering melted lead beads, glassy black slag, and bizarre **micro-fine carbon-mesh fibers laced with gold, silver, and nickel**—woven at micron scales beyond known 1980s industrial fabrication, alongside severe local magnetization of surrounding rock.',
    summary:
      'A steep rocky limestone-and-porphyry hill (Izvestkovaya) rising directly beside the Far Eastern mining valley of Dalnegorsk near the Sea of Japan.',
    significance:
      'Russia’s best-studied physical trace crash case with peer-level metallurgical laboratory analysis.',
    facts: [
      { label: 'Date', value: 'January 29, 1986' },
      { label: 'Elevation', value: '611 m peak' },
      { label: 'Key Trace', value: 'Micron gold-carbon mesh' },
    ],
    placeQuery: 'Dalnegorsk Primorsky Krai Russia',
    camera3D: { altitude: 550, range: 3600, tilt: 58, heading: 60 },
    defaultZoom2D: 14,
  },
  {
    id: 'uap-kapustin-yar',
    circuitId: 'uap-files',
    stopNumber: 17,
    degreeTitle: 'Case 17 · The Russian Area 51',
    name: 'Kapustin Yar — Soviet Missile & Vault Complex',
    shortName: 'Kapustin Yar',
    region: 'Astrakhan Oblast',
    country: 'Russia',
    lat: 48.5833,
    lng: 45.75,
    category: 'uap',
    correspondences: ['June 1948 MiG Battle', 'Subterranean Vaults', 'Sputnik Cradle'],
    wtfHook:
      'Russia’s ultra-secret rocket proving ground on the Volga steppe—where a 1948 Soviet MiG dogfight allegedly downed a silver cigar craft, launching a rumored subterranean Soviet reverse-engineering labyrinth.',
    esotericTransmission:
      'Every superpower built its mirror image of Dreamland. Founded in 1946 using captured German V-2 hardware, **Kapustin Yar** (Znamensk) launched the Soviet Union’s first ballistic missiles and atmospheric dogs—while also attracting decades of UAP incursions over its nuclear warhead depots. According to leaked post-Soviet KGB/GRU "Blue Folder" accounts (investigated by journalist George Knapp in Moscow in 1993), a MiG pilot intercepted a cigar-shaped craft over the range in June 1948; both the fighter and the unknown object crashed into the steppe, with the wreckage hauled into deep bunker complexes beneath the Volga plains.',
    summary:
      'Closed military town (Znamensk) and vast missile-and-aerospace test range spanning the arid steppe east of Volgograd.',
    significance:
      'The Eurasian counterpart to Area 51 and Wright-Patterson, anchoring Soviet-era UAP military archives.',
    facts: [
      { label: 'Founded', value: 'May 1946' },
      { label: 'Key Incident', value: 'June 1948 Intercept' },
      { label: 'Archive', value: 'KGB "Blue Folder"' },
    ],
    placeQuery: 'Znamensk Astrakhan Oblast Russia',
    camera3D: { altitude: 20, range: 8500, tilt: 50, heading: 15 },
    defaultZoom2D: 12,
  },
  {
    id: 'uap-ariel-school-1994',
    circuitId: 'uap-files',
    stopNumber: 18,
    degreeTitle: 'Case 18 · The Sixty-Two Children’s Warning',
    name: 'Ariel School — 1994 Mass Encounter',
    shortName: 'Ariel School',
    region: 'Ruwa (Near Harare)',
    country: 'Zimbabwe',
    lat: -17.8861,
    lng: 31.2392,
    category: 'uap',
    correspondences: ['62 Witnesses', 'Dr. John Mack', 'Telepathic Warning'],
    wtfHook:
      'During morning recess in September 1994, sixty-two schoolchildren watched silver craft land in the bush beyond their playground—and small black-suited beings with huge dark eyes transmit silent images of ecological collapse.',
    esotericTransmission:
      'If initiates ever doubt the psychic dimension of the phenomenon, study Ruwa. Two days after a blazing green fireball streaked across southern Africa, sixty-two pupils aged six to twelve ran screaming from the brush perimeter of Ariel Primary School. Separately interviewed on camera by BBC war correspondent Tim Leach and Harvard psychiatrist **Dr. John Mack**, the children independently drew identical saucer craft and long-haired black-clad figures moving in eerie slow motion—reporting non-verbal mental impressions warning humanity about destructive technology and poisoned air. Thirty years later, now-adult witnesses across the globe stand unwaveringly by what they saw at recess.',
    summary:
      'Primary school campus set among rolling savannah woodland twenty kilometers southeast of Harare.',
    significance:
      'One of the cleanest, largest mass close-encounter witness events ever professionally filmed within days of occurrence.',
    facts: [
      { label: 'Date', value: 'September 16, 1994' },
      { label: 'Witnesses', value: '62 schoolchildren' },
      { label: 'Investigator', value: 'Dr. John Mack (Harvard)' },
    ],
    placeQuery: 'Ruwa Zimbabwe',
    camera3D: { altitude: 1520, range: 2600, tilt: 55, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-westall-1966',
    circuitId: 'uap-files',
    stopNumber: 19,
    degreeTitle: 'Case 19 · The Melbourne Grass-Ring Landing',
    name: 'Westall High School — 1966 Mass Landing',
    shortName: 'Westall 1966',
    region: 'Clayton South, Melbourne',
    country: 'Australia',
    lat: -37.9261,
    lng: 145.1469,
    category: 'uap',
    correspondences: ['200+ Witnesses', 'The Grange Ring', 'April 6, 1966'],
    wtfHook:
      'Over 200 students and teachers watched a silver-grey disc descend behind pine trees beside their Melbourne school, hover in a grassy clearing, and rocket skyward while five light aircraft gave chase—before military men arrived to warn them silent.',
    esotericTransmission:
      'At 11:00 AM on April 6, 1966, the entire physical-education class of Westall High School broke into a sprint across the oval toward **The Grange** reserve as a silent metallic saucer the size of two family cars settled behind the pines. Moments later it tilted on edge and vanished at impossible speed, leaving a flattened, swirled circular depression in the tall grass. Science teacher Andrew Greenwood confirmed the event on record, while students recalled men in military uniforms arriving that afternoon, confiscating a camera, and assembly speeches instructing everyone never to speak of what had occurred.',
    summary:
      'Suburban school grounds and adjacent Grange Reserve parkland in southeastern Melbourne, now featuring a flying-saucer-themed community park.',
    significance:
      'Australia’s largest daylight mass UAP landing case—mirroring Zimbabwe’s Ariel School encounter twenty-eight years later.',
    facts: [
      { label: 'Date', value: 'April 6, 1966' },
      { label: 'Witnesses', value: '200+ students & staff' },
      { label: 'Ground Trace', value: 'Swirled grass ring' },
    ],
    placeQuery: 'Westall Secondary College Clayton South Australia',
    camera3D: { altitude: 45, range: 1800, tilt: 56, heading: 20 },
    defaultZoom2D: 15,
  },
  {
    id: 'uap-nimitz-tictac',
    circuitId: 'uap-files',
    stopNumber: 20,
    degreeTitle: 'Case 20 · The Pentagon "Tic-Tac" Zone',
    name: 'Catalina Channel — USS Nimitz 2004 "Tic-Tac"',
    shortName: 'Nimitz Tic-Tac',
    region: 'Southern California Bight (Pacific)',
    country: 'United States',
    lat: 32.55,
    lng: -118.4,
    category: 'uap',
    correspondences: ['FLIR1 Video', '80,000 ft → Sea in 0.78s', 'CAP Point Lock'],
    wtfHook:
      'Off San Diego, Aegis SPY-1 radar tracked white wingless "Tic-Tac" craft plunging 80,000 feet to sea level in under a second—before mirroring Cmdr. David Fravor’s F/A-18 and instantaneously jumping 60 miles to his secret rendezvous coordinate.',
    esotericTransmission:
      'Full circle—right back onto the 32.5°N waters just off Point Loma (Parallel 33, Stop 01)! In November 2004, the USS *Princeton* tracked mysterious targets descending from orbital altitude for two weeks before vectoring Top Gun commander **David Fravor** and Lt. Cmdr. Alex Dietrich onto whitewater churning above a submerged cross-shaped disturbance. Hovering above it ping-ponged a smooth, 40-foot white propane-tank object with zero wings, rotors, or exhaust. When Fravor spiraled down to intercept, the Tic-Tac mirrored his climb, snapped away faster than a bullet—and seconds later radar called in stunned: the object had teleported 60 miles away to the squadron’s classified **CAP Point**.',
    summary:
      'Deep oceanic naval training waters south of San Clemente Island and west of San Diego where the Pentagon-verified FLIR1 gun-camera footage was captured.',
    significance:
      'The declassified 2004 Navy radar-and-visual benchmark that broke seven decades of stigma and triggered modern Congressional UAP hearings.',
    facts: [
      { label: 'Date', value: 'November 14, 2004' },
      { label: 'Sensors', value: 'SPY-1 Radar + ATFLIR' },
      { label: 'Acceleration', value: 'Est. > 1,000 G' },
    ],
    placeQuery: 'San Clemente Island California',
    camera3D: { altitude: 0, range: 140000, tilt: 40, heading: 70 },
    defaultZoom2D: 8,
  },
  {
    id: 'uap-pentagon-aatip',
    circuitId: 'uap-files',
    stopNumber: 21,
    degreeTitle: 'Case 21 · The Five-Sided Command & UAP Archive Hub',
    name: 'The Pentagon — AATIP, UAPTF & Global Triad Hub',
    shortName: 'The Pentagon',
    region: 'Arlington / Potomac Axis',
    country: 'United States',
    lat: 38.8719,
    lng: -77.0563,
    category: 'uap',
    correspondences: ['Pentagram Geometry', 'AATIP / FLIR1 / Gimbal', 'Triad Convergence'],
    wtfHook:
      'A colossal five-sided star-pentagon beside the Potomac where the Pentagon’s own AATIP and UAP Task Force confirmed the Nimitz, Gimbal, and GoFast videos—standing at the exact fulcrum radiating lines to London, the Vatican, Roswell, and Area 51.',
    esotericTransmission:
      'Look straight down on the five concentric rings of **The Pentagon** (`38.87°N`)—a monumental sacred pentagon positioned directly across the Potomac from Washington D.C.’s obelisk axis. Inside these rings operated the **Advanced Aerospace Threat Identification Program (AATIP)** and the **UAP Task Force**, whose directors Luis Elizondo and Jay Stratton brought the authentic naval gun-camera videos (**FLIR1**, **Gimbal**, and **GoFast**) into global consciousness and triggered sworn Congressional testimony on non-human craft recoveries. Trace the **glowing crimson-gold radiating vectors** from this node across our 3D Earth: lines shoot westward to **Roswell** and **Area 51**, and eastward across the Atlantic to **City of London** (Five Eyes / MoD archives) and **Vatican City** (the 1933 Magenta RS/33 backchannel)—revealing the planetary web uniting UAP research with the Sovereign Power Triad.',
    summary:
      'Five-sided headquarters of the U.S. Department of Defense across the Potomac from Washington D.C., institutional nexus of AATIP and official UAP video releases.',
    significance:
      'Physically links the American UAP crash-retrieval corridor (Roswell, Area 51, Wright-Patterson) with the transatlantic Sovereign Triad (Washington D.C., London, Vatican City).',
    facts: [
      { label: 'Geometry', value: '5 nested pentagons' },
      { label: 'Programs', value: 'AATIP / UAPTF / AARO' },
      { label: 'Verified Media', value: 'FLIR1 · Gimbal · GoFast' },
    ],
    placeQuery: 'The Pentagon Arlington Virginia',
    camera3D: { altitude: 30, range: 1600, tilt: 58, heading: 45 },
    defaultZoom2D: 16,
  },
];

export const UAP_ARCS: CircuitArc[] = [
  {
    id: 'uap-arc-us-pipeline',
    label: 'US Crash-Retrieval Pipeline (Nimitz → Area 51 → Roswell → Wright-Pat → Pentagon)',
    color: '#38e8b0d9',
    strokeColor2D: '#38e8b0',
    width: 2.8,
    geodesic: true,
    path: [
      { lat: 32.55, lng: -118.4 }, // Nimitz
      { lat: 37.235, lng: -115.8111 }, // Area 51
      { lat: 40.258, lng: -109.888 }, // Skinwalker
      { lat: 36.8839, lng: -107.8825 }, // Aztec
      { lat: 33.9472, lng: -105.3133 }, // Roswell
      { lat: 33.0598, lng: -97.515 }, // Aurora
      { lat: 39.8231, lng: -84.0483 }, // Wright-Patterson
      { lat: 40.1845, lng: -79.4614 }, // Kecksburg
      { lat: 38.8719, lng: -77.0563 }, // The Pentagon
      { lat: 43.4936, lng: -65.7186 }, // Shag Harbour
    ],
  },
  {
    id: 'uap-arc-triad-radiation-dc',
    label: 'UAP → Global Power Triad Radiating Links (Roswell & Area 51 → Pentagon/D.C. → London → Vatican)',
    color: '#ef5350e6',
    strokeColor2D: '#ef5350',
    width: 3.0,
    geodesic: true,
    path: [
      { lat: 37.235, lng: -115.8111 }, // Area 51
      { lat: 38.8719, lng: -77.0563 }, // Pentagon / Washington D.C.
      { lat: 51.5086, lng: -0.1197 }, // City of London
      { lat: 41.9022, lng: 12.4573 }, // Vatican City
      { lat: 45.465, lng: 8.8819 }, // Magenta 1933 (RS/33)
    ],
  },
  {
    id: 'uap-arc-roswell-vatican-direct',
    label: 'Roswell → Pentagon → Vatican Direct Vector',
    color: '#ef5350aa',
    strokeColor2D: '#ef5350',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 33.9472, lng: -105.3133 }, // Roswell
      { lat: 38.8719, lng: -77.0563 }, // Pentagon
      { lat: 41.9022, lng: 12.4573 }, // Vatican City
    ],
  },
  {
    id: 'uap-arc-south-america',
    label: 'Andean–Amazonian Corridor',
    color: '#58b4d1d9',
    strokeColor2D: '#58b4d1',
    width: 2.6,
    geodesic: true,
    path: [
      { lat: -0.9372, lng: -48.2822 }, // Colares
      { lat: -21.5558, lng: -45.4364 }, // Varginha
      { lat: -14.739, lng: -75.13 }, // Nazca
      { lat: -12.5175, lng: -76.7372 }, // Chilca
    ],
  },
  {
    id: 'uap-arc-euro-eurasia',
    label: 'Eurasian & Nordic Axis',
    color: '#c88ef2d9',
    strokeColor2D: '#c88ef2',
    width: 2.4,
    geodesic: true,
    path: [
      { lat: 62.8208, lng: 11.1986 }, // Hessdalen
      { lat: 52.0914, lng: 1.4342 }, // Rendlesham
      { lat: 45.465, lng: 8.8819 }, // Magenta 1933
      { lat: 48.5833, lng: 45.75 }, // Kapustin Yar
      { lat: 44.5578, lng: 135.5814 }, // Dalnegorsk Height 611
    ],
  },
  {
    id: 'uap-arc-southern-school',
    label: 'Southern Hemisphere Mass-Witness Vector',
    color: '#f5b841bf',
    strokeColor2D: '#f5b841',
    width: 2.0,
    geodesic: true,
    path: [
      { lat: -17.8861, lng: 31.2392 }, // Ariel School
      { lat: -37.9261, lng: 145.1469 }, // Westall
    ],
  },
];

// ============================================================================
// CIRCUIT 3: SOVEREIGN POWER TRIAD & OBELISK AXIS (LONDON · VATICAN · DC + 11)
// ============================================================================

export const POWER_TRIAD_SITES: AtlasSite[] = [
  {
    id: 'triad-city-of-london',
    circuitId: 'sovereign-triad',
    stopNumber: 1,
    degreeTitle: 'Crown I · The Financial Sovereign',
    name: 'City of London — Cleopatra’s Needle & Square Mile',
    shortName: 'City of London',
    region: 'The Square Mile, Thames Embankment',
    country: 'United Kingdom',
    lat: 51.5086,
    lng: -0.1204,
    category: 'power',
    correspondences: ['Autonomous Square Mile', 'Thutmose III Obelisk', 'Financial Crown'],
    wtfHook:
      'A 1.12-square-mile medieval city-state inside London with its own Lord Mayor, police force, and parliamentary Remembrancer—guarded on the Thames by a 3,500-year-old Egyptian obelisk taken from Heliopolis.',
    esotericTransmission:
      'Behold the first vertex of the **Sovereign Triad** visually locked across our 3D globe. The **City of London** ("The Square Mile") is legally distinct from Greater London: a corporate municipal enclave dating back to Roman Londinium whose Lord Mayor greets the British monarch at Temple Bar with ancient protocol, and whose financial clearinghouses (Bank of England, Lloyd’s, Baltic Exchange) anchor global capital. Standing directly at its Thames threshold is **Cleopatra’s Needle**—a 21-meter red granite solar shaft quarried for Pharaoh Thutmose III at **Heliopolis** (Node 04), flanked by bronze sphinxes and buried atop a Victorian time capsule containing coins, a portrait of Queen Victoria, and a copy of the Bible.',
    summary:
      'Victoria Embankment and the historic Square Mile enclosing the Bank of England, Guildhall, St. Paul’s Cathedral, and the Knights Templar’s 12th-century Temple Church.',
    significance:
      'The Financial Pillar of the transatlantic London–Vatican–Washington triad, visually anchored by an authentic Heliopolitan solar obelisk.',
    facts: [
      { label: 'Obelisk Origin', value: 'Heliopolis (~1450 BCE)' },
      { label: 'Jurisdiction', value: '1.12 sq mi autonomous' },
      { label: 'Templar Core', value: 'Temple Church (1185)' },
    ],
    placeQuery: 'Cleopatra Needle London UK',
    camera3D: { altitude: 20, range: 950, tilt: 62, heading: 40 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-vatican-city',
    circuitId: 'sovereign-triad',
    stopNumber: 2,
    degreeTitle: 'Crown II · The Spiritual Sovereign',
    name: 'Vatican City — St. Peter’s Square Obelisk',
    shortName: 'Vatican Obelisk',
    region: 'Vatican City State',
    country: 'Vatican City',
    lat: 41.9022,
    lng: 12.4573,
    category: 'power',
    correspondences: ['0.49 km² State', 'Heliopolis Solar Shaft', '8-Spoked Wheel'],
    wtfHook:
      'The smallest sovereign nation on Earth—centered not on a cross alone, but on an uninscribed 331-ton pagan Egyptian sun-obelisk dragged from Heliopolis by Emperor Caligula and set at the bullseye of a giant stone sundial.',
    esotericTransmission:
      'Follow the glowing crimson-gold arc southeast from London across the Alps straight to the second sovereign vertex: **Vatican City** (recognized as an independent nation-state by the 1929 Lateran Treaty). At the precise geometric focus of Bernini’s embracing elliptical colonnade stands the **Vatican Obelisk**—originally erected in Heliopolis, hauled across the Mediterranean by Caligula in 37 CE for his Circus, and moved to St. Peter’s center in 1586 by Domenico Fontana using 900 men and 75 horses after Pope Sixtus V formally exorcised the granite monolith. Notice the pavement around its base: sixteen marble compass-rose wind medallions transform St. Peter’s Square into a cosmic solar gnomon where the obelisk’s shadow tracks the zodiac signs across the year.',
    summary:
      'Independent papal enclave enclosed by Leonine walls in Rome, housing St. Peter’s Basilica, the Apostolic Palace, and the 85-kilometer shelves of the Vatican Apostolic Archives.',
    significance:
      'The Spiritual & Diplomatic Pillar of the Sovereign Triad, physically preserving an ancient Egyptian solar axis inside the heart of Christendom.',
    facts: [
      { label: 'Monolith Weight', value: '331 metric tons' },
      { label: 'Moved to Center', value: '1586 (Fontana)' },
      { label: 'Archives', value: '85 km of shelving' },
    ],
    placeQuery: 'St. Peter Square Obelisk Vatican City',
    camera3D: { altitude: 40, range: 750, tilt: 62, heading: 270 },
    defaultZoom2D: 17,
  },
  {
    id: 'triad-washington-dc',
    circuitId: 'sovereign-triad',
    stopNumber: 3,
    degreeTitle: 'Crown III · The Martial Sovereign',
    name: 'Washington, D.C. — Washington Monument & Federal Triangle',
    shortName: 'Washington D.C.',
    region: 'District of Columbia',
    country: 'United States',
    lat: 38.8895,
    lng: -77.0353,
    category: 'power',
    correspondences: ['555 ft (6,660 in)', 'Vesica Piscis', 'L’Enfant Grid'],
    wtfHook:
      'A constitutionally separate federal district outside all 50 states, anchored by the tallest stone obelisk ever built (555 feet 5⅛ inches—6,660 inches tall), laid out by Pierre L’Enfant in an uncanny web of compass, square, and pentagram avenues.',
    esotericTransmission:
      'Complete the transatlantic triangle from London and the Vatican to **District of Columbia**—an autonomous federal enclave carved from Maryland and Virginia in 1790. Zoom directly down onto the **Washington Monument**: its marble shaft rises exactly **555.5 feet (6,660 inches)** crowned by a solid pyramidion of cast aluminum (worth more than silver in 1884), standing inside a twin-circle *Vesica Piscis* on the National Mall. Trace the surrounding avenues from space: the White House, Capitol, and Jefferson/Lincoln axes align with George Washington’s 1793 Masonic cornerstone laying (wearing full apron and trowel), while thirteen blocks north of the White House rises the **House of the Temple**—world headquarters of the 33rd-Degree Scottish Rite moved here directly from Charleston (Parallel 33, Stop 12).',
    summary:
      'The National Mall’s axial ceremonial core linking the U.S. Capitol, Washington Monument, Lincoln Memorial, White House, and Scottish Rite House of the Temple.',
    significance:
      'The Martial & Executive Pillar of the Triad, translating Hermetic and Freemasonic urban geometry into the capital of a modern superpower.',
    facts: [
      { label: 'Height', value: '169.3 m (555 ft 5 in)' },
      { label: 'Apex Cap', value: '100 oz solid aluminum' },
      { label: 'District Act', value: 'Organic Act of 1871' },
    ],
    placeQuery: 'Washington Monument Washington DC',
    camera3D: { altitude: 30, range: 1400, tilt: 60, heading: 85 },
    defaultZoom2D: 15,
  },
  {
    id: 'triad-heliopolis-origin',
    circuitId: 'sovereign-triad',
    stopNumber: 4,
    degreeTitle: 'Origin I · The Stolen Sun-City',
    name: 'Heliopolis (Al-Matariyyah) — Obelisk of Senusret I',
    shortName: 'Heliopolis, Egypt',
    region: 'Northeast Cairo',
    country: 'Egypt',
    lat: 30.1294,
    lng: 31.3075,
    category: 'power',
    correspondences: ['Iunu (City of Pillars)', 'Benben Stone', 'Obelisk Source'],
    wtfHook:
      'The forgotten Cairo neighborhood where the London, New York, AND Vatican obelisks originally stood—leaving behind just one lone 4,000-year-old granite survivor amidst modern apartment blocks.',
    esotericTransmission:
      'Trace the golden lineage rays radiating out across the globe from this single Egyptian intersection! Ancient *Iunu* ("City of Pillars," Greek **Heliopolis**) was the supreme solar priesthood academy of Egypt—where Plato, Pythagoras, and Solon studied under high priests of Ra, and where the mythic **Benben Stone** (petrified ray of the sun) stood atop the primordial mound. Over two millennia, Roman emperors and 19th-century empires systematically uprooted Heliopolis’s twin granite solar needles and replanted them at the heart of Rome, London, New York, and—by architectural lineage—Washington. Today only the 1965 BCE **Al-Masalla Obelisk of Senusret I** remains standing on its original soil.',
    summary:
      'A small walled archaeological park inside modern Cairo’s Al-Matariyyah district protecting the oldest standing monumental obelisk in Egypt.',
    significance:
      'The physical and symbolic fountainhead from which the Western Sovereign Triad’s solar obelisk iconography was transplanted.',
    facts: [
      { label: 'Erected', value: 'c. 1965 BCE (Senusret I)' },
      { label: 'Exported Shafts', value: 'Rome, London, NYC' },
      { label: 'Ancient Name', value: 'Iunu / On' },
    ],
    placeQuery: 'Al-Masalla Obelisk Matariya Cairo Egypt',
    camera3D: { altitude: 25, range: 850, tilt: 58, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-luxor-karnak',
    circuitId: 'sovereign-triad',
    stopNumber: 5,
    degreeTitle: 'Origin II · The Twin Pillar of Paris',
    name: 'Luxor Temple — Missing Twin Obelisk',
    shortName: 'Luxor Temple',
    region: 'Upper Egypt',
    country: 'Egypt',
    lat: 25.6995,
    lng: 32.639,
    category: 'power',
    correspondences: ['Ramesses II Twin', 'Paris Alignment', 'Solar Pylon'],
    wtfHook:
      'Look at the grand entrance pylon of Luxor Temple: the left 75-foot pink granite obelisk still stands guard, while the right pedestal sits conspicuously empty—because its twin now anchors the center of Paris.',
    esotericTransmission:
      'Egyptian temples never raised a single obelisk alone; they stood in balanced solar pairs—masculine and feminine, solar and lunar, echoing the later twin Masonic pillars *Jachin* and *Boaz*. In 1830, Viceroy Muhammad Ali gifted the right-hand 3,300-year-old granite shaft of Ramesses II to France in exchange for a mechanical copper clock (which broke on arrival and never kept time). Follow the glowing gold line northwest across the Mediterranean from this empty pedestal straight into **Place de la Concorde** in Paris (Node 06).',
    summary:
      'Monumental New Kingdom sandstone sanctuary on the east bank of the Nile, linked to Karnak by the restored three-kilometer Avenue of Sphinxes.',
    significance:
      'Completes the Egyptian extraction map showing how Europe’s capitals physically incorporated Pharaonic solar architecture.',
    facts: [
      { label: 'Carved', value: 'c. 1250 BCE (Ramesses II)' },
      { label: 'Missing Twin', value: 'Place de la Concorde, Paris' },
      { label: 'Weight', value: '250 metric tons' },
    ],
    placeQuery: 'Luxor Temple Egypt',
    camera3D: { altitude: 80, range: 800, tilt: 60, heading: 150 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-paris-concorde',
    circuitId: 'sovereign-triad',
    stopNumber: 6,
    degreeTitle: 'Node 06 · The Axe Historique',
    name: 'Paris — Luxor Obelisk & Axe Historique',
    shortName: 'Paris Axis',
    region: 'Place de la Concorde, Paris',
    country: 'France',
    lat: 48.8656,
    lng: 2.3212,
    category: 'power',
    correspondences: ['Louvre Pyramid', 'Arc de Triomphe', '26° Solstice Axis'],
    wtfHook:
      'Standing where the Revolutionary guillotine once severed royal heads, Luxor’s 3,300-year-old gold-capped obelisk anchors a razor-straight 8-kilometer ceremonial axis linking the glass Louvre Pyramid, Arc de Triomphe, and Grande Arche.',
    esotericTransmission:
      'Zoom out slightly above Place de la Concorde and sight straight down the **Axe Historique** (*Voie Triomphale*). Running precisely 26° north of west, this monumental corridor locks the modern **Louvre Glass Pyramid** (often whispered to contain 666 panes, actually 673), the Tuileries Gardens, the gilded **Luxor Obelisk** (erected right atop the execution spot of Louis XVI and Marie Antoinette), the Champs-Élysées, the Arc de Triomphe, and the hollow hypercube of La Défense into a single unbroken solar-imperial sightline across Paris.',
    summary:
      'Paris’s largest ceremonial plaza linking the Seine, Tuileries, and Champs-Élysées, centered on the 23-meter pink granite Luxor Obelisk topped with a gold-leaf pyramidion.',
    significance:
      'Continental Europe’s purest surviving example of Pharaonic obelisk urban alignment.',
    facts: [
      { label: 'Installed', value: 'October 25, 1836' },
      { label: 'Axis Length', value: '8 km straight line' },
      { label: 'Gilded Cap', value: 'Added in 1998' },
    ],
    placeQuery: 'Place de la Concorde Obelisk Paris',
    camera3D: { altitude: 35, range: 1100, tilt: 60, heading: 296 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-nyc-needle-fed',
    circuitId: 'sovereign-triad',
    stopNumber: 7,
    degreeTitle: 'Node 07 · The Central Park Needle & Gold Vault',
    name: 'New York — Cleopatra’s Needle & Federal Reserve Axis',
    shortName: 'NYC Obelisk',
    region: 'Manhattan, New York',
    country: 'United States',
    lat: 40.7797,
    lng: -73.9654,
    category: 'power',
    correspondences: ['Masonic Cornerstone', 'Thutmose III Twin', 'Wall St Gold'],
    wtfHook:
      'The literal twin of London’s obelisk stands hidden behind the Metropolitan Museum in Central Park—dedicated in 1881 by 9,000 marching Freemasons who discovered ancient Masonic trowel, square, and plumb emblems cast inside its bronze crabs.',
    esotericTransmission:
      'Look at the transatlantic tether connecting London’s Square Mile to Manhattan! When Khedive Ismail gifted Heliopolis’s *other* Thutmose III obelisk to New York in 1880, William Henry Vanderbilt funded its voyage—and upon raising the 220-ton granite monolith in Central Park, **9,000 Freemasons** marched up Fifth Avenue in full regalia to consecrate its cornerstone, marveling over ancient builder’s tools carved into its Roman-era bronze crab supports. Five miles south down Manhattan bedrock sits the **Federal Reserve Bank of New York**, guarding the largest known vault of sovereign monetary gold on planet Earth eighty feet below street level.',
    summary:
      'Greywacke Knoll directly west of the Metropolitan Museum of Art in Central Park, housing the oldest outdoor human-made monument in the Western Hemisphere.',
    significance:
      'Physically links New York’s global financial nexus directly back to London and Heliopolis via twin Thutmose III shafts.',
    facts: [
      { label: 'Age', value: '~3,500 years old' },
      { label: 'Dedication', value: '9,000 Freemasons (1881)' },
      { label: 'Twin Shaft', value: 'Thames Embankment, London' },
    ],
    placeQuery: 'Cleopatra Needle Central Park New York',
    camera3D: { altitude: 35, range: 850, tilt: 60, heading: 90 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-bis-basel',
    circuitId: 'sovereign-triad',
    stopNumber: 8,
    degreeTitle: 'Node 08 · The Central Bank of Central Banks',
    name: 'BIS Tower — Bank for International Settlements',
    shortName: 'BIS Basel',
    region: 'Basel (Tri-Border)',
    country: 'Switzerland',
    lat: 47.5481,
    lng: 7.5919,
    category: 'power',
    correspondences: ['Immunity Tower', '63 Central Banks', 'Sovereign Vault'],
    wtfHook:
      'A sleek copper-brown circular cylinder in Basel where the world’s 63 central bank governors meet behind closed doors—inside a building legally immune from Swiss police, taxes, and national jurisdiction.',
    esotericTransmission:
      'Most citizens have never heard of the **Bank for International Settlements**, yet initiates of geopolitical architecture know this cylindrical tower sitting right where Switzerland, France, and Germany meet. Founded in 1930 (initially to manage WWI reparations), the BIS operates as the **central bank for central banks**, enjoying sovereign inviolability under Swiss treaty: no national police may enter its premises without permission, its assets cannot be seized, and its bimonthly Economic Consultative Committee meetings gather the chairs of the Fed, ECB, Bank of England, and Bank of Japan without minutes or press.',
    summary:
      'Distinctive 69-meter circular tower rising directly across from Basel SBB railway station, serving as headquarters for 63 member central banks.',
    significance:
      'The discreet continental financial fulcrum positioned directly along the London–Vatican geodesic line.',
    facts: [
      { label: 'Founded', value: 'May 17, 1930' },
      { label: 'Members', value: '63 central banks' },
      { label: 'Status', value: 'Diplomatic immunity' },
    ],
    placeQuery: 'Bank for International Settlements Basel Switzerland',
    camera3D: { altitude: 270, range: 700, tilt: 62, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-cern-geneva',
    circuitId: 'sovereign-triad',
    stopNumber: 9,
    degreeTitle: 'Node 09 · The 27 km Ring & Dancing Shiva',
    name: 'CERN — Large Hadron Collider & Nataraja',
    shortName: 'CERN Geneva',
    region: 'Meyrin, Geneva / France Border',
    country: 'Switzerland / France',
    lat: 46.233,
    lng: 6.0557,
    category: 'power',
    correspondences: ['27 km Subterranean Ring', 'Shiva Nataraja', 'Higgs Field'],
    wtfHook:
      'A 27-kilometer superconducting particle ring buried 100 meters beneath the Franco-Swiss border recreating the first trillionth of a second after the Big Bang—greeted at its entrance by a bronze statue of Shiva, Lord of Cosmic Destruction and Dance.',
    esotericTransmission:
      'Resting right alongside the London–Vatican meridian sits humanity’s grandest modern alchemical crucible. Deep beneath pastoral vineyards, superconducting magnets chilled colder than outer space whip protons to 99.9999991% the speed of light to pry open the fabric of the Higgs vacuum. In 2004, India gifted CERN a two-meter bronze **Shiva Nataraja**—explicitly invoking physicist Fritjof Capra’s parallel between Shiva’s cosmic dance of creation/dissolution and subatomic quantum fields—while its location near ancient Roman *Apolliacum* (Saint-Genis-Pouilly) fuels endless fringe speculation over dimensional rifts and technological alchemy.',
    summary:
      'World’s largest particle physics laboratory straddling the Swiss-French border, home to the 27-km Large Hadron Collider, ATLAS, CMS, and the wooden Globe of Science.',
    significance:
      'The supreme modern scientific temple probing the deepest material substrate of reality.',
    facts: [
      { label: 'Ring Circumference', value: '27 kilometers' },
      { label: 'Magnet Temp', value: '1.9 Kelvin (-271.3°C)' },
      { label: 'Courtyard Icon', value: 'Shiva Nataraja (2004)' },
    ],
    placeQuery: 'CERN Meyrin Switzerland',
    camera3D: { altitude: 430, range: 1600, tilt: 58, heading: 310 },
    defaultZoom2D: 15,
  },
  {
    id: 'triad-denver-airport',
    circuitId: 'sovereign-triad',
    stopNumber: 10,
    degreeTitle: 'Node 10 · The New World Capstone Airport',
    name: 'Denver International Airport — Blucifer & Capstone',
    shortName: 'Denver Airport',
    region: 'Denver, Colorado',
    country: 'United States',
    lat: 39.8561,
    lng: -104.6737,
    category: 'power',
    correspondences: ['New World Airport Comm.', '32-ft Blue Mustang', '53 sq mi Footprint'],
    wtfHook:
      'America’s largest airport footprint (53 square miles) greets travelers with a 32-foot glowing-red-eyed blue horse that killed its own sculptor, apocalyptic peace murals, gargoyles in suitcases, and a Freemasonic capstone dedicated to the "New World Airport Commission."',
    esotericTransmission:
      'If Washington is the 18th-century Masonic capital, Denver International Airport (opened 1995, $2 billion over budget) is the 21st century’s strangest public-art puzzle. Examine its physical details: a sprawling 53-square-mile complex—twice the size of Manhattan—with miles of abandoned automated baggage tunnels beneath the concourses; a bronze Freemasonic square-and-compasses time-capsule plaque engraved to a **New World Airport Commission** that didn’t formally exist; Leo Tanguma’s giant murals depicting gas-masked soldiers and children burning weapons; and sculptor Luis Jiménez’s rearing cobalt-blue **Mustang ("Blucifer")** whose glowing crimson eyes watch every incoming car after a severed fiberglass torso tragically killed its creator in his studio.',
    summary:
      'Distinctive white Teflon-fiberglass peaked-tent terminal rising out of the High Plains 25 miles northeast of downtown Denver, flanked by six sprawling runways.',
    significance:
      'Modern America’s ultimate nexus of monumental public-infrastructure mythology and overt Masonic capstone symbolism.',
    facts: [
      { label: 'Land Area', value: '53 sq mi (137 km²)' },
      { label: 'Capstone', value: 'March 19, 1994 (Masonic)' },
      { label: 'Statue', value: '32-ft Blue Mustang' },
    ],
    placeQuery: 'Denver International Airport Colorado',
    camera3D: { altitude: 1655, range: 3500, tilt: 58, heading: 180 },
    defaultZoom2D: 14,
  },
  {
    id: 'triad-astana-pyramid',
    circuitId: 'sovereign-triad',
    stopNumber: 11,
    degreeTitle: 'Node 11 · The Steppe Pyramid of Peace',
    name: 'Astana — Pyramid of Peace & Baiterek Axis',
    shortName: 'Astana Pyramid',
    region: 'Astana (Nur-Sultan)',
    country: 'Kazakhstan',
    lat: 51.1231,
    lng: 71.4636,
    category: 'power',
    correspondences: ['62 m Glass Pyramid', 'World Tree Egg', 'Foster Geometry'],
    wtfHook:
      'Built from scratch on the frozen Central Asian steppe in 1997, this futuristic capital aligns a 62-meter glass-and-granite Pyramid of World Religions directly with a golden "Tree of Life" tower cradling a giant golden solar orb.',
    esotericTransmission:
      'Zoom onto Astana’s monumental central axis designed by Lord Norman Foster and Kisho Kurokawa: it reads like a brand-new 21st-century Initiation City planted directly at the geopolitical heart of Eurasia. At the eastern anchor stands the **Palace of Peace and Reconciliation**, a mathematically exact 62×62-meter steel-and-glass pyramid hosting the triennial Congress of Leaders of World and Traditional Religions inside a circular sun-lit summit chamber perched directly above an underground opera house. Sight dead-straight west down the ceremonial boulevard: it pierces the Presidential Palace (*Ak Orda*), the 97-meter **Baiterek** tower (Samruk’s golden solar egg in the World Tree), and terminates inside the giant translucent tent of Khan Shatyr.',
    summary:
      'A symmetrical neo-futurist ceremonial axis cutting across the Ishim River in the planned capital of Kazakhstan.',
    significance:
      'The most explicit 21st-century realization of monumental solar-pyramid urban planning anywhere on Earth.',
    facts: [
      { label: 'Pyramid Size', value: '62 m high × 62 m base' },
      { label: 'Architect', value: 'Norman Foster (2006)' },
      { label: 'Summit Room', value: 'World Religions Council' },
    ],
    placeQuery: 'Palace of Peace and Reconciliation Astana Kazakhstan',
    camera3D: { altitude: 350, range: 1500, tilt: 60, heading: 270 },
    defaultZoom2D: 15,
  },
  {
    id: 'triad-temple-mount',
    circuitId: 'sovereign-triad',
    stopNumber: 12,
    degreeTitle: 'Node 12 · The Foundation Stone of Three Worlds',
    name: 'Jerusalem — Temple Mount & Foundation Stone',
    shortName: 'Temple Mount',
    region: 'Old City, Jerusalem',
    country: 'Israel / Palestine',
    lat: 31.7781,
    lng: 35.2354,
    category: 'power',
    correspondences: ['Even HaShetiya', 'Solomon’s Axis', 'Templar HQ'],
    wtfHook:
      'A single 35-acre limestone platform holding the Foundation Stone from which Jewish tradition says the world was woven, where Solomon’s Temple stood, where Muhammad ascended on the Night Journey, and where the Knights Templar headquartered for 70 years.',
    esotericTransmission:
      'Every thread of the Western Sovereign Triad—the Knights Templar of London’s Temple Church, the Papacy of Rome, and the Hiram Abiff Solomonic allegory of Washington’s Scottish Rite—converges upon this single bedrock outcrop: the **Even HaShetiya** ("Foundation Stone") beneath the golden octagon of the **Dome of the Rock** (691 CE). For seventy years during the Crusades, the Poor Fellow-Soldiers of Christ and of the Temple of Solomon (**Knights Templar**) bivouacked directly inside the vaulted chambers beneath Al-Aqsa ("Solomon’s Stables"), returning to Europe with immense wealth, Gothic sacred geometry, and international banking letters of credit.',
    summary:
      'Elevated Herodian stone esplanade crowning Mount Moriah in the Old City of Jerusalem, dominated by the gilded octagonal Dome of the Rock and Al-Aqsa Mosque.',
    significance:
      'The spiritual and geopolitical fulcrum of the Abrahamic world and the mythic blueprint of Western architectural esotericism.',
    facts: [
      { label: 'Platform Area', value: '144,000 m² (35 acres)' },
      { label: 'Dome Built', value: '691 CE (Octagonal)' },
      { label: 'Templar Seat', value: '1119 – 1187 CE' },
    ],
    placeQuery: 'Dome of the Rock Jerusalem',
    camera3D: { altitude: 740, range: 900, tilt: 60, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'triad-brussels-nato',
    circuitId: 'sovereign-triad',
    stopNumber: 13,
    degreeTitle: 'Node 13 · The Continental Command Hub',
    name: 'Brussels — European Quarter & NATO Star',
    shortName: 'Brussels Axis',
    region: 'Brussels-Capital Region',
    country: 'Belgium',
    lat: 50.8796,
    lng: 4.4264,
    category: 'power',
    correspondences: ['Interlocking Fingers', 'Compass Star', 'Transatlantic Bridge'],
    wtfHook:
      'Positioned almost dead-on the geodesic line between London and Basel, NATO’s sprawling glass headquarters forms interlocking architectural fingers beside the European Union’s Schuman diplomatic district.',
    esotericTransmission:
      'Look closely at the glowing transatlantic geometry: drawing a great circle from the **City of London** to **Vatican City** slices right past **Brussels** and **Basel**, creating a continuous northwest–southeast spine of modern transnational governance across Europe. NATO’s 2018 headquarters—shaped like eight interlocking architectural fingers symbolizing alliance unity, fronted by the famous four-pointed stainless-steel **Compass Rose Star**—forms the operational bridge tying Washington’s Pentagon to Europe’s capitals.',
    summary:
      'The Boulevard Léopold III NATO headquarters campus and nearby European Commission / Parliament district in Brussels.',
    significance:
      'Anchors the military-diplomatic mid-span between London, continental Europe, and Washington D.C.',
    facts: [
      { label: 'HQ Area', value: '250,000 m²' },
      { label: 'Emblem', value: 'Four-Point Compass Star' },
      { label: 'Alignment', value: 'London–Vatican spine' },
    ],
    placeQuery: 'NATO Headquarters Brussels Belgium',
    camera3D: { altitude: 55, range: 1300, tilt: 58, heading: 320 },
    defaultZoom2D: 15,
  },
  {
    id: 'triad-scottish-rite-dc',
    circuitId: 'sovereign-triad',
    stopNumber: 14,
    degreeTitle: 'Node 14 · The House of the Temple (13 Blocks North)',
    name: 'House of the Temple — 33° Supreme Council HQ',
    shortName: 'House of Temple',
    region: '16th Street NW, Washington, D.C.',
    country: 'United States',
    lat: 38.9136,
    lng: -77.0365,
    category: 'power',
    correspondences: ['33 Ionic Columns', 'Mausoleum of Halicarnassus', 'Albert Pike Tomb'],
    wtfHook:
      'Exactly thirteen blocks due north of the White House stands a colossal limestone replica of the ancient Mausoleum of Halicarnassus—ringed by thirty-three 33-foot-tall Ionic columns and guarded by two 17-ton stone sphinxes.',
    esotericTransmission:
      'No initiate’s map of Washington is complete without zooming straight down onto **1733 16th Street NW**. Modeled by John Russell Pope after the ancient Wonder of the World at Halicarnassus, the **House of the Temple** serves as world headquarters of the Supreme Council, 33°, Southern Jurisdiction—relocated here from Charleston (Parallel 33, Stop 12). Count its architectural numbers: **33** limestone Ionic columns, each exactly **33 feet** tall; twin 17-ton granite sphinxes representing Wisdom and Power; and inside its dark marble walls lies the entombment of Sovereign Grand Commander **Albert Pike** (*Morals and Dogma*) beneath a stepped pyramidal roof capping the 16th Street Meridian directly aligned with the White House.',
    summary:
      'Monumental neoclassical Masonic temple on Washington’s 16th Street Meridian housing a 250,000-volume esoteric and historical library and the Temple Room.',
    significance:
      'Physically links Parallel 33’s Charleston 33rd-Degree origin directly into the exact north–south meridian axis of the White House.',
    facts: [
      { label: 'Columns', value: '33 columns × 33 ft tall' },
      { label: 'Completed', value: '1915 (John Russell Pope)' },
      { label: 'Meridian', value: '13 blocks due N of White House' },
    ],
    placeQuery: 'House of the Temple Washington DC',
    camera3D: { altitude: 35, range: 600, tilt: 62, heading: 270 },
    defaultZoom2D: 17,
  },
];

export const POWER_TRIAD_ARCS: CircuitArc[] = [
  {
    id: 'triad-primary-triangle',
    label: 'The Sovereign Triad (London ↔ Vatican ↔ Washington D.C.)',
    color: '#ef5350ee',
    strokeColor2D: '#ef5350',
    width: 3.8,
    geodesic: true,
    path: [
      { lat: 51.5086, lng: -0.1204 }, // City of London
      { lat: 41.9022, lng: 12.4573 }, // Vatican City
      { lat: 38.8895, lng: -77.0353 }, // Washington D.C.
      { lat: 51.5086, lng: -0.1204 }, // Close back to City of London
    ],
  },
  {
    id: 'triad-obelisk-heliopolis-london',
    label: 'Heliopolis → Vatican → London Obelisk Lineage',
    color: '#e8b959e6',
    strokeColor2D: '#e8b959',
    width: 2.5,
    geodesic: true,
    path: [
      { lat: 30.1294, lng: 31.3075 }, // Heliopolis
      { lat: 41.9022, lng: 12.4573 }, // Vatican
      { lat: 47.5481, lng: 7.5919 }, // BIS Basel
      { lat: 50.8796, lng: 4.4264 }, // Brussels
      { lat: 51.5086, lng: -0.1204 }, // City of London
    ],
  },
  {
    id: 'triad-obelisk-luxor-paris-nyc-denver',
    label: 'Luxor → Paris → New York → D.C. → Denver Axis',
    color: '#f5b841cc',
    strokeColor2D: '#f5b841',
    width: 2.2,
    geodesic: true,
    path: [
      { lat: 25.6995, lng: 32.639 }, // Luxor
      { lat: 48.8656, lng: 2.3212 }, // Paris Concorde
      { lat: 40.7797, lng: -73.9654 }, // NYC Cleopatra Needle
      { lat: 38.8895, lng: -77.0353 }, // Washington Monument
      { lat: 39.8561, lng: -104.6737 }, // Denver Airport
    ],
  },
  {
    id: 'triad-eastern-eurasia',
    label: 'Vatican → Jerusalem → Astana Axis',
    color: '#e07a5fcc',
    strokeColor2D: '#e07a5f',
    width: 2.0,
    geodesic: true,
    path: [
      { lat: 41.9022, lng: 12.4573 }, // Vatican
      { lat: 31.7781, lng: 35.2354 }, // Temple Mount
      { lat: 51.1231, lng: 71.4636 }, // Astana Pyramid
    ],
  },
];
