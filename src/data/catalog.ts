// Placeholder catalogue content. All names, copy and photos are filler
// (photos from Unsplash) and should be replaced with real Roha data.

export interface Project {
  slug: string;
  name: string;
  client: string;
  year: number;
  category: 'Fine Fragrance' | 'Private Label' | 'Packaging' | 'Home Fragrance';
  summary: string;
  image: string; // Unsplash photo id
  gallery: string[];
}

export const projects: Project[] = [
  { slug: 'noir-atelier', name: 'Noir Atelier', client: 'Independent house', year: 2026, category: 'Fine Fragrance', summary: 'A three-scent launch collection built around smoked woods and amber, from brief to boutique shelf in nine months.', image: '1633793566189-8e9fe6f817fc', gallery: ['1777791374978-52b551aa0f07', '1760804876166-aae5861ec7c1'] },
  { slug: 'lumiere-blanche', name: 'Lumière Blanche', client: 'Lifestyle retailer', year: 2026, category: 'Private Label', summary: 'A clean white-floral signature scent for a retail group, scaled to 40,000 units across three regions.', image: '1613521076081-2820f9746a2d', gallery: ['1543422655-ac1c6ca993ed', '1593487568720-92097fb460fb'] },
  { slug: 'oud-meridian', name: 'Oud Meridian', client: 'Regional distributor', year: 2025, category: 'Fine Fragrance', summary: 'A modern oud interpretation balanced for warm climates, with heavy glass and a weighted zamac cap.', image: '1608571424634-58ae03e6edcf', gallery: ['1777791374978-52b551aa0f07', '1608571702600-5a5419d31475'] },
  { slug: 'atelier-lab', name: 'Atelier Lab Series', client: 'Concept store', year: 2025, category: 'Fine Fragrance', summary: 'A laboratory-inspired discovery set of six concentrates with matching minimalist apothecary packaging.', image: '1709660274775-75c47120ec0c', gallery: ['1716034348692-ddc6498732f7', '1602928321679-560bb453f190'] },
  { slug: 'gilded-edition', name: 'Gilded Edition', client: 'Luxury hospitality group', year: 2025, category: 'Packaging', summary: 'A rigid gift box and gold-foiled sleeve system for a hotel group amenity programme.', image: '1760804876166-aae5861ec7c1', gallery: ['1633793566189-8e9fe6f817fc', '1622618991746-fe6004db3a47'] },
  { slug: 'clear-sky', name: 'Clear Sky', client: 'Wellness brand', year: 2024, category: 'Private Label', summary: 'An airy citrus-musk body mist, reformulated for IFRA compliance and produced in boutique batches.', image: '1720423514789-15a33e59fc81', gallery: ['1720423514789-15a33e59fc81', '1591704951890-0862b2e98acb'] },
  { slug: 'ember-home', name: 'Ember Home', client: 'Interior design studio', year: 2024, category: 'Home Fragrance', summary: 'Room sprays and reed diffusers translating a studio’s material palette into scent.', image: '1622618991746-fe6004db3a47', gallery: ['1716034348692-ddc6498732f7', '1602928309809-776bf9db8658'] },
  { slug: 'midnight-reserve', name: 'Midnight Reserve', client: 'Fashion label', year: 2024, category: 'Fine Fragrance', summary: 'A capsule fragrance for a fashion label’s runway season, with a matte-black lacquered bottle.', image: '1760920250029-36af9369a0bb', gallery: ['1761659760494-32b921a2449f', '1594125311687-3b1b3eafa9f4'] },
];

export interface PackagingItem {
  code: string;
  name: string;
  spec: string;
  finish: string;
  image: string;
}

export const bottles: PackagingItem[] = [
  { code: 'RB-100', name: 'Monolith', spec: '100 ml · FEA 15', finish: 'Extra flint, heavy base', image: '1720423514789-15a33e59fc81' },
  { code: 'RB-050', name: 'Facet', spec: '50 ml · FEA 15', finish: 'Clear, faceted shoulders', image: '1593487568720-92097fb460fb' },
  { code: 'RB-075', name: 'Column', spec: '75 ml · FEA 15', finish: 'Clear, tall cylinder', image: '1602928309809-776bf9db8658' },
  { code: 'RB-030', name: 'Pebble', spec: '30 ml · FEA 13', finish: 'Frosted, soft radius', image: '1613521076081-2820f9746a2d' },
  { code: 'RB-100S', name: 'Square', spec: '100 ml · FEA 15', finish: 'Clear, square profile', image: '1594125311687-3b1b3eafa9f4' },
  { code: 'RB-200', name: 'Decanter', spec: '200 ml · Screw neck', finish: 'Extra flint, thick wall', image: '1591704951890-0862b2e98acb' },
  { code: 'RB-050A', name: 'Amber', spec: '50 ml · FEA 15', finish: 'Amber tint, gold collar', image: '1608571424634-58ae03e6edcf' },
  { code: 'RB-010', name: 'Atelier Mini', spec: '10 ml · FEA 13', finish: 'Clear, travel size', image: '1608571702600-5a5419d31475' },
];

export const caps: PackagingItem[] = [
  { code: 'RC-Z01', name: 'Zamac Block', spec: 'FEA 15 · 28 × 28 mm', finish: 'Brushed gold', image: '1633793566189-8e9fe6f817fc' },
  { code: 'RC-Z02', name: 'Zamac Dome', spec: 'FEA 15 · Ø 30 mm', finish: 'Polished black', image: '1777791374978-52b551aa0f07' },
  { code: 'RC-A01', name: 'Aluminium Sleeve', spec: 'FEA 15 · Ø 22 mm', finish: 'Anodised silver', image: '1720423514789-15a33e59fc81' },
  { code: 'RC-S01', name: 'Surlyn Cube', spec: 'FEA 15 · 32 × 32 mm', finish: 'Clear, black insert', image: '1760920250029-36af9369a0bb' },
  { code: 'RC-A02', name: 'Aluminium Disc', spec: 'FEA 15 · Ø 34 mm', finish: 'Satin silver', image: '1761659760494-32b921a2449f' },
  { code: 'RC-W01', name: 'Glass Stopper', spec: 'FEA 15 · Ø 26 mm', finish: 'Clear crystal', image: '1543422655-ac1c6ca993ed' },
  { code: 'RC-Z03', name: 'Zamac Column', spec: 'FEA 15 · Ø 20 mm', finish: 'Gold mirror', image: '1622618991746-fe6004db3a47' },
  { code: 'RC-Z04', name: 'Zamac Tier', spec: 'FEA 15 · Ø 24 mm', finish: 'Champagne gold', image: '1594125311687-3b1b3eafa9f4' },
];
