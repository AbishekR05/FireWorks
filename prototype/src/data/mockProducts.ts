import type { CategoryInfo, Product, SafetyGuideline } from '../types/catalogue';

export const PLACEHOLDER_CATALOGUE_META = {
  brandPlaceholderName: 'Manufacturer Catalogue',
  brandPlaceholderSubtitle: 'Placeholder Brand Identity',
  whatsappPlaceholderNumber: '0000000000',
  phonePlaceholder: '+91 00000 00000 (Placeholder)',
  emailPlaceholder: 'enquiries@placeholder-manufacturer.example',
  addressPlaceholder: 'Industrial Estate Plot 00, Placeholder District (Pending Verification)',
  hoursPlaceholder: 'Monday – Saturday, 09:30 AM – 06:00 PM (Placeholder)',
  prototypeNotice:
    'Standalone frontend prototype with mock product data and illustrative safety guidance. Brand identity, photography, and final copy will be replaced with approved manufacturer assets.',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'all',
    slug: 'all',
    label: 'All Products',
    description: 'Complete illustrative product range across all catalogue categories.',
  },
  {
    id: 'sparklers',
    slug: 'sparklers',
    label: 'Sparklers',
    description: 'Hand-held sparklers in standard and extended burn lengths.',
  },
  {
    id: 'ground-chakkars',
    slug: 'ground-chakkars',
    label: 'Ground Chakkars',
    description: 'Spinning ground wheels designed for flat, open outdoor surfaces.',
  },
  {
    id: 'flower-pots',
    slug: 'flower-pots',
    label: 'Flower Pots',
    description: 'Conical ground fountains producing vertical spark plumes.',
  },
  {
    id: 'sky-shots',
    slug: 'sky-shots',
    label: 'Sky Shots',
    description: 'Single-tube and multi-shot aerial display items for open grounds.',
  },
  {
    id: 'sound-crackers',
    slug: 'sound-crackers',
    label: 'Sound Crackers',
    description: 'Traditional acoustic crackers with clear outdoor clearance guidance.',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'sp-15-std',
    slug: '15cm-classic-gold-sparklers',
    sku: 'CAT-SP-01',
    name: '15 cm Classic Gold Sparklers',
    category: 'sparklers',
    categoryLabel: 'Sparklers',
    shortDescription:
      'Consistent golden spark emission with a cool-grip uncoated wire handle.',
    description:
      'Illustrative catalogue entry for a standard 15 cm hand-held sparkler. Formulated for even burn rate and minimal smoke residue during outdoor family celebrations.',
    packagingQuantity: '10 boxes per inner pack (10 pieces / box)',
    unitDimensions: '15 cm length',
    effectDuration: 'Approx. 35–40 seconds per stick',
    safetyClassification: 'Illustrative Outdoor Category — Hand-held',
    imageAlt: 'Placeholder product image for 15 cm Classic Gold Sparklers',
    featured: true,
    galleryLabels: ['Studio Primary View', 'Inner Box Packaging', 'Wire & Coating Detail'],
    placeholderVisual: { label: '15 cm Sparkler Pack', tone: 'warm' },
  },
  {
    id: 'sp-30-dlx',
    slug: '30cm-extended-silver-sparklers',
    sku: 'CAT-SP-02',
    name: '30 cm Extended Silver Sparklers',
    category: 'sparklers',
    categoryLabel: 'Sparklers',
    shortDescription:
      'Long-burn silver sparklers offering extended duration and bright crackle.',
    description:
      'Illustrative catalogue entry for a 30 cm extended-length sparkler. Designed for longer viewing time with a sturdy wire stem and uniform coating.',
    packagingQuantity: '5 boxes per inner pack (5 pieces / box)',
    unitDimensions: '30 cm length',
    effectDuration: 'Approx. 65–75 seconds per stick',
    safetyClassification: 'Illustrative Outdoor Category — Hand-held',
    safetyWarning:
      'Illustrative warning: Hold at arm’s length away from clothing and keep a bucket of water nearby for spent wires.',
    imageAlt: 'Placeholder product image for 30 cm Extended Silver Sparklers',
    galleryLabels: ['Studio Primary View', 'Outer Sleeve Packaging'],
    placeholderVisual: { label: '30 cm Sparkler Box', tone: 'slate' },
  },
  {
    id: 'sp-col-mix',
    slug: '20cm-multi-tone-sparkler-assortment',
    sku: 'CAT-SP-03',
    name: '20 cm Multi-Tone Sparkler Assortment',
    category: 'sparklers',
    categoryLabel: 'Sparklers',
    shortDescription:
      'Assorted colour-tipped sparklers packaged in a protective moisture-sealed sleeve.',
    description:
      'Illustrative catalogue entry featuring assorted colour-flame sparklers in a single presentation box. Intended for supervised outdoor use.',
    packagingQuantity: '10 boxes per inner pack (8 pieces / box)',
    unitDimensions: '20 cm length',
    effectDuration: 'Approx. 45–50 seconds per stick',
    safetyClassification: 'Illustrative Outdoor Category — Hand-held',
    imageAlt: 'Placeholder product image for 20 cm Multi-Tone Sparkler Assortment',
    galleryLabels: ['Studio Primary View', 'Assortment Box Layout'],
    placeholderVisual: { label: 'Assorted Sparklers', tone: 'stone' },
  },
  {
    id: 'gc-std-10',
    slug: 'standard-ground-chakkar-10-piece',
    sku: 'CAT-GC-01',
    name: 'Standard Ground Chakkar (10-Piece Box)',
    category: 'ground-chakkars',
    categoryLabel: 'Ground Chakkars',
    shortDescription:
      'Balanced-rim spinning wheel producing a crisp circular ring of sparks.',
    description:
      'Illustrative catalogue entry for a standard ground spinner. Built with a reinforced outer casing for steady rotation on smooth, flat outdoor concrete or stone.',
    packagingQuantity: '10 pieces per box',
    unitDimensions: '55 mm diameter',
    effectDuration: 'Approx. 12–15 seconds',
    safetyClassification: 'Illustrative Outdoor Category — Ground Spinner',
    safetyWarning:
      'Illustrative warning: Place only on a flat, non-flammable outdoor surface and step back at least 3 metres after lighting.',
    imageAlt: 'Placeholder product image for Standard Ground Chakkar',
    galleryLabels: ['Studio Primary View', '10-Piece Box View'],
    placeholderVisual: { label: 'Ground Chakkar Box', tone: 'zinc' },
  },
  {
    id: 'gc-dlx-05',
    slug: 'deluxe-twin-ring-ground-chakkar',
    sku: 'CAT-GC-02',
    name: 'Deluxe Twin-Ring Ground Chakkar',
    category: 'ground-chakkars',
    categoryLabel: 'Ground Chakkars',
    shortDescription:
      'Larger diameter wheel with a two-stage colour transition during spin.',
    description:
      'Illustrative catalogue entry for a heavy-duty ground spinner with dual-stage spark composition and extended spin duration.',
    packagingQuantity: '5 pieces per box',
    unitDimensions: '75 mm diameter',
    effectDuration: 'Approx. 18–22 seconds',
    safetyClassification: 'Illustrative Outdoor Category — Ground Spinner',
    safetyWarning:
      'Illustrative warning: Ensure an unobstructed 4-metre radius on level ground; do not use on grass or uneven soil.',
    imageAlt: 'Placeholder product image for Deluxe Twin-Ring Ground Chakkar',
    galleryLabels: ['Studio Primary View', 'Wheel Rim Detail'],
    placeholderVisual: { label: 'Twin-Ring Chakkar', tone: 'neutral' },
  },
  {
    id: 'fp-sml-10',
    slug: 'classic-conical-flower-pot-small',
    sku: 'CAT-FP-01',
    name: 'Classic Conical Flower Pot (Small)',
    category: 'flower-pots',
    categoryLabel: 'Flower Pots',
    shortDescription:
      'Compact upright fountain emitting a steady vertical shower of golden sparks.',
    description:
      'Illustrative catalogue entry for a small conical fountain. Features a wide base collar for upright stability on level outdoor ground.',
    packagingQuantity: '10 pieces per box',
    unitDimensions: '90 mm height × 45 mm base',
    effectDuration: 'Approx. 15–18 seconds (1.5 m plume)',
    safetyClassification: 'Illustrative Outdoor Category — Ground Fountain',
    imageAlt: 'Placeholder product image for Classic Conical Flower Pot Small',
    galleryLabels: ['Studio Primary View', '10-Piece Box View'],
    placeholderVisual: { label: 'Small Flower Pot', tone: 'warm' },
  },
  {
    id: 'fp-grd-05',
    slug: 'grand-fountain-flower-pot-5-piece',
    sku: 'CAT-FP-02',
    name: 'Grand Fountain Flower Pot (5-Piece)',
    category: 'flower-pots',
    categoryLabel: 'Flower Pots',
    shortDescription:
      'High-plume conical fountain with silver crackle and bright white core.',
    description:
      'Illustrative catalogue entry for a tall display fountain engineered for a dense, symmetrical spark cone.',
    packagingQuantity: '5 pieces per box',
    unitDimensions: '140 mm height × 65 mm base',
    effectDuration: 'Approx. 25–30 seconds (2.5–3 m plume)',
    safetyClassification: 'Illustrative Outdoor Category — Ground Fountain',
    safetyWarning:
      'Illustrative warning: Never lean over the cone while lighting. Keep clear of overhead branches, awnings, and wires.',
    imageAlt: 'Placeholder product image for Grand Fountain Flower Pot',
    featured: true,
    galleryLabels: ['Studio Primary View', 'Presentation Box', 'Base Stability Collar'],
    placeholderVisual: { label: 'Grand Flower Pot', tone: 'stone' },
  },
  {
    id: 'ss-sgl-03',
    slug: 'single-tube-aerial-star-shot-3-pack',
    sku: 'CAT-SS-01',
    name: 'Single-Tube Aerial Star Shot (3-Pack)',
    category: 'sky-shots',
    categoryLabel: 'Sky Shots',
    shortDescription:
      'Vertical mortar tube launching a single high-altitude star burst.',
    description:
      'Illustrative catalogue entry for a single-shot aerial tube with a weighted base plate for vertical stability in wide open spaces.',
    packagingQuantity: '3 tubes per box',
    unitDimensions: '180 mm height × 38 mm tube',
    effectDuration: 'Single aerial burst at approx. 25 m',
    safetyClassification: 'Illustrative Outdoor Category — Aerial Display',
    safetyWarning:
      'Illustrative warning: Use strictly in wide open outdoor areas away from buildings and trees. Secure base upright before lighting.',
    imageAlt: 'Placeholder product image for Single-Tube Aerial Star Shot',
    galleryLabels: ['Studio Primary View', '3-Pack Box'],
    placeholderVisual: { label: 'Single Aerial Tube', tone: 'slate' },
  },
  {
    id: 'ss-12s-01',
    slug: '12-shot-sequence-cake',
    sku: 'CAT-SS-02',
    name: '12-Shot Sequence Cake',
    category: 'sky-shots',
    categoryLabel: 'Sky Shots',
    shortDescription:
      'Pre-fused 12-tube battery delivering a rhythmic sequence of aerial bursts.',
    description:
      'Illustrative catalogue entry for a multi-tube aerial cake designed for continuous sequence firing from a single ignition fuse.',
    packagingQuantity: '1 cake unit per box',
    unitDimensions: '160 × 120 × 150 mm',
    effectDuration: 'Approx. 20–24 seconds (12 shots)',
    safetyClassification: 'Illustrative Outdoor Category — Multi-Shot Aerial',
    safetyWarning:
      'Illustrative warning: Anchor on flat ground with bricks on either side; maintain a minimum 15-metre spectator distance.',
    imageAlt: 'Placeholder product image for 12-Shot Sequence Cake',
    featured: true,
    galleryLabels: ['Studio Primary View', 'Top Fuse Diagram', 'Outer Carton'],
    placeholderVisual: { label: '12-Shot Cake Box', tone: 'zinc' },
  },
  {
    id: 'ss-30s-01',
    slug: '30-shot-celebration-finale-battery',
    sku: 'CAT-SS-03',
    name: '30-Shot Celebration Finale Battery',
    category: 'sky-shots',
    categoryLabel: 'Sky Shots',
    shortDescription:
      'Extended multi-shot aerial battery with paced vertical bursts and finale volley.',
    description:
      'Illustrative catalogue entry for a large-format 30-shot display cake intended for open-ground evening events.',
    packagingQuantity: '1 cake unit per carton',
    unitDimensions: '220 × 180 × 175 mm',
    effectDuration: 'Approx. 35–40 seconds (30 shots)',
    safetyClassification: 'Illustrative Outdoor Category — Multi-Shot Aerial',
    safetyWarning:
      'Illustrative warning: For open grounds only. Do not approach or relight a misfired unit; wait at least 15 minutes before soaking with water.',
    imageAlt: 'Placeholder product image for 30-Shot Celebration Finale Battery',
    galleryLabels: ['Studio Primary View', 'Outer Carton'],
    placeholderVisual: { label: '30-Shot Finale Cake', tone: 'neutral' },
  },
  {
    id: 'sc-tws-25',
    slug: 'traditional-paper-wrapped-sound-crackers',
    sku: 'CAT-SC-01',
    name: 'Traditional Paper-Wrapped Sound Crackers',
    category: 'sound-crackers',
    categoryLabel: 'Sound Crackers',
    shortDescription:
      'Classic single-report acoustic crackers in moisture-resistant outer wrapping.',
    description:
      'Illustrative catalogue entry for traditional single-sound crackers with clearly marked fuse leads.',
    packagingQuantity: '25 pieces per packet',
    unitDimensions: '45 mm length per unit',
    effectDuration: 'Instantaneous single report',
    safetyClassification: 'Illustrative Outdoor Category — Acoustic',
    safetyWarning:
      'Illustrative warning: Light on the ground at arm’s length and retreat immediately. Never hold in hand or light inside containers.',
    imageAlt: 'Placeholder product image for Traditional Paper-Wrapped Sound Crackers',
    galleryLabels: ['Studio Primary View', '25-Piece Packet'],
    placeholderVisual: { label: 'Sound Cracker Pack', tone: 'stone' },
  },
  {
    id: 'sc-gar-100',
    slug: '100-count-celebration-garland-strip',
    sku: 'CAT-SC-02',
    name: '100-Count Celebration Garland Strip',
    category: 'sound-crackers',
    categoryLabel: 'Sound Crackers',
    shortDescription:
      'Braided sequential cracker strip for continuous rhythmic outdoor reports.',
    description:
      'Illustrative catalogue entry for a 100-unit braided garland strip packaged flat for safe storage and transport.',
    packagingQuantity: '1 braided strip per box (100 units)',
    unitDimensions: 'Unrolled length approx. 1.2 m',
    effectDuration: 'Approx. 10–12 seconds sequential',
    safetyClassification: 'Illustrative Outdoor Category — Acoustic Strip',
    safetyWarning:
      'Illustrative warning: Unroll completely on clear, non-flammable ground away from vehicles, dry leaves, and spectators.',
    imageAlt: 'Placeholder product image for 100-Count Celebration Garland Strip',
    galleryLabels: ['Studio Primary View', 'Flat Presentation Box'],
    placeholderVisual: { label: '100-Count Garland', tone: 'warm' },
  },
];

