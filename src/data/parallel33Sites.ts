export type AnomalyCategory =
  | 'enigma'
  | 'engineering'
  | 'geological'
  | 'cold-war'
  | 'oceanic';

export interface ParallelSite {
  id: string;
  stopNumber: number;
  name: string;
  shortName: string;
  region: string;
  country: string;
  lat: number; // Strictly 32.00°N to 34.00°N
  lng: number;
  category: AnomalyCategory;
  wtfHook: string;
  summary: string;
  significance: string;
  placeQuery: string; // Used to enrich with live Google Maps Places API (New)
  facts: Array<{ label: string; value: string }>;
  camera3D: {
    altitude: number;
    range: number;
    tilt: number;
    heading: number;
  };
  defaultZoom2D: number;
}

export const CATEGORY_META: Record<
  AnomalyCategory,
  { label: string; color: string; hex: number }
> = {
  enigma: { label: 'Cultural & Ancient Enigma', color: '#e8b959', hex: 0xe8b959 },
  engineering: { label: 'Audacious Engineering', color: '#58b4d1', hex: 0x58b4d1 },
  geological: { label: 'Geological Extreme', color: '#5ec99a', hex: 0x5ec99a },
  'cold-war': { label: 'Military & Atomic Relic', color: '#e0725c', hex: 0xe0725c },
  oceanic: { label: 'Oceanic Isolation', color: '#7ea6f5', hex: 0x7ea6f5 },
};

/**
 * 17 independently researched, verified real-world anomalies strictly within
 * 32.00°N to 34.00°N, ordered West-to-East around the entire 33rd parallel
 * (oceans included) for a seamless 360° circumglobal expedition.
 */
