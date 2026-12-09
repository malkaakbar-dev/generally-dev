export interface GlowTheme {
  id: 'lilac' | 'cyan' | 'magenta' | 'amber';
  label: string;
  subtitle: string;
  hex: string;
  rgb: string;
  contrastText: string;
}

export const GLOW_THEMES: GlowTheme[] = [
  {
    id: 'cyan',
    label: 'Neon Cyan',
    subtitle: 'Glacial Prism',
    hex: '#00f0ff',
    rgb: '0, 240, 255',
    contrastText: '#07040d',
  },
  {
    id: 'lilac',
    label: 'Electric Lilac',
    subtitle: 'Volt Amethyst',
    hex: '#c6ff00',
    rgb: '198, 255, 0',
    contrastText: '#07040d',
  },
  {
    id: 'magenta',
    label: 'Royal Magenta',
    subtitle: 'Ultraviolet Fire',
    hex: '#e040ff',
    rgb: '224, 64, 255',
    contrastText: '#07040d',
  },
  {
    id: 'amber',
    label: 'Sovereign Amber',
    subtitle: 'Champagne Gold',
    hex: '#f5c469',
    rgb: '245, 196, 105',
    contrastText: '#07040d',
  },
];

export interface LuxuryMediaItem {
  id: string;
  category: 'hero' | 'jewellery' | 'carry' | 'tryon';
  src: string;
  alt: string;
  name: string;
  price: string;
  edition: string;
  material: string;
  description: string;
  cropClass?: string;
}

/**
 * SINGLE CENTRAL MEDIA CONFIG ARRAY
 * Swap any `src` path here to replace product photography across the entire site.
 */