export const ILLUSTRATIVE_SAFETY_GUIDELINES: SafetyGuideline[] = [
  {
    id: 'sg-outdoor',
    title: 'Use Strictly Outdoors',
    detail:
      'Illustrative guidance: Light all items only in open outdoor spaces away from buildings, parked vehicles, dry foliage, and overhead lines.',
  },
  {
    id: 'sg-supervision',
    title: 'Adult Supervision Required',
    detail:
      'Illustrative guidance: Children should never light or handle fireworks without direct, continuous adult supervision.',
  },
  {
    id: 'sg-water',
    title: 'Keep Water & Sand Ready',
    detail:
      'Illustrative guidance: Keep a bucket of water or dry sand within immediate reach for emergencies and for cooling spent wires.',
  },
  {
    id: 'sg-distance',
    title: 'Light at Arm’s Length',
    detail:
      'Illustrative guidance: Never lean over any item while igniting the fuse. Light one item at a time and step back to a safe viewing distance.',
  },
  {
    id: 'sg-misfire',
    title: 'Never Relight Misfires',
    detail:
      'Illustrative guidance: If an item fails to ignite, wait at least 15 minutes before approaching, then soak it thoroughly with water.',
  },
  {
    id: 'sg-storage',
    title: 'Store in a Cool, Dry Place',
    detail:
      'Illustrative guidance: Keep unopened boxes away from heat sources, open flames, and moisture until ready for supervised use.',
  },
];

export function buildWhatsAppEnquiryUrl(product: Product): string {
  const message = `Hello, I would like to enquire about "${product.name}" (Ref: ${product.sku}, Packaging: ${product.packagingQuantity}).`;
  return `https://wa.me/${PLACEHOLDER_CATALOGUE_META.whatsappPlaceholderNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppShortlistUrl(products: Product[]): string {
  const lines = products.map(
    (item, idx) => `${idx + 1}. ${item.name} (Ref: ${item.sku} · ${item.packagingQuantity})`
  );
  const message = `Hello, I would like to enquire about the following products from the catalogue:\n${lines.join('\n')}`;
  return `https://wa.me/${PLACEHOLDER_CATALOGUE_META.whatsappPlaceholderNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(): string {
  const message = 'Hello, I would like to make a general enquiry regarding your product catalogue.';
  return `https://wa.me/${PLACEHOLDER_CATALOGUE_META.whatsappPlaceholderNumber}?text=${encodeURIComponent(message)}`;
}
