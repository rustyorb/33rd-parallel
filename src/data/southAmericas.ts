import { AtlasSite } from '../types/atlas';

export const SOUTH_AMERICA_SITES: AtlasSite[] = [
  // Sources: https://es.wikipedia.org/wiki/Fortaleza_del_Real_Felipe https://en.wikipedia.org/wiki/Real_Felipe_Fortress https://en.wikipedia.org/wiki/Louis_Godin
  {
    id: 'fort-real-felipe-callao',
    circuitId: 'star-forts',
    stopNumber: 0,
    degreeTitle: 'Bastion 0 · The Astronomer’s Pentagon',
    name: 'Real Felipe Fortress, Callao',
    shortName: 'Real Felipe',
    region: 'Callao',
    country: 'Peru',
    lat: -12.0627,
    lng: -77.149,
    category: 'star-fort',
    correspondences: ['Louis Godin, Astronomer', 'Five Royal Bastions', 'The Drowned City of 1746'],
    wtfHook:
      'An astronomer who had come to the equator to measure the shape of the Earth drew this five-pointed fortress. Its stones include the dug-up walls of a city the sea had just swallowed.',
    esotericTransmission:
      'In October 1746 the ground shook and the ocean came over Callao. The man called to draw its replacement was **Louis Godin**, a French academician sent to the equator to settle the figure of the Earth, who had stayed on to teach mathematics in Lima. He answered the wave with a **pentagon of five bastions**: the King, the Queen, San Felipe, San Carlos and San José. The masons fed it with rock from San Lorenzo Island and with **the ruins of the drowned walls**. Two round towers stand inside as forts within the fort, once reached only by drawbridge, and in the Queen’s Tower a curved dungeon kept its prisoners on their feet. Here Brigadier Rodil refused to accept that Spain had lost a continent, and held out until January 1826. Deserters slipped away through an opening remembered as **the Gate of Pardon**.',
    summary:
      'A large irregular pentagon of stone in the port of Callao, beside Lima, now the Peruvian Army Museum. From above, the five corner bastions and the two round towers stand out clearly.',
    significance:
      'Spain’s last stronghold in South America, laid out by an astronomer of the French Academy of Sciences.',
    facts: [
      { label: 'First stone', value: '1 August 1747' },
      { label: 'Designer', value: 'Louis Godin' },
      { label: 'Spanish surrender', value: 'January 1826' },
    ],
    placeQuery: 'Fortaleza del Real Felipe Callao Peru',
    camera3D: { altitude: 6, range: 1200, tilt: 10, heading: 0 },
    defaultZoom2D: 16,
  },
  // Sources: https://pt.wikipedia.org/wiki/Real_Forte_Pr%C3%ADncipe_da_Beira https://en.wikipedia.org/wiki/Forte_Pr%C3%ADncipe_da_Beira https://portalamazonia.com/rondonia/real-forte-principe-da-beira-a-maior-edificacao-militar-portuguesa-construida-fora-da-europa/
  {
    id: 'fort-principe-da-beira',
    circuitId: 'star-forts',
    stopNumber: 0,
    degreeTitle: 'Bastion 0 · The Star the Jungle Ate',
    name: 'Real Forte Príncipe da Beira, Rondônia',
    shortName: 'Príncipe da Beira',
    region: 'Costa Marques, Rondônia',
    country: 'Brazil',
    lat: -12.428,
    lng: -64.4232,
    category: 'star-fort',
    correspondences: ['Vauban Star in the Amazon', 'Red Canga Stone', 'The Ratanabá Tunnels'],
    wtfHook:
      'A perfect four-pointed European star stands in red stone on an Amazon riverbank. The forest swallowed it so completely that it had to be rediscovered twice.',
    esotericTransmission:
      'Look down on the Guaporé and a **four-pointed star** looks back, cut from rust-red canga where Brazil faces Bolivia. Some of its limestone came all the way from Belém do Pará. Its engineer, Domingos Sambucetti, died of malaria in 1777 and never saw it closed. Each bastion was given fourteen embrasures, yet the first cannon arrived only in 1830. Then the forest took it. Rondon cut it free in 1914, the trees closed again, and an army expedition found it once more in 1930. The dungeon walls still speak: one scratched line records that on **18 September 1852, at two in the afternoon, the earth trembled**. Stone tools about ten thousand years old have come from the same ground, and the Brazilian contactee Urandir Fernandes de Oliveira says that tunnels beneath the fort lead to a lost city called **Ratanabá**.',
    summary:
      'A walled square with four arrowhead bastions on the right bank of the Guaporé River, in remote western Rondônia. The whole star is visible from above in a clearing beside the water.',
    significance:
      'Often described as the largest military building Portugal raised outside Europe, set in one of the most remote places it ever claimed.',
    facts: [
      { label: 'Built', value: '1775–1783' },
      { label: 'Planned guns', value: '56, 14 per bastion' },
      { label: 'Rediscovered', value: '1914 and 1930' },
    ],
    placeQuery: 'Real Forte Príncipe da Beira Costa Marques Rondônia',
    camera3D: { altitude: 138, range: 950, tilt: 8, heading: 0 },
    defaultZoom2D: 16,
  },
  // Sources: https://es.wikipedia.org/wiki/Castillo_de_Niebla_(Chile) https://en.wikipedia.org/wiki/Valdivian_Fort_System https://www.ecured.cu/Fuerte_de_Niebla_(Chile) https://en.wikipedia.org/wiki/Hendrik_Brouwer
  {
    id: 'fort-niebla-valdivia',
    circuitId: 'star-forts',
    stopNumber: 0,
    degreeTitle: 'Bastion 0 · The Castle of Fog',
    name: 'Niebla Castle and the Valdivian Sea Forts',
    shortName: 'Niebla, Valdivia',
    region: 'Corral Bay, Los Ríos',
    country: 'Chile',
    lat: -39.87,
    lng: -73.4019,
    category: 'star-fort',
    correspondences: ['Carved from Living Rock', 'City of the Caesars', 'The Burned Dutch Governor'],
    wtfHook:
      'The gun platform here was not built. It was carved downward out of the living headland, one piece of a ring of seventeen forts guarding a river mouth at the edge of the world.',
    esotericTransmission:
      'Niebla means fog, and out of the fog in 1643 came the Dutch. Their commander, **Hendrik Brouwer**, once Governor-General of the East Indies, had died on Chiloé weeks earlier. His men carried his embalmed body to the ruins of Valdivia and buried it there. When the Spanish returned they dug him up and burned him. Then they locked the bay with a ring of forts that grew to **seventeen works** of crossing fire. At Niebla the battery and moat were cut straight from **cancagua**, the soft volcanic sandstone of the cliff, and convicts laboured on the furnace that heated the shot. Valdivia had another secret to watch over: its people speculated about the **City of the Caesars**, the enchanted city said to lie hidden somewhere in the south. In February 1820 Lord Cochrane took the whole ring in two days.',
    summary:
      'A cliff-top fort and site museum at the mouth of the Valdivia River, facing Corral and Mancera Island. You see a rock-cut battery with its row of guns, a dry moat and a landward wall with a corner bastion.',
    significance:
      'The rock-cut heart of one of the largest Spanish defensive systems in the Americas.',
    facts: [
      { label: 'Walls begun', value: '1671' },
      { label: 'Defence ring', value: '17 fortifications' },
      { label: 'Fell to Cochrane', value: '3–4 February 1820' },
    ],
    placeQuery: 'Castillo de Niebla Valdivia Chile',
    camera3D: { altitude: 25, range: 1000, tilt: 18, heading: 0 },
    defaultZoom2D: 16,
  },
  // Sources: https://www.redalyc.org/pdf/5041/504152238003.pdf https://eldiariony.com/?p=1661571 https://inexplicata.blogspot.com/2021/04/argentina-cerro-pajarillo-burn-mark.html?m=1 https://www.lacapital.com.ar/turismo/cerros-luces-y-misterio-capilla-del-monte-n10004426.html https://es.wikipedia.org/wiki/Cerro_Uritorco
  {
    id: 'uap-pajarillo-uritorco-1986',
    circuitId: 'uap-files',
    stopNumber: 0,
    degreeTitle: 'Case 0 · The Burned Oval of El Pajarillo',
    name: 'Cerro El Pajarillo and Uritorco, Capilla del Monte',
    shortName: 'Uritorco 1986',
    region: 'Punilla Valley, Córdoba',
    country: 'Argentina',
    lat: -30.7454,
    lng: -64.4789,
    category: 'uap',
    correspondences: ['9 January 1986', 'The 122-Metre Oval', 'Erks, City Beneath the Hill'],
    wtfHook:
      'A boy looked out after a late card game and saw a round thing with windows. By morning a giant oval was scorched into the hillside, and when a wildfire swept that slope the following year, the inside of the oval is said to have refused to burn.',
    esotericTransmission:
      'About 11:20 on the night of 9 January 1986, light poured through the blinds of a house at Quebrada de la Luna. Eleven-year-old **Gabriel** went to look. He described a round object with windows and a red glow, gone within a minute. At daybreak a neighbour’s son called them out to see the hill: a vast **oval of scorched grass**, reported at 122 by 64 metres. In August 1987 fire ran across the same slope, and the investigator Otamendi reports that **the plants inside the mark stayed whole**. To the south rises Uritorco, sacred to the Comechingones. The healer Ángel Acoglanis spoke of **Erks**, a city of light beneath these hills, and Guillermo Terrera told of a black stone sceptre, the Bastón de Mando, found here in 1934 and made, he said, eight thousand years ago for the chief Voltán.',
    summary:
      'A grassy ridge in the hills north-east of Capilla del Monte, with Cerro Uritorco to the south. The mark has long since grown over and its exact spot is not published, so the pin sits on the summit of El Pajarillo.',
    significance:
      'The night that made a quiet Córdoba hill town a place of pilgrimage for sky watchers from around the world.',
    facts: [
      { label: 'Date', value: '9 January 1986' },
      { label: 'Reported mark', value: '122 × 64 m' },
      { label: 'Uritorco summit', value: '1,979 m' },
    ],
    placeQuery: 'Cerro Pajarillo Capilla del Monte Córdoba Argentina',
    camera3D: { altitude: 1649, range: 9500, tilt: 55, heading: 180 },
    defaultZoom2D: 13,
  },
  // Sources: https://www.correio24horas.com.br/economia/a-cidade-brasileira-que-guarda-uma-estranha-conexao-com-uma-capital-do-egito-antigo-0826 https://jornaldebrasilia.com.br/60anos/profecia-e-realidade/ https://bdce.unb.br/wp-content/uploads/tainacan-items/23326/23656/jornal_de_brasilia_1986_09_21_item71_hemerotecadigital.pdf https://pt.wikipedia.org/wiki/Eixo_Monumental https://whc.unesco.org/en/list/445/ https://pt.wikipedia.org/wiki/Ermida_Dom_Bosco
  {
    id: 'triad-brasilia-monumental-axis',
    circuitId: 'sovereign-triad',
    stopNumber: 0,
    degreeTitle: 'Node 0 · The Pharaoh’s Second Capital',
    name: 'Brasília and the Monumental Axis',
    shortName: 'Brasília',
    region: 'Federal District',
    country: 'Brazil',
    lat: -15.7995,
    lng: -47.8641,
    category: 'power',
    correspondences: ['Akhenaten and Kubitschek', 'Don Bosco’s Dream of 1883', 'The Winged Plan'],
    wtfHook:
      'A saint dreamed of a promised land between the 15th and 20th parallels south, beside a lake. Decades later Brazil built its capital there, for a president who had written of his admiration for the pharaoh Akhenaten.',
    esotericTransmission:
      'It began as a cross. Lúcio Costa called it the gesture of someone marking a place and taking possession, then bent one arm until the city had **wings**. As a young man Juscelino Kubitschek had walked the ruins of Tell el-Amarna, and he later wrote of his admiration for **Akhenaten**, the pharaoh who raised a new capital in empty land. The Egyptologist Iara Kern followed the thread in *De Aknaton a JK*: two planned cities, two artificial lakes, about four years of building each, and two founders dead sixteen years after the inauguration. Some in the city believe JK was the pharaoh returned. Older still is **Don Bosco’s dream of 1883**, a land of milk and honey between 15 and 20 degrees south where a lake formed. A small **pyramid chapel** by Niemeyer honours him across the water.',
    summary:
      'Brazil’s planned capital on the central plateau. The pin marks the twin towers and two bowls of the National Congress, at the eastern end of the long ceremonial axis.',
    significance:
      'A twentieth-century seat of power laid out from bare ground as a single symbol visible from the sky.',
    facts: [
      { label: 'Inaugurated', value: '21 April 1960' },
      { label: 'Planner', value: 'Lúcio Costa' },
      { label: 'Monumental Axis', value: '16 km, east–west' },
    ],
    placeQuery: 'Congresso Nacional Brasília',
    camera3D: { altitude: 1059, range: 5500, tilt: 50, heading: 290 },
    defaultZoom2D: 13,
  },
  // Sources: https://intranet.hcdiputados-ba.gov.ar/proyectos/11-12D1133012018-07-0318-56-24.pdf https://papelcosido.fba.unlp.edu.ar/ojs/index.php/boa/article/download/260/457/490 https://sedici.unlp.edu.ar/handle/10915/180785 https://revistas.unlp.edu.ar/Habitat/article/download/17171/19300 https://es.wikipedia.org/wiki/La_Plata
  {
    id: 'triad-la-plata-diagonals',
    circuitId: 'sovereign-triad',
    stopNumber: 0,
    degreeTitle: 'Node 0 · The City of Diagonals',
    name: 'La Plata and the Foundation Stone of Plaza Moreno',
    shortName: 'La Plata',
    region: 'Buenos Aires Province',
    country: 'Argentina',
    lat: -34.9214,
    lng: -57.9545,
    category: 'power',
    correspondences: ['Square and Compass Streets', 'The Sealed Glass Flask', 'Mirror City of the Dead'],
    wtfHook:
      'A bill before the provincial legislature says the square and compass are drawn in this city’s streets. At the exact crossing of its great diagonals lies a buried lead box with a glass flask sealed inside.',
    esotericTransmission:
      'On 19 November 1882 Governor Dardo Rocha set a stone in an empty plain and a capital unfolded around it: a near-perfect square with a plaza every six blocks, cut through by diagonals. Its planner, **Pedro Benoit**, had been initiated as a Mason in 1855. A bill in the provincial chamber reads the plan as a lodge, with the woodland park in the Orient and the **square and compass** traced by named diagonals. Under the central stone is a lead box, and in it a **glass flask** holding the founding act, medals and coins. Researchers Knopoff and Stelman say that Diagonal 73 runs with the path of the sun and that the stone sits on an equinoctial line. At the southern corner Benoit laid out the cemetery as a second small city of diagonals, **the city of the dead** mirroring the living.',
    summary:
      'The planned capital of Buenos Aires Province, a great square turned on its corner. The pin marks the foundation stone in Plaza Moreno, between the cathedral and the city hall, where diagonals 73 and 74 cross.',
    significance:
      'One of the most complete geometric cities ever built, and a bill has proposed it as the emblem of Freemasonry in its province.',
    facts: [
      { label: 'Founded', value: '19 November 1882' },
      { label: 'Planner', value: 'Pedro Benoit' },
      { label: 'Rhythm', value: 'A plaza every six blocks' },
    ],
    placeQuery: 'Plaza Moreno La Plata Argentina',
    camera3D: { altitude: 18, range: 7500, tilt: 40, heading: 0 },
    defaultZoom2D: 13,
  },
  // Sources: https://es.wikipedia.org/wiki/Palacio_Barolo https://www.lacapitalmdp.com/el-palacio-barolo-un-edificio-alzado-en-honor-a-dante/ https://www.tiempoar.com.ar/ta_article/palacio-barolo-100-anos-historias-misterios-joya-arquitectonica/amp/ https://ddd.uab.cat/pub/dea/dea_a2025v12/dea_a2025v12p171.pdf
  {
    id: 'occult-palacio-barolo',
    circuitId: 'occult-sanctuaries',
    stopNumber: 0,
    degreeTitle: 'Sanctum 0 · Dante’s Tower Under the Cross',
    name: 'Palacio Barolo, Buenos Aires',
    shortName: 'Palacio Barolo',
    region: 'Avenida de Mayo, Buenos Aires',
    country: 'Argentina',
    lat: -34.6096,
    lng: -58.3858,
    category: 'occult',
    correspondences: ['Hell, Purgatory, Paradise', 'One Hundred Metres, One Hundred Cantos', 'The Lost Ascension'],
    wtfHook:
      'The architect Carlos Hilger read this office tower as the Divine Comedy in concrete: hell on the ground floor, paradise at the top, and a tomb waiting for Dante himself.',
    esotericTransmission:
      'Enter from Avenida de Mayo and, in **Carlos Hilger’s** reading, you are already in the Inferno, beneath nine vaults for nine circles. Purgatory fills the office floors, paradise begins above, and the lighthouse at the summit is the **Empyrean**. One hundred metres answer the poem’s hundred cantos. Hilger called it a temple under the **Southern Cross**, the four stars Dante sees from the shore of Purgatory, and guides say that in early June the Cross stands in line with the tower. Its patron, the textile magnate Luis Barolo, died in 1922, a year before the opening. Then there is the missing bronze: *La Ascensión*, a great bird bearing a dying man, said in legend to be **the urn meant for Dante’s ashes**. It vanished, and surfaced in a garden in Mar del Plata with its upper figure gone.',
    summary:
      'A 22-storey office tower on Avenida de Mayo in central Buenos Aires, topped by a dome and a working lighthouse. Inside are a vaulted passage and Latin inscriptions.',
    significance:
      'The tallest building in Buenos Aires until 1935, and South America’s most famous reading of a poem as architecture.',
    facts: [
      { label: 'Inaugurated', value: '7 July 1923' },
      { label: 'Architect', value: 'Mario Palanti' },
      { label: 'Twin', value: 'Palacio Salvo, Montevideo' },
    ],
    placeQuery: 'Palacio Barolo Avenida de Mayo 1370 Buenos Aires',
    camera3D: { altitude: 25, range: 700, tilt: 58, heading: 180 },
    defaultZoom2D: 17,
  },
  // Sources: https://pt.wikipedia.org/wiki/Vale_do_Amanhecer https://en.wikipedia.org/wiki/Valley_of_the_Dawn https://en.wikipedia.org/wiki/Tia_Neiva https://revistas.pucsp.br/index.php/nures/article/download/15591/11626/37966
  {
    id: 'occult-vale-do-amanhecer',
    circuitId: 'occult-sanctuaries',
    stopNumber: 0,
    degreeTitle: 'Sanctum 0 · The Valley of the Dawn',
    name: 'Vale do Amanhecer, Planaltina',
    shortName: 'Vale do Amanhecer',
    region: 'Planaltina, Federal District',
    country: 'Brazil',
    lat: -15.6754,
    lng: -47.6541,
    category: 'occult',
    correspondences: ['Tia Neiva, Clairvoyant', 'Six-Pointed Star of Water', 'Travellers from Capella'],
    wtfHook:
      'A widowed truck driver, drawn to the building of Brasília, began to see visions at 33. She founded a city of mediums around a six-pointed star of water, and its temples now number more than six hundred.',
    esotericTransmission:
      'Neiva Chaves Zelaya drove a truck while Brasília rose, and at 33 the visions came. She is remembered as **Tia Neiva**. Her guide was Pai Seta Branca, Father White Arrow, and she told of five years of training with **Humahã**, a living Tibetan monk whom she visited each day in spirit, in Lhasa. In 1969 her community settled in this valley. They built an elliptical stone temple, a lake with a pyramid beside it, and the **Estrela Candente**, a six-pointed pool where mediums in brilliant dress work in pairs to release suffering spirits. Their teaching remembers the **Equitumans**, giants from Capella who came to Earth 32,000 years ago, and holds that the followers, the Jaguars, have lived many lives since. When Brazil’s heritage institute surveyed the valley, it saw here the clearest expression of Brasília’s mystic vocation.',
    summary:
      'A living religious town near Planaltina, east of Brasília, with a stone temple, a lake and open-air ritual grounds. The pin marks the star-shaped pool, the Estrela Candente.',
    significance:
      'The mother temple of a living Brazilian faith that joins spirit mediums, ancient civilisations and the stars.',
    facts: [
      { label: 'Settled here', value: '1969' },
      { label: 'Founder', value: 'Tia Neiva' },
      { label: 'Temples', value: 'More than 600' },
    ],
    placeQuery: 'Vale do Amanhecer Planaltina Distrito Federal',
    camera3D: { altitude: 930, range: 1300, tilt: 45, heading: 60 },
    defaultZoom2D: 16,
  },
  // Sources: https://nautil.us/the-code-of-the-conch-234587 https://ccrma.stanford.edu/groups/chavin/pututus.html https://ccrma.stanford.edu/groups/chavin/ASA2014.html https://archaeology.org/issues/online/digs-discoveries/listening-to-the-gods-of-ancient-peru/ https://en.wikipedia.org/wiki/Lanz%C3%B3n https://whc.unesco.org/en/list/330/
  {
    id: 'occult-chavin-de-huantar',
    circuitId: 'occult-sanctuaries',
    stopNumber: 0,
    degreeTitle: 'Sanctum 0 · The Oracle That Breathed Through Shells',
    name: 'Chavín de Huántar and the Lanzón',
    shortName: 'Chavín de Huántar',
    region: 'Áncash',
    country: 'Peru',
    lat: -9.5937,
    lng: -77.1783,
    category: 'occult',
    correspondences: ['The Lanzón Monolith', 'Twenty Conch Trumpets', 'The Speaking Duct'],
    wtfHook:
      'A fanged granite god stands in the dark at the heart of this temple, its mouth in line with a stone duct to the plaza outside. Acoustic tests show that the duct favours the voice of the conch trumpets buried nearby.',
    esotericTransmission:
      'Follow the corridor into the mountain of stone and it ends at a cross-shaped chamber. There stands the **Lanzón**, four and a half metres of carved granite, fanged and staring. A duct runs from the level of its mouth to the Circular Plaza. In 2001 John Rick’s team opened a gallery and found **twenty conch trumpets**, their shells from the warm sea off Ecuador, worn smooth by generations of hands and still playable. Miriam Kolar of Stanford measured the ducts and found that they lift the frequencies of the shells and hush others: **the god had a voice**. Rick has shown that light sent down the same passage can strike its face. Outside, water channelled beneath the stairs could be made to roar, and stone heads with streaming nostrils watched beside carvings of the **San Pedro cactus**.',
    summary:
      'A stone temple complex with sunken plazas and underground galleries, at about 3,180 metres where the Mosna and Huachecsa rivers meet. The Lanzón still stands in its original chamber.',
    significance:
      'A pilgrimage centre of the ancient Andes where architecture, sound, light and water worked together as one instrument.',
    facts: [
      { label: 'Active', value: 'c. 1200–500 BC' },
      { label: 'Lanzón height', value: '4.5 m' },
      { label: 'Trumpets found', value: '20 in 2001' },
    ],
    placeQuery: 'Chavín de Huántar archaeological site Peru',
    camera3D: { altitude: 3180, range: 1500, tilt: 50, heading: 270 },
    defaultZoom2D: 16,
  },
  // Sources: http://www.robertschoch.net/Mystery%20of%20Markawasi.htm https://www.bibliotecapleyades.net/arqueologia/marcahuasi01.htm https://www.actualidadambiental.pe/peru-posee-450-geositios-o-sitios-de-interes-geologico-inventariados/ https://es.wikipedia.org/wiki/Marcahuasi https://es.wikipedia.org/wiki/Daniel_Ruzo
  {
    id: 'ley-marcahuasi-plateau',
    circuitId: 'ley-grid',
    stopNumber: 0,
    degreeTitle: 'Nexus 0 · The Monument to Humanity',
    name: 'Marcahuasi Plateau and the Stone Figures of Daniel Ruzo',
    shortName: 'Marcahuasi',
    region: 'San Pedro de Casta, Huarochirí',
    country: 'Peru',
    lat: -11.7757,
    lng: -76.5808,
    category: 'ley',
    correspondences: ['Peca Gasha, the Great Head', 'The Dream of Masma', 'Twenty-Two Crosses'],
    wtfHook:
      'A 33rd-degree Mason and Nostradamus scholar climbed this plateau after seeing one photograph. He came to believe that its giant stone faces were carved by a people who lived before the Flood.',
    esotericTransmission:
      'In 1905 Pedro Astete dreamed of an immense underground hall filled with scrolls, and a voice repeating one name: **Masma**. He told Daniel Ruzo, who searched for that lost people for decades. In 1952 someone showed Ruzo a photograph of a rock that villagers called **Peca Gasha**, a head some twenty-five metres high. He climbed, and found a plateau crowded with figures. By his account they change with the hour and the season: fourteen faces on the great head by sunlight, **two more only by the moon**. He built a cabin beside it and named it the Monument to Humanity, holding that such stones mark the caverns where people outlive each world’s end. His followers speak of **twenty-two crosses** of energy here: three, seven for the days of the week, and twelve for the moon.',
    summary:
      'A high plateau of weathered volcanic rock at almost 4,000 metres, above the village of San Pedro de Casta and north-east of Lima. The pin marks the great head, the Monument to Humanity.',
    significance:
      'The best-known sacred plateau of Peruvian esotericism, and the centre of Ruzo’s map of a lost worldwide culture.',
    facts: [
      { label: 'Ruzo’s first climb', value: '1952' },
      { label: 'Great head', value: 'About 25 m high' },
      { label: 'Rock', value: 'Volcanic ignimbrite' },
    ],
    placeQuery: 'Monumento a la Humanidad Marcahuasi Peru',
    camera3D: { altitude: 3870, range: 9000, tilt: 58, heading: 30 },
    defaultZoom2D: 14,
  },
  // Sources: https://arxiv.org/abs/2110.02581 https://www.eurekalert.org/news-releases/518924 https://whc.unesco.org/en/list/1269/ https://es.wikipedia.org/wiki/Caral https://en.wikipedia.org/wiki/Caral
  {
    id: 'ley-caral-supe',
    circuitId: 'ley-grid',
    stopNumber: 0,
    degreeTitle: 'Nexus 0 · The Pyramids of the Southern Moon',
    name: 'Sacred City of Caral-Supe',
    shortName: 'Caral',
    region: 'Supe Valley, Barranca',
    country: 'Peru',
    lat: -10.8936,
    lng: -77.5203,
    category: 'ley',
    correspondences: ['Southernmost Moonrise', 'La Huanca Standing Stone', 'Thirty-Two Bone Flutes'],
    wtfHook:
      'Nearly five thousand years ago people here raised six great pyramids without pottery and left no sign of war. Across their valley, the buildings favour a moonrise that returns only every 18.6 years.',
    esotericTransmission:
      'The desert kept this city quiet for millennia. Woven reed bags, used to carry the building stones, were dated to **2627 BC**, and around its open ground stand six great pyramids and sunken circular plazas. A team including Ruth Shady measured fifty-five structures across the Supe Valley. The buildings follow the river, and the strongest direction among them is the **southernmost rising of the moon**, a point reached once in 18.6 years. The team called it the earliest known meeting of land and sky in the Americas. In the city stands **La Huanca**, a lone stone over two metres tall, thought to have been an instrument for watching the heavens. Diggers found thirty-two flutes of condor and pelican bone, a knotted quipu, and no weapons. On the desert floor nearby is a **giant face**, drawn in lines, its hair streaming and its mouth open.',
    summary:
      'An excavated city of earth and stone pyramids on a desert terrace above the green Supe Valley, north of Lima. The pin marks the central pyramids beside the standing stone.',
    significance:
      'One of the oldest cities in the Americas, laid out by river and moon.',
    facts: [
      { label: 'Era', value: 'c. 3000–1800 BC' },
      { label: 'Great pyramids', value: 'Six' },
      { label: 'World Heritage', value: '2009' },
    ],
    placeQuery: 'Ciudad Sagrada de Caral Supe Peru',
    camera3D: { altitude: 350, range: 2200, tilt: 50, heading: 20 },
    defaultZoom2D: 15,
  },
];
