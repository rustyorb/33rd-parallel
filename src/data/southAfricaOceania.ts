import { AtlasSite } from '../types/atlas';

/** Southern Africa, the Indian Ocean rim and Oceania: twelve stations south of the equator across six circuits. */
export const SOUTH_AFRICA_OCEANIA_SITES: AtlasSite[] = [
  // Sources: https://whc.unesco.org/en/list/1295/ https://en.wikipedia.org/wiki/Fort_Jesus https://en.wikipedia.org/wiki/Siege_of_Mombasa_(1696%E2%80%931698) https://nominatim.openstreetmap.org/search?q=Fort+Jesus+Mombasa
  {
    id: 'fort-jesus-mombasa',
    circuitId: 'star-forts',
    stopNumber: 0,
    degreeTitle: 'Bastion 0 · The Fortress Shaped Like a Man',
    name: 'Fort Jesus, Mombasa — The Human-Body Bastion',
    shortName: 'Fort Jesus',
    region: 'Mombasa Island',
    country: 'Kenya',
    lat: -4.0626,
    lng: 39.6796,
    category: 'star-fort',
    correspondences: ['Body as Blueprint', 'Coral-Rock Spur', 'Five Stone Pillars'],
    wtfHook:
      'Seen from the air, this fortress is a human being lying on its back with its head to the sea. Its Milanese architect drew it from the Renaissance belief that perfect geometry is hidden in the body.',
    esotericTransmission:
      'Giovanni Battista Cairati, chief architect of Portugal’s possessions in the East, made this his last work overseas. Between 1593 and 1596 a **body of stone** was laid over a spur of coral rock: UNESCO reads its plan as the Renaissance ideal of human proportion turned into a war machine. Swahili masons are believed to have raised it. The Omanis later added three metres to the walls, wrote **verses of the Koran** along door posts and ceiling beams, and held council in a hall resting on five pillars. In the siege of 1696 disease killed every Portuguese soldier inside, and the defence passed to **Sheikh Daud of Faza**, seventeen of his kin, eight African men and fifty African women. Relief came and the siege ground on. It ended on December 13, 1698. The rescue fleet arrived seven days later.',
    summary:
      'A coral-stone fort on the edge of Mombasa’s Old Town, facing the harbour entrance. From above you see angular bastions, a moat and a head-and-limbs outline around a central court.',
    significance:
      'UNESCO lists it as a landmark in the history of fortification, designed on the proportions of the human body.',
    facts: [
      { label: 'Built', value: '1593 – 1596' },
      { label: 'Architect', value: 'Giovanni Battista Cairati' },
      { label: 'Great Siege', value: '1696 – 1698' },
    ],
    placeQuery: 'Fort Jesus Mombasa',
    camera3D: { altitude: 20, range: 900, tilt: 12, heading: 0 },
    defaultZoom2D: 17,
  },
  // Sources: https://whc.unesco.org/document/104520 https://whc.unesco.org/en/list/599/ https://en.wikipedia.org/wiki/Fort_S%C3%A3o_Sebasti%C3%A3o_(Mozambique) https://en.wikipedia.org/wiki/Island_of_Mozambique
  {
    id: 'fort-sao-sebastiao-mozambique',
    circuitId: 'star-forts',
    stopNumber: 0,
    degreeTitle: 'Bastion 0 · The Coral Star That Drank the Rain',
    name: 'Fort São Sebastião — Island of Mozambique',
    shortName: 'São Sebastião',
    region: 'Island of Mozambique, Nampula',
    country: 'Mozambique',
    lat: -15.0287,
    lng: 40.7436,
    category: 'star-fort',
    correspondences: ['Four Coral Bastions', 'Rain-Catching Roofs', 'Chapel of 1522'],
    wtfHook:
      'On a sliver of reef 4 km out to sea stands a fortress built entirely of coral. Its roofs were shaped to harvest the sky, and that rainwater carried the islanders through a three-month siege.',
    esotericTransmission:
      'The architect Miguel de Arruda was chosen to design it, but the island had no skilled hands, so the stones waited until 1558, when **cutters from Goa**, slaves and residents began to raise it. Work ran on until 1620. The Dominican friar João dos Santos described four massive bastions, **two facing the ocean and two facing the island**, and a cistern in the heart of the fort said to hold 800,000 litres. The roofs were built to feed that hidden water. When the Dutch came in 1607 the population shut itself inside and drank rain for three months; three Dutch attempts on the island, between 1604 and 1608, broke here. Beyond the walls, on the very tip of the reef, sits **Nossa Senhora do Baluarte**, a chapel of 1522 thought to be the oldest European building in the Southern Hemisphere.',
    summary:
      'A four-bastioned coral-stone fort filling the northern tip of the Island of Mozambique. The sea lies on either side, and the small chapel stands on the point outside the walls.',
    significance:
      'The oldest complete fort still standing in sub-Saharan Africa, keeper of the Portuguese sea road to India.',
    facts: [
      { label: 'Built', value: '1558 – 1620' },
      { label: 'Geometry', value: 'Four corner bastions' },
      { label: 'Inner Cistern', value: '800,000 litres' },
    ],
    placeQuery: 'Fort São Sebastião Mozambique Island',
    camera3D: { altitude: 10, range: 1000, tilt: 15, heading: 20 },
    defaultZoom2D: 16,
  },
  // Sources: https://whc.unesco.org/en/list/1021/ https://www.uio.no/english/research/research-news/apollon/articles/2006/python-english.html https://en.wikipedia.org/wiki/Tsodilo https://overpass-api.de/api/interpreter
  {
    id: 'occult-tsodilo-hills',
    circuitId: 'occult-sanctuaries',
    stopNumber: 0,
    degreeTitle: 'Sanctum 0 · The Python in the Rock That Whispers',
    name: 'Tsodilo Hills — Mountains of the Gods',
    shortName: 'Tsodilo Hills',
    region: 'Kalahari, Ngamiland',
    country: 'Botswana',
    lat: -18.7571,
    lng: 21.7418,
    category: 'occult',
    correspondences: ['Python Ancestor', '4,500+ Paintings', 'Male, Female, Child'],
    wtfHook:
      'In a hidden cave here archaeologist Sheila Coulson found a six-metre rock like a python’s head, pecked with hundreds of hollows. In firelight, she said, the snake seemed to move.',
    esotericTransmission:
      'San guides ask their deity whether visitors are welcome before leading them to these hills. In the San account Coulson relays, humankind descends from the **python**, and the dry streambeds around Tsodilo were carved as it circled in search of water. Digging in front of the stone snake, her team recovered more than 13,000 artefacts. She argued that spearheads of coloured stone had been carried here from hundreds of kilometres away, finished in the cave, and that **only the red ones were burned**, a rite she placed 70,000 years ago. Behind the python is a small chamber, its entrance worn smooth, from which a voice could seem to come out of the snake itself. Outside, over 4,500 paintings cover ten square kilometres of desert rock, among them, deep in the Kalahari, the figure known as the **Tsodilo Penguin**.',
    summary:
      'Quartzite hills named Male, Female and Child rising alone from the Kalahari dunes. The pin marks the central rock-art area, not the python cave, whose exact position is not published here.',
    significance:
      'San and Hambukushu communities revere the hills as a living place of worship and a home of ancestral spirits.',
    facts: [
      { label: 'Human Record', value: '100,000+ years' },
      { label: 'Rock Art', value: '4,500+ paintings' },
      { label: 'High Point', value: 'Male Hill, about 1,400 m' },
    ],
    placeQuery: 'Tsodilo Hills Botswana',
    camera3D: { altitude: 1090, range: 9000, tilt: 56, heading: 60 },
    defaultZoom2D: 13,
  },
  // Sources: https://whc.unesco.org/document/159720 https://www.service-public.pf/dcp/taputapuatea/comprendre/ https://en.wikipedia.org/wiki/Taputapu%C4%81tea_marae https://www.tepuia.com/uncategorized/story-ariki-tohunga-ngatoroirangi-kuiwai-haungaroa-subterranean-deities/
  {
    id: 'occult-taputapuatea-raiatea',
    circuitId: 'occult-sanctuaries',
    stopNumber: 0,
    degreeTitle: 'Sanctum 0 · The Seed-Stone of Polynesia',
    name: 'Taputapuātea Marae — Where Te Ao Meets Te Pō',
    shortName: 'Taputapuātea',
    region: 'Raiatea, Society Islands',
    country: 'French Polynesia',
    lat: -16.8362,
    lng: -151.3592,
    category: 'occult',
    correspondences: ['Sacred Reef Pass', 'Temple of ʻOro', 'Stones Sent Overseas'],
    wtfHook:
      'Temples across the Pacific were founded with stones carried from this one courtyard. When its alliance ended in bloodshed, tradition says the visitors fled through the wrong gap in the reef, and the bad omen hung there for more than two centuries.',
    esotericTransmission:
      'This is where the world of the living, **Te Ao**, crosses the world of ancestors and gods, **Te Pō**. Canoes from far islands waited at the islet of Atāra until they were led in through **Te Ava Moʻa**, the sacred pass, to a basalt-paved court of 44 by 60 metres dedicated to ʻOro. Its great altar platform is a nest: two smaller, older ones lie sealed inside it. Priests and navigators met here to share genealogies of the universe and the lore of the deep ocean. Tradition tells that the alliance broke when its two leading high priests were killed, and that the people of Ao-tea escaped by Te Ava-rua instead of the sacred pass. In 1995 **voyaging canoes** from Hawaiʻi, Aotearoa, the Cook Islands and Tahiti converged on Raiatea, and an attempt was made to heal the old wrong.',
    summary:
      'A shoreline complex of paved courts and coral-slab platforms at Ōpōa, on the east coast of Raiatea. It faces the lagoon and a break in the reef, with the sacred mountain Teaʻetapu behind.',
    significance:
      'UNESCO recognises it as an ancestral home of Polynesian culture; Māori tradition carries one of its stones as far as New Zealand.',
    facts: [
      { label: 'Main Building', value: '14th – 18th century' },
      { label: 'Court', value: '44 × 60 m' },
      { label: 'World Heritage', value: '2017' },
    ],
    placeQuery: 'Marae Taputapuatea Raiatea',
    camera3D: { altitude: 6, range: 1800, tilt: 55, heading: 250 },
    defaultZoom2D: 16,
  },
  // Sources: https://en.wikipedia.org/wiki/Besakih_Temple https://en.wikipedia.org/wiki/Mount_Agung https://www.thejakartapost.com/life/2017/10/12/a-mountain-like-no-other https://scroll.in/article/859829/scroll_in https://tirto.id/sejarah-meletusnya-gunung-agung-di-bali-tahun-1963-dd87
  {
    id: 'occult-besakih-agung',
    circuitId: 'occult-sanctuaries',
    stopNumber: 0,
    degreeTitle: 'Sanctum 0 · The Rite the Volcano Answered',
    name: 'Pura Besakih & Mount Agung — The Mother Temple',
    shortName: 'Besakih & Agung',
    region: 'Karangasem, Bali',
    country: 'Indonesia',
    lat: -8.374,
    lng: 115.4523,
    category: 'occult',
    correspondences: ['Eka Dasa Rudra', 'Replica of Meru', '23 Linked Temples'],
    wtfHook:
      'In 1963 Bali began a once-a-century rite to restore the balance of the universe, on the slope of a volcano that had slept for 120 years. The volcano woke during the ceremony, and the lava missed the temple by metres.',
    esotericTransmission:
      'Palm-leaf chronicles tell that the god Pasupati broke a piece from Java’s Mount Semeru and flew it here to steady an island that was still **floating on the sea**. From the burning caldera rose Hyang Putrajaya, the deity Balinese address as the Elder of **Tohlangkir**, the mountain’s ancient name. Besakih is his seat: 23 temples on parallel ridges, set on an axis that climbs toward the summit, some on stone bases that resemble stepped pyramids at least two thousand years old. In 1963 religious leaders saw the smoke as a warning and asked to postpone the **Eka Dasa Rudra**. They were overruled, and priests worked on under falling ash. The eruption killed more than a thousand people. By one account the first structure to fall was the ceremonial gateway built to honour President Sukarno.',
    summary:
      'Terraced courtyards and many-tiered shrines nearly 1,000 m up the southwestern flank of Mount Agung. The pin is on the main sanctuary, Pura Penataran Agung, with the volcano’s cone rising behind.',
    significance:
      'The holiest temple of Balinese Hinduism, on a mountain held to be a replica of Meru, the axis of the universe.',
    facts: [
      { label: 'Hindu Worship', value: 'Since at least 1284' },
      { label: 'Great Eruption', value: 'March 17, 1963' },
      { label: 'Complex', value: '23 temples' },
    ],
    placeQuery: 'Besakih Temple Bali',
    camera3D: { altitude: 940, range: 9000, tilt: 60, heading: 57 },
    defaultZoom2D: 14,
  },
  // Sources: https://en.wikipedia.org/wiki/Nyami_Nyami https://victoriafalls-guide.net/african-mythology.html https://en.wikipedia.org/wiki/Kariba_Dam https://digitalcommons.memphis.edu/facpubs/1432 https://wldb.ilec.or.jp/itembyid/10201
  {
    id: 'dragon-kariba-nyaminyami',
    circuitId: 'dragon-lines',
    stopNumber: 0,
    degreeTitle: 'Vein 0 · The River Dragon Behind the Wall',
    name: 'Kariba Gorge — Nyaminyami, Spirit of the Zambezi',
    shortName: 'Kariba Nyaminyami',
    region: 'Zambezi Valley',
    country: 'Zambia / Zimbabwe',
    lat: -16.5221,
    lng: 28.7617,
    category: 'dragon',
    correspondences: ['Fish-Headed Serpent', 'Kariwa, the Trap', 'Twin Impossible Floods'],
    wtfHook:
      'Tonga elders warned that the river dragon would never allow the dam. A flood expected once in a thousand years struck the works, and the next season brought one expected once in ten thousand.',
    esotericTransmission:
      'The Tonga describe **Nyaminyami** with the body of a snake and the head of a fish, some three metres wide, of a length nobody dares to guess; the water is said to run red as he passes. His lair was **Kariwa, “the trap”**, a rock in the gorge that pulled down any canoe that came near. It now lies about thirty metres under the lake that carries its name. When the 1957 flood took workers whose bodies could not be found, the story goes, elders had a black calf floated on the river. By morning it was gone and the dead lay in its place. The wall was closed in December 1958, and it parted the serpent from his wife. In September 1963 the ground under the reservoir broke in **three strong earthquakes**. The valley’s people say it is Nyaminyami, still trying to reach her.',
    summary:
      'A steep gorge on the Zambezi, sealed by a curved concrete dam 128 m high, with Lake Kariba spreading behind it. The pin is on the dam wall; the drowned Kariwa rock is said to lie close by.',
    significance:
      'A living dragon tradition fused with one of the world’s classic cases of a reservoir that set off earthquakes.',
    facts: [
      { label: 'Great Floods', value: '1957 and 1958' },
      { label: 'Earthquakes', value: 'September 23 – 25, 1963' },
      { label: 'Dam', value: '128 m high, 579 m long' },
    ],
    placeQuery: 'Kariba Dam',
    camera3D: { altitude: 490, range: 5000, tilt: 56, heading: 225 },
    defaultZoom2D: 14,
  },
  // Sources: https://www.fig.net/resources/proceedings/fig_proceedings/fig2006/papers/hs03/hs03_03_smith_0940.pdf https://en.wikipedia.org/wiki/Table_Mountain https://en.wikipedia.org/wiki/Mensa_(constellation) https://capepoint.co.za/cape-of-myths-the-story-of-adamastor-2/ https://www.getaway.co.za/travel/south-africa-sacred-mountains-legends/
  {
    id: 'dragon-table-mountain',
    circuitId: 'dragon-lines',
    stopNumber: 0,
    degreeTitle: 'Vein 0 · The Mountain That Bent the Plumb Line',
    name: 'Table Mountain — Mirror of the Northern Band',
    shortName: 'Table Mountain',
    region: 'Cape Town, Western Cape',
    country: 'South Africa',
    lat: -33.9668,
    lng: 18.4256,
    category: 'dragon',
    correspondences: ['33.97° South', 'Constellation Mensa', 'Watcher of the South'],
    wtfHook:
      'At 33.97° south, the mirror of this atlas’s own band, stands a mountain with its own constellation. In 1752 an astronomer measured the southern Earth beside it, got an impossible answer, and suspicion fell on the mountain.',
    esotericTransmission:
      'Nicolas-Louis de Lacaille measured an arc of meridian northward from Cape Town, and his numbers said the planet was **a different shape in the south**. He checked everything and found no fault. The astronomer Delambre concluded that Table Mountain had pulled the plumb line aside. George Everest came in 1820 to investigate, and Thomas Maclear’s resurvey in the 1840s put a figure on **the mountain’s tug**, with a stronger pull from ranges at the arc’s far end. Lacaille had already lifted the mountain into heaven: Mensa, set beneath the Magellanic Cloud as the rock sits beneath its own white cloth. The Khoekhoe name **Huriǂoaxa** means sea-emerging. One Xhosa legend makes it a giant who fought a sea dragon and turned to stone, set to watch over the land. Camões gave the Cape its titan, Adamastor.',
    summary:
      'A level sandstone plateau about 3 km across, edged with cliffs, above Cape Town and Table Bay. The pin is on Maclear’s Beacon, the summit cairn at 1,086 m.',
    significance:
      'Southern counterweight to the 33rd parallel, and a peak whose own gravity entered the measuring of the Earth.',
    facts: [
      { label: 'Lacaille’s Arc', value: '1752' },
      { label: 'Summit', value: '1,086 m' },
      { label: 'Rock Age', value: '450 – 510 million years' },
    ],
    placeQuery: 'Table Mountain Cape Town',
    camera3D: { altitude: 1080, range: 11000, tilt: 58, heading: 180 },
    defaultZoom2D: 13,
  },
  // Sources: https://www.tepuia.com/uncategorized/story-ariki-tohunga-ngatoroirangi-kuiwai-haungaroa-subterranean-deities/ https://www.rotoruamuseum.co.nz/wp-content/uploads/2019/08/Legend-Ngatoroirangi-and-the-Coming-of-Fire.pdf https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/about-tongariro-national-park/history-and-culture/ https://en.wikipedia.org/wiki/Mount_Tongariro https://en.wikipedia.org/wiki/Tongariro_National_Park
  {
    id: 'dragon-tongariro',
    circuitId: 'dragon-lines',
    stopNumber: 0,
    degreeTitle: 'Vein 0 · The Fire Sent Under the Sea',
    name: 'Tongariro — End of the Subterranean Fire',
    shortName: 'Tongariro',
    region: 'Central North Island',
    country: 'New Zealand',
    lat: -39.1298,
    lng: 175.6354,
    category: 'dragon',
    correspondences: ['Te Pupu & Te Hoata', 'Six Baskets of Fire', 'Stone of Taputapuātea'],
    wtfHook:
      'Māori tradition maps a line of fire running underground from the ocean to this summit, surfacing wherever its two carriers came up for air. Follow the stops on a modern map and you trace volcanoes, geysers and hot springs all the way.',
    esotericTransmission:
      'The priest-navigator **Ngātoroirangi** climbed Tongariro to claim it by a ritual he had performed across the new land, binding its stones to one he had brought from Taputapuātea. The south wind froze him near death, and he called across the ocean to his sisters. They sent **Te Pupu and Te Hoata**, subterranean deities, with six baskets of fire. The pair travelled beneath sea and land, breaking the surface at Whakaari, Tarawera, Whakarewarewa, Waimangu, Ōrākei Kōrako and Tokaanu, and reached him with the last basket. Carved into the mountain’s name are the south wind, *tonga*, and *riro*, carried away. In 1887 Horonuku Te Heuheu Tūkino IV placed the peaks under protection through a **tuku**, an act of customary law. Near midnight on August 6, 2012, the Te Māri craters answered with their first eruption since 1897.',
    summary:
      'A broad volcanic massif of at least twelve cones southwest of Lake Taupō, with coloured crater lakes and the steep cone of Ngāuruhoe to the south. The summits are tapu to local iwi, and visitors are asked not to climb them.',
    significance:
      'The first place on Earth inscribed by UNESCO as a cultural landscape, for the bond between a people and its mountains.',
    facts: [
      { label: 'Height', value: '1,978 m' },
      { label: 'Tuku', value: 'September 23, 1887' },
      { label: 'Te Māri Eruptions', value: 'August 6 & November 21, 2012' },
    ],
    placeQuery: 'Mount Tongariro New Zealand',
    camera3D: { altitude: 1900, range: 14000, tilt: 58, heading: 200 },
    defaultZoom2D: 12,
  },
  // Sources: https://whc.unesco.org/fr/listesindicatives/5167 https://en.wikipedia.org/wiki/Ha%CA%BBamonga_%CA%BBa_Maui https://nominatim.openstreetmap.org/search?q=Haamonga+Tonga
  {
    id: 'ley-haamonga-a-maui',
    circuitId: 'ley-grid',
    stopNumber: 0,
    degreeTitle: 'Nexus 0 · The Gateway to the Heavens',
    name: 'Haʻamonga ʻa Maui — Trilithon of Heketā',
    shortName: 'Haʻamonga ʻa Maui',
    region: 'Niutōua, Tongatapu',
    country: 'Tonga',
    lat: -21.1367,
    lng: -175.048,
    category: 'ley',
    correspondences: ['Pacific Trilithon', 'Solstice Notches', 'Burden of Maui'],
    wtfHook:
      'A stone gate of the Stonehenge kind stands alone on a coral island in the South Pacific. In 1967 the King of Tonga came to believe that marks on its lintel told where the sun rises on the longest day, the shortest day and the equinox.',
    esotericTransmission:
      'Three slabs of coral limestone, each estimated at more than twenty tonnes, the lintel locked into **deep mortises** cut in the tops of the uprights. Tradition says no mortal could have moved them: Maui carried them from ʻUvea in a giant canoe, and the name means the load slung from a pole across his shoulder. Court history gives the gate to **Tuʻitātui**, eleventh Tuʻi Tonga, about 1200. The uprights are his sons Lafa and Talaihaʻapepe, and the lintel is the bond meant to stop them quarrelling after his death. A hundred metres away stands his stone throne, hollowed as if by a great head, shoulders and back, where he sat so that no assassin could come from behind. The Palace Office describes the arch as **an entry and departure to the heavens**, watched by navigators and planters; three avenues are cleared toward its sunrises.',
    summary:
      'A freestanding stone gateway about 5 m high in a grassy park near Niutōua, at the eastern end of Tongatapu. Three cleared avenues run out from it toward the horizon.',
    significance:
      'The Pacific’s great trilithon, claimed by a king as a solar calendar and by tradition as the work of a demigod.',
    facts: [
      { label: 'Raised', value: 'About 1200 CE' },
      { label: 'Size', value: '5.2 m high, 5.8 m long' },
      { label: 'Solar Reading', value: '1967, Tupou IV' },
    ],
    placeQuery: "Ha'amonga 'a Maui Tonga",
    camera3D: { altitude: 16, range: 600, tilt: 50, heading: 117 },
    defaultZoom2D: 17,
  },
  // Sources: https://en.wikipedia.org/wiki/Pine_Gap https://nautilus.org/publications/books/australian-forces-abroad/defence-facilities/pine-gap/pine-gap-intro/ https://nautilus.org/wp-content/uploads/2016/02/PG-Antenna-systems-18-February-2.pdf
  {
    id: 'triad-pine-gap',
    circuitId: 'sovereign-triad',
    stopNumber: 0,
    degreeTitle: 'Node 0 · The White Domes Called RAINFALL',
    name: 'Pine Gap — The Listening Domes of the Red Centre',
    shortName: 'Pine Gap',
    region: 'Alice Springs, Northern Territory',
    country: 'Australia',
    lat: -23.7985,
    lng: 133.737,
    category: 'power',
    correspondences: ['Cover Name RAINFALL', '11/11 Twice Over', 'CIA · NSA · NRO'],
    wtfHook:
      'In the dry heart of Australia sits a field of giant white domes whose NSA cover name is RAINFALL. A prime minister who considered closing it was dismissed on 11 November 1975, the day he was due to brief Parliament on the CIA’s presence.',
    esotericTransmission:
      'The public was told it was for “space research”. The treaty signed on **9 December 1966** let either nation cancel with a year’s notice once nine years had passed. That window was four weeks from opening when Gough Whitlam fell on 11/11. Former CIA officer Victor Marchetti, who said he helped set the base up, claimed the idea of closure had left the White House apoplectic. Two years earlier the site had gone on nuclear alert during the Yom Kippur War, and Whitlam had not been told. The date returned: on **11 November 1983** Aboriginal women led seven hundred others to the gates, where they stood silent for **eleven minutes**. On one day of that camp 111 women were arrested, and each gave the same name: Karen Silkwood. The satellites steered from here cover a third of the globe.',
    summary:
      'A secured compound of white radomes and operations buildings in the desert about 18 km southwest of Alice Springs. The pin sits among the main antennas, whose positions researchers have mapped from satellite images.',
    significance:
      'Described by the Nautilus Institute as perhaps the most important US intelligence facility outside the United States.',
    facts: [
      { label: 'Treaty', value: 'December 9, 1966' },
      { label: 'Operational', value: '1970' },
      { label: 'Dishes & Domes', value: '38' },
    ],
    placeQuery: 'Pine Gap Northern Territory',
    camera3D: { altitude: 580, range: 2600, tilt: 50, heading: 330 },
    defaultZoom2D: 15,
  },
  // Sources: https://tahs.org.au/wp-content/uploads/2020/07/TAHS-2020.0002.0_Mystery-VH-DSJ.pdf https://en.wikipedia.org/wiki/Disappearance_of_Frederick_Valentich https://ufos-scientificresearch.blogspot.com/2012/08/valentich-rest-of-file-is-available.html https://www.historicmysteries.com/unexplained-mysteries/valentich-disappearance/40149/
  {
    id: 'uap-valentich-1978',
    circuitId: 'uap-files',
    stopNumber: 0,
    degreeTitle: 'Case 0 · Seventeen Seconds of Open Microphone',
    name: 'Cape Otway — The Disappearance of Frederick Valentich',
    shortName: 'Valentich 1978',
    region: 'Bass Strait, Victoria',
    country: 'Australia',
    lat: -38.8568,
    lng: 143.5118,
    category: 'uap',
    correspondences: ['October 21, 1978', 'Cessna VH-DSJ', 'The Recycled Tape'],
    wtfHook:
      'A 20-year-old pilot spent six minutes describing something circling above his Cessna, then the microphone stayed open for 17 seconds and he was never seen again. Within six months the government had put the tape of the call back into service.',
    esotericTransmission:
      'Frederick Valentich reported over Cape Otway at 19:00 and turned south for King Island. At 19:06 he asked Melbourne what traffic was below 5,000 feet. None, said controller Steve Robey. Valentich described **a long shape** with a green light and a shiny, metallic skin that passed over him, vanished and came back, orbiting as he orbited. His engine began to run rough. Asked what it was, he answered: “It’s not an aircraft.” His final transmission came at **19:12:28**. Four days of searching found nothing. Years later three witnesses near Apollo Bay told researchers they had seen a small plane going down steeply with **a much larger green light** riding above it. In 1983 a cowl flap washed up on Flinders Island, from a Cessna 182 within a range of serial numbers that included his.',
    summary:
      'The pin is on Cape Otway lighthouse, his last reported position; the point where he vanished, somewhere over Bass Strait to the south, is unknown. You see the headland and open water toward King Island.',
    significance:
      'Australia’s most famous vanishing in the air, with the encounter itself preserved in an official radio transcript.',
    facts: [
      { label: 'Date', value: 'October 21, 1978' },
      { label: 'Last Signal', value: '19:12:28' },
      { label: 'Tape Reused', value: 'April 6, 1979' },
    ],
    placeQuery: 'Cape Otway Lighthouse Victoria',
    camera3D: { altitude: 40, range: 9000, tilt: 60, heading: 180 },
    defaultZoom2D: 11,
  },
  // Sources: https://strangeco.blogspot.com/2016/06/newspaper-clipping-of-day_8.html?m=1 https://noufors.com/Knowles_family_ufo_encounter_in_Mundrabilla_Australia.html https://mail.project1947.com/kbcat/kbnulla.htm https://uforq.org/the-knowles-family-ufo-incident-1988 https://overpass-api.de/api/interpreter
  {
    id: 'uap-knowles-nullarbor-1988',
    circuitId: 'uap-files',
    stopNumber: 0,
    degreeTitle: 'Case 0 · The Thing on the Roof',
    name: 'Mundrabilla — The Knowles Family on the Nullarbor',
    shortName: 'Knowles 1988',
    region: 'Eyre Highway, Nullarbor',
    country: 'Australia',
    lat: -31.8809,
    lng: 127.8122,
    category: 'uap',
    correspondences: ['January 20, 1988', 'Egg-in-Eggcup Light', 'Slowed Voices'],
    wtfHook:
      'A mother reached out of a speeding car in the desert night to feel what had landed on its roof. She said it was soft, rubbery and hot, and her hand came back covered in black dust.',
    esotericTransmission:
      'Before dawn on January 20, Faye Knowles and her sons Patrick, Sean and Wayne were driving east when they met a white light with a yellow heart, shaped **like an egg in its cup**. Sean ran from it at what he put at 200 km/h. The family told police that it settled on the car with a clunk, lifted it and forced it down so hard that a tyre burst, while their voices dragged **in slow motion** and the dogs went wild. They hid in the scrub. Truck driver Graham Henley had seen a strange light in his mirror, and noted four dents in their roof. The obscure part lies in researcher Keith Basterfield’s catalogue. That same night, far to the east on the same highway, a Tasmanian motorist heard **a loud thump above his own car**, then watched white lights descending for fifteen minutes.',
    summary:
      'A lonely, dead-flat stretch of the Eyre Highway through low scrub. The exact spot was never fixed; the pin is measured 40 km west of Mundrabilla along the road, the distance given in the Canberra Times the next day.',
    significance:
      'A rare case where police examined the car within hours and publicly said they were taking the report seriously.',
    facts: [
      { label: 'Date', value: 'January 20, 1988' },
      { label: 'Witnesses', value: 'Four, plus two dogs' },
      { label: 'Same Road Again', value: 'Bus paced, October 1988' },
    ],
    placeQuery: 'Mundrabilla Western Australia',
    camera3D: { altitude: 21, range: 6000, tilt: 58, heading: 80 },
    defaultZoom2D: 11,
  },
];
