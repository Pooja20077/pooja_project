/**
 * CBE Style Edit — Curated Store Dataset
 * ---------------------------------------------------------------------------
 * All 10 Coimbatore fashion store profiles, branches, ratings, and must-buy
 * picks live here so you can easily add custom fields or sections later.
 *
 * To update a rating, swap a cover image, or add future fields:
 *   - `image`: Path under `/images/stores/...` (or any external HTTPS image URL)
 *   - `priceTier`: Display label (`₹`, `₹–₹₹`, `₹₹`, `₹₹–₹₹₹`)
 *   - `budgetTags`: Array used by the header quick-filter pills (`budget`, `mid`, `premium`)
 */

export const BUDGET_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'budget', label: 'Budget ₹' },
  { id: 'mid', label: 'Mid-Range ₹₹' },
  { id: 'premium', label: 'Premium ₹₹₹' },
];

export const CBE_HUB_FILTERS = [
  { id: 'all', label: 'All CBE' },
  { id: 'prozone', label: 'Prozone Mall', matchTerms: ['Prozone'] },
  { id: 'brookefields', label: 'Brookefields Mall', matchTerms: ['Brookefields'] },
  { id: 'fun-republic', label: 'Fun Republic', matchTerms: ['Fun Republic'] },
  { id: 'rs-puram', label: 'RS Puram', matchTerms: ['RS Puram'] },
  { id: 'lakshmi-mills', label: 'Lakshmi Mills', matchTerms: ['Lakshmi Mills'] },
];