export const PARALLEL_33_SITES: ParallelSite[] = [
  {
    id: 'salvation-mountain',
    stopNumber: 1,
    name: 'Salvation Mountain & Slab City',
    shortName: 'Salvation Mountain',
    region: 'Colorado Desert, California',
    country: 'United States',
    lat: 33.2542,
    lng: -115.4728,
    category: 'enigma',
    wtfHook:
      'A 50-foot technicolor adobe hill painted with 100,000 gallons of house paint, guarding an off-grid anarchist city built on a demolished WWII artillery base.',
    summary:
      'Beside the shrinking, hypersaline Salton Sea in southern California’s brutal Imperial Valley, folk artist Leonard Knight spent 28 years hand-molding straw, desert clay, and discarded telephone poles into a psychedelic folk-art cathedral. Just yards past it lies Slab City—a lawless, electricity-free RV settlement sprawled across the bare concrete foundations of Camp Dunlap.',
    significance:
      'Together with the accidental inland Salton Sea nearby (formed when an irrigation canal breached in 1905), this slice of 33.25°N exposes what happens when desert engineering fails and American counterculture improvises on the ruins.',
    placeQuery: 'Salvation Mountain Niland California',
    facts: [
      { label: 'Paint Applied', value: '~100,000 gallons' },
      { label: 'Nearest Town', value: 'Niland, CA (6 km)' },
      { label: 'Summer Highs', value: '47°C / 117°F' },
    ],
    camera3D: { altitude: -40, range: 420, tilt: 62, heading: 35 },
    defaultZoom2D: 18,
  },
  {
    id: 'blythe-intaglios',
    stopNumber: 2,
    name: 'The Blythe Intaglios',
    shortName: 'Blythe Intaglios',
    region: 'Mojave / Sonoran Border, California',
    country: 'United States',
    lat: 33.8003,
    lng: -114.5383,
    category: 'enigma',
    wtfHook:
      '171-foot human figures scraped into black desert stone that went completely unseen by outsiders until a pilot accidentally glanced down in 1932.',
    summary:
      'Carved onto a bleak gravel terrace above the Colorado River by scraping away dark desert varnish to expose pale soil beneath, six colossal geoglyphs depict sprawling anthropomorphic giants, a four-legged mountain lion, and a geometric spiral. From ground level they look like faint rocky trails; from the air they snap into unmistakable monumental figures.',
    significance:
      'Created between 450 and 2,000 years ago by ancestral Quechan and Mojave peoples, the intaglios are North America’s closest counterpart to Peru’s Nazca Lines—engineered explicitly for a perspective no human builder could physically inhabit.',
    placeQuery: 'Blythe Intaglios California',
    facts: [
      { label: 'Largest Figure', value: '52 m (171 ft) long' },
      { label: 'Aerial Rediscovery', value: '1932 (George Palmer)' },
      { label: 'Technique', value: 'Desert varnish scraping' },
    ],
    camera3D: { altitude: 130, range: 520, tilt: 32, heading: 15 },
    defaultZoom2D: 18,
  },
  {
    id: 'amarg-boneyard',
    stopNumber: 3,
    name: '309th AMARG — "The Boneyard"',
    shortName: 'The Boneyard',
    region: 'Tucson, Arizona',
    country: 'United States',
    lat: 32.1714,
    lng: -110.8468,
    category: 'cold-war',
    wtfHook:
      'More than 4,000 fighter jets, strategic bombers, and cargo planes parked wingtip-to-wingtip in razor-straight rows across 2,600 acres of cactus desert.',
    summary:
      'Zoom into the southeastern edge of Tucson and the desert floor dissolves into surreal geometric mosaics of B-52 Stratofortresses, F-16s, C-130 Hercules transports, and Cold War relics. The 309th Aerospace Maintenance and Regeneration Group chose this exact latitude because Tucson’s low humidity and hard alkaline caliche soil let heavy aircraft sit directly on open dirt without sinking or rusting.',
    significance:
      'Worth roughly $35 billion in stored airframes and spare parts, the Boneyard is the largest aircraft storage facility on Earth—and one of the most jaw-dropping man-made textures visible in satellite imagery along the 33rd parallel.',
    placeQuery: '309th Aerospace Maintenance and Regeneration Group Tucson',
    facts: [
      { label: 'Stored Aircraft', value: '~4,000+ airframes' },
      { label: 'Footprint', value: '10.5 km² (2,600 acres)' },
      { label: 'Soil Preservation', value: 'Alkaline caliche clay' },
    ],
    camera3D: { altitude: 790, range: 1600, tilt: 58, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'biosphere-2',
    stopNumber: 4,
    name: 'Biosphere 2',
    shortName: 'Biosphere 2',
    region: 'Oracle, Arizona',
    country: 'United States',
    lat: 32.5788,
    lng: -110.8506,
    category: 'engineering',
    wtfHook:
      'A gleaming stepped glass space-colony pyramid containing a living coral-reef ocean and tropical rainforest in the middle of the Sonoran Desert.',
    summary:
      'Rising from the foothills of the Santa Catalina Mountains north of Tucson, this 3.14-acre steel-and-glass spaceframe encloses five miniature Earth biomes—including a 25-foot-deep saltwater ocean with a wave machine, mangrove estuary, fog desert, and rainforest. In 1991, eight crew members sealed themselves inside for two full years to test whether humans could build a self-sustaining colony on Mars.',
    significance:
      'Though oxygen-absorbing concrete and carbon imbalances forced outside intervention during the original mission, Biosphere 2 remains the largest closed ecological research structure ever constructed, now operated by the University of Arizona to study climate stress.',
    placeQuery: 'Biosphere 2 Oracle Arizona',
    facts: [
      { label: 'Glass Panels', value: '6,500 sealed panes' },
      { label: 'Enclosed Volume', value: '204,000 m³' },
      { label: 'Original Mission', value: '1991–1993 (8 crew)' },
    ],
    camera3D: { altitude: 1170, range: 620, tilt: 63, heading: 315 },
    defaultZoom2D: 17,
  },
  {
    id: 'trinity-site',
    stopNumber: 5,
    name: 'Trinity Site — Ground Zero',
    shortName: 'Trinity Site',
    region: 'Jornada del Muerto, New Mexico',
    country: 'United States',
    lat: 33.6772,
    lng: -106.4753,
    category: 'cold-war',
    wtfHook:
      'A lone black lava-rock obelisk inside a fenced desert circle where humanity first split the atom and melted the sand into radioactive green glass.',
    summary:
      'Set in the stark Tularosa Basin—named Jornada del Muerto ("Journey of the Dead Man") by Spanish conquistadors—this quiet, wind-scoured patch of White Sands Missile Range hosted the detonation of the plutonium "Gadget" at 5:29 a.m. on July 16, 1945. The 21-kiloton blast vaporized the 100-foot steel shot tower and fused the arkosic desert sand into a glassy green crust dubbed Trinitite.',
    significance:
      'Open to the public only twice a year, Trinity Site marks the exact geographic hinge between the pre-nuclear and atomic eras—and anchors the 33rd parallel’s uncanny concentration of Cold War aerospace and weapons testing infrastructure.',
    placeQuery: 'Trinity Site New Mexico',
    facts: [
      { label: 'Detonation Date', value: 'July 16, 1945' },
      { label: 'Blast Yield', value: '~21 kilotons TNT' },
      { label: 'Mineral Created', value: 'Trinitite glass' },
    ],
    camera3D: { altitude: 1500, range: 1100, tilt: 54, heading: 20 },
    defaultZoom2D: 16,
  },
  {
    id: 'poverty-point',
    stopNumber: 6,
    name: 'Poverty Point Earthworks',
    shortName: 'Poverty Point',
    region: 'West Carroll Parish, Louisiana',
    country: 'United States',
    lat: 32.6367,
    lng: -91.4114,
    category: 'enigma',
    wtfHook:
      'Six colossal concentric earthen amphitheater ridges built 3,400 years ago by hunter-gatherers with no farms, no wheels, and no draft animals.',
    summary:
      'Sprawled across the flat Mississippi alluvial plain in northeastern Louisiana, six nested C-shaped ridges span nearly three-quarters of a mile across, anchored by a 72-foot-tall bird-shaped earthen mound. Archaeologists long assumed monumental urban architecture required settled agriculture—until excavations proved Poverty Point’s builders were mobile fishers and foragers who hauled 2 million cubic yards of soil in woven baskets.',
    significance:
      'Artifacts unearthed here include copper from the Great Lakes and soapstone from the Appalachians, proving that 1,400 BCE North America supported continental trade networks converging on this exact bayou at 32.6°N.',
    placeQuery: 'Poverty Point World Heritage Site Louisiana',
    facts: [
      { label: 'Earth Moved', value: '~1.5 million m³' },
      { label: 'Outer Diameter', value: '1.2 km (0.75 mi)' },
      { label: 'Era Built', value: '1700–1100 BCE' },
    ],
    camera3D: { altitude: 30, range: 1850, tilt: 55, heading: 280 },
    defaultZoom2D: 15,
  },
  {
    id: 'fort-sumter',
    stopNumber: 7,
    name: 'Fort Sumter',
    shortName: 'Fort Sumter',
    region: 'Charleston Harbor, South Carolina',
    country: 'United States',
    lat: 32.7522,
    lng: -79.8747,
    category: 'engineering',
    wtfHook:
      'A five-sided brick sea citadel engineered straight onto a submerged harbor sandbar by dumping 70,000 tons of New England granite into the Atlantic.',
    summary:
      'Floating like a geometric battleship at the throat of Charleston Harbor, Fort Sumter doesn’t sit on a natural island—engineers created its 2.4-acre foundation from scratch beginning in 1829 by shipping granite boulders down the coast and building 50-foot-high masonry walls directly over the shoal. Thirty-four hours of Confederate bombardment in April 1861 shattered its upper tiers and ignited the American Civil War.',
    significance:
      'As the eastern North American gateway where the 33rd parallel plunges off the continent into the Atlantic Ocean, Fort Sumter stands as an artificial fortress guarding a shifting tidal channel.',
    placeQuery: 'Fort Sumter National Monument Charleston',
    facts: [
      { label: 'Foundation', value: '70,000 tons of granite' },
      { label: 'Original Wall Height', value: '15 m (50 ft)' },
      { label: 'First Shots Fired', value: 'April 12, 1861' },
    ],
    camera3D: { altitude: 5, range: 460, tilt: 64, heading: 45 },
    defaultZoom2D: 18,
  },
  {
    id: 'bermuda-seamount',
    stopNumber: 8,
    name: 'Bermuda — Royal Naval Dockyard & Seamount',
    shortName: 'Bermuda Seamount',
    region: 'Sargasso Sea, North Atlantic',
    country: 'Bermuda',
    lat: 32.3278,
    lng: -64.8342,
    category: 'oceanic',
    wtfHook:
      'A coral-capped extinct volcano rising 4,000 meters out of the abyssal Atlantic, ringed by turquoise reefs in the middle of a sea with no shores.',
    summary:
      'Over 1,000 kilometers east of Cape Hatteras—surrounded in every direction by deep indigo abyss—Bermuda is the limestone cap of a submerged volcanic cone thrust up from the seafloor 30 million years ago. Warm Gulf Stream eddies nurture Earth’s northernmost coral reef ecosystem here, while the surrounding Sargasso Sea is the only sea on the planet bounded exclusively by ocean currents rather than coastlines.',
    significance:
      'Its razor-sharp sunken reef ring claimed hundreds of ships over five centuries—fueling Bermuda Triangle lore—and made the island’s limestone fortress at the Royal Naval Dockyard Britain’s "Gibraltar of the West."',
    placeQuery: 'Royal Naval Dockyard Bermuda',
    facts: [
      { label: 'Seamount Height', value: '~4,000 m from seabed' },
      { label: 'Nearest Mainland', value: '1,035 km (North Carolina)' },
      { label: 'Reef Distinction', value: 'Northernmost coral reefs' },
    ],
    camera3D: { altitude: 10, range: 1450, tilt: 62, heading: 145 },
    defaultZoom2D: 15,
  },
  {
    id: 'madeira-runway',
    stopNumber: 9,
    name: 'Madeira Airport Ocean Viaduct Runway',
    shortName: 'Madeira Runway',
    region: 'Santa Cruz, Madeira',
    country: 'Portugal',
    lat: 32.6942,
    lng: -16.7781,
    category: 'engineering',
    wtfHook:
      'An international wide-body jet runway perched 50 meters above the crashing Atlantic Ocean on 180 giant concrete stilts—with a highway running underneath.',
    summary:
      'Madeira is a jagged volcanic peak plunged directly into the eastern Atlantic, leaving almost no flat land. When its notoriously short 1,600-meter cliffside runway proved perilous for commercial jets, engineers solved the problem in 2000 by extending the runway 1,000 meters straight over the sea on a colossal reinforced-concrete bridge deck supported by 180 three-meter-wide pillars anchored into the surf.',
    significance:
      'Winner of the IABSE Outstanding Structure Award, pilots must execute a dramatic curved visual approach past sheer mountain cliffs before touching down atop a giant concrete pier over the Atlantic.',
    placeQuery: 'Madeira Airport Santa Cruz Portugal',
    facts: [
      { label: 'Support Columns', value: '180 concrete pillars' },
      { label: 'Clearance Over Sea', value: 'Up to 50 meters' },
      { label: 'Under-Deck Features', value: 'Highway & sports pitches' },
    ],
    camera3D: { altitude: 58, range: 1300, tilt: 66, heading: 235 },
    defaultZoom2D: 16,
  },
  {
    id: 'ifrane-morocco',
    stopNumber: 10,
    name: 'Ifrane — "Little Switzerland" of Africa',
    shortName: 'Ifrane Alpine Town',
    region: 'Middle Atlas, Morocco',
    country: 'Morocco',
    lat: 33.5333,
    lng: -5.1167,
    category: 'enigma',
    wtfHook:
      'Steep red-roofed Bavarian chalets, manicured alpine parks, ski lifts, and the coldest temperature ever recorded in Africa—less than two hours from Saharan sands.',
    summary:
      'Drop into Ifrane from space and you would swear the coordinates malfunctioned and dropped you into the Swiss Alps. Perched at 1,665 meters in Morocco’s cedar-forested Middle Atlas Mountains, the town was designed in 1929 by French colonial administrators as a cool "hill station," complete with pitched chalet roofs built specifically to shed heavy winter snow.',
    significance:
      'In February 1935, Ifrane recorded −23.9°C (−11°F)—still the lowest temperature ever measured on the entire African continent—proving how dramatically elevation warps climate along the 33rd parallel.',
    placeQuery: 'Ifrane Morocco',
    facts: [
      { label: 'Record Low Temp', value: '−23.9°C (Africa record)' },
      { label: 'Elevation', value: '1,665 m (5,463 ft)' },
      { label: 'Founded', value: '1929 (Garden City plan)' },
    ],
    camera3D: { altitude: 1665, range: 1400, tilt: 60, heading: 15 },
    defaultZoom2D: 15,
  },
  {
    id: 'matmata-tunisia',
    stopNumber: 11,
    name: 'Matmata Troglodyte Pits',
    shortName: 'Matmata Pits',
    region: 'Gabès Governorate, Tunisia',
    country: 'Tunisia',
    lat: 33.5389,
    lng: 9.9667,
    category: 'enigma',
    wtfHook:
      'A lunar plain pockmarked with giant circular craters—except each crater is the open-air courtyard of an underground home.',
    summary:
      'Instead of building walls upward into Tunisia’s scorching semi-desert sun, Amazigh (Berber) builders dug wide, vertical circular pits straight down into soft calcareous sandstone, then tunneled cool vaulted bedrooms, kitchens, and granaries horizontally into the pit walls. From above, entire neighborhoods vanish into cratered terrain.',
    significance:
      'Matmata’s passive subterranean thermal architecture keeps interiors near 20°C year-round without electricity—and looked so alien to George Lucas in 1976 that he filmed Luke Skywalker’s Tatooine homestead right inside Hotel Sidi Driss.',
    placeQuery: 'Matmata Tunisia',
    facts: [
      { label: 'Pit Depth', value: '7–10 meters deep' },
      { label: 'Thermal Stability', value: '~20°C interior year-round' },
      { label: 'Film Landmark', value: 'Hotel Sidi Driss (1976)' },
    ],
    camera3D: { altitude: 430, range: 950, tilt: 58, heading: 300 },
    defaultZoom2D: 17,
  },
  {
    id: 'sea-of-galilee',
    stopNumber: 12,
    name: 'Sea of Galilee — Sunken Rift Basin',
    shortName: 'Sea of Galilee',
    region: 'Jordan Rift Valley',
    country: 'Israel',
    lat: 32.8231,
    lng: 35.5831,
    category: 'geological',
    wtfHook:
      'A sparkling freshwater inland sea sitting 214 meters BELOW global ocean level, cradled inside an active tectonic fracture zone.',
    summary:
      'Less than 45 kilometers inland from the Mediterranean, the land plunges violently downward into the Dead Sea Transform fault—where the Arabian and African tectonic plates slide past one another. Filling the northern trough is the Sea of Galilee (Lake Kinneret), Earth’s lowest freshwater lake and second-lowest body of water overall.',
    significance:
      'Because cool air spills off the surrounding Golan Heights and Galilean hills into the sunken warm basin, the lake generates sudden violent squalls out of clear skies—a meteorological quirk recorded in antiquity and still measured by modern radar.',
    placeQuery: 'Sea of Galilee',
    facts: [
      { label: 'Surface Elevation', value: '−214 m (−702 ft)' },
      { label: 'Max Depth', value: '43 m (141 ft)' },
      { label: 'Tectonic Setting', value: 'Dead Sea Transform Fault' },
    ],
    camera3D: { altitude: -210, range: 16500, tilt: 56, heading: 20 },
    defaultZoom2D: 11,
  },
  {
    id: 'taq-kasra',
    stopNumber: 13,
    name: 'Taq Kasra — Arch of Ctesiphon',
    shortName: 'Taq Kasra',
    region: 'Salman Pak, Tigris Plain',
    country: 'Iraq',
    lat: 33.0936,
    lng: 44.5808,
    category: 'engineering',
    wtfHook:
      'A 37-meter-tall parabolic brick vault—still the world’s largest single-span unreinforced brickwork arch—standing completely alone in the Mesopotamian dust.',
    summary:
      'Just south of Baghdad beside a sweeping oxbow of the Tigris River, a solitary monumental facade erupts from the flat alluvial plain. Built around 540 CE as the imperial audience hall of Sassanian Persian Emperor Khosrow I in the ancient metropolis of Ctesiphon, its soaring catenary barrel vault was laid using angled baked bricks without wooden scaffolding, steel rebar, or modern mortar.',
    significance:
      'For nearly 1,500 years, while the rest of Ctesiphon dissolved back into river silt, Taq Kasra defied earthquakes and Tigris floods—remaining a structural enigma that modern architects still study.',
    placeQuery: 'Taq Kasra Ctesiphon Iraq',
    facts: [
      { label: 'Vault Height', value: '37 m (121 ft)' },
      { label: 'Clear Span', value: '25.5 m (84 ft)' },
      { label: 'Built', value: 'c. 540 CE (Sassanian)' },
    ],
    camera3D: { altitude: 36, range: 680, tilt: 60, heading: 75 },
    defaultZoom2D: 17,
  },
  {
    id: 'key-monastery',
    stopNumber: 14,
    name: 'Key Monastery (Kye Gompa)',
    shortName: 'Key Monastery',
    region: 'Spiti Valley, Himachal Pradesh',
    country: 'India',
    lat: 32.2978,
    lng: 78.0119,
    category: 'enigma',
    wtfHook:
      'A thousand-year-old whitewashed Tibetan fortress monastery stacked like a honeycomb up a sheer desert mountain cone at 4,166 meters.',
    summary:
      'In the stark trans-Himalayan cold desert of Spiti Valley—cut off by snow passes for half the year—a jagged conical peak rises directly above the braided glacial floodplains of the Spiti River. Clinging to its summit is Key Monastery, a labyrinth of narrow corridors, low wooden doors, and stacked box-like shrines built over centuries as a fortified refuge against raids and earthquakes.',
    significance:
      'Standing more than four vertical kilometers higher than the Sea of Galilee along the exact same latitude band, Key Monastery dramatizes the Himalayan tectonic collision lifting the 33rd parallel into the stratosphere.',
    placeQuery: 'Key Monastery Spiti Valley India',
    facts: [
      { label: 'Elevation', value: '4,166 m (13,668 ft)' },
      { label: 'Founded', value: '11th Century CE' },
      { label: 'Architecture', value: 'Pasada fortified style' },
    ],
    camera3D: { altitude: 4166, range: 1150, tilt: 64, heading: 140 },
    defaultZoom2D: 16,
  },
  {
    id: 'pangong-tso',
    stopNumber: 15,
    name: 'Pangong Tso — Sky-High Saltwater Sea',
    shortName: 'Pangong Tso',
    region: 'Ladakh, Himalayas',
    country: 'India / Tibet',
    lat: 33.7179,
    lng: 78.8968,
    category: 'geological',
    wtfHook:
      'A 134-kilometer electric-blue saltwater lake trapped at 4,225 meters altitude between barren Himalayan peaks—that freezes solid despite its salt.',
    summary:
      'Stretching like a luminous sapphire ribbon through the high Changtang passes of Ladakh, Pangong Tso is an endorheic (landlocked) basin with no outlet to any ocean. Ancient marine sediments and glacial evaporation leave its crystal-clear waters brackish and devoid of fish, shifting dramatically from deep cobalt to turquoise and violet as sunlight moves across the surrounding 6,000-meter ridges.',
    significance:
      'It marks the high-altitude zenith of the 33rd parallel—sitting near the Karakoram Fault where the Indian subcontinent continues driving northward into Eurasia.',
    placeQuery: 'Pangong Tso Ladakh',
    facts: [
      { label: 'Elevation', value: '4,225 m (13,862 ft)' },
      { label: 'Length', value: '134 km (83 mi)' },
      { label: 'Hydrology', value: 'Endorheic saline basin' },
    ],
    camera3D: { altitude: 4230, range: 18500, tilt: 64, heading: 110 },
    defaultZoom2D: 11,
  },
  {
    id: 'hashima-island',
    stopNumber: 16,
    name: 'Hashima Island (Gunkanjima — "Battleship Island")',
    shortName: 'Battleship Island',
    region: 'Nagasaki Prefecture, East China Sea',
    country: 'Japan',
    lat: 32.6278,
    lng: 129.7383,
    category: 'engineering',
    wtfHook:
      'A 6.3-hectare concrete fortress reef in the open sea that once packed 5,259 people into Japan’s first high-rise apartments—before everyone vanished overnight.',
    summary:
      'Fifteen kilometers off Nagasaki harbor floats a jagged concrete silhouette that looks unmistakably like an armored dreadnought battleship. Beginning in 1887, Mitsubishi expanded a tiny sea reef with towering typhoon seawalls to tap rich undersea coal seams extending deep beneath the ocean floor. To house miners and their families, engineers built dense multi-story concrete apartment blocks connected by rooftop skybridges, schools, a cinema, and a hospital.',
    significance:
      'In 1959 Hashima reached a staggering population density of 83,500 people per square kilometer—the densest place ever recorded on Earth. When coal gave way to petroleum, the mine closed in 1974 and the entire concrete metropolis was evacuated within months.',
    placeQuery: 'Hashima Island Nagasaki Japan',
    facts: [
      { label: 'Peak Density', value: '83,500 people / km²' },
      { label: 'Total Area', value: '6.3 hectares (16 acres)' },
      { label: 'Abandoned', value: 'April 20, 1974' },
    ],
    camera3D: { altitude: 25, range: 640, tilt: 62, heading: 35 },
    defaultZoom2D: 17,
  },
  {
    id: 'aogashima-volcano',
    stopNumber: 17,
    name: 'Aogashima — The Double Volcano Island',
    shortName: 'Aogashima',
    region: 'Izu Archipelago, Philippine Sea',
    country: 'Japan',
    lat: 32.457,
    lng: 139.767,
    category: 'geological',
    wtfHook:
      'A sheer emerald volcanic caldera rising out of the open Pacific with a SECOND volcano growing inside its crater—and a village of 160 people living on the rim.',
    summary:
      'Three hundred fifty-eight kilometers south of Tokyo in the churning Kuroshio Current, Aogashima looks like an impossible fantasy fortress. Sheer 400-meter basalt sea cliffs plunge vertically into the ocean with no natural beaches, protecting an inner caldera basin where a secondary volcanic cone (Maruyama) rises from the floor. Residents harness natural volcanic steam vents (hingya) inside the crater to cook meals and run a geothermal sauna.',
    significance:
      'Officially part of Tokyo Metropolis yet accessible only by a 9-seat helicopter or a ferry that fails to dock half the time due to surf, Aogashima is the final inhabited outpost before the 33rd parallel crosses 8,000 unbroken kilometers of open Pacific back to California.',
    placeQuery: 'Aogashima Tokyo Japan',
    facts: [
      { label: 'Outer Rim Height', value: '423 m (1,388 ft)' },
      { label: 'Population', value: '~165 residents' },
      { label: 'Last Eruption', value: '1785 (VEI 3–4)' },
    ],
    camera3D: { altitude: 220, range: 2800, tilt: 58, heading: 335 },
    defaultZoom2D: 15,
  },
  {
    id: 'hess-rise-pacific',
    stopNumber: 18,
    name: 'Hess Rise & The North Pacific Void',
    shortName: 'Hess Rise Abyss',
    region: 'Central North Pacific Ocean',
    country: 'International Waters',
    lat: 33.15,
    lng: 178.4,
    category: 'oceanic',
    wtfHook:
      'Eight thousand unbroken kilometers of open blue ocean hiding a submerged Cretaceous plateau the size of Spain—rising 3,000 meters off the abyssal floor.',
    summary:
      'Between Japan’s Izu arc and California’s Channel Islands, the 33rd parallel crosses the loneliest marine expanse in the Northern Hemisphere. Beneath seemingly featureless sapphire waves near the International Date Line sits Hess Rise—an ancient oceanic plateau erupted 110 million years ago, now drowned 2,500 meters below the surface beside the sunken Emperor Seamount chain.',
    significance:
      'Zoom into the open ocean here and you confront the true scale of Parallel 33: over 40% of the band is open sea, shaped by subtropical horse-latitude winds, invisible submarine mountain ranges, and the vast clockwise circulation of the North Pacific Gyre.',
    placeQuery: 'North Pacific Ocean',
    facts: [
      { label: 'Seafloor Plateau', value: '−2,500 m below surface' },
      { label: 'Surrounding Abyss', value: '−5,600 m depth' },
      { label: 'Nearest Land', value: '~1,100 km (Midway Atoll)' },
    ],
    camera3D: { altitude: 0, range: 950000, tilt: 28, heading: 0 },
    defaultZoom2D: 6,
  },
];
