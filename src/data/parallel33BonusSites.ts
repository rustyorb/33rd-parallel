import { AtlasSite } from '../types/atlas';

type RawBonusP33Site = Omit<AtlasSite, 'circuitId' | 'stopNumber'>;

/**
 * 28 additional coordinate-verified stations strictly inside 32.00°N–34.00°N,
 * completing dense circumglobal coverage across the Americas, Atlantic,
 * Maghreb, Levant, Mesopotamia, Persia, Kashmir, Tibet, China, and Japan.
 */
export const BONUS_PARALLEL_33_SITES: RawBonusP33Site[] = [
  {
    id: 'p33-anza-borrego-galleta',
    degreeTitle: 'Initiatic Station · Desert Sky Sculptures',
    name: 'Anza-Borrego — Galleta Meadows & Split Mountain',
    shortName: 'Anza-Borrego',
    region: 'Colorado Desert, California',
    country: 'United States',
    lat: 33.2469,
    lng: -116.3642,
    category: 'enigma',
    correspondences: ['350-Foot Steel Serpent', 'Kumeyaay Solstice Caves', 'San Jacinto Fault'],
    wtfHook:
      'A 350-foot metallic sea serpent undulating directly out of the sun-bleached desert floor beside ancient Kumeyaay solstice rock art and a 600-foot tectonic canyon.',
    esotericTransmission:
      'Set along the shimmering western lip of the Salton Trough at 33.24°N, Borrego Valley unites ancestral indigenous sky-lore with modern monumental sculpture. Over 130 colossal rusted-steel creatures—culminating in a 350-foot undulating dragon-serpent diving in and out of the sand—stand near Kumeyaay painted caves where winter solstice light beams pierce stone apertures to illuminate sacred geometric chevrons. Beneath the valley floor, active strands of the San Jacinto fault generate subtle low-frequency earth hums and luminous nocturnal lights long recorded by desert travelers.',
    summary:
      'Expansive badlands and desert floor holding Ricardo Breceda’s monumental metallic sculptures, ancient rock-art shelters, and the dramatic shear walls of Split Mountain Gorge.',
    significance:
      'Bridges California’s coastal mountain crest with the sunken Colorado Desert corridor along 33.2°N.',
    facts: [
      { label: 'Serpent Span', value: '107 m (350 ft) steel' },
      { label: 'Latitude', value: '33.25°N' },
      { label: 'Tradition', value: 'Kumeyaay Solstice Lore' },
    ],
    placeQuery: 'Galleta Meadows Sky Art Borrego Springs California',
    camera3D: { altitude: 180, range: 1400, tilt: 56, heading: 25 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-gila-bend-painted-rock',
    degreeTitle: 'Initiatic Station · The Basalt Codex',
    name: 'Painted Rock Petroglyph Mound',
    shortName: 'Painted Rock',
    region: 'Gila River Valley, Arizona',
    country: 'United States',
    lat: 33.0156,
    lng: -113.0472,
    category: 'sacred',
    correspondences: ['Exact 33.01°N', '800+ Basalt Glyphs', 'Ancient Trail Nexus'],
    wtfHook:
      'An isolated 50-foot pyramid of jet-black volcanic boulders rising alone out of a flat desert plain, covered on every face with over 800 spiraled solar glyphs and celestial figures.',
    esotericTransmission:
      'Resting at 33.015°N—practically dead-center on the mathematical 33rd parallel—Painted Rock served for millennia as a sacred boundary marker and astronomical crossroads for Hohokam, Patayan, and Yuman initiates moving along the Gila River corridor. Over 800 dark-varnish petroglyphs cover the black basalt pile: concentric solar spirals, horned shamans, star-beings, and labyrinthine meanders. Several spiral motifs act as precision seasonal light-daggers during the equinoxes and solstices, anchoring an unbroken line of Sonoran sky-temples stretching straight east to Casa Grande.',
    summary:
      'A striking isolated mound of dark desert-varnished boulders situated beside the historic Gila Trail in southwestern Arizona, covered with dense prehistoric rock engravings.',
    significance:
      'One of the densest ancient petroglyph libraries directly on the 33.0°N centerline in North America.',
    facts: [
      { label: 'Exact Lat', value: '33.015°N' },
      { label: 'Glyph Count', value: '800+ basalt carvings' },
      { label: 'Cultures', value: 'Hohokam & Patayan' },
    ],
    placeQuery: 'Painted Rock Petroglyph Site Gila Bend Arizona',
    camera3D: { altitude: 195, range: 750, tilt: 56, heading: 40 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-fort-worth-carswell',
    degreeTitle: 'Initiatic Station · The Eighth Air Force Vault',
    name: 'Carswell Field — Roswell Transit Hub',
    shortName: 'Carswell Field',
    region: 'Fort Worth, Texas',
    country: 'United States',
    lat: 32.7712,
    lng: -97.4414,
    category: 'uap',
    correspondences: ['July 8, 1947', 'Ramey Memo', 'B-29 Transfer'],
    wtfHook:
      'The exact Eighth Air Force headquarters where Major Jesse Marcel flew the Roswell debris on July 8, 1947—and where Brigadier General Roger Ramey clutched a still-decoded telegram in his hand.',
    esotericTransmission:
      'Trace the 33rd parallel eastward from Roswell and Trinity directly to Fort Worth Army Air Field (Carswell), headquarters of the Eighth Air Force. On July 8, 1947, B-29 flights transported exotic materials recovered from the New Mexico desert straight to General Roger Ramey’s office here. In the famous press photographs taken that afternoon, Ramey holds a folded teletype sheet whose faint text—later examined through optical forensic enhancement by researchers—references "the victims of the wreck" and "the disc" being forwarded onward to Wright Field in Ohio. Just east down the Trinity River lies Dealey Plaza.',
    summary:
      'Now Naval Air Station Joint Reserve Base Fort Worth beside Lake Worth, preserving the Cold War strategic bomber aprons where Eighth Air Force command operated in 1947.',
    significance:
      'Links the Roswell desert recovery corridor directly to the Dallas–Fort Worth 32.7°N axis.',
    facts: [
      { label: 'Command', value: '8th Air Force HQ (1947)' },
      { label: 'Artifact', value: 'Gen. Ramey Teletype' },
      { label: 'Distance to Dealey', value: '59 km due East' },
    ],
    placeQuery: 'Naval Air Station Joint Reserve Base Fort Worth Texas',
    camera3D: { altitude: 210, range: 2600, tilt: 54, heading: 60 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-winterville-mounds',
    degreeTitle: 'Initiatic Station · The Star-Aligned Delta City',
    name: 'Winterville Ceremonial Mounds',
    shortName: 'Winterville Mounds',
    region: 'Mississippi Delta, Mississippi',
    country: 'United States',
    lat: 33.4892,
    lng: -91.0631,
    category: 'sacred',
    correspondences: ['23 Temple Mounds', '55-Foot Great Temple', 'Plaquemine Sky Grid'],
    wtfHook:
      'Originally twenty-three flat-topped ceremonial pyramids arrayed around twin sacred plazas in the Mississippi Delta—dominated by a 55-foot central temple mound aligned to celestial azimuths.',
    esotericTransmission:
      'Just northeast of Poverty Point across the Mississippi River rises Winterville, the supreme ceremonial metropolis of the Plaquemine mound-building tradition (c. 1000–1450 CE). Around two vast leveled plazas stood twenty-three earthen pyramids topped with timber sanctuaries where perpetual sacred fires burned. Mound A rises seventeen meters above the flat alluvial plain, serving as the ritual throne of solar priest-chiefs who mediated between the Upper World of stars and the fertility of the great river. Around 1450 CE, the central temple burned in a dramatic ceremonial closure and the complex fell silent.',
    summary:
      'A remarkably preserved 42-acre state park showcasing twelve surviving monumental earthen platform mounds flanking the central Great Temple Mound.',
    significance:
      'Forms a continuous sacred-mound arc along the 33rd parallel from Poverty Point through Winterville to Moundville and Ocmulgee.',
    facts: [
      { label: 'Original Mounds', value: '23 platform pyramids' },
      { label: 'Great Mound', value: '17 m (55 ft) tall' },
      { label: 'Era', value: '1000 – 1450 CE' },
    ],
    placeQuery: 'Winterville Mounds Greenville Mississippi',
    camera3D: { altitude: 45, range: 1300, tilt: 55, heading: 20 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-cheaha-stone-cairns',
    degreeTitle: 'Initiatic Station · The Ridge of Stone Effigies',
    name: 'Cheaha Mountain — Ancient Stone Walls & Cairns',
    shortName: 'Cheaha Stone Cairns',
    region: 'Talladega Crest, Alabama',
    country: 'United States',
    lat: 33.4854,
    lng: -85.8089,
    category: 'sacred',
    correspondences: ['Quartzite Stone Walls', 'Highest Ridge', 'Woodland Solstice'],
    wtfHook:
      'Mysterious dry-stacked stone walls, serpent-like boulder alignments, and astronomical rock cairns hidden atop Alabama’s highest granite-quartzite ridge.',
    esotericTransmission:
      'Rising abruptly at the southern tail of the Appalachian Blue Ridge on 33.48°N, Mount Cheaha ("High Place" in Muscogee) crowns a chain of enigmatic dry-stone structures—sinuous low walls, chambered cairns, and sighting stones oriented toward solstice horizons. Regional esotericists and indigenous oral keepers connect Cheaha’s summit stoneworks to the greater Southeastern lithic tradition spanning Fort Mountain, Track Rock, and Rock Eagle’s quartz thunderbird just eastward across the Georgia line.',
    summary:
      'Quartzite cliffs and pine-cloaked ridges rising 735 meters above the Piedmont, concealing ancient dry-stacked stone cairns and panoramic sky-watching overlooks.',
    significance:
      'Anchors the Appalachian highland stone-enclosure mystery directly along the 33.4°N line.',
    facts: [
      { label: 'Elevation', value: '735 m (2,413 ft)' },
      { label: 'Features', value: 'Dry-stone walls & cairns' },
      { label: 'Latitude', value: '33.49°N' },
    ],
    placeQuery: 'Cheaha State Park Delta Alabama',
    camera3D: { altitude: 740, range: 2600, tilt: 58, heading: 110 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-savannah-sacred-squares',
    degreeTitle: 'Initiatic Station · The 22 Kabbalistic Squares',
    name: 'Savannah — Oglethorpe’s 22 Sacred Squares',
    shortName: 'Savannah Squares',
    region: 'Coastal Georgia',
    country: 'United States',
    lat: 32.0761,
    lng: -81.0912,
    category: 'occult',
    correspondences: ['22 Squares / Paths', 'Oglethorpe Plan', 'Solomon’s Lodge #1'],
    wtfHook:
      'A living emerald city grid of twenty-two geometric squares laid out in 1733 by Freemason James Oglethorpe—mirroring the twenty-two paths of the Kabbalistic Tree of Life and housing America’s oldest continuously active Masonic lodge.',
    esotericTransmission:
      'At 32.07°N along the Savannah River, General James Oglethorpe—working alongside Master Mason colleagues and aided by Yamacraw chief Tomochichi—inscribed one of the most harmonious sacred urban mandalas in the Americas. Each ward follows a strict proportional fractal of trust lots, tything blocks, and lush oak-draped central squares; twenty-two of the original twenty-four survive today, echoing the twenty-two letters of the Hebrew alphabet and paths of the Tree of Life. Here in February 1734, Oglethorpe founded Solomon’s Lodge No. 1, making Savannah a direct sister-portal to Charleston’s Mother Council just up the coast.',
    summary:
      'A walkable historic district famed for its mossy live-oak canopies, rhythmic geometric wards, and uncanny concentration of centuries-old occult and spectral lore.',
    significance:
      'An intact 18th-century esoteric urban blueprint anchoring the southern edge of the 32°N–34°N corridor.',
    facts: [
      { label: 'Founded', value: 'February 12, 1733' },
      { label: 'Surviving Squares', value: '22 geometric wards' },
      { label: 'Lodge', value: 'Solomon’s Lodge #1 (1734)' },
    ],
    placeQuery: 'Forsyth Park Historic District Savannah Georgia',
    camera3D: { altitude: 25, range: 1700, tilt: 56, heading: 0 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-beaufort-st-helena',
    degreeTitle: 'Initiatic Station · The Rootwork Archipelago',
    name: 'St. Helena Island — Gullah Sanctuary & Chapel of Ease',
    shortName: 'St. Helena Island',
    region: 'Sea Islands, South Carolina',
    country: 'United States',
    lat: 32.3822,
    lng: -80.5621,
    category: 'occult',
    correspondences: ['Haint Blue', 'Tabby Ruins', 'Kongo Cosmogram'],
    wtfHook:
      'Tidal sea islands draped in Spanish moss where ancient West and Central African spiritual traditions—rootwork, spirit-trapping blue porches, and Kongo ring-shouts—survived unbroken beside spectral tabby ruins.',
    esotericTransmission:
      'Sheltered by labyrinthine salt marshes between Savannah and Charleston at 32.38°N, St. Helena Island preserved one of the richest intact African esoteric lineages in North America. Gullah-Geechee spiritual elders—especially legendary root-doctor Dr. Buzzard—maintained botanical alchemy, protective "haint blue" threshold pigments, and counterclockwise Kongo ring-shouts that invoke ancestral currents across the water (*kalunga*). Nearby stand the roofless 1740 oyster-shell tabby walls of the Chapel of Ease, where local lore holds a sealed brick vault that repeatedly defied attempts to keep its iron door closed.',
    summary:
      'A serene tidal barrier island preserving the historic Penn Center, ancient tabby masonry ruins, and the living cultural hearth of the Gullah-Geechee Nation.',
    significance:
      'Preserves a continuous transatlantic spiritual lineage directly between Savannah and Charleston on the 32.3°N maritime rim.',
    facts: [
      { label: 'Heritage', value: 'Gullah-Geechee Nation' },
      { label: 'Architecture', value: '1740 Tabby Chapel Ruins' },
      { label: 'Tradition', value: 'Kongo Cosmogram & Rootwork' },
    ],
    placeQuery: 'Chapel of Ease Ruins St Helena Island South Carolina',
    camera3D: { altitude: 20, range: 1500, tilt: 54, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-porto-santo-magnetic',
    degreeTitle: 'Initiatic Station · The Golden Healing Sand',
    name: 'Porto Santo — Carbonate Sand & Pico Castelo',
    shortName: 'Porto Santo',
    region: 'Madeira Archipelago',
    country: 'Portugal',
    lat: 33.0617,
    lng: -16.3408,
    category: 'geological',
    correspondences: ['Exact 33.06°N', 'Biogenic Healing Sand', 'Columbus House'],
    wtfHook:
      'A tiny Atlantic volcanic sister-isle to Madeira right on 33.06°N endowed with a 9-kilometer beach of strontium-rich golden carbonate sand prized for bio-thermal healing—where Christopher Columbus once lived and studied secret Atlantic charts.',
    esotericTransmission:
      'While neighboring Madeira has dark volcanic pebble beaches, tiny Porto Santo at 33.06°N possesses a dazzling nine-kilometer arc of velvety golden biogenic sand enriched with calcium, magnesium, and strontium carbonates that retain therapeutic thermal resonance. Here Christopher Columbus married Filipa Moniz Perestrelo—daughter of the island’s hereditary governor, whose father had served Henry the Navigator’s Order of Christ (heirs to the Portuguese Knights Templar). Living on this exact 33rd-parallel rock, Columbus studied wind gyres, driftwood from unknown western shores, and Templar portolan charts before sailing west.',
    summary:
      'A sun-drenched Atlantic island crowned by prismatic basalt organ pipes (*Pico de Ana Ferreira*) and a sweeping nine-kilometer golden beach.',
    significance:
      'Unites Templar-era Atlantic navigation lore, Columbus’s secret-chart residence, and anomalous mineral healing geology on 33.06°N.',
    facts: [
      { label: 'Exact Lat', value: '33.06°N' },
      { label: 'Beach Span', value: '9 km carbonate sand' },
      { label: 'Resident', value: 'Columbus (1479–1482)' },
    ],
    placeQuery: 'Porto Santo Island Madeira Portugal',
    camera3D: { altitude: 180, range: 12000, tilt: 52, heading: 315 },
    defaultZoom2D: 12,
  },
  {
    id: 'p33-el-jadida-cistern',
    degreeTitle: 'Initiatic Station · The Subterranean Mirror Vault',
    name: 'El Jadida — Star-Fort & Underground Mirror Cistern',
    shortName: 'El Jadida Cistern',
    region: 'Doukkala Coast',
    country: 'Morocco',
    lat: 33.2564,
    lng: -8.5025,
    category: 'star-fort',
    correspondences: ['Submerged Vault', 'Oculus Mirror', 'Manueline Star Bastion'],
    wtfHook:
      'Hidden beneath a 16th-century star-bastion fortress on the Moroccan coast sits a cathedral-like subterranean stone hall flooded with two inches of still water—turning the entire vaulted ceiling into an infinite downward reflection.',
    esotericTransmission:
      'Built inside the fortified Portuguese sea-citadel of Mazagan in 1514 at 33.25°N, the Cistern of El Jadida is one of the most hypnotic chambers of light and reflection ever carved. Twenty-five ribbed Gothic stone pillars support a vaulted ceiling pierced by a single circular oculus; a shallow skin of mirror-still water across the floor doubles the colonnade vertically into a luminous Hermetic reflection—literally *As Above, So Below* rendered in limestone and liquid light. Above ground, massive angled star-fort ramparts still stand guard over the crashing Atlantic.',
    summary:
      'A UNESCO World Heritage fortified coastal town featuring intact bastion ramparts and a haunting subterranean vaulted water chamber used by Orson Welles in *Othello*.',
    significance:
      'Fuses star-fort bastion geometry with one of North Africa’s most unforgettable subterranean light sanctuaries.',
    facts: [
      { label: 'Built', value: '1514 CE (Mazagan)' },
      { label: 'Columns', value: '25 vaulted stone bays' },
      { label: 'Oculus', value: '3.5 m central light well' },
    ],
    placeQuery: 'Portuguese Cistern El Jadida Morocco',
    camera3D: { altitude: 20, range: 650, tilt: 58, heading: 310 },
    defaultZoom2D: 17,
  },
  {
    id: 'p33-chott-el-djerid',
    degreeTitle: 'Initiatic Station · The Lake of Mirages',
    name: 'Chott el Djerid — Fata Morgana Salt Sea',
    shortName: 'Chott el Djerid',
    region: 'Tozeur / Kebili',
    country: 'Tunisia',
    lat: 33.7028,
    lng: 8.4314,
    category: 'geological',
    correspondences: ['Lake Tritonis Lore', 'Fata Morgana', 'Crystalline Salt Crust'],
    wtfHook:
      'A shimmering 7,000-square-kilometer iridescent salt pan turning rose-pink and violet under the desert sun—where classical geographers placed mythical Lake Tritonis and towers hover upside-down in shimmering mirages.',
    esotericTransmission:
      'Stretch your gaze across the surreal crystalline plain of Chott el Djerid at 33.70°N. Classical Greek historians including Herodotus and Diodorus Siculus spoke of a great inland Saharan sea called **Lake Tritonis**—birthplace of Athena and homeland of the western Amazons—whose ancient paleoshorelines match this vast endorheic basin. Beneath a deceptive white-and-pink halite crust hide liquid brine pockets capable of swallowing caravans whole, while intense thermal inversions project towering *Fata Morgana* phantom cities across the horizon.',
    summary:
      'North Africa’s largest salt flat, crossed by a razor-straight causeway flanked by crystalline rose-brine evaporation pools and desert-rose gypsum formations.',
    significance:
      'A haunting Saharan threshold linked to ancient classical accounts of a vanished green North African inland sea.',
    facts: [
      { label: 'Area', value: '~7,000 km² salt basin' },
      { label: 'Classical Lore', value: 'Mythic Lake Tritonis' },
      { label: 'Phenomenon', value: 'Fata Morgana mirages' },
    ],
    placeQuery: 'Chott el Djerid Tunisia',
    camera3D: { altitude: 30, range: 32000, tilt: 48, heading: 80 },
    defaultZoom2D: 10,
  },
  {
    id: 'p33-djerba-el-ghriba',
    degreeTitle: 'Initiatic Station · The Fallen Temple Stone',
    name: 'Djerba — El Ghriba Ancient Synagogue',
    shortName: 'El Ghriba, Djerba',
    region: 'Island of Djerba',
    country: 'Tunisia',
    lat: 33.8136,
    lng: 10.8594,
    category: 'sacred',
    correspondences: ['Solomon’s Stone', 'Island of Lotus-Eaters', '2,500-Yr Continuity'],
    wtfHook:
      'On Homer’s legendary Island of the Lotus-Eaters sits Africa’s oldest synagogue—founded around a sacred stone said to have fallen from heaven or been carried directly from Solomon’s First Temple in 586 BCE.',
    esotericTransmission:
      'Known in antiquity as the land of the *Lotophagi* (Lotus-Eaters) where Odysseus’s crew nearly forgot their voyage home, the flat palm-ringed isle of Djerba at 33.81°N shelters **El Ghriba** ("The Wondrous" or "The Solitary"). According to unbroken island tradition, Kohanim priests fleeing the destruction of Solomon’s Temple in 586 BCE carried a single threshold stone and doorway from Jerusalem across the Mediterranean to this exact village, anchoring a subterranean vault that still holds one of the world’s oldest surviving Torah scrolls and draws annual Lag BaOmer pilgrimages.',
    summary:
      'A luminous whitewashed sanctuary lined with hand-painted blue-and-ochre ceramic tiles in the historic village of Erriadh on Djerba Island.',
    significance:
      'Directly links the 33rd parallel’s Solomonic temple lore in Tyre and Jerusalem to an unbroken 2,500-year Mediterranean island shrine.',
    facts: [
      { label: 'Tradition', value: '586 BCE Temple Stone' },
      { label: 'Homeric Myth', value: 'Isle of Lotus-Eaters' },
      { label: 'Meaning', value: 'El Ghriba ("Wondrous")' },
    ],
    placeQuery: 'El Ghriba Synagogue Djerba Tunisia',
    camera3D: { altitude: 25, range: 850, tilt: 56, heading: 15 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-sabratha-phoenician',
    degreeTitle: 'Initiatic Station · The Sea-Faced Amphitheater',
    name: 'Sabratha — Phoenician Port & Punic Mausoleum',
    shortName: 'Sabratha',
    region: 'Tripolitania Coast',
    country: 'Libya',
    lat: 32.8054,
    lng: 12.4851,
    category: 'sacred',
    correspondences: ['Punic Star Tower', 'Three-Tier Stage', 'Tyrian Colony'],
    wtfHook:
      'A soaring three-story marble theater framed directly against the turquoise Mediterranean waves, standing beside an uncanny triangular Punic tower-tomb dedicated to the gods of Carthage and Tyre.',
    esotericTransmission:
      'Founded by Phoenician navigators from Tyre (our exact sister-station eastward on 33.27°N) as a trans-Saharan maritime trading gate, Sabratha preserves both a sublime 108-column coastal theater and the enigmatic **Mausoleum of Bes**—a triangular three-tiered Punic-Hellenistic tower crowned with a pyramid and adorned with protective dwarf-deity reliefs. Facing out across the waves at 32.80°N, Sabratha reveals how Phoenician priest-merchants strung a precise chain of coastal sanctuaries across the southern Mediterranean.',
    summary:
      'UNESCO World Heritage coastal ruins featuring one of antiquity’s finest surviving three-tiered marble theater facades, Punic temples, and wave-washed harbor quays.',
    significance:
      'Connects ancient Tyre’s western maritime expansion across the central Libyan littoral.',
    facts: [
      { label: 'Origins', value: 'c. 500 BCE (Phoenician)' },
      { label: 'Theater', value: '108 marble columns' },
      { label: 'Mausoleum', value: 'Triangular Punic spire' },
    ],
    placeQuery: 'Sabratha Archaeological Site Libya',
    camera3D: { altitude: 20, range: 1300, tilt: 58, heading: 345 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-apollonia-sunken',
    degreeTitle: 'Initiatic Station · The Submerged Port of Apollo',
    name: 'Apollonia — Sunken Cyrenaican Harbor',
    shortName: 'Apollonia Harbor',
    region: 'Cyrenaica Coast',
    country: 'Libya',
    lat: 32.9022,
    lng: 21.9708,
    category: 'oceanic',
    correspondences: ['365 CE Tsunami', 'Sunken Ship-Sheds', 'Apollo’s Port'],
    wtfHook:
      'An entire classical Greek maritime port—quarried ship-sheds, defensive sea towers, and marble colonnades—slipped intact beneath crystal-clear blue water during the cataclysmic Crete earthquake of 365 CE.',
    esotericTransmission:
      'Just downhill from Cyrene’s cliff oracle (birthplace of Eratosthenes) lies its ancient seaport, Apollonia, at 32.90°N. On July 21, 365 CE, a colossal submarine megathrust earthquake off Crete dropped the coastal shelf nearly four meters in a single afternoon, sending a tsunami roaring across Alexandria and submerging Apollonia’s inner harbor, Byzantine piers, and rock-cut trireme slipways beneath translucent turquoise water. From satellite altitude, the ghostly geometry of the sunken walls still gleams beneath the Mediterranean surf.',
    summary:
      'Ancient coastal ruins where submerged harbor moles, rock-cut slipways, and limestone defensive islands remain visible beneath shallow Mediterranean waters.',
    significance:
      'A vivid physical record of Mediterranean tectonic cataclysm directly adjacent to Cyrene.',
    facts: [
      { label: 'Submersion', value: 'July 21, 365 CE quake' },
      { label: 'Depth Shift', value: '~3.8 m coastal drop' },
      { label: 'Twin City', value: 'Port of Cyrene' },
    ],
    placeQuery: 'Apollonia Archaeological Site Susah Libya',
    camera3D: { altitude: 18, range: 1450, tilt: 56, heading: 330 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-caesarea-maritima',
    degreeTitle: 'Initiatic Station · The Hydraulic Stone Sea-Gate',
    name: 'Caesarea Maritima — Herod’s Sebastos Harbor',
    shortName: 'Caesarea Maritima',
    region: 'Sharon Coastal Plain',
    country: 'Israel',
    lat: 32.5002,
    lng: 34.892,
    category: 'engineering',
    correspondences: ['Underwater Concrete', 'Templar Citadel', 'Pilate Inscription'],
    wtfHook:
      'A vast artificial deep-water harbor cast underwater in 22 BCE using volcanic ash concrete that actually grew stronger in seawater—later crowned by a moated Knights Templar coastal citadel.',
    esotericTransmission:
      'On a straight, harborless coast at 32.50°N, King Herod’s master engineers performed an astonishing feat of ancient material alchemy: importing 24,000 tons of volcanic *pozzolana* ash from Italy, they lowered timber caissons into the open sea and poured hydraulic concrete that crystallized into indestructible rock beneath the waves. Centuries later, Crusader knights fortified the exact same shoreline with sloped stone ramparts and vaulted gateways, leaving submerged Roman breakwaters visible right beneath the turquoise surface.',
    summary:
      'Coastal archaeological park encompassing a seaside Roman theater, hippodrome, raised coastal aqueduct, Crusader moat city, and submerged ancient breakwaters.',
    significance:
      'Demonstrates ancient hydraulic engineering mastery and medieval Crusader coastal fortification along 32.5°N.',
    facts: [
      { label: 'Constructed', value: '22 – 10 BCE (Herod)' },
      { label: 'Material', value: 'Hydraulic pozzolana' },
      { label: 'Artifact', value: 'Pontius Pilate Stone' },
    ],
    placeQuery: 'Caesarea National Park Israel',
    camera3D: { altitude: 20, range: 1350, tilt: 58, heading: 290 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-beit-shean-tell',
    degreeTitle: 'Initiatic Station · The Mound of Twenty Civilizations',
    name: 'Beit She’an (Scythopolis) — Tell of 20 Strata',
    shortName: 'Beit She’an',
    region: 'Jordan Valley',
    country: 'Israel',
    lat: 32.5042,
    lng: 35.5028,
    category: 'sacred',
    correspondences: ['20 Stacked Cities', 'Gate to Paradise', 'Dionysus Nysa'],
    wtfHook:
      'Twenty complete cities stacked directly atop one another inside a single flat-topped mound—where Talmudic sages declared, "If the Garden of Eden is in the Land of Israel, its gate is Beit She’an."',
    esotericTransmission:
      'Standing where the Jezreel and Jordan valleys intersect at 32.50°N, Tel Beit She’an is a vertical time-capsule of human myth: twenty successive strata descend from Roman colonnaded streets and Egyptian New Kingdom temples of Mekal down to 6,000-year-old Chalcolithic sanctuaries. In Hellenistic myth, Dionysus buried his nurse Nysa here; in Hebrew scripture, the Philistines hung King Saul’s armor upon its high bastion walls. In 749 CE, a single violent rift-valley earthquake toppled its monumental Palladius Street columns in parallel rows exactly where they fell.',
    summary:
      'Vast excavated Roman-Byzantine civic metropolis with black basalt colonnades, theater, and bathhouses lying at the foot of the towering multi-millennia ancient *tell*.',
    significance:
      'One of the longest continuously stratified sacred crossroads in the Levant.',
    facts: [
      { label: 'Strata', value: '20 stacked civilizations' },
      { label: 'Destruction', value: '749 CE Great Quake' },
      { label: 'Hellenic Name', value: 'Nysa-Scythopolis' },
    ],
    placeQuery: 'Beit Shean National Park Israel',
    camera3D: { altitude: -120, range: 1300, tilt: 58, heading: 335 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-umm-qais-gadara',
    degreeTitle: 'Initiatic Station · The Black Basalt Acropolis',
    name: 'Umm Qais (Ancient Gadara)',
    shortName: 'Umm Qais / Gadara',
    region: 'Irbid Highlands',
    country: 'Jordan',
    lat: 32.6558,
    lng: 35.6789,
    category: 'sacred',
    correspondences: ['Black Basalt Theater', '170 km Qanat Tunnel', 'Three-Country Crest'],
    wtfHook:
      'A jet-black volcanic basalt theater perched above the Sea of Galilee and Golan cliffs—fed by the longest subterranean rock-cut aqueduct tunnel of the entire ancient world (170 kilometers).',
    esotericTransmission:
      'Overlooking the harp-shaped mirror of the Sea of Galilee from 32.65°N, Gadara was famed across the ancient Mediterranean as a city of Cynic philosophers, satirical poets, and dark-stone majesty. Unlike the pale limestone cities around it, Gadara’s artisans carved theaters, streets, and vaulted mausoleums from dense black basalt. Even more astonishing hides beneath the plateau: engineers bored the **Qanat Fir’aun**—an unbroken 170-kilometer subterranean water-channel system (94 km through solid bedrock) to bring mountain spring water across arid hills into this philosophical citadel.',
    summary:
      'Dramatic hilltop Decapolis ruins constructed from contrasting black basalt and white limestone, gazing straight down across the Jordan Rift and Sea of Galilee.',
    significance:
      'Links ancient philosophical traditions with antiquity’s longest subterranean hydraulic tunnel system.',
    facts: [
      { label: 'Aqueduct', value: '170 km Qanat Fir’aun' },
      { label: 'Stone', value: 'Carved black basalt' },
      { label: 'League', value: 'Decapolis Citadel' },
    ],
    placeQuery: 'Umm Qais Archaeological Site Jordan',
    camera3D: { altitude: 360, range: 1200, tilt: 58, heading: 300 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-jerash-oval-forum',
    degreeTitle: 'Initiatic Station · The Whispering Pillars',
    name: 'Jerash (Gerasa) — Oval Forum & Temple of Artemis',
    shortName: 'Ancient Jerash',
    region: 'Gilead Hills',
    country: 'Jordan',
    lat: 32.2811,
    lng: 35.8914,
    category: 'engineering',
    correspondences: ['Oval Colonnade', 'Swaying Pillars', '56 Ionic Columns'],
    wtfHook:
      'A vast 90-meter elliptical plaza encircled by 56 Ionic columns—where 40-foot stone pillars of the Temple of Artemis gently rock on hidden wind-balanced joints so a spoon slipped beneath their base visibly dances.',
    esotericTransmission:
      'Enter the golden limestone dreamscape of Gerasa at 32.28°N through its sublime **Oval Forum**—an asymmetrical cosmic egg of fifty-six Ionic columns that bends an ancient sacred precinct smoothly onto the razor-straight Cardo Maximus. Ascend the monumental staircase to the **Temple of Artemis**, where twelve-meter Corinthian columns were engineered with seismic lead-and-stone rocking joints so flexible that light gusts sway the towering stone shafts slightly while keeping them standing through millennia of Levant earthquakes.',
    summary:
      'One of the best-preserved Greco-Roman cities outside Italy, featuring Hadrian’s Arch, a full hippodrome, twin acoustic theaters, and the unique elliptical colonnaded plaza.',
    significance:
      'A masterpiece of ancient acoustic, seismic, and geometric sacred urbanism on 32.28°N.',
    facts: [
      { label: 'Oval Forum', value: '90 × 80 m (56 columns)' },
      { label: 'Sanctuary', value: 'Temple of Artemis' },
      { label: 'Seismic Design', value: 'Flex-joint stone shafts' },
    ],
    placeQuery: 'Jerash Archaeological Site Jordan',
    camera3D: { altitude: 580, range: 1500, tilt: 58, heading: 15 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-sidon-eshmun',
    degreeTitle: 'Initiatic Station · The Healing Serpent Spring',
    name: 'Sidon — Temple of Eshmun & Throne of Astarte',
    shortName: 'Temple of Eshmun',
    region: 'Awali River Valley',
    country: 'Lebanon',
    lat: 33.5886,
    lng: 35.3983,
    category: 'sacred',
    correspondences: ['Healing God Eshmun', 'Empty Winged Throne', 'Sacred Waters'],
    wtfHook:
      'The only monumental Phoenician sanctuary still standing in Lebanon—featuring an enigmatic empty granite throne flanked by winged sphinxes where an invisible goddess was invoked beside healing river springs.',
    esotericTransmission:
      'Just north of ancient Tyre at 33.58°N lies the sister-sanctuary of Phoenician Sidon: the **Temple of Eshmun**, patron deity of healing and cosmic renewal (later equated with Asclepius of the serpent-entwined staff). Built in the 7th century BCE above sacred spring-fed basins beside the Awali River, the terraced podium preserves the **Throne of Astarte**—an intentionally *empty* stone seat guarded by twin winged sphinxes, designed so the luminous presence of the Queen of Heaven could descend unseen during initiatic water rites.',
    summary:
      'Hillside terraced Phoenician, Persian, and Hellenistic sanctuary complex preserving massive ashlar podiums, ritual lustration pools, and the Sphinx Throne of Astarte.',
    significance:
      'Preserves authentic pre-classical Phoenician initiatic architecture directly along the Levantine 33.5°N corridor.',
    facts: [
      { label: 'Founded', value: '7th century BCE' },
      { label: 'Deity', value: 'Eshmun (Healer) & Astarte' },
      { label: 'Relic', value: 'Empty Winged-Sphinx Throne' },
    ],
    placeQuery: 'Temple of Eshmun Sidon Lebanon',
    camera3D: { altitude: 80, range: 950, tilt: 58, heading: 120 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-anjar-umayyad',
    degreeTitle: 'Initiatic Station · The Quadripartite Geometry',
    name: 'Anjar — Geometric Umayyad Palace City',
    shortName: 'Anjar Citadel',
    region: 'Beqaa Valley',
    country: 'Lebanon',
    lat: 33.7325,
    lng: 35.9325,
    category: 'engineering',
    correspondences: ['40 Perimeter Towers', 'Tetrapylon Cross', 'Beqaa Axis'],
    wtfHook:
      'A razor-exact 370-by-310-meter fortified rectangle ringed by 40 semi-circular stone towers and quartered by a central marble Tetrapylon—built in the 8th century in the same valley as Baalbek’s giant stones.',
    esotericTransmission:
      'Just south of Baalbek’s 1,000-ton trilithon along the flat Beqaa floor at 33.73°N sits Anjar, an architectural mandala raised by Caliph al-Walid I around 714 CE. Surrounded by fortified curtain walls studded with forty rhythmic towers, two grand colonnaded avenues intersect at a precise central **Tetrapylon**—dividing the walled city into four harmonic quadrants echoing both Roman military *castra* and Islamic cosmograms of the four rivers of Paradise.',
    summary:
      'UNESCO-listed 8th-century fortified urban plan with soaring striped stone palace arcades, baths, and an intact cruciform avenue grid.',
    significance:
      'A pristine surviving geometric palace-city linking Baalbek and Damascus across the Anti-Lebanon pass.',
    facts: [
      { label: 'Founded', value: 'c. 714 CE (Al-Walid I)' },
      { label: 'Dimensions', value: '370 × 310 m exact grid' },
      { label: 'Towers', value: '40 perimeter bastions' },
    ],
    placeQuery: 'Anjar Ruins Beqaa Valley Lebanon',
    camera3D: { altitude: 880, range: 1250, tilt: 55, heading: 0 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-baghdad-round-city',
    degreeTitle: 'Initiatic Station · The Astrological Mandala Capital',
    name: 'Baghdad — Site of Al-Mansur’s Lost Round City',
    shortName: 'Round City Baghdad',
    region: 'West Tigris Bank',
    country: 'Iraq',
    lat: 33.3478,
    lng: 44.3353,
    category: 'sacred',
    correspondences: ['Exact 33.34°N', '4 Cosmic Gates', 'House of Wisdom'],
    wtfHook:
      'In 762 CE, royal astrologers cast an electional horoscope for the exact moment to break ground on a perfectly circular 2-kilometer city of three concentric rings centered on the Green Dome of Heaven.',
    esotericTransmission:
      'Hover over the western Tigris bend at 33.34°N—one of the most ambitious pieces of applied astrological urbanism in human history. Before Caliph al-Mansur laid a single brick of *Madinat al-Salam* (City of Peace), court astrologers Nawbakht the Persian and Masha’allah ibn Athari chose July 30, 762 CE, when Jupiter rose in Sagittarius, and outlined the city with burning cotton-seed trenches so the sovereign could inspect its luminous geometry by night. Four cardinal gates pierced three concentric rampart rings leading to the **Palace of the Golden Gate** crowned by a 40-meter green dome—launching the Abbasid **House of Wisdom**, where Hermetic, Sanskrit, and Greek sciences converged.',
    summary:
      'Historic Al-Mansour / Karkh district on the Tigris River marking the footprint of the vanished 8th-century circular imperial capital.',
    significance:
      'The intellectual crucible of medieval alchemy, astronomy, algebra, and Hermetic translation right on 33.3°N.',
    facts: [
      { label: 'Horoscope Date', value: 'July 30, 762 CE' },
      { label: 'Diameter', value: '~2 km perfect circle' },
      { label: 'Legacy', value: 'House of Wisdom' },
    ],
    placeQuery: 'Al Mansour Baghdad Iraq',
    camera3D: { altitude: 40, range: 4500, tilt: 50, heading: 0 },
    defaultZoom2D: 14,
  },
  {
    id: 'p33-kish-sumerian',
    degreeTitle: 'Initiatic Station · The First Kingship After the Flood',
    name: 'Ancient Kish — Tell Uhaimir Ziggurat',
    shortName: 'Ancient Kish',
    region: 'Babil Governorate',
    country: 'Iraq',
    lat: 32.5403,
    lng: 44.6044,
    category: 'sacred',
    correspondences: ['Sumerian King List', 'Post-Diluvian Throne', 'Red Ziggurat'],
    wtfHook:
      'According to the ancient Sumerian King List, after the Great Flood swept the Earth, "kingship was lowered from heaven a second time"—and the very first city to receive it was Kish.',
    esotericTransmission:
      'Just twelve kilometers east of Babylon at 32.54°N rise the ochre-red mudbrick ruins of **Tell Uhaimir**—ancient **Kish**, whose red stepped ziggurat honored the warrior sky-god Zababa and goddess Inanna. The *Sumerian King List* opens its post-diluvian epoch with this exact coordinate, recording twenty-three mythic early monarchs beginning with Jushur and Etana ("the shepherd who ascended to heaven on the back of an eagle"). Deep excavations beneath Kish famously struck sterile alluvial flood-clay layers sealing earlier prehistoric settlements beneath.',
    summary:
      'Spread across forty ancient mounds east of Babylon, anchored by the eroded brick core of the red ziggurat of Tell Uhaimir.',
    significance:
      'The foundational post-diluvian capital of Mesopotamian sacred kingship along 32.5°N.',
    facts: [
      { label: 'Chronicle', value: 'Sumerian King List' },
      { label: 'Age', value: 'c. 3100 BCE+' },
      { label: 'Mythic Ruler', value: 'Etana (Sky Ascent)' },
    ],
    placeQuery: 'Kish Ancient City Tell Uhaimir Iraq',
    camera3D: { altitude: 40, range: 1600, tilt: 54, heading: 30 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-chogha-zanbil',
    degreeTitle: 'Initiatic Station · The Sacred Elamite Ziggurat',
    name: 'Chogha Zanbil — Great Ziggurat of Untash-Napirisha',
    shortName: 'Chogha Zanbil',
    region: 'Khuzestan Province',
    country: 'Iran',
    lat: 32.0089,
    lng: 48.5214,
    category: 'sacred',
    correspondences: ['32.008°N Threshold', 'Concentric Temple', 'Glazed Sun Bricks'],
    wtfHook:
      'The best-preserved stepped ziggurat on Earth—built around 1250 BCE not as stacked boxes, but as five giant telescoping towers nested one inside another, studded with blue-green glazed cuneiform bricks.',
    esotericTransmission:
      'Right on the southern border of our corridor at 32.008°N rises **Dur-Untash (Chogha Zanbil)**, the sacred city consecrated by Elamite king Untash-Napirisha to the supreme bull-deity Inshushinak. Unlike classic Mesopotamian ziggurats built in stepped terraces, Chogha Zanbil was engineered like a vertical telescoping crystal: five concentric square towers nested inside each other from bedrock upward, originally soaring 53 meters high and ringed by three concentric sacred walls, subterranean royal fire-vaults, and an ingenious gravity-fed water purification reservoir.',
    summary:
      'A UNESCO World Heritage monumental brick ziggurat standing solitary across the arid Khuzestan plain, complete with inscribed foundation bricks and sun-dial pillars.',
    significance:
      'The finest surviving stepped sacred mountain of ancient Elam, framing the 32.0°N southern rail.',
    facts: [
      { label: 'Built', value: 'c. 1250 BCE (Elam)' },
      { label: 'Original Height', value: '53 m (5 nested tiers)' },
      { label: 'Exact Lat', value: '32.009°N' },
    ],
    placeQuery: 'Chogha Zanbil Ziggurat Khuzestan Iran',
    camera3D: { altitude: 90, range: 1200, tilt: 58, heading: 45 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-kashan-tepe-sialk',
    degreeTitle: 'Initiatic Station · The 7,000-Year Proto-Ziggurat',
    name: 'Tepe Sialk — World’s Oldest Stepped Platform',
    shortName: 'Tepe Sialk',
    region: 'Kashan, Isfahan Province',
    country: 'Iran',
    lat: 33.9689,
    lng: 51.4047,
    category: 'sacred',
    correspondences: ['c. 5500 BCE Origin', 'Proto-Elamite Script', 'Three-Tier Platform'],
    wtfHook:
      'Older than the pyramids of Egypt and older than Ur—a mudbrick ceremonial stepped mound rising out of the Iranian plateau whose earliest strata date back 7,500 years.',
    esotericTransmission:
      'Pinned near the northern edge of our band at 33.97°N beside the desert oasis of Kashan, **Tepe Sialk** preserves the dawn of sacred temple platforms and early symbolic script on the Iranian plateau. Continuously inhabited from roughly 5500 BCE, its southern mound holds a three-tiered mudbrick platform erected around 2900 BCE—one of the earliest ziggurat prototypes on Earth—alongside Proto-Elamite clay tablets, copper-smelting furnaces, and burials painted in red ochre symbolizing rebirth.',
    summary:
      'Twin ancient archaeological hills overlooking Kashan’s desert gardens, preserving layered mudbrick terraces and early Bronze Age ceremonial chambers.',
    significance:
      'Establishes the deep Neolithic root of the stepped-temple lineage stretching across Persia and Mesopotamia.',
    facts: [
      { label: 'Oldest Strata', value: 'c. 5500 BCE' },
      { label: 'Platform Date', value: 'c. 2900 BCE' },
      { label: 'Script', value: 'Proto-Elamite tablets' },
    ],
    placeQuery: 'Tepe Sialk Kashan Iran',
    camera3D: { altitude: 990, range: 1100, tilt: 56, heading: 25 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-martand-sun-temple',
    degreeTitle: 'Initiatic Station · The Kashmiri Solar Citadel',
    name: 'Martand Sun Temple — Surya Sanctuary',
    shortName: 'Martand Sun Temple',
    region: 'Anantnag, Kashmir Valley',
    country: 'India',
    lat: 33.7458,
    lng: 75.2206,
    category: 'sacred',
    correspondences: ['84-Cell Colonnade', 'Surya Solar Gate', 'Cyclopean Ashlar'],
    wtfHook:
      'A colossal grey-limestone Temple of the Sun perched on a dramatic plateau overlooking the entire Kashmir Valley—framed by a sacred courtyard of 84 fluted classical-Hindu niches symbolizing cosmic completeness.',
    esotericTransmission:
      'Ascend onto the Karewa plateau at 33.74°N to stand inside the monumental colonnade of **Martand**, raised in the 8th century CE by Emperor Lalitaditya Muktapida to honor *Martanda-Surya* (the radiant solar egg of creation). Its massive cyclopean ashlar blocks fuse Gandharan classical flutes, Roman trefoil arches, and Kashmiri Shaivite sacred proportions into an 84-cell solar enclosure—84 being a foundational Vedic cosmic number linking lunar cycles and yogic postures. Facing west across the snow-ringed valley, the temple catches the last molten rays of the setting sun directly inside its central sanctum.',
    summary:
      'Atmospheric open-air stone ruins of an 8th-century colonnaded solar temple complex commanding sweeping vistas across the Himalayan foothills of Kashmir.',
    significance:
      'One of the architectural wonders of early medieval Kashmir and a supreme solar temple directly on 33.7°N.',
    facts: [
      { label: 'Built', value: 'c. 725 – 756 CE' },
      { label: 'Courtyard', value: '84 sacred niches' },
      { label: 'Deity', value: 'Martanda (Solar Creator)' },
    ],
    placeQuery: 'Martand Sun Temple Anantnag Jammu and Kashmir',
    camera3D: { altitude: 1750, range: 950, tilt: 58, heading: 280 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-phugtal-zanskar',
    degreeTitle: 'Initiatic Station · The Honeycomb Cliff Cave',
    name: 'Phugtal Gompa — Cliff-Cave Monastery',
    shortName: 'Phugtal Monastery',
    region: 'Zanskar, Ladakh',
    country: 'India',
    lat: 33.2683,
    lng: 77.1819,
    category: 'sacred',
    correspondences: ['3,850 m Cliff Cave', '16 Arhats Grotto', 'Self-Rising Spring'],
    wtfHook:
      'A whitewashed Tibetan monastery clinging like a giant honeycomb directly around the mouth of a sheer Himalayan cliff cave 12,600 feet high—housing a miraculous spring that never fluctuates with seasons.',
    esotericTransmission:
      'Deep in the roadless Zanskar gorge at 33.26°N, **Phugtal** (*"Cave of Liberation"*) grows organically out of a massive natural limestone cavern suspended above the emerald Tsarap River. Long before the 15th-century Gelugpa monastery was built around its lip, sixteen legendary *Arhats* (enlightened sages) and yogic masters including Padmasambhava meditated inside the rock womb. Inside the dark inner cave flows an enigmatic clear spring whose water level remains miraculously constant regardless of how many pilgrims draw from it—revered as a living emanation of subterranean *Naga* protectors.',
    summary:
      'A breathtaking cliffside mud-and-timber Himalayan monastery accessible only on foot along high river trails, clinging to a dramatic vertical limestone cavern.',
    significance:
      'One of Earth’s most extraordinary cave-sanctuaries, anchoring the high Himalayan leg of the 33rd parallel.',
    facts: [
      { label: 'Elevation', value: '3,850 m (12,630 ft)' },
      { label: 'Founded', value: 'Early 15th century CE' },
      { label: 'Access', value: 'Foot trail only' },
    ],
    placeQuery: 'Phugtal Monastery Zanskar Ladakh',
    camera3D: { altitude: 3900, range: 1350, tilt: 62, heading: 45 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-yushu-jiana-mani',
    degreeTitle: 'Initiatic Station · The City of 2.5 Billion Mantras',
    name: 'Jiana Mani — World’s Largest Carved Mantra Fortress',
    shortName: 'Jiana Mani Wall',
    region: 'Yushu, Qinghai Plateau',
    country: 'China (Eastern Tibet)',
    lat: 32.9906,
    lng: 97.0225,
    category: 'sacred',
    correspondences: ['Exact 32.99°N', '2.5 Billion Stones', '300-Year Accumulation'],
    wtfHook:
      'A literal walled city built entirely from over TWO AND A HALF BILLION hand-carved sacred mantra stones stacked twelve feet high across an entire Tibetan valley floor—right on 32.99°N.',
    esotericTransmission:
      'Pause in wonder at `32.990°N`, one kilometer from the mathematical centerline of Parallel 33 on the high Kham-Tibetan plateau. Begun three centuries ago by the first Jiana Living Buddha, **Jiana Mani** is the largest *mani* stone sanctuary on Earth: more than **2.5 billion** flat river stones, each painstakingly chiseled by pilgrims with the six-syllable compassion mantra (*Om Mani Padme Hum*) and entire Buddhist sutras, stacked into glowing labyrinthine walls, stupas, and circumambulation corridors spanning the size of multiple football fields. Together they form a vast lithic prayer resonator vibrating at 3,700 meters altitude.',
    summary:
      'An astonishing sacred stone-mound labyrinth outside Yushu where pilgrims continuously circumambulate towering walls of painted and carved mantra tablets.',
    significance:
      'Arguably the single largest collective devotional stone accumulation on Earth, sitting directly on 32.99°N.',
    facts: [
      { label: 'Exact Lat', value: '32.99°N' },
      { label: 'Carved Stones', value: '~2.5 billion+ tablets' },
      { label: 'Altitude', value: '3,700 m plateau' },
    ],
    placeQuery: 'Jiana Mani Stone Mound Yushu Qinghai China',
    camera3D: { altitude: 3720, range: 1100, tilt: 54, heading: 30 },
    defaultZoom2D: 16,
  },
  {
    id: 'p33-mount-laojun',
    degreeTitle: 'Initiatic Station · The Cloud-Crowned Daoist Spire',
    name: 'Mount Laojun — Golden Summit Temples of Laozi',
    shortName: 'Mount Laojun',
    region: 'Luanchuan, Henan',
    country: 'China',
    lat: 33.7203,
    lng: 111.6442,
    category: 'sacred',
    correspondences: ['Laozi Retreat', 'Golden Cloud Temples', '2,217 m Granite Spire'],
    wtfHook:
      'A surreal cluster of gleaming gilded-bronze Daoist palaces balanced atop razor-thin 7,200-foot granite needles poking straight through a sea of white clouds—where Laozi himself is said to have retreated.',
    esotericTransmission:
      'East of Wudang’s immortal peaks along the Qinling dragon spine at 33.72°N rises **Mount Laojun** (formerly Mount Jingshi), revered for two millennia as the mountain hermitage where **Laozi** (*Taishang Laojun*), author of the *Dao De Jing*, withdrew from imperial court to cultivate inner alchemy (*Neidan*). Perched impossibly atop sheer granite pinnacles above swirling clouds stands the **Golden Summit Temple Complex**—five gleaming gilded pavilions linked by cliffside walkways that appear from orbit and mist alike like an ethereal celestial palace floating between heaven and earth.',
    summary:
      'A dramatic sacred granite peak crowned by golden-roofed Daoist temples, cliff-hugging plank paths, and a towering bronze statue of Laozi.',
    significance:
      'Anchors the eastern Central Plains Daoist alchemical corridor along 33.7°N.',
    facts: [
      { label: 'Summit', value: '2,217 m (7,274 ft)' },
      { label: 'Tradition', value: 'Laozi Inner Alchemy' },
      { label: 'Architecture', value: '5 Gilded Peak Pavilions' },
    ],
    placeQuery: 'Laoyun Mountain Laojunshan Luoyang Henan China',
    camera3D: { altitude: 2220, range: 1600, tilt: 62, heading: 35 },
    defaultZoom2D: 15,
  },
  {
    id: 'p33-cape-ashizuri-megaliths',
    degreeTitle: 'Initiatic Station · The Pacific Megalithic Cape',
    name: 'Cape Ashizuri — Tangani Megalithic Labyrinth',
    shortName: 'Ashizuri Megaliths',
    region: 'Shikoku Island, Kochi',
    country: 'Japan',
    lat: 32.7242,
    lng: 133.0197,
    category: 'sacred',
    correspondences: ['Tosa Megaliths', 'Kobo Daishi #38', 'Kuroshio Current'],
    wtfHook:
      'Towering 30-foot fractured granite megaliths engraved with enigmatic geometric grooves hidden in a subtropical coastal forest—overlooking the Kuroshio Current beside Kukai’s 38th sacred pilgrimage temple.',
    esotericTransmission:
      'Jutting like a stone prow into the warm blue river of the Kuroshio Current at 32.72°N, **Cape Ashizuri** conceals **Tangani (Karoto-iwa)**—a labyrinth of colossal, seemingly cut-and-fitted granite megaliths up to ten meters high displaying sharp 90-degree planes, solar-aligned crevices, and carved geometric grooves revered by local researchers as remnants of an ultra-ancient Jomon or Pacific maritime culture. Just beside the megalith grove stands **Kongofuku-ji**, Temple #38 of Kobo Daishi’s esoteric 88-temple Shikoku mandala, facing straight out toward the Buddhist Pure Land of Potalaka across the open Pacific.',
    summary:
      'Dramatic 80-meter granite sea cliffs cloaked in camellia forest, housing ancient megalithic stone formations and the historic Kongofuku-ji sanctuary.',
    significance:
      'Connects Kyushu’s Takachiho mythology to the Pacific edge of Shikoku and Aogashima along 32.7°N.',
    facts: [
      { label: 'Megaliths', value: 'Up to 10 m carved granite' },
      { label: 'Pilgrimage', value: 'Shikoku Temple #38' },
      { label: 'Ocean Stream', value: 'Kuroshio Current' },
    ],
    placeQuery: 'Cape Ashizuri Tosashimizu Kochi Japan',
    camera3D: { altitude: 90, range: 1650, tilt: 58, heading: 160 },
    defaultZoom2D: 15,
  },
];