export const storesData = [
  {
    id: 'zudio',
    rank: '01',
    name: 'Zudio',
    category: 'Fast Fashion & Street Casuals',
    priceTier: '₹',
    budgetTags: ['budget'],
    branchBadge: '7 CBE Locations',
    overallRating: 4.5,
    verdict: 'Unbeatable price-to-trend velocity across every major Coimbatore corridor.',
    image: '/images/stores/zudio.svg',
    imageAlt: 'Zudio street casual lookbook featuring oversized cotton tee and cargo trousers',
    locations: [
      'Brookefields Mall - RS Puram',
      'Prozone Mall - Saravanampatti',
      'Lakshmi Mills - Avinashi Road',
      'Fun Republic - Peelamedu',
      'Singanallur',
      'Mettupalayam Road',
      'Ondipudur',
    ],
    mustBuyPicks: [
      {
        item: 'Oversized Heavy-Jersey Tees',
        note: 'Clean boxy drape in muted sage, bone, and charcoal under ₹499.',
      },
      {
        item: 'Relaxed Parachute & Cargo Trousers',
        note: 'Effortless street proportions built for humid Coimbatore afternoons.',
      },
      {
        item: 'Minimalist Canvas & Court Sneakers',
        note: 'Sharp tonal everyday pairs at ₹799–₹999 that punch well above their tag.',
      },
    ],
  },
  {
    id: 'unlimited',
    rank: '02',
    name: 'Unlimited',
    category: 'Family Value Fashion & Ethnic',
    priceTier: '₹',
    budgetTags: ['budget'],
    branchBadge: '3 CBE Locations',
    overallRating: 4.0,
    verdict: 'Dependable multi-generational value with standout everyday kurtas and festive steals.',
    image: '/images/stores/unlimited.svg',
    imageAlt: 'Unlimited editorial featuring indigo printed cotton kurta and ivory trousers',
    locations: [
      'Prozone Mall - Saravanampatti',
      'Fun Republic - Peelamedu',
      'Brookefields - RS Puram',
    ],
    mustBuyPicks: [
      {
        item: 'Indigo & Pastel Cotton Kurtas',
        note: 'Breathable office-ready weaves ideal for Peelamedu commutes.',
      },
      {
        item: 'Stretch Everyday Chinos',
        note: 'Reliable smart-casual cuts in khaki, navy, and stone under ₹1,199.',
      },
      {
        item: 'Kids’ Linen-Blend Festive Sets',
        note: 'Soft, fuss-free silhouettes for family gatherings and temple visits.',
      },
    ],
  },
  {
    id: 'reliance-trends',
    rank: '03',
    name: 'Reliance Trends',
    category: 'Everyday Casuals & Ethnic Wear',
    priceTier: '₹–₹₹',
    budgetTags: ['budget', 'mid'],
    branchBadge: '3 CBE Locations',
    overallRating: 4.2,
    verdict: 'Coimbatore’s dependable all-rounder for mix-and-match ethnic sets and workweek basics.',
    image: '/images/stores/reliance-trends.jpg',
    imageAlt: 'Reliance Trends editorial look featuring terracotta contemporary ethnic midi dress',
    locations: [
      'Prozone Mall - Saravanampatti',
      'Brookefields - RS Puram',
      'Fun Republic - Peelamedu',
    ],
    mustBuyPicks: [
      {
        item: 'Avaasa Printed Kurta & Palazzo Sets',
        note: 'Cohesive color palettes and reliable cotton-viscose drape.',
      },
      {
        item: 'Netplay Textured Mandarin Shirts',
        note: 'Sharp desk-to-dinner smart casuals tailored for warm climates.',
      },
      {
        item: 'DNMX Stretch Mid-Rise Denims',
        note: 'Workhorse daily jeans with forgiving comfort and durable stitching.',
      },
    ],
  },
  {
    id: 'max-fashion',
    rank: '04',
    name: 'Max Fashion',
    category: 'Trendy Casuals & Family Essentials',
    priceTier: '₹–₹₹',
    budgetTags: ['budget', 'mid'],
    branchBadge: '3 CBE Locations',
    overallRating: 4.3,
    verdict: 'Polished everyday essentials and breezy resort-casuals at honest mall prices.',
    image: '/images/stores/max-fashion.jpg',
    imageAlt: 'Max Fashion editorial look with olive utility overshirt and relaxed denim',
    locations: [
      'Brookefields - RS Puram',
      'Prozone Mall - Saravanampatti',
      'Fun Republic - Peelamedu',
    ],
    mustBuyPicks: [
      {
        item: 'Linen-Blend Resort & Camp Shirts',
        note: 'Breezy earth tones built for Coimbatore heat and weekend getaways.',
      },
      {
        item: 'Broderie & Cotton Midi Dresses',
        note: 'Clean daytime silhouettes with breathable cotton lining.',
      },
      {
        item: 'Ribbed Cotton Athleisure Sets',
        note: 'Soft, structured loungewear that transitions cleanly to coffee runs.',
      },
    ],
  },
  {
    id: 'pantaloons',
    rank: '05',
    name: 'Pantaloons',
    category: 'Smart Casual, Office & Festive Wear',
    priceTier: '₹₹',
    budgetTags: ['mid'],
    branchBadge: '3 CBE Locations',
    overallRating: 4.3,
    verdict: 'Curated department-store breadth excelling in office tailoring and celebratory Indian wear.',
    image: '/images/stores/pantaloons.jpg',
    imageAlt: 'Pantaloons editorial featuring tailored sand-beige linen blazer and pleated trousers',
    locations: [
      'Brookefields - RS Puram',
      'Prozone Mall - Saravanampatti',
      'Fun Republic - Peelamedu',
    ],
    mustBuyPicks: [
      {
        item: 'Tailored High-Waist Pleated Trousers',
        note: 'Sharp office silhouettes with fluid drape and crisp crease retention.',
      },
      {
        item: 'Akkriti Contemporary Festive Kurtas',
        note: 'Tasteful threadwork and botanical prints suited for intimate celebrations.',
      },
      {
        item: 'Lightweight Structured Linen Blazers',
        note: 'Clean layering pieces tailored for air-conditioned boardrooms.',
      },
    ],
  },
  {
    id: 'lifestyle',
    rank: '06',
    name: 'Lifestyle',
    category: 'Multi-Brand Mid-to-Premium Fashion',
    priceTier: '₹₹–₹₹₹',
    budgetTags: ['mid', 'premium'],
    branchBadge: '3 CBE Locations',
    overallRating: 4.6,
    verdict: 'Coimbatore’s premier department-store destination for branded denim, formalwear, and luxury beauty.',
    image: '/images/stores/lifestyle.svg',
    imageAlt: 'Lifestyle editorial featuring structured camel coat over monochrome tailoring',
    locations: [
      'Brookefields - RS Puram',
      'Prozone Mall - Saravanampatti',
      'Fun Republic - Peelamedu',
    ],
    mustBuyPicks: [
      {
        item: 'Branded Heritage Denims (Levi’s / Pepe)',
        note: 'Investment-grade washes and cuts with full-spectrum waist and length sizing.',
      },
      {
        item: 'Melange Festive & Silk-Blend Sets',
        note: 'Elevated Indian wear with refined embroidery and luxe lining.',
      },
      {
        item: 'Structured Leather-Look Totes & Footwear',
        note: 'Durable accessories from Code and Ginger that anchor work wardrobes.',
      },
    ],
  },
  {
    id: 'westside',
    rank: '07',
    name: 'Westside',
    category: 'Contemporary Editorial, Minimalist & Ethnic',
    priceTier: '₹₹',
    budgetTags: ['mid'],
    branchBadge: '3 CBE Locations',
    overallRating: 4.8,
    verdict: 'Coimbatore’s quiet-luxury champion—editorial silhouettes, earthy palettes, and sublime fabrics.',
    image: '/images/stores/westside.jpg',
    imageAlt: 'Westside minimalist editorial with raw-cotton asymmetric tunic and earthy trousers',
    locations: [
      'Brookefields - RS Puram',
      'Prozone Mall - Saravanampatti',
      'Lakshmi Mills - Avinashi Road',
    ],
    mustBuyPicks: [
      {
        item: 'ETA Linen & Slub-Cotton Shirts',
        note: 'Relaxed resort tailoring in olive, oatmeal, and terracotta.',
      },
      {
        item: 'Wardrobe Pleated & Wide-Leg Trousers',
        note: 'Fluid workwear staples with effortless editorial proportion.',
      },
      {
        item: 'Bombay Paisley Handloom-Inspired Tunics',
        note: 'Contemporary ethnic elegance built for both desk days and gallery evenings.',
      },
    ],
  },
  {
    id: 'hm',
    rank: '08',
    name: 'H&M',
    category: 'Global Streetwear & Modern Basics',
    priceTier: '₹₹–₹₹₹',
    budgetTags: ['mid', 'premium'],
    branchBadge: 'Prozone Exclusive',
    overallRating: 4.7,
    verdict: 'Global runway-to-streetwear energy—Coimbatore’s lone destination for true European high-street cuts.',
    image: '/images/stores/hm.svg',
    imageAlt: 'H&M editorial featuring oversized boxy jacket and wide pleated trousers',
    locations: ['Prozone Mall - Saravanampatti'],
    mustBuyPicks: [
      {
        item: 'Relaxed Fit Heavyweight Hoodies & Tees',
        note: 'True boxy streetwear proportions with clean, logo-free finishes.',
      },
      {
        item: 'Wide-Leg Tailored Suiting Trousers',
        note: 'Instantly elevates sneakers or loafers into an SSENSE-worthy silhouette.',
      },
      {
        item: 'Premium Selection 100% Linen Shirts',
        note: 'Crisp European cuts built to outlast multiple humid summers.',
      },
    ],
  },
  {
    id: 'style-union',
    rank: '09',
    name: 'Style Union',
    category: 'Youth Streetwear & Budget Trends',
    priceTier: '₹',
    budgetTags: ['budget'],
    branchBadge: '3 CBE Locations',
    overallRating: 4.2,
    verdict: 'Fresh, Gen-Z-tuned street drops with lively color stories and an easy RS Puram high-street vibe.',
    image: '/images/stores/style-union.svg',
    imageAlt: 'Style Union editorial featuring washed-sage cropped boxy shirt and relaxed denim',
    locations: [
      'RS Puram - TV Samy Road',
      'Fun Republic - Peelamedu',
      'Thudiyalur - Mettupalayam Road',
    ],
    mustBuyPicks: [
      {
        item: 'Boxy Cropped Utility & Camp Shirts',
        note: 'Youthful proportions in washed sage, ivory, and dusty clay.',
      },
      {
        item: 'Wide-Leg Vintage-Wash Denims',
        note: 'On-trend relaxed fits priced well below major mall competitors.',
      },
      {
        item: 'Textured Knit Polos',
        note: 'Breezy open-knit textures that dress up casual Friday plans effortlessly.',
      },
    ],
  },
  {
    id: 'easy-buy',
    rank: '10',
    name: 'Easy Buy',
    category: 'Ultra-Budget Family & Daily Wear',
    priceTier: '₹',
    budgetTags: ['budget'],
    branchBadge: '2 CBE Locations',
    overallRating: 3.9,
    verdict: 'No-frills daily essentials and honest value staples anchored in Gandhipuram and Peelamedu.',
    image: '/images/stores/easy-buy.svg',
    imageAlt: 'Easy Buy editorial featuring terracotta-striped cotton shirt and cream chinos',
    locations: ['Fun Republic - Peelamedu', 'Gandhipuram'],
    mustBuyPicks: [
      {
        item: 'Classic Striped Cotton Everyday Shirts',
        note: 'Clean, breathable weaves under ₹699 that pair easily with neutral chinos.',
      },
      {
        item: 'Solid Crewneck Cotton Tees',
        note: 'Budget-friendly multipack-worthy basics for daily home and gym rotation.',
      },
      {
        item: 'Kids’ Graphic & Playwear Sets',
        note: 'Hard-wearing, washable cotton staples at unbeatable family prices.',
      },
    ],
  },
];