export const MEDIA_COLLECTION: LuxuryMediaItem[] = [
  {
    id: 'hero-solitaire',
    category: 'hero',
    src: '/src/assets/images/hero_diamond_ring_1796800197002.jpg',
    alt: 'Macro studio photograph of a platinum pear-cut solitaire diamond ring on black obsidian glass',
    name: 'Nocturne Pear Solitaire',
    price: '$14,800',
    edition: '001/120',
    material: 'Platinum 950 · 3.4ct D-Flawless Pear Diamond',
    description:
      'Suspended on hand-forged 950 platinum claws, the Nocturne solitaire fractures studio light into spectral fire.',
  },
  {
    id: 'jewellery-ring',
    category: 'jewellery',
    src: '/src/assets/images/hero_diamond_ring_1796800197002.jpg',
    alt: 'Platinum pear-cut diamond solitaire ring resting on reflective black obsidian glass',
    name: 'Nocturne Pear Solitaire',
    price: '$14,800',
    edition: '001/120',
    material: 'Platinum 950 · 3.4ct Pear Diamond',
    description:
      'Architectural solitaire cut for maximum internal dispersion against mirror-polished black glass.',
  },
  {
    id: 'jewellery-necklace',
    category: 'jewellery',
    src: '/src/assets/images/jewellery_collar_necklace_1796800198846.jpg',
    alt: 'High-jewellery lattice diamond collar necklace with central violet tanzanite gemstone on dark basalt',
    name: 'Imperial Tanzanite Collar',
    price: '$28,500',
    edition: '014/060',
    material: '18k White Gold · 9.2ct Violet Tanzanite & Baguette Diamonds',
    description:
      'An articulated diamond lattice framing a deep cushion-cut tanzanite of rare ultraviolet saturation.',
  },
  {
    id: 'jewellery-earrings',
    category: 'jewellery',
    src: '/src/assets/images/jewellery_drop_earrings_1796800196412.jpg',
    alt: 'Sculpted diamond chandelier drop earrings hovering over black volcanic glass',
    name: 'Celeste Chandelier Drops',
    price: '$11,200',
    edition: '007/080',
    material: '18k Champagne Gold · 4.8ct Pear & Marquise Diamonds',
    description:
      'Articulated pear-cut diamond teardrops that sway with every turn of the silhouette.',
  },
  {
    id: 'jewellery-bridal',
    category: 'jewellery',
    src: '/src/assets/images/model_tryon_portrait_1796800198717.jpg',
    alt: 'Editorial bridal jewellery parure worn in moody chiaroscuro studio lighting',
    name: 'Sovereign Bridal Parure',
    price: '$36,000',
    edition: '003/025',
    material: 'Matched Earrings, Solitaire Pendant & Ring Suite',
    description:
      'A three-piece ceremonial suite harmonized in color grade and facet symmetry for evening couture.',
    cropClass: 'object-[55%_25%]',
  },
  {
    id: 'jewellery-bracelet',
    category: 'jewellery',
    src: '/src/assets/images/jewellery_collar_necklace_1796800198846.jpg',
    alt: 'Macro lattice diamond link cuff detail on dark stone surface',
    name: 'Eclipse Lattice Cuff',
    price: '$18,900',
    edition: '019/040',
    material: 'Platinum · Micro-Pavé & Step-Cut Baguettes',
    description:
      'Precision-hinged open diamond cuff echoing the geometric latticework of the Malka Akbar archive.',
    cropClass: 'object-[22%_58%] scale-110',
  },
  {
    id: 'carry-noir-clutch',
    category: 'carry',
    src: '/src/assets/images/handbag_noir_clutch_1796800197597.jpg',
    alt: 'Black crocodile-embossed calfskin structured evening clutch with brushed gold and amethyst clasp',
    name: 'Kuro Amethyst Clutch',
    price: '$4,600',
    edition: '004/050',
    material: 'Embossed Calfskin · Faceted Amethyst & Gold Clasp',
    description:
      'Hand-lasted evening clutch anchored by a jewel-cut amethyst clasp set in brushed champagne gold.',
  },
  {
    id: 'carry-plum-mini',
    category: 'carry',
    src: '/src/assets/images/handbag_plum_atelier_1796800197342.jpg',
    alt: 'Deep aubergine satin calfskin mini top-handle handbag on dark glass pedestal',
    name: 'Aubergine Atelier Mini',
    price: '$5,200',
    edition: '011/045',
    material: 'Full-Grain Aubergine Calfskin · Smoked Violet Hardware',
    description:
      'Sculpted architectural gussets meet custom PVD violet-gunmetal turnlock hardware.',
  },
  {
    id: 'carry-clasp-edition',
    category: 'carry',
    src: '/src/assets/images/handbag_noir_clutch_1796800197597.jpg',
    alt: 'Close-up editorial framing of jewel-cut amethyst evening bag hardware and gold chain',
    name: 'Vespera Jewel Minaudière',
    price: '$6,400',
    edition: '002/020',
    material: 'Obsidian Crocodile Grain · Gem-Set Lock & Box Chain',
    description:
      'Detailing the signature emerald-cut amethyst lock surrounded by hand-set dark spinel pavé.',
    cropClass: 'object-[55%_55%] scale-115',
  },
  {
    id: 'carry-handle-edition',
    category: 'carry',
    src: '/src/assets/images/handbag_plum_atelier_1796800197342.jpg',
    alt: 'Sculpted top-handle silhouette of the Malka Akbar aubergine leather evening bag',
    name: 'Velvet Horizon Top-Handle',
    price: '$4,950',
    edition: '008/035',
    material: 'Satin-Tanned Plum Hide · Articulated Arch Handle',
    description:
      'Balanced ergonomic arch handle paired with triple-edge hand-painted obsidian leather piping.',
    cropClass: 'object-[42%_35%] scale-110',
  },
  {
    id: 'tryon-portrait',
    category: 'tryon',
    src: '/src/assets/images/model_tryon_portrait_1796800198717.jpg',
    alt: 'High-fashion portrait of a woman in black silk wearing diamond earrings, necklace, and solitaire ring',
    name: 'Evening Couture Silhouette',
    price: '$41,200',
    edition: 'Archive Look 04',
    material: 'Full Atelier Parure',
    description:
      'Explore each luminous piece directly on the silhouette to inspect carat weight and private availability.',
  },
];

export interface TryOnHotspot {
  id: string;
  pieceId: string;
  label: string;
  location: 'Ears' | 'Neck' | 'Hand';
  xPercent: number;
  yPercent: number;
  name: string;
  price: string;
  spec: string;
}

export const TRYON_HOTSPOTS: TryOnHotspot[] = [
  {
    id: 'hotspot-ear',
    pieceId: 'jewellery-earrings',
    label: 'Inspect Celeste Diamond Drops on ear',
    location: 'Ears',
    xPercent: 60.8,
    yPercent: 25.5,
    name: 'Celeste Pear Diamond Drops',
    price: '$11,200',
    spec: '4.8ct Pear & Marquise · Platinum',
  },
  {
    id: 'hotspot-neck',
    pieceId: 'jewellery-necklace',
    label: 'Inspect Lumière Solitaire Pendant on neck',
    location: 'Neck',
    xPercent: 48.2,
    yPercent: 45.2,
    name: 'Lumière Floating Solitaire',
    price: '$9,600',
    spec: '2.1ct Cushion Cut · 18k White Gold',
  },
  {
    id: 'hotspot-hand',
    pieceId: 'jewellery-ring',
    label: 'Inspect Nocturne Solitaire Ring on hand',
    location: 'Hand',
    xPercent: 58.6,
    yPercent: 37.8,
    name: 'Nocturne Pear Solitaire',
    price: '$14,800',
    spec: '3.4ct D-Flawless · Platinum 950',
  },
];

export const YOUTUBE_TRACK_ID = 'P5NObyXGmfw';
