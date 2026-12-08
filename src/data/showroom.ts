// ============================================================
// OPTIMUM DETAILERZ — SHOWROOM PROJECT DATASET
// ============================================================
// Data integrity rules:
//   - model: only set if confirmed by caption / folder name
//   - services: only set if explicitly stated in Instagram caption
//   - tier 1: verified vehicle + verified service
//   - tier 2: verified vehicle, service unconfirmed
//   - tier 3: excluded (visual mismatch / insufficient images)
//   - tier 4: excluded (< 3 images or insufficient data)
// ============================================================

export type ServiceTag = 'ppf' | 'ceramic' | 'detailing' | 'suncontrol';
export type Tier = 1 | 2;

export interface ShowroomProject {
  id: string;
  brand: string;
  model?: string;           // omit if unconfirmed
  colour?: string;          // only if confirmed in caption
  services: ServiceTag[];   // empty array = unconfirmed
  tier: Tier;
  featured: boolean;
  coverImage: string;       // path from /public
  images: string[];         // all usable images for the viewer
  folderKey: string;        // for internal reference
}

// ─────────────────────────────────────────
// TIER 1 — Vehicle + Service both verified
// ─────────────────────────────────────────

const tier1Projects: ShowroomProject[] = [
  {
    id: 'rolls-royce-ghost',
    brand: 'Rolls-Royce',
    model: 'Ghost',
    services: ['ceramic', 'detailing'],
    tier: 1,
    featured: true,
    coverImage: '/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_4.jpg',
    images: Array.from({ length: 13 }, (_, i) =>
      `/assets/cars/Rolls%20Royce%20to/Rolls_Royce_to_${i + 1}.jpg`
    ),
    folderKey: 'Rolls Royce to',
  },
  {
    id: 'range-rover-autobiography',
    brand: 'Land Rover',
    model: 'Range Rover Autobiography',
    colour: 'Santorini Black Metallic',
    services: ['ppf', 'ceramic', 'suncontrol'],
    tier: 1,
    featured: true,
    coverImage: '/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_3.jpg',
    images: Array.from({ length: 10 }, (_, i) =>
      `/assets/cars/Range%20Rover%20Autobiography/Range_Rover_Autobiography_${i + 1}.jpg`
    ),
    folderKey: 'Range Rover Autobiography',
  },
  {
    id: 'range-rover-defender',
    brand: 'Land Rover',
    model: 'Range Rover Defender',
    services: ['ppf', 'ceramic', 'suncontrol'],
    tier: 1,
    featured: true,
    coverImage: '/assets/cars/Range%20Rover%20Detailed/Range_Rover_Detailed_2.jpg',
    images: Array.from({ length: 10 }, (_, i) =>
      `/assets/cars/Range%20Rover%20Detailed/Range_Rover_Detailed_${i + 1}.jpg`
    ),
    folderKey: 'Range Rover Detailed',
  },
  {
    id: 'mercedes-e220d',
    brand: 'Mercedes-Benz',
    model: 'E220d',
    services: ['ceramic', 'detailing'],
    tier: 1,
    featured: true,
    coverImage: '/assets/cars/Mercedes%20Benz%20E220d/Mercedes_Benz_E220d_3.jpg',
    images: Array.from({ length: 10 }, (_, i) =>
      `/assets/cars/Mercedes%20Benz%20E220d/Mercedes_Benz_E220d_${i + 1}.jpg`
    ),
    folderKey: 'Mercedes Benz E220d',
  },
  {
    id: 'hyundai-ioniq5',
    brand: 'Hyundai',
    model: 'IONIQ 5',
    services: ['ppf', 'ceramic', 'suncontrol'],
    tier: 1,
    featured: false,
    coverImage: '/assets/cars/Hyundai%20IONIQ5/Hyundai_IONIQ5_1.jpg',
    images: Array.from({ length: 12 }, (_, i) =>
      `/assets/cars/Hyundai%20IONIQ5/Hyundai_IONIQ5_${i + 1}.jpg`
    ),
    folderKey: 'Hyundai IONIQ5',
  },
  {
    id: 'kia-seltos',
    brand: 'KIA',
    model: 'Seltos',
    colour: 'Pewter Olive',
    services: ['ppf', 'ceramic', 'suncontrol'],
    tier: 1,
    featured: false,
    coverImage: '/assets/cars/Kia%20Seltos/Kia_Seltos_1.jpg',
    images: Array.from({ length: 9 }, (_, i) =>
      `/assets/cars/Kia%20Seltos/Kia_Seltos_${i + 1}.jpg`
    ),
    folderKey: 'Kia Seltos',
  },
  {
    id: 'tata-safari',
    brand: 'TATA',
    model: 'Safari',
    colour: 'Cosmic Gold',
    services: ['ppf', 'detailing'],
    tier: 1,
    featured: false,
    coverImage: '/assets/cars/TATA%20Safari%20very/TATA_Safari_very_1.jpg',
    images: Array.from({ length: 9 }, (_, i) =>
      `/assets/cars/TATA%20Safari%20very/TATA_Safari_very_${i + 1}.jpg`
    ),
    folderKey: 'TATA Safari very',
  },
  {
    id: 'mercedes-gls450d',
    brand: 'Mercedes-Benz',
    model: 'GLS 450d',
    services: ['ceramic', 'detailing'],
    tier: 1,
    featured: false,
    coverImage: '/assets/cars/Mercedes%20Benz%20GLS450d/Mercedes_Benz_GLS450d_1.jpg',
    images: Array.from({ length: 9 }, (_, i) =>
      `/assets/cars/Mercedes%20Benz%20GLS450d/Mercedes_Benz_GLS450d_${i + 1}.jpg`
    ),
    folderKey: 'Mercedes Benz GLS450d',
  },
  {
    id: 'toyota-corolla-altis',
    brand: 'Toyota',
    model: 'Corolla Altis',
    services: ['detailing'],
    tier: 1,
    featured: false,
    coverImage: '/assets/cars/Toyota%20Corolla%20Altis/Toyota_Corolla_Altis_1.jpg',
    images: Array.from({ length: 7 }, (_, i) =>
      `/assets/cars/Toyota%20Corolla%20Altis/Toyota_Corolla_Altis_${i + 1}.jpg`
    ),
    folderKey: 'Toyota Corolla Altis',
  },
];

