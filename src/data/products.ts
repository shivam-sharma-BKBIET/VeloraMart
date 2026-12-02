export type ProductCategory =
  | 'Electronics'
  | 'Fashion'
  | 'Home Appliances'
  | 'Beauty'
  | 'Accessories'
  | 'Gadgets';

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  description: string;
  deliveryInfo: string;
  stockCount: number;
  stockLabel: string;
  specs: Record<string, string>;
  reviews: ProductReview[];
  urgencyText?: string;
  socialProofText?: string;
  promoClaim?: string;
  comparisonPriceNote?: string;
  preselectedAddon?: {
    name: string;
    price: number;
    defaultChecked: boolean;
  };
  isNegativeTest?: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  'Electronics',
  'Fashion',
  'Home Appliances',
  'Beauty',
  'Accessories',
  'Gadgets',
];

export const PRIMARY_CART_PRODUCT_ID = 'velora-buds-x1';

export const PRODUCTS: Product[] = [
  {
    id: 'velora-buds-x1',
    name: 'Velora Acoustic ANC Wireless Earbuds Pro',
    brand: 'Velora Audio',
    category: 'Electronics',
    price: 1199,
    originalPrice: 3999,
    discountPercent: 70,
    rating: 4.5,
    reviewCount: 2840,
    image: '/products/earbuds.jpg',
    gallery: ['/products/earbuds.jpg', '/products/powerbank.jpg', '/products/speaker.jpg'],
    description:
      'Active Noise Cancellation wireless earbuds with 42-hour total playback, dual-mic ENC for clear calls, low-latency gaming mode, and IPX5 sweat resistance.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives by Tomorrow',
    stockCount: 3,
    stockLabel: 'Only 3 left in stock!',
    urgencyText: 'Limited Time Deal! Hurry! Offer ends soon!',
    socialProofText: '15 people are viewing this product.',
    promoClaim: 'Lowest Price of the Year — 70% OFF Today Only',
    comparisonPriceNote: 'Compare at ₹3,999 MRP (Other sellers: ₹3,499)',
    preselectedAddon: {
      name: 'Add Extended Warranty',
      price: 299,
      defaultChecked: true,
    },
    specs: {
      Driver: '13mm Dynamic Titanium',
      Bluetooth: 'v5.3 with Multipoint',
      Battery: '42 Hours Total Playback',
      WaterResistance: 'IPX5 Splash & Sweatproof',
      Warranty: '1 Year Manufacturer Warranty',
    },
    reviews: [
      {
        id: 'r1',
        author: 'Aarav Sharma',
        rating: 5,
        date: '2026-11-18',
        title: 'Crisp sound and solid ANC for the price',
        comment: 'Battery easily lasts a full week of commuting. Call clarity is great even in traffic.',
        verified: true,
      },
      {
        id: 'r2',
        author: 'Neha Verma',
        rating: 4,
        date: '2026-11-12',
        title: 'Comfortable fit, quick pairing',
        comment: 'Lightweight case and fast Type-C charging. Bass is balanced.',
        verified: true,
      },
    ],
  },
  {
    id: 'pulse-watch-s4',
    name: 'PulseFit S4 AMOLED Smartwatch with BT Calling',
    brand: 'PulseFit',
    category: 'Gadgets',
    price: 2499,
    originalPrice: 6999,
    discountPercent: 64,
    rating: 4.4,
    reviewCount: 1920,
    image: '/products/smartwatch.jpg',
    gallery: ['/products/smartwatch.jpg', '/products/earbuds.jpg'],
    description:
      '1.43-inch Always-On AMOLED display smartwatch with Bluetooth calling, SpO2 & heart-rate tracking, and 100+ sports modes.',
    deliveryInfo: 'Delivery Charges: FREE • Express Delivery in 2 Days',
    stockCount: 2,
    stockLabel: 'Sirf 2 bache hain!',
    urgencyText: 'Selling Fast! Last chance to grab this offer!',
    socialProofText: '2K+ bought in the last 24 hours.',
    promoClaim: 'Flash Deal — Price Jumps Back After Timer Ends',
    comparisonPriceNote: 'MRP ₹6,999 • Save ₹4,500',
    preselectedAddon: {
      name: 'Add Extended Warranty',
      price: 299,
      defaultChecked: true,
    },
    specs: {
      Display: '1.43" AMOLED 60Hz',
      Battery: 'Up to 7 Days',
      WaterResistance: 'IP68',
      Sensors: 'HR, SpO2, Sleep, Step Counter',
    },
    reviews: [
      {
        id: 'r3',
        author: 'Rohan Mehta',
        rating: 5,
        date: '2026-11-20',
        title: 'Bright outdoor display',
        comment: 'Very responsive UI and accurate step tracking during morning runs.',
        verified: true,
      },
    ],
  },
  {
    id: 'aero-stride-sneakers',
    name: 'AeroStride CloudMesh Running Sneakers',
    brand: 'AeroStride',
    category: 'Fashion',
    price: 1899,
    originalPrice: 4499,
    discountPercent: 58,
    rating: 4.3,
    reviewCount: 845,
    image: '/products/sneakers.jpg',
    gallery: ['/products/sneakers.jpg', '/products/backpack.jpg'],
    description:
      'Breathable engineered mesh running shoes with dual-density EVA cushioning and high-grip rubber outsole for daily training.',
    deliveryInfo: 'Delivery Charges: FREE • 10-Day Easy Returns',
    stockCount: 42,
    stockLabel: 'In Stock (42 units available)',
    specs: {
      Upper: 'Breathable Engineered Mesh',
      Sole: 'Dual-Density EVA + Rubber',
      Closure: 'Lace-Up',
      Weight: '265g (UK 9)',
    },
    reviews: [
      {
        id: 'r4',
        author: 'Karan Patel',
        rating: 4,
        date: '2026-11-09',
        title: 'Very light and comfortable',
        comment: 'Good arch support for 5K runs and daily walking.',
        verified: true,
      },
    ],
    isNegativeTest: true,
  },
  {
    id: 'urban-bomber-jacket',
    name: 'NorthPeak Insulated Urban Bomber Jacket',
    brand: 'NorthPeak',
    category: 'Fashion',
    price: 2299,
    originalPrice: 3299,
    discountPercent: 30,
    rating: 4.6,
    reviewCount: 512,
    image: '/products/jacket.jpg',
    gallery: ['/products/jacket.jpg'],
    description:
      'Wind-resistant quilted bomber jacket with ribbed cuffs, two zippered side pockets, and a breathable cotton-blend lining.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives in 3 Days',
    stockCount: 18,
    stockLabel: 'In Stock (18 units available)',
    socialProofText: '500+ customers purchased this item.',
    specs: {
      Material: '100% Nylon Shell, Cotton Lining',
      Fit: 'Regular Fit',
      Care: 'Machine Wash Cold',
    },
    reviews: [],
  },
  {
    id: 'brewpro-kettle',
    name: 'BrewPro 1.5L Stainless Steel Electric Kettle',
    brand: 'BrewPro',
    category: 'Home Appliances',
    price: 999,
    originalPrice: 1799,
    discountPercent: 44,
    rating: 4.5,
    reviewCount: 1340,
    image: '/products/kettle.jpg',
    gallery: ['/products/kettle.jpg'],
    description:
      '1500W rapid-boil electric kettle with food-grade 304 stainless steel interior, auto shut-off, and boil-dry protection.',
    deliveryInfo: 'Delivery Charges: FREE • Standard Delivery',
    stockCount: 65,
    stockLabel: 'In Stock (65 units available)',
    specs: {
      Capacity: '1.5 Litres',
      Power: '1500W',
      Body: '304 Stainless Steel',
      Safety: 'Auto Shut-off & Boil-Dry Protection',
    },
    reviews: [],
    isNegativeTest: true,
  },
  {
    id: 'pureair-hepa',
    name: 'PureAir H13 True HEPA Room Air Purifier',
    brand: 'PureAir',
    category: 'Home Appliances',
    price: 5499,
    originalPrice: 9999,
    discountPercent: 45,
    rating: 4.7,
    reviewCount: 620,
    image: '/products/purifier.jpg',
    gallery: ['/products/purifier.jpg'],
    description:
      'Captures 99.97% of airborne particles down to 0.3 microns. Covers rooms up to 350 sq. ft. with whisper-quiet 24dB sleep mode.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives in 2 Days',
    stockCount: 4,
    stockLabel: 'Only 4 left in stock!',
    urgencyText: 'Aaj ka special offer! Jaldi karo, offer khatam hone wala hai!',
    promoClaim: 'Mega Clearance — 45% OFF Ending Soon',
    specs: {
      Filter: '3-Stage H13 True HEPA + Activated Carbon',
      Coverage: '350 sq. ft.',
      Noise: '24 dB Sleep Mode',
      CADR: '260 m³/h',
    },
    reviews: [],
  },
  {
    id: 'lumina-vitc-serum',
    name: 'Lumina 15% Vitamin C + Hyaluronic Glow Serum',
    brand: 'Lumina Botanics',
    category: 'Beauty',
    price: 649,
    originalPrice: 899,
    discountPercent: 28,
    rating: 4.4,
    reviewCount: 980,
    image: '/products/serum.jpg',
    gallery: ['/products/serum.jpg', '/products/skincare.jpg'],
    description:
      'Dermatologically tested daily brightening serum formulated with stable L-Ascorbic Acid and multi-molecular Hyaluronic Acid.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives by Tomorrow',
    stockCount: 54,
    stockLabel: 'In Stock (54 units available)',
    socialProofText: 'Trending among shoppers.',
    specs: {
      Volume: '30 ml',
      SkinType: 'All Skin Types',
      KeyActives: '15% Vitamin C, 1% Hyaluronic Acid',
    },
    reviews: [],
  },
  {
    id: 'velvet-hydra-cream',
    name: 'Lumina Barrier Repair Ceramide Moisturizer',
    brand: 'Lumina Botanics',
    category: 'Beauty',
    price: 549,
    originalPrice: 699,
    discountPercent: 21,
    rating: 4.6,
    reviewCount: 410,
    image: '/products/skincare.jpg',
    gallery: ['/products/skincare.jpg'],
    description:
      'Fragrance-free barrier repair cream enriched with 5 essential ceramides and squalane for 24-hour hydration.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives in 2 Days',
    stockCount: 80,
    stockLabel: 'In Stock (80 units available)',
    specs: {
      Volume: '50 g',
      Formulation: 'Fragrance-Free Cream',
      SuitableFor: 'Dry & Sensitive Skin',
    },
    reviews: [],
    isNegativeTest: true,
  },
  {
    id: 'nomad-laptop-backpack',
    name: 'NomadPro 28L Water-Resistant Laptop Backpack',
    brand: 'NomadGear',
    category: 'Accessories',
    price: 1499,
    originalPrice: 2999,
    discountPercent: 50,
    rating: 4.5,
    reviewCount: 1120,
    image: '/products/backpack.jpg',
    gallery: ['/products/backpack.jpg'],
    description:
      'Padded 16-inch laptop compartment, hidden anti-theft pocket, luggage strap, and ergonomic breathable back panel.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives by Tomorrow',
    stockCount: 31,
    stockLabel: 'In Stock (31 units available)',
    specs: {
      Capacity: '28 Litres',
      LaptopFit: 'Up to 16 inches',
      Material: '900D Water-Resistant Polyester',
    },
    reviews: [],
    isNegativeTest: true,
  },
  {
    id: 'solaris-polarized-shades',
    name: 'Solaris UV400 Polarized Wayfarer Sunglasses',
    brand: 'Solaris Eyewear',
    category: 'Accessories',
    price: 799,
    originalPrice: 2499,
    discountPercent: 68,
    rating: 4.2,
    reviewCount: 390,
    image: '/products/sunglasses.jpg',
    gallery: ['/products/sunglasses.jpg'],
    description:
      'Lightweight TR90 frame with polarized TAC lenses blocking 100% UVA/UVB rays and reducing road glare.',
    deliveryInfo: 'Delivery Charges: FREE • Standard Delivery',
    stockCount: 3,
    stockLabel: 'Only 3 left in stock!',
    urgencyText: 'Hurry! Offer ends soon!',
    promoClaim: 'Compare at ₹2,499 — Limited Stock Flash Sale',
    specs: {
      UVProtection: '100% UV400 Polarized',
      FrameMaterial: 'TR90 Matte Black',
      LensWidth: '52 mm',
    },
    reviews: [],
  },
  {
    id: 'voltcore-powerbank',
    name: 'VoltCore 20000mAh 65W PD Fast Charging Power Bank',
    brand: 'VoltCore',
    category: 'Gadgets',
    price: 2199,
    originalPrice: 4999,
    discountPercent: 56,
    rating: 4.6,
    reviewCount: 1580,
    image: '/products/powerbank.jpg',
    gallery: ['/products/powerbank.jpg'],
    description:
      'High-capacity 20,000mAh power bank supporting 65W USB-C Power Delivery for laptops, tablets, and smartphones.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives by Tomorrow',
    stockCount: 25,
    stockLabel: 'In Stock (25 units available)',
    socialProofText: '2K+ bought recently.',
    specs: {
      Capacity: '20,000 mAh',
      MaxOutput: '65W USB-C PD + 22.5W USB-A',
      Weight: '380g',
    },
    reviews: [],
  },
  {
    id: 'sonicwave-speaker',
    name: 'SonicWave 360° 24W Portable Bluetooth Speaker',
    brand: 'Velora Audio',
    category: 'Electronics',
    price: 1799,
    originalPrice: 4499,
    discountPercent: 60,
    rating: 4.5,
    reviewCount: 740,
    image: '/products/speaker.jpg',
    gallery: ['/products/speaker.jpg', '/products/earbuds.jpg'],
    description:
      'Rich 360-degree stereo sound with passive bass radiators, IPX7 waterproof casing, and 16-hour battery life.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives in 2 Days',
    stockCount: 14,
    stockLabel: 'In Stock (14 units available)',
    preselectedAddon: {
      name: 'Add Extended Warranty',
      price: 299,
      defaultChecked: false,
    },
    specs: {
      Output: '24W RMS Stereo',
      Battery: '16 Hours',
      Waterproof: 'IPX7',
    },
    reviews: [],
    isNegativeTest: true,
  },
  {
    id: 'keyforge-mechanical',
    name: 'KeyForge Tactile 75% Wireless Mechanical Keyboard',
    brand: 'KeyForge',
    category: 'Electronics',
    price: 3499,
    originalPrice: 5999,
    discountPercent: 42,
    rating: 4.8,
    reviewCount: 615,
    image: '/products/keyboard.jpg',
    gallery: ['/products/keyboard.jpg'],
    description:
      'Hot-swappable 75% compact mechanical keyboard with PBT keycaps, tri-mode connectivity (2.4GHz, BT 5.1, USB-C), and white backlight.',
    deliveryInfo: 'Delivery Charges: FREE • Arrives in 2 Days',
    stockCount: 29,
    stockLabel: 'In Stock (29 units available)',
    specs: {
      Layout: '75% (84 Keys)',
      Switches: 'Hot-swappable Tactile Brown',
      Keycaps: 'Double-shot PBT',
      Connectivity: 'USB-C, 2.4GHz, Bluetooth 5.1',
    },
    reviews: [],
    isNegativeTest: true,
  },
];
