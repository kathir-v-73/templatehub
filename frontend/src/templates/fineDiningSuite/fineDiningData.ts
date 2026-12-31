import { BaseLayoutId } from '../../types/template';

export type FineDiningTemplateId =
  | 'fine-dining-corporate'
  | 'fine-dining-dashboard'
  | 'fine-dining-editorial'
  | 'fine-dining-visual'
  | 'fine-dining-app-style';

export interface DiningCourse {
  id: string;
  name: string;
  category: 'Tasting' | 'Seafood' | 'Hearth' | 'Botanical' | 'Dessert';
  price: number;
  pairing: string;
  dietary: string[];
  description: string;
  image: string;
}

export interface CellarBottle {
  id: string;
  name: string;
  region: string;
  vintage: string;
  glassPrice: number;
  bottlePrice: number;
  notes: string;
}

export interface DiningConfig {
  id: FineDiningTemplateId;
  layoutId: BaseLayoutId;
  brandName: string;
  badge: string;
  tagline: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  palette: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    primary: string;
    accent: string;
    border: string;
  };
  fontHeading: string;
  fontBody: string;
  heroImage: string;
  showcaseImage: string;
  cellarImage: string;
  stats: { label: string; value: string }[];
  seatingAreas: string[];
  courses: DiningCourse[];
  sommelierNotes: string;
  hours: string;
  address: string;
  cellarBottles: CellarBottle[];
  reviews: { name: string; role: string; quote: string; rating: number }[];
  liveEvents: string[];
}

export type FineDiningConfig = DiningConfig;

export const SHARED_CELLAR_BOTTLES: CellarBottle[] = [
  { id: 'cb-1', name: 'Domaine Raveneau Chablis 1er Cru', region: 'Burgundy, France', vintage: '2019', glassPrice: 44, bottlePrice: 280, notes: 'Crushed oyster shell, Meyer lemon, chalky tension.' },
  { id: 'cb-2', name: 'Jacques Selosse Initial Blanc de Blancs', region: 'Champagne, France', vintage: 'NV', glassPrice: 62, bottlePrice: 410, notes: 'Toasted brioche, candied ginger, saline finish.' },
  { id: 'cb-3', name: 'Domaine Jamet Côte-Rôtie', region: 'Northern Rhône, France', vintage: '2017', glassPrice: 55, bottlePrice: 360, notes: 'Cracked black pepper, smoked violet, wild blackberry.' },
  { id: 'cb-4', name: 'House Smoked Verjus & Matsutake Elixir', region: 'Zero-Proof Cellar', vintage: '2026', glassPrice: 18, bottlePrice: 68, notes: 'Fermented green grape, cedar smoke, white tea.' },
];

export const SHARED_DINING_REVIEWS = [
  { name: 'Camille Laurent', role: 'Culinary Critic', quote: 'Pacing between hearth courses and cellar pours felt effortless from the amuse-bouche to mignardises.', rating: 5 },
  { name: 'Arjun Deshmukh', role: 'Chef’s Counter Guest', quote: 'Watching the pastry and pass teams work in complete calm made our anniversary unforgettable.', rating: 5 },
  { name: 'Elena Rostova', role: 'Private Vault Host', quote: 'Our 14-person executive dinner had bespoke menus printed with dietary pairings tailored to every guest.', rating: 5 },
];