// ─────────────────────────────────────────
// TIER 2 — Vehicle verified, service omitted
// ─────────────────────────────────────────

const tier2Projects: ShowroomProject[] = [
  // ── New vendor deliveries (Nov 2026) ──────────────────────────────────────
  {
    id: 'audi-a4-2026',
    brand: 'Audi',
    model: 'A4 40 TFSI',
    colour: 'Daytona Grey',
    services: [],          // service not confirmed in description
    tier: 2,
    featured: false,
    coverImage: '/assets/vendor/audi-a4-01.jpg',
    images: [
      '/assets/vendor/audi-a4-01.jpg',
      '/assets/vendor/audi-a4-02.jpg',
    ],
    folderKey: 'vendor-audi-a4',
  },
  {
    id: 'bmw-630i-gt-2026',
    brand: 'BMW',
    model: '6 Series GT 630i',
    colour: 'Carbon Black Metallic',
    services: [],
    tier: 2,
    featured: true,
    coverImage: '/assets/vendor/bmw-630i-01.jpg',
    images: [
      '/assets/vendor/bmw-630i-01.jpg',
      '/assets/vendor/bmw-630i-02.jpg',
    ],
    folderKey: 'vendor-bmw-630i',
  },
  {
    id: 'mercedes-e450-2026',
    brand: 'Mercedes-Benz',
    model: 'E450',
    colour: 'Obsidian Black',
    services: [],
    tier: 2,
    featured: true,
    coverImage: '/assets/vendor/mercedes-e450-01.jpg',
    images: [
      '/assets/vendor/mercedes-e450-01.jpg',
      '/assets/vendor/mercedes-e450-02.jpg',
    ],
    folderKey: 'vendor-mercedes-e450',
  },
  {
    id: 'mini-cooper-d-2026',
    brand: 'MINI',
    model: 'Cooper D 5-Door',
    colour: 'Matte Chili Red',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/vendor/mini-cooper-d-02.jpg',
    images: [
      '/assets/vendor/mini-cooper-d-01.jpg',
      '/assets/vendor/mini-cooper-d-02.jpg',
    ],
    folderKey: 'vendor-mini-cooper-d',
  },
  {
    id: 'mg-majestor-2026',
    brand: 'MG',
    model: 'Majestor',
    colour: 'Matte Gunmetal',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/vendor/mg-majestor-01.jpg',
    images: [
      '/assets/vendor/mg-majestor-01.jpg',
      '/assets/vendor/mg-majestor-02.jpg',
    ],
    folderKey: 'vendor-mg-majestor',
  },
  {
    id: 'audi-q8',
    brand: 'Audi',
    model: 'Q8',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Audi%20Q8/Audi_Q8_4.webp',
    images: Array.from({ length: 20 }, (_, i) =>
      `/assets/cars/Audi%20Q8/Audi_Q8_${i + 1}.webp`
    ),
    folderKey: 'Audi Q8',
  },
  {
    id: 'bmw-project-a',
    brand: 'BMW',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/BMW%20bmwgram%20bmwm/BMW_bmwgram_bmwm_11.jpg',
    images: Array.from({ length: 16 }, (_, i) =>
      `/assets/cars/BMW%20bmwgram%20bmwm/BMW_bmwgram_bmwm_${i + 1}.jpg`
    ),
    folderKey: 'BMW bmwgram bmwm',
  },
  {
    id: 'bmw-project-b',
    brand: 'BMW',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/BMW%20mumbai%20luxurycars/BMW_mumbai_luxurycars_4.jpg',
    images: Array.from({ length: 20 }, (_, i) =>
      `/assets/cars/BMW%20mumbai%20luxurycars/BMW_mumbai_luxurycars_${i + 1}.jpg`
    ),
    folderKey: 'BMW mumbai luxurycars',
  },
  {
    id: 'mahindra-scorpion-n',
    brand: 'Mahindra',
    model: 'ScorpioN',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Mahindra%20ScorpioN/Mahindra_ScorpioN_3.jpg',
    images: Array.from({ length: 20 }, (_, i) =>
      `/assets/cars/Mahindra%20ScorpioN/Mahindra_ScorpioN_${i + 1}.jpg`
    ),
    folderKey: 'Mahindra ScorpioN',
  },
  {
    id: 'mahindra-thar-4x4',
    brand: 'Mahindra',
    model: 'Thar 4×4',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Mahindra%20Thar%204X4/Mahindra_Thar_4X4_3.jpg',
    images: Array.from({ length: 20 }, (_, i) =>
      `/assets/cars/Mahindra%20Thar%204X4/Mahindra_Thar_4X4_${i + 1}.jpg`
    ),
    folderKey: 'Mahindra Thar 4X4',
  },
  {
    id: 'mercedes-eqa250',
    brand: 'Mercedes-Benz',
    model: 'EQA 250',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Mercedes%20Benz%20EQA250/Mercedes_Benz_EQA250_3.webp',
    images: Array.from({ length: 19 }, (_, i) =>
      `/assets/cars/Mercedes%20Benz%20EQA250/Mercedes_Benz_EQA250_${i + 1}.webp`
    ),
    folderKey: 'Mercedes Benz EQA250',
  },
  {
    id: 'toyota-innova-hycross',
    brand: 'Toyota',
    model: 'Innova Hycross',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Toyota%20Innova%20Hycross/Toyota_Innova_Hycross_4.jpg',
    images: Array.from({ length: 20 }, (_, i) =>
      `/assets/cars/Toyota%20Innova%20Hycross/Toyota_Innova_Hycross_${i + 1}.jpg`
    ),
    folderKey: 'Toyota Innova Hycross',
  },
  {
    id: 'tata-harrier',
    brand: 'TATA',
    model: 'Harrier',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/TATA%20Harrier/TATA_Harrier_3.jpg',
    images: Array.from({ length: 11 }, (_, i) =>
      `/assets/cars/TATA%20Harrier/TATA_Harrier_${i + 1}.jpg`
    ),
    folderKey: 'TATA Harrier',
  },
  {
    id: 'toyota-fortuner',
    brand: 'Toyota',
    model: 'Fortuner',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Toyota%20Fortuner/Toyota_Fortuner_3.jpg',
    images: Array.from({ length: 11 }, (_, i) =>
      `/assets/cars/Toyota%20Fortuner/Toyota_Fortuner_${i + 1}.jpg`
    ),
    folderKey: 'Toyota Fortuner',
  },
  {
    id: 'hyundai-tucson',
    brand: 'Hyundai',
    model: 'Tucson',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Hyundai%20Tucson/Hyundai_Tucson_3.webp',
    images: Array.from({ length: 10 }, (_, i) =>
      `/assets/cars/Hyundai%20Tucson/Hyundai_Tucson_${i + 1}.webp`
    ),
    folderKey: 'Hyundai Tucson',
  },
  {
    id: 'jeep-compass',
    brand: 'Jeep',
    model: 'Compass',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Jeep%20Compass/Jeep_Compass_3.jpg',
    images: Array.from({ length: 14 }, (_, i) =>
      `/assets/cars/Jeep%20Compass/Jeep_Compass_${i + 1}.jpg`
    ),
    folderKey: 'Jeep Compass',
  },
  {
    id: 'toyota-camry-hybrid',
    brand: 'Toyota',
    model: 'Camry Hybrid',
    services: [],
    tier: 2,
    featured: false,
    coverImage: '/assets/cars/Toyota%20Camry%20Hybrid/Toyota_Camry_Hybrid_2.webp',
    images: Array.from({ length: 10 }, (_, i) =>
      `/assets/cars/Toyota%20Camry%20Hybrid/Toyota_Camry_Hybrid_${i + 1}.webp`
    ),
    folderKey: 'Toyota Camry Hybrid',
  },
];

// ─────────────────────────────────────────
// EXPORTED DATASET
// ─────────────────────────────────────────

export const allProjects: ShowroomProject[] = [
  ...tier1Projects,
  ...tier2Projects,
];

export const featuredProjects = allProjects.filter((p) => p.featured);

// Service label map for display
export const SERVICE_LABELS: Record<ServiceTag, string> = {
  ppf: 'PPF',
  ceramic: 'Ceramic Coating',
  detailing: 'Detailing',
  suncontrol: 'Suncontrol Film',
};

// Brand filter list (derived from real data only)
export const BRANDS = [
  'All',
  'Rolls-Royce',
  'Mercedes-Benz',
  'Land Rover',
  'BMW',
  'Audi',
  'Toyota',
  'Hyundai',
  'KIA',
  'TATA',
  'Mahindra',
  'Jeep',
  'MINI',
  'MG',
] as const;

export type BrandFilter = typeof BRANDS[number];
