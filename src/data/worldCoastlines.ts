/**
 * Simplified accurate global continental & island polygons (lon, lat pairs)
 * used to render the dormant obsidian Earth shell AND the richly illuminated
 * 32°N–34°N geographical ribbon on our 3D orbital globe without external assets.
 */

export type GeoRing = Array<[number, number]>; // [lng, lat]

export const WORLD_LANDMASSES: Array<{ name: string; rings: GeoRing[] }> = [
  {
    name: 'North America',
    rings: [
      [
        [-168, 66], [-162, 70], [-140, 70], [-125, 70], [-110, 68], [-94, 68],
        [-82, 64], [-78, 53], [-64, 58], [-55, 52], [-60, 45], [-67, 45],
        [-70, 42], [-74, 40], [-76, 35], [-79.9, 32.7], [-81.2, 31.0], [-80.1, 25.8],
        [-82.5, 27.8], [-84.5, 30.0], [-89.5, 29.2], [-94.0, 29.7], [-97.2, 26.0],
        [-97.8, 22.0], [-95.0, 18.5], [-90.5, 21.2], [-87.0, 21.2], [-88.3, 15.8],
        [-83.5, 15.0], [-83.0, 9.5], [-78.0, 8.2], [-80.5, 7.5], [-85.5, 10.5],
        [-92.2, 14.5], [-105.5, 19.5], [-109.5, 23.0], [-112.5, 28.0], [-114.5, 31.5],
        [-117.1, 32.5], [-118.4, 33.8], [-120.5, 34.5], [-122.5, 37.8], [-124.5, 42.0],
        [-124.2, 48.2], [-130.0, 54.0], [-138.0, 59.0], [-148.0, 61.0], [-156.0, 57.5],
        [-165.0, 54.5], [-162.0, 60.0], [-166.0, 63.0], [-168, 66],
      ],
    ],
  },
  {
    name: 'Greenland',
    rings: [
      [
        [-44, 60], [-36, 65], [-22, 70], [-18, 78], [-30, 83], [-52, 82],
        [-68, 77], [-56, 70], [-52, 64], [-44, 60],
      ],
    ],
  },
  {
    name: 'South America',
    rings: [
      [
        [-78, 9], [-72, 11.5], [-62, 10.5], [-52, 5], [-49, 0], [-40, -3],
        [-35, -6], [-35, -10], [-39, -15], [-41, -22], [-48, -26], [-53, -34],
        [-58, -38], [-65, -42], [-68, -52], [-72, -55], [-75, -46], [-72, -35],
        [-70, -18], [-81, -5], [-79, 2], [-78, 9],
      ],
    ],
  },
  {
    name: 'Europe',
    rings: [
      [
        [-9.2, 37.0], [-9.4, 42.8], [-2.0, 43.4], [-4.5, 48.3], [2.0, 51.0],
        [8.5, 54.0], [10.5, 57.7], [5.5, 60.5], [10.0, 64.5], [18.0, 69.5],
        [29.0, 71.0], [40.0, 67.0], [60.0, 68.0], [60.0, 50.0], [48.0, 46.0],
        [39.0, 47.0], [31.0, 46.5], [28.0, 41.2], [23.0, 37.5], [20.0, 40.0],
        [14.0, 45.5], [16.5, 40.5], [12.0, 42.0], [8.5, 44.3], [3.0, 42.5],
        [-0.5, 38.0], [-5.6, 36.0], [-9.2, 37.0],
      ],
      // Great Britain
      [[-5.5, 50.1], [-3.0, 53.5], [-5.0, 58.5], [-1.8, 57.6], [1.6, 52.5], [1.3, 51.1], [-5.5, 50.1]],
      // Ireland
      [[-10.0, 51.8], [-9.5, 54.5], [-6.0, 55.2], [-6.2, 52.2], [-10.0, 51.8]],
      // Iceland
      [[-24, 64], [-22, 66.2], [-14, 66], [-14, 63.8], [-24, 64]],
    ],
  },
  {
    name: 'Africa',
    rings: [
      [
        [-17.5, 14.7], [-16.0, 21.0], [-13.2, 27.8], [-9.8, 30.4], [-7.6, 33.6],
        [-5.8, 35.8], [-2.0, 35.2], [3.0, 36.8], [10.5, 37.1], [11.0, 33.8],
        [15.2, 32.3], [20.0, 32.1], [25.0, 31.6], [30.0, 31.2], [32.5, 31.2],
        [34.5, 28.0], [37.5, 22.0], [43.2, 12.6], [51.2, 11.8], [48.0, 5.0],
        [41.0, -2.0], [39.5, -10.5], [40.5, -16.0], [35.0, -24.0], [28.0, -33.0],
        [18.5, -34.5], [15.0, -26.0], [12.0, -16.0], [12.0, -6.0], [9.2, 4.0],
        [2.0, 6.3], [-7.5, 4.5], [-14.0, 9.5], [-17.5, 14.7],
      ],
      // Madagascar
      [[44.0, -25.0], [47.0, -25.2], [50.2, -15.0], [49.2, -12.0], [44.2, -18.0], [44.0, -25.0]],
    ],
  },
  {
    name: 'Asia & Middle East',
    rings: [
      [
        [34.5, 31.3], [35.1, 32.8], [35.8, 34.5], [36.0, 36.8], [27.0, 36.8],
        [26.5, 40.5], [36.0, 41.8], [41.5, 41.6], [48.5, 46.0], [60.0, 50.0],
        [60.0, 68.0], [75.0, 72.0], [104.0, 77.5], [135.0, 72.0], [165.0, 69.5],
        [178.0, 66.0], [162.0, 59.0], [156.0, 51.0], [141.0, 54.0], [135.0, 44.0],
        [129.0, 35.1], [126.2, 34.7], [126.5, 39.8], [122.0, 37.5], [119.5, 34.5],
        [121.8, 31.2], [121.5, 28.0], [116.0, 22.8], [108.5, 21.5], [109.2, 12.5],
        [104.5, 9.0], [100.5, 13.5], [103.8, 1.3], [98.0, 8.0], [94.5, 16.5],
        [91.0, 22.5], [85.0, 19.5], [80.2, 13.0], [77.5, 8.1], [72.8, 19.0],
        [67.0, 24.8], [61.5, 25.2], [56.3, 27.1], [50.0, 29.8], [51.5, 25.5],
        [56.2, 24.0], [59.8, 22.5], [52.0, 16.0], [43.5, 12.7], [39.0, 21.5],
        [34.9, 29.5], [34.5, 31.3],
      ],
      // Japan (Kyushu + Honshu + Hokkaido simplified with accurate 32-34N Kyushu/Shikoku)
      [
        [129.7, 32.6], [130.3, 31.2], [131.5, 32.0], [131.8, 33.4], [130.9, 33.9], [129.7, 33.4], [129.7, 32.6],
      ],
      [
        [132.3, 33.2], [134.7, 33.5], [134.5, 34.4], [132.7, 34.1], [132.3, 33.2],
      ],
      [
        [131.0, 34.2], [135.5, 33.5], [139.8, 35.1], [140.9, 36.2], [141.9, 40.5],
        [140.2, 41.3], [139.5, 38.0], [136.5, 36.5], [132.0, 35.0], [131.0, 34.2],
      ],
      [
        [140.0, 42.0], [145.5, 43.3], [144.0, 45.2], [141.5, 45.5], [140.0, 42.0],
      ],
      // Taiwan
      [[120.1, 22.0], [121.9, 25.2], [121.6, 22.8], [120.1, 22.0]],
      // Sri Lanka
      [[79.8, 9.7], [81.8, 7.5], [80.6, 6.0], [79.8, 7.2], [79.8, 9.7]],
      // Indonesia (Sumatra, Java, Borneo)
      [[95.3, 5.5], [105.8, -5.9], [104.0, -5.8], [95.3, 5.5]],
      [[105.5, -6.5], [114.5, -8.5], [114.0, -7.2], [105.5, -6.5]],
      [[109.0, 1.5], [117.5, 6.8], [118.8, 1.0], [115.0, -3.8], [109.5, -2.5], [109.0, 1.5]],
      // Philippines
      [[120.0, 18.5], [122.5, 16.0], [126.2, 7.0], [122.0, 6.8], [120.0, 14.0], [120.0, 18.5]],
    ],
  },
  {
    name: 'Australia & New Zealand',
    rings: [
      [
        [114.0, -22.0], [122.0, -17.5], [131.0, -12.0], [136.5, -12.5],
        [142.5, -11.0], [146.0, -18.0], [153.5, -28.0], [150.0, -37.5],
        [140.0, -38.0], [131.0, -31.8], [115.0, -34.2], [113.5, -26.0], [114.0, -22.0],
      ],
      [[172.5, -34.5], [178.0, -37.8], [175.0, -41.5], [173.0, -39.0], [172.5, -34.5]],
      [[172.8, -41.0], [174.0, -42.0], [169.0, -46.5], [166.5, -45.8], [170.5, -43.0], [172.8, -41.0]],
    ],
  },
  {
    name: 'Antarctica',
    rings: [
      [
        [-180, -73], [-120, -73], [-62, -64], [-40, -75], [0, -70],
        [50, -68], [100, -66], [150, -68], [180, -73], [180, -89.9], [-180, -89.9], [-180, -73],
      ],
    ],
  },
];