export const FINE_DINING_CONFIGS: Record<FineDiningTemplateId, FineDiningConfig> = {
  'fine-dining-corporate': {
    id: 'fine-dining-corporate',
    layoutId: 'corporate',
    brandName: 'Maison Sorel',
    badge: 'Two Michelin Stars · Hearth & Cellar',
    tagline: 'Seasonal tasting menus and sommelier cellar pairings in an intimate candlelit room.',
    headline: 'An Evening of Fire, Season & Craft.',
    subheadline: 'Eight-course coastal and wood-fire tasting menus paired with biodynamic grand crus.',
    ctaLabel: 'Reserve a Table',
    palette: { bg: '#FAF7F2', surface: '#FFFFFF', text: '#1C1917', muted: '#78716C', primary: '#92400E', accent: '#D97706', border: '#E7E5E4' },
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Inter', system-ui, sans-serif",
    heroImage: '/images/open-source/fine-dining/5.jpg',
    showcaseImage: '/images/open-source/fine-dining/4.jpg',
    cellarImage: '/images/open-source/fine-dining/6.jpg',
    stats: [
      { label: 'Tasting Courses', value: '8' },
      { label: 'Cellar Labels', value: '620+' },
      { label: 'Private Dining', value: '18 Seats' },
      { label: 'Guest Rating', value: '4.9 ★' },
    ],
    seatingAreas: ['Main Candlelit Room', 'Chef’s Oak Counter', 'Private Wine Vault'],
    sommelierNotes: 'Burgundy Premier Cru, Loire Chenin Blanc, and zero-proof smoked verjus reductions.',
    hours: 'Tue–Sun · 5:30 PM – 11:00 PM',
    address: '42 Mercer Terrace, San Francisco',
    liveEvents: ['Chef’s Oak Counter: 2 seats open at 8:30 PM', '2019 Raveneau Chablis poured by Coravin tonight', 'Autumn Truffle Harvest Menu active'],
    cellarBottles: [
      { id: 'ms-c1', name: 'Domaine Raveneau Chablis 1er Cru', region: 'Burgundy, France', vintage: '2019', glassPrice: 44, bottlePrice: 280, notes: 'Crushed oyster shell, Meyer lemon, chalky tension.' },
      { id: 'ms-c2', name: 'Château Cheval Blanc Saint-Émilion', region: 'Bordeaux, France', vintage: '2015', glassPrice: 88, bottlePrice: 690, notes: 'Black fig, cedar smoke, velvet tannin finish.' },
      { id: 'ms-c3', name: 'Maison Sorel Smoked Verjus & White Tea', region: 'Zero-Proof Cellar', vintage: '2026', glassPrice: 18, bottlePrice: 68, notes: 'Fermented green grape, cedar ash, jasmine blossom.' },
    ],
    reviews: [
      { name: 'Camille Laurent', role: 'Culinary Critic', quote: 'Pacing between hearth turbot and Burgundy pours at Maison Sorel felt effortlessly choreographed.', rating: 5 },
      { name: 'Arjun Deshmukh', role: 'Oak Counter Guest', quote: 'Watching the wood-fire pass from the counter made our anniversary unforgettable.', rating: 5 },
      { name: 'Elena Rostova', role: 'Private Wine Vault Host', quote: 'Our 14-person dinner had custom printed menus and bespoke pairings for every guest.', rating: 5 },
    ],
    courses: [
      { id: 'ms-1', name: 'Hokkaido Scallop Crudo', category: 'Seafood', price: 38, pairing: '2019 Chablis 1er Cru', dietary: ['GF'], description: 'Yuzu kosho emulsion, sea fennel, toasted buckwheat.', image: '/images/open-source/fine-dining/6.jpg' },
      { id: 'ms-2', name: 'White-Oak Roasted Turbot', category: 'Hearth', price: 56, pairing: '2020 Meursault', dietary: ['GF'], description: 'Champagne beurre blanc, charred leek ash, caviar.', image: '/images/open-source/fine-dining/1.jpg' },
      { id: 'ms-3', name: 'Chanterelle & Black Truffle Agnolotti', category: 'Botanical', price: 44, pairing: 'Zero-Proof Wild Mushroom Broth', dietary: ['Veg'], description: 'Hand-rolled pasta, aged Parmigiano foam, thyme oil.', image: '/images/open-source/fine-dining/2.jpg' },
      { id: 'ms-4', name: 'Grand 8-Course Harvest Tasting', category: 'Tasting', price: 210, pairing: 'Sommelier Reserve (+$115)', dietary: ['Chef Choice'], description: 'Complete progression across raw bar, hearth, and patisserie.', image: '/images/open-source/fine-dining/3.jpg' },
    ],
  },
  'fine-dining-dashboard': {
    id: 'fine-dining-dashboard',
    layoutId: 'dashboard',
    brandName: 'Kuro & Ember Kaiseki',
    badge: 'Live Counter Seat Matrix · 14 Seats Nightly',
    tagline: 'Binchotan charcoal kaiseki and live chef-counter seating telemetry.',
    headline: 'Precision Kaiseki at the Binchotan Pass.',
    subheadline: 'Track nightly counter seat availability, omakase course pacing, and sake flight allocations.',
    ctaLabel: 'Lock Counter Seat',
    palette: { bg: '#0B0B0E', surface: '#141419', text: '#F4F4F5', muted: '#A1A1AA', primary: '#EF4444', accent: '#F59E0B', border: '#27272F' },
    fontHeading: "'Space Grotesk', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
    heroImage: '/images/open-source/fine-dining/4.jpg',
    showcaseImage: '/images/open-source/fine-dining/1.jpg',
    cellarImage: '/images/open-source/fine-dining/3.jpg',
    stats: [
      { label: 'Counter Seats', value: '14' },
      { label: 'Sake Vault', value: '185' },
      { label: 'Seatings / Night', value: '2' },
      { label: 'Dry-Age Locker', value: '45 Days' },
    ],
    seatingAreas: ['Binchotan Counter (6:00 PM)', 'Binchotan Counter (8:45 PM)', 'Tatami Private Room'],
    sommelierNotes: 'Junmai Daiginjo flights served in hand-blown Edo Kiriko crystal.',
    hours: 'Wed–Sun · 6:00 PM & 8:45 PM Seatings',
    address: '88 Crosby Alley, New York',
    liveEvents: ['8:45 PM Binchotan Counter: 2 seats remaining', 'A5 Miyazaki Striploin dry-aged 45 days ready', 'Rare Junmai Daiginjo flight pouring tonight'],
    cellarBottles: [
      { id: 'ke-c1', name: 'Juyondai Black Label Junmai Daiginjo', region: 'Yamagata, Japan', vintage: '2024', glassPrice: 68, bottlePrice: 540, notes: 'White peach, honeydew, silky mineral polish.' },
      { id: 'ke-c2', name: 'Yamazaki 18 Year Mizunara Reserve', region: 'Osaka, Japan', vintage: 'NV', glassPrice: 95, bottlePrice: 1150, notes: 'Sandalwood incense, dried persimmon, toasted oak.' },
      { id: 'ke-c3', name: 'Kyoto Roasted Hojicha & Yuzu Elixir', region: 'Zero-Proof Cellar', vintage: '2026', glassPrice: 19, bottlePrice: 72, notes: 'Charcoal-roasted green tea, crisp yuzu peel, dashi umami.' },
    ],
    reviews: [
      { name: 'Kenji Takahashi', role: 'Omakase Regular', quote: 'Sitting inches from the Kishu binchotan grill while sipping Juyondai in Edo Kiriko crystal is unmatched.', rating: 5 },
      { name: 'Sofia Morales', role: 'Hospitality Editor', quote: 'The A5 Miyazaki striploin with black garlic tare was the finest bite in Crosby Alley.', rating: 5 },
      { name: 'Marcus Vance', role: '8:45 PM Seating', quote: 'Fourteen seats total meant zero noise and calm precision across all eleven courses.', rating: 5 },
    ],
    courses: [
      { id: 'ke-1', name: 'Bluefin Otoro & Smoked Dashi', category: 'Seafood', price: 48, pairing: 'Dassai 23 Junmai Daiginjo', dietary: ['GF'], description: 'Torched over white Kishu binchotan with fresh wasabi root.', image: '/images/open-source/fine-dining/1.jpg' },
      { id: 'ke-2', name: 'A5 Miyazaki Striploin over Oak', category: 'Hearth', price: 92, pairing: '2017 Côte-Rôtie', dietary: ['GF'], description: 'Black garlic tare, pickled sansho pepper, crispy maitake.', image: '/images/open-source/fine-dining/6.jpg' },
      { id: 'ke-3', name: 'Roasted Kabocha & Black Sesame Chawanmushi', category: 'Botanical', price: 32, pairing: 'Roasted Hojicha Infusion', dietary: ['Veg'], description: 'Silky savory custard with matsutake and yuzu zest.', image: '/images/open-source/fine-dining/3.jpg' },
      { id: 'ke-4', name: '11-Course Counter Omakase', category: 'Tasting', price: 245, pairing: 'Rare Sake Flight (+$130)', dietary: ['Signature'], description: 'Full counter progression prepared inches from your seat.', image: '/images/open-source/fine-dining/4.jpg' },
    ],
  },
  'fine-dining-editorial': {
    id: 'fine-dining-editorial',
    layoutId: 'editorial',
    brandName: 'Atelier Botanica',
    badge: 'Green Michelin Star · Regenerative Kitchen',
    tagline: 'Heirloom harvest tasting menus celebrating wild flora, fermentation, and ceramic craft.',
    headline: 'Rooted in Soil, Told in Eight Courses.',
    subheadline: 'A calm dining room sourcing 95% of its pantry within 60 miles of our conservatory.',
    ctaLabel: 'Book Harvest Table',
    palette: { bg: '#EFE8DC', surface: '#FAF6EE', text: '#232B24', muted: '#5C645B', primary: '#15803D', accent: '#B45309', border: '#DDD3C2' },
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Manrope', system-ui, sans-serif",
    heroImage: '/images/open-source/fine-dining/5.jpg',
    showcaseImage: '/images/open-source/fine-dining/2.jpg',
    cellarImage: '/images/open-source/fine-dining/2.jpg',
    stats: [
      { label: 'Partner Farms', value: '28' },
      { label: 'Ferment Jars', value: '140+' },
      { label: 'Zero-Proof Elixirs', value: '12' },
      { label: 'Green Star', value: '2026' },
    ],
    seatingAreas: ['Conservatory Glasshouse', 'Garden Terrace', 'Ceramics Chef Table'],
    sommelierNotes: 'Biodynamic skin-contact wines and house-fermented botanical kombuchas.',
    hours: 'Thu–Mon · 5:30 PM – 10:00 PM',
    address: '19 Conservatory Lane, Portland',
    liveEvents: ['140+ seasonal fermentation jars active in pantry', 'Conservatory Glasshouse: 1 late table open', 'Zero-Proof Botanical Flight refreshed for Winter'],
    cellarBottles: [
      { id: 'ab-c1', name: 'Gravner Ribolla Gialla Amphora', region: 'Friuli, Italy (Biodynamic)', vintage: '2015', glassPrice: 42, bottlePrice: 265, notes: 'Apricot skin, wild chamomile, terracotta minerality.' },
      { id: 'ab-c2', name: 'Domaine de la Tournelle Arbois Savagnin', region: 'Jura, France', vintage: '2021', glassPrice: 36, bottlePrice: 210, notes: 'Green walnut, preserved lemon, vibrant saline acidity.' },
      { id: 'ab-c3', name: 'Foraged Spruce Tip & Fig Leaf Shrub', region: 'Zero-Proof Cellar', vintage: '2026', glassPrice: 16, bottlePrice: 58, notes: 'Wild conifer brightness, green fig, lacto-fermented pear.' },
    ],
    reviews: [
      { name: 'Maya Lin', role: 'Food & Sustainability Writer', quote: 'Atelier Botanica’s coal-baked celeriac tasted richer than any classic French roast.', rating: 5 },
      { name: 'Oliver Grant', role: 'Garden Terrace Guest', quote: 'Dining inside a warm candlelit glasshouse while tasting house-fermented shrubs was pure magic.', rating: 5 },
      { name: 'Priya Iyer', role: 'Vegan Tasting Guest', quote: 'Every single course felt purposefully composed rather than an adaptation.', rating: 5 },
    ],
    courses: [
      { id: 'ab-1', name: 'Coal-Baked Celeriac & Hazelnut Miso', category: 'Botanical', price: 36, pairing: 'Fermented Fig Leaf Shrub', dietary: ['Vegan', 'GF'], description: 'Salt-crusted root glazed in 18-month roasted hazelnut miso.', image: '/images/open-source/fine-dining/2.jpg' },
      { id: 'ab-2', name: 'Wild Morel & Buckwheat Tartlet', category: 'Botanical', price: 34, pairing: '2021 Jura Savagnin', dietary: ['Veg'], description: 'Smoked cultured butter, spruce tips, preserved egg yolk.', image: '/images/open-source/fine-dining/3.jpg' },
      { id: 'ab-3', name: 'Dungeness Crab & Sea Lettuce Broth', category: 'Seafood', price: 46, pairing: '2020 Muscadet Sèvre et Maine', dietary: ['GF'], description: 'Warm dashi steeped with toasted kelp and Meyer lemon.', image: '/images/open-source/fine-dining/4.jpg' },
      { id: 'ab-4', name: 'Botanical Conservatory Tasting', category: 'Tasting', price: 155, pairing: 'Botanical Elixir Flight (+$75)', dietary: ['Vegan Ready'], description: 'Eight seasonal plates paired with house-fermented infusions.', image: '/images/open-source/fine-dining/5.jpg' },
    ],
  },
  'fine-dining-visual': {
    id: 'fine-dining-visual',
    layoutId: 'visual',
    brandName: 'Nocturne Tasting Room',
    badge: 'Late-Night Tasting & Velvet Cellar',
    tagline: 'Dramatic architectural plating, dry-aged game, and subterranean champagne salon.',
    headline: 'Where Midnight Architecture Meets Gastronomy.',
    subheadline: 'Ten immersive courses framed by obsidian stone, theatrical lighting, and vintage grower champagnes.',
    ctaLabel: 'Enter Tasting Room',
    palette: { bg: '#121016', surface: '#1B1824', text: '#EDE6F2', muted: '#A89FB8', primary: '#A855F7', accent: '#F472B6', border: '#2F2940' },
    fontHeading: "'Space Grotesk', system-ui, sans-serif",
    fontBody: "'DM Sans', system-ui, sans-serif",
    heroImage: '/images/open-source/fine-dining/2.jpg',
    showcaseImage: '/images/open-source/fine-dining/5.jpg',
    cellarImage: '/images/open-source/fine-dining/5.jpg',
    stats: [
      { label: 'Courses', value: '10' },
      { label: 'Champagnes', value: '240' },
      { label: 'Velvet Booths', value: '12' },
      { label: 'Last Seating', value: '10:30 PM' },
    ],
    seatingAreas: ['Obsidian Salon', 'Champagne Velvet Alcove', 'Chef Pass Studio'],
    sommelierNotes: 'Grower Blanc de Blancs, vintage Krug by the glass, and aged Barolo.',
    hours: 'Tue–Sun · 6:30 PM – 12:30 AM',
    address: '305 Velvet Row, Chicago',
    liveEvents: ['Midnight Velvet Salon: 3 champagne booths open', '10-Course Grand Menu last seating at 10:30 PM', 'Krug Grande Cuvée pouring by the glass'],
    cellarBottles: [
      { id: 'nr-c1', name: 'Jacques Selosse Initial Blanc de Blancs', region: 'Champagne, France', vintage: 'NV', glassPrice: 62, bottlePrice: 410, notes: 'Toasted brioche, candied ginger, saline chalk finish.' },
      { id: 'nr-c2', name: 'Giacomo Conterno Barolo Francia', region: 'Piedmont, Italy', vintage: '2016', glassPrice: 74, bottlePrice: 580, notes: 'Dried rose petal, truffle earth, blood orange.' },
      { id: 'nr-c3', name: 'Smoked Blackcurrant & Hibiscus Elixir', region: 'Zero-Proof Cellar', vintage: '2026', glassPrice: 20, bottlePrice: 76, notes: 'Tart cassis reduction, cacao nib, oak smoke.' },
    ],
    reviews: [
      { name: 'Zara Vance', role: 'Creative Director', quote: 'Nocturne’s obsidian dining room and late-night champagne pairings feel like theater.', rating: 5 },
      { name: 'Julian Mercer', role: 'Wine Collector', quote: 'Pouring Selosse and 2016 Barolo by the glass alongside 14-day Rohan duck is extraordinary.', rating: 5 },
      { name: 'Nadia Patel', role: '10:30 PM Seating', quote: 'Finally a Michelin-caliber tasting room built for late evenings after the opera.', rating: 5 },
    ],
    courses: [
      { id: 'nr-1', name: 'Black Garlic & Lobster Consommé', category: 'Seafood', price: 52, pairing: 'NV Jacques Selosse Initial', dietary: ['GF'], description: 'Poached Maine lobster tail under a gold-leaf tuile.', image: '/images/open-source/fine-dining/5.jpg' },
      { id: 'nr-2', name: 'Dry-Aged Rohan Duck & Hibiscus', category: 'Hearth', price: 64, pairing: '2016 Gevrey-Chambertin', dietary: ['GF'], description: '14-day crown roast with fermented cherry jus.', image: '/images/open-source/fine-dining/2.jpg' },
      { id: 'nr-3', name: 'Smoked Valrhona & Black Sesame Sphere', category: 'Dessert', price: 28, pairing: '20-Year Tawny Port', dietary: ['Veg'], description: 'Warm salted caramel pour melting dark chocolate dome.', image: '/images/open-source/fine-dining/5.jpg' },
      { id: 'nr-4', name: 'Nocturne 10-Course Grand Menu', category: 'Tasting', price: 235, pairing: 'Grand Cru Champagne (+$150)', dietary: ['Signature'], description: 'Full evening sensory progression with cellar tour.', image: '/images/open-source/fine-dining/6.jpg' },
    ],
  },
  'fine-dining-app-style': {
    id: 'fine-dining-app-style',
    layoutId: 'app-style',
    brandName: 'Saffron & Hearth Bistro',
    badge: 'Modern Spice & Wood-Fired Tasting',
    tagline: 'Playful contemporary coastal & spice tasting plates with instant mobile slot booking.',
    headline: 'Bold Heirloom Spice, Fired to Order.',
    subheadline: 'Tap into open tonight tables, customize dietary preferences, and pre-select your tasting flight.',
    ctaLabel: 'Tap to Reserve',
    palette: { bg: '#FFF7ED', surface: '#FFFFFF', text: '#1E1B4B', muted: '#64748B', primary: '#EA580C', accent: '#F59E0B', border: '#FED7AA' },
    fontHeading: "'Outfit', system-ui, sans-serif",
    fontBody: "'Manrope', system-ui, sans-serif",
    heroImage: '/images/open-source/fine-dining/3.jpg',
    showcaseImage: '/images/open-source/fine-dining/6.jpg',
    cellarImage: '/images/open-source/fine-dining/4.jpg',
    stats: [
      { label: 'Small Plates', value: '24' },
      { label: 'Wood Oven', value: '850°F' },
      { label: 'Instant Slots', value: 'Live' },
      { label: 'Local Rating', value: '4.9 ★' },
    ],
    seatingAreas: ['Hearth Bar', 'Courtyard Patio', 'Chef Tasting Booth'],
    sommelierNotes: 'Aromatic Rieslings, natural rosé pét-nats, and saffron-cardamom botanical tonics.',
    hours: 'Daily · 12:00 PM – 11:00 PM',
    address: '74 Artisan Plaza, Austin',
    liveEvents: ['850°F Oak Hearth fired up for dinner service', '3 Courtyard Patio tables open for tonight', 'New Saffron Citrus Zero-Proof Spritz on tap'],
    cellarBottles: [
      { id: 'sh-c1', name: 'Joh. Jos. Prüm Wehlener Sonnenuhr Kabinett', region: 'Mosel, Germany', vintage: '2021', glassPrice: 28, bottlePrice: 145, notes: 'White peach, slate minerality—magic with Kashmiri spice.' },
      { id: 'sh-c2', name: 'Meinklang Foam Vulkan Pet-Nat Rosé', region: 'Burgenland, Austria', vintage: '2024', glassPrice: 22, bottlePrice: 98, notes: 'Wild strawberry, vibrant fizz, crisp coastal finish.' },
      { id: 'sh-c3', name: 'Saffron, Cardamom & Blood Orange Tonic', region: 'Zero-Proof Cellar', vintage: '2026', glassPrice: 14, bottlePrice: 48, notes: 'Steeped Kashmir saffron, crushed green cardamom, sparkling citrus.' },
    ],
    reviews: [
      { name: 'Rohan Sharma', role: 'Bistro Guest', quote: 'Tap-to-reserve got us onto the Courtyard Patio in 20 seconds—the lamb chops are incredible.', rating: 5 },
      { name: 'Hannah Brooks', role: 'Austin Foodie', quote: 'Mosel Riesling next to charred octopus and smoked paprika was a revelation.', rating: 5 },
      { name: 'Diego Alvarez', role: 'Group Dinner', quote: 'The 6-plate sharing feast let our table try every hearth dish effortlessly.', rating: 5 },
    ],
    courses: [
      { id: 'sh-1', name: 'Charred Octopus & Smoked Paprika', category: 'Seafood', price: 34, pairing: 'Albariño Rías Baixas', dietary: ['GF'], description: 'Crispy fingerling potatoes, saffron aioli, Meyer lemon.', image: '/images/open-source/fine-dining/6.jpg' },
      { id: 'sh-2', name: 'Kashmiri Chili Lamb Chop', category: 'Hearth', price: 46, pairing: 'Syrah Santa Barbara', dietary: ['GF'], description: 'Mint labneh, pomegranate molasses, blistered flatbread.', image: '/images/open-source/fine-dining/3.jpg' },
      { id: 'sh-3', name: 'Heirloom Burrata & Fig Leaf Oil', category: 'Botanical', price: 24, pairing: 'Saffron Citrus Spritz (0%)', dietary: ['Veg'], description: 'Wood-roasted figs, pistachio dukkah, sourdough crisps.', image: '/images/open-source/fine-dining/4.jpg' },
      { id: 'sh-4', name: 'Hearth 6-Plate Sharing Feast', category: 'Tasting', price: 130, pairing: 'Pet-Nat Wine Flight (+$65)', dietary: ['Group Favorite'], description: 'Six chef-curated plates with warm hearth bread.', image: '/images/open-source/fine-dining/3.jpg' },
    ],
  },
};