/**
 * Notable geographic biome segments along 32°N–34°N (from 180°W to 180°E)
 * used both for procedural corridor topography coloring on the 3D globe AND
 * for instant contextual narration when the user clicks ANY point on the 33rd parallel.
 */
export interface CorridorSector {
  minLng: number;
  maxLng: number;
  name: string;
  environment: 'ocean' | 'desert' | 'mountain' | 'coastal' | 'plains' | 'volcanic';
  summary: string;
  typicalDepthOrElevation: string;
}

export const PARALLEL_33_SECTORS: CorridorSector[] = [
  {
    minLng: -180,
    maxLng: -120.5,
    name: 'North Pacific Subtropical Gyre',
    environment: 'ocean',
    summary:
      'Open pelagic Pacific spanning 5,600 km of deep abyssal plain (~5,000 m depth), crossed by the Mendocino and Murray fracture zones and the western drift of the North Pacific Gyre.',
    typicalDepthOrElevation: '~ −4,900 m seabed',
  },
  {
    minLng: -120.5,
    maxLng: -116.5,
    name: 'Southern California Bight & Channel Borderlands',
    environment: 'coastal',
    summary:
      'Submerged tectonic basins and island ridges off San Diego, San Clemente, and Catalina before meeting the Peninsular Ranges.',
    typicalDepthOrElevation: '0 to +1,800 m',
  },
  {
    minLng: -116.5,
    maxLng: -104.0,
    name: 'Sonoran & Chihuahuan Desert Corridor',
    environment: 'desert',
    summary:
      'Arid basin-and-range country cutting across the Salton Trough, Colorado River valley, Tucson, White Sands, and the Jornada del Muerto.',
    typicalDepthOrElevation: '−70 m to +1,600 m',
  },
  {
    minLng: -104.0,
    maxLng: -79.2,
    name: 'Southern Plains, Mississippi Alluvial Valley & Piedmont',
    environment: 'plains',
    summary:
      'Rolling Llano Estacado grasslands descending through Dallas–Fort Worth, the ancient Mississippi oxbow floodplains, Georgia Piedmont, and Charleston lowcountry.',
    typicalDepthOrElevation: '0 to +900 m',
  },
  {
    minLng: -79.2,
    maxLng: -62.5,
    name: 'Western North Atlantic & Sargasso Sea',
    environment: 'ocean',
    summary:
      'Warm Gulf Stream eddy waters opening into the clear indigo Sargasso Sea, punctuated abruptly by the extinct submarine volcano that forms Bermuda.',
    typicalDepthOrElevation: '~ −4,600 m seabed',
  },
  {
    minLng: -62.5,
    maxLng: -18.5,
    name: 'Mid-Atlantic Ridge & Eastern Atlantic Abyss',
    environment: 'ocean',
    summary:
      'Divergent tectonic spine bisecting the Atlantic seafloor between North America and Africa, flanked by the Cruiser and Atlantis seamount groups.',
    typicalDepthOrElevation: '−2,500 m to −5,400 m seabed',
  },
  {
    minLng: -18.5,
    maxLng: -15.5,
    name: 'Madeira Volcanic Archipelago',
    environment: 'volcanic',
    summary:
      'Steep basalt shield volcanoes rising nearly 6,000 meters from the Atlantic floor to form Madeira, Porto Santo, and the Desertas Islands.',
    typicalDepthOrElevation: '0 to +1,862 m',
  },
  {
    minLng: -15.5,
    maxLng: -8.2,
    name: 'Canary Current & Moroccan Continental Shelf',
    environment: 'ocean',
    summary:
      'Cool upwelling eastern Atlantic shelf approaching the Maghreb coast near Casablanca and El Jadida.',
    typicalDepthOrElevation: '−3,200 m to 0 m',
  },
  {
    minLng: -8.2,
    maxLng: 11.5,
    name: 'Middle Atlas, High Plateaus & Saharan Rim',
    environment: 'mountain',
    summary:
      'Dramatic transition from Atlantic cedar forests and snow-dusted Middle Atlas ridges across the Algerian Chott salt flats to southern Tunisia.',
    typicalDepthOrElevation: '+100 m to +2,400 m',
  },
  {
    minLng: 11.5,
    maxLng: 35.1,
    name: 'Gulf of Sidra & Eastern Mediterranean Basin',
    environment: 'ocean',
    summary:
      'Warm turquoise Mediterranean waters skimming Tripolitania, Cyrenaica, and the deep Herodotus Basin toward the Levantine coast.',
    typicalDepthOrElevation: '~ −2,800 m seabed',
  },
  {
    minLng: 35.1,
    maxLng: 46.5,
    name: 'Jordan Rift Valley, Syrian Desert & Mesopotamia',
    environment: 'desert',
    summary:
      'Earth’s deepest continental rift valley (Sea of Galilee) climbing the Golan and Anti-Lebanon ranges before sweeping across the Euphrates and Tigris floodplains.',
    typicalDepthOrElevation: '−214 m to +2,800 m',
  },
  {
    minLng: 46.5,
    maxLng: 72.5,
    name: 'Zagros Mountains, Iranian Plateau & Hindu Kush Foothills',
    environment: 'mountain',
    summary:
      'Folded limestone ridges of the Zagros, vast interior salt deserts (Dasht-e Kavir), and arid Afghan mountain valleys descending into Punjab.',
    typicalDepthOrElevation: '+500 m to +3,800 m',
  },
  {
    minLng: 72.5,
    maxLng: 103.5,
    name: 'Western Himalayas, Ladakh & Changtang Tibetan Plateau',
    environment: 'mountain',
    summary:
      'The highest stretch of the 33rd parallel: glacier-carved valleys of Himachal and Ladakh crossing the 4,500–5,500 m roof of the Tibetan Plateau into western Sichuan.',
    typicalDepthOrElevation: '+3,500 m to +6,000 m',
  },
  {
    minLng: 103.5,
    maxLng: 121.0,
    name: 'Qinling Foothills, Han Basin & Yangtze-Huai Plain',
    environment: 'plains',
    summary:
      'Lush terraced river basins descending from the Min Mountains across central China’s alluvial plains to the Yellow Sea tidal flats.',
    typicalDepthOrElevation: '0 to +2,000 m',
  },
  {
    minLng: 121.0,
    maxLng: 129.2,
    name: 'East China Sea Continental Shelf',
    environment: 'ocean',
    summary:
      'Broad shallow marginal sea linking the Yangtze outflow to the Korean Strait and the volcanic islands of western Kyushu.',
    typicalDepthOrElevation: '~ −80 m shelf',
  },
  {
    minLng: 129.2,
    maxLng: 141.5,
    name: 'Kyushu Volcanic Arc & Izu-Bonin Trench',
    environment: 'volcanic',
    summary:
      'Ring of Fire subduction zone stretching from Nagasaki and Mount Aso caldera eastward across the Kuroshio Current to the isolated Izu volcanic islands.',
    typicalDepthOrElevation: '−9,000 m trench to +1,592 m',
  },
  {
    minLng: 141.5,
    maxLng: 180.0,
    name: 'Northwest Pacific Basin & Shatsky / Hess Rise',
    environment: 'ocean',
    summary:
      'Vast abyssal ocean floor broken by ancient Cretaceous submarine plateaus (Shatsky Rise, Hess Rise) and the submerged Emperor Seamount chain.',
    typicalDepthOrElevation: '−2,500 m to −5,800 m seabed',
  },
];

export function describeCorridorLocation(lat: number, lng: number): CorridorSector {
  const found = PARALLEL_33_SECTORS.find((s) => lng >= s.minLng && lng <= s.maxLng);
  if (found) return found;
  return PARALLEL_33_SECTORS[0];
}
