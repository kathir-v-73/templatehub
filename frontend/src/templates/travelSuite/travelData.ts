import { BaseLayoutId } from '../../types/template';

export type TravelDomainId = 'tour-agency' | 'hotel' | 'resort' | 'flight-booking' | 'adventure-trips';

export interface TravelCatalogItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price: number;
  priceUnit: string;
  meta: string;
  highlights: string[];
  image: string;
}

export interface TravelTemplateConfig {
  id: string;
  domainId: TravelDomainId;
  layoutId: BaseLayoutId;
  brandName: string;
  badge: string;
  tagline: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  palette: { bg: string; surface: string; text: string; muted: string; primary: string; accent: string; border: string };
  fontHeading: string;
  fontBody: string;
  heroImage: string;
  showcaseImage: string;
  stats: { label: string; value: string }[];
  toolTitle: string;
  toolSubtitle: string;
  itinerarySteps: { dayOrLeg: string; title: string; detail: string }[];
  items: TravelCatalogItem[];
  reviews: { name: string; role: string; quote: string; rating: number }[];
  liveEvents: string[];
}

const LAYOUT_STYLES: Record<BaseLayoutId, { bg: string; surface: string; text: string; muted: string; border: string; fontH: string; fontB: string }> = {
  corporate: { bg: '#F8FAFC', surface: '#FFFFFF', text: '#0F172A', muted: '#64748B', border: '#E2E8F0', fontH: "'Plus Jakarta Sans', system-ui, sans-serif", fontB: "'Inter', system-ui, sans-serif" },
  dashboard: { bg: '#0B0F19', surface: '#131A2A', text: '#F1F5F9', muted: '#94A3B8', border: '#243047', fontH: "'Space Grotesk', system-ui, sans-serif", fontB: "'Inter', system-ui, sans-serif" },
  editorial: { bg: '#F6F2EA', surface: '#FFFDF9', text: '#1C1917', muted: '#78716C', border: '#E5DDD0', fontH: "'Playfair Display', Georgia, serif", fontB: "'Manrope', system-ui, sans-serif" },
  visual: { bg: '#100E1B', surface: '#1A162B', text: '#F5F3FF', muted: '#A59EC2', border: '#312A4C', fontH: "'Space Grotesk', system-ui, sans-serif", fontB: "'DM Sans', system-ui, sans-serif" },
  'app-style': { bg: '#F0F9FF', surface: '#FFFFFF', text: '#0C4A6E', muted: '#475569', border: '#BAE6FD', fontH: "'Outfit', system-ui, sans-serif", fontB: "'Manrope', system-ui, sans-serif" },
};

interface VariantDetail {
  brandName: string;
  badge: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  toolTitle: string;
  toolSubtitle: string;
  stats: { label: string; value: string }[];
  itinerarySteps: { dayOrLeg: string; title: string; detail: string }[];
  items: Omit<TravelCatalogItem, 'image'>[];
  reviews: { name: string; role: string; quote: string; rating: number }[];
  liveEvents: string[];
}

const BRANDS: Record<TravelDomainId, {
  primary: string;
  accent: string;
  variants: Record<BaseLayoutId, VariantDetail>;
}> = {
  'tour-agency': {
    primary: '#0284C7',
    accent: '#F59E0B',
    variants: {
      corporate: {
        brandName: 'WanderCraft Expeditions',
        badge: '100% TAILOR-MADE SMALL GROUPS',
        headline: 'Travel Deeper, Never Like a Tourist.',
        subheadline: 'Handcrafted cultural routes across Japan, Italy, Peru, and Iceland with private transfers.',
        ctaLabel: 'Plan My Trip',
        toolTitle: 'Enterprise & Family Group Route Estimator',
        toolSubtitle: 'Configure group headcount, private transfers, and boutique rail upgrades.',
        stats: [{ label: 'Destinations', value: '64' }, { label: 'Max Group', value: '12' }, { label: 'Concierge', value: '24/7' }, { label: 'Repeat Guests', value: '74%' }],
        itinerarySteps: [
          { dayOrLeg: 'Days 1–2', title: 'Arrival & Heritage Quarter Walk', detail: 'Private chauffeur transfer, tea house welcome, and sunset architecture walk.' },
          { dayOrLeg: 'Days 3–5', title: 'Artisan Villages & Scenic Rail', detail: 'First-class scenic rail transit, farm-to-table tasting, and local craft atelier.' },
          { dayOrLeg: 'Days 6–7', title: 'Highland Retreat & Departure', detail: 'Morning thermal soak and flexible airport drop.' },
        ],
        items: [
          { id: 'ta-c1', title: 'Kyoto & Japanese Alps 7-Day', subtitle: 'Small Group · Ryokan & Shinkansen', category: 'Asia', price: 2890, priceUnit: '/ guest', meta: 'Max 10 Guests', highlights: ['Bullet Train Pass', 'Private Tea Ceremony', 'Kaiseki Dinners'] },
          { id: 'ta-c2', title: 'Amalfi & Sicily Coastal Route', subtitle: 'Boutique Villas & Private Boat', category: 'Europe', price: 3250, priceUnit: '/ guest', meta: 'Max 12 Guests', highlights: ['Vineyard Tasting', 'Capri Charter', 'Cliffside Suites'] },
          { id: 'ta-c3', title: 'Patagonia Lakes & Glaciers', subtitle: 'Eco-Lodges & Guided Day Hikes', category: 'Americas', price: 3490, priceUnit: '/ guest', meta: 'Max 8 Guests', highlights: ['Perito Moreno Boat', 'All Transfers', 'Local Naturalists'] },
          { id: 'ta-c4', title: 'Nordic Fjords & Midnight Sun', subtitle: 'Oslo to Lofoten Cultural Trail', category: 'Europe', price: 3680, priceUnit: '/ guest', meta: 'Max 10 Guests', highlights: ['Fjord Ferry', 'Sauna Lodges', 'Expert Historian'] },
        ],
        reviews: [
          { name: 'Nadia Al-Mansoor', role: 'Kyoto Route Guest', quote: 'Every Shinkansen seat and ryokan check-in happened seamlessly without pulling out a ticket.', rating: 5 },
          { name: 'Daniel K. Morales', role: 'Amalfi Group Lead', quote: 'Upfront pricing covered private boats and museum passes with zero surprise surcharges.', rating: 5 },
          { name: 'Sora Takahashi', role: 'Patagonia Traveler', quote: 'Our 8-person itinerary stayed synchronized across lodges, guides, and transfers.', rating: 5 },
        ],
        liveEvents: ['Kyoto Autumn Departure: 3 seats remaining', 'Amalfi Private Charter confirmed for May 14', '24/7 Concierge Desk active · 45s response'],
      },
      dashboard: {
        brandName: 'Atlas Route OS',
        badge: 'LIVE DEPARTURE SEAT MATRIX',
        headline: 'Real-Time Departures & Route Logistics.',
        subheadline: 'Monitor live group seat inventory, rail allocations, and guide availability in one console.',
        ctaLabel: 'Check Departures',
        toolTitle: 'Live Seat Allocation & Corporate Travel Desk',
        toolSubtitle: 'Lock multi-seat group blocks and inspect live departure seat telemetry.',
        stats: [{ label: 'Live Departures', value: '38' }, { label: 'Seat Fill', value: '86%' }, { label: 'Guide SLA', value: '99.4%' }, { label: 'Rail Sync', value: 'Active' }],
        itinerarySteps: [
          { dayOrLeg: 'T-14 Days', title: 'Manifest & E-Visa Telemetry Sync', detail: 'Automated passport verification and rail PNR generation for all travelers.' },
          { dayOrLeg: 'On Route', title: 'Live Transfer & Guide GPS Beacon', detail: 'Real-time driver handoff status and bilingual guide dispatch.' },
          { dayOrLeg: 'Post-Trip', title: 'Consolidated GST / VAT Expense Export', detail: 'One-click corporate travel accounting summary.' },
        ],
        items: [
          { id: 'ta-d1', title: 'Zurich → Zermatt Glacier Express', subtitle: 'Live Departure · 4 Seats Left', category: 'Rail Ops', price: 2140, priceUnit: '/ seat', meta: 'Departs Fri 08:15', highlights: ['First-Class Dome', 'Luggage Couriers', 'Instant PNR'] },
          { id: 'ta-d2', title: 'Seoul → Busan KTX Tech & Culture', subtitle: 'Corporate & Founder Delegation', category: 'Asia Ops', price: 2490, priceUnit: '/ seat', meta: '6 Seats Left', highlights: ['KTX Express', 'Private Boardroom', 'Translator'] },
          { id: 'ta-d3', title: 'Lisbon → Porto Atlantic Loop', subtitle: 'Fast-Track Private Van Route', category: 'Europe Ops', price: 1850, priceUnit: '/ seat', meta: 'Open Inventory', highlights: ['Douro Cruise', 'Boutique Check-In', 'Live Dispatch'] },
          { id: 'ta-d4', title: 'Vancouver → Banff Rockies Rail', subtitle: 'GoldLeaf Panoramic Coaches', category: 'North America', price: 3120, priceUnit: '/ seat', meta: '2 Seats Left', highlights: ['Glass Roof', 'Heli-Transfer Opt', '24/7 Ops Desk'] },
        ],
        reviews: [
          { name: 'Vikram Sethi', role: 'Ops Coordinator', quote: 'Watching live remaining seats across 4 rail legs saved our team hours of back-and-forth.', rating: 5 },
          { name: 'Hannah Lindqvist', role: 'Executive Assistant', quote: 'Consolidated invoices and automated boarding passes made group billing effortless.', rating: 5 },
          { name: 'Marcus Chen', role: 'Founder Cohort', quote: 'Zero missed connections across Seoul and Busan with live driver handoff.', rating: 5 },
        ],
        liveEvents: ['Zermatt Glacier Express: 2 seats locked 4m ago', 'KTX Seoul-Busan guide dispatched', 'Europe Rail API synced · 0 delays'],
      },
      editorial: {
        brandName: 'Vagabond Journal Tours',
        badge: 'SLOW CULTURAL TRAVEL · ISSUE NO. 18',
        headline: 'Stories Unfold When You Slow Down.',
        subheadline: 'Unhurried architectural walks, neighborhood kitchens, and heritage stays curated by writers.',
        ctaLabel: 'Read Itineraries',
        toolTitle: 'Bespoke Slow-Travel Essay & Stay Planner',
        toolSubtitle: 'Choose pace, culinary studio visits, and independent heritage guesthouses.',
        stats: [{ label: 'Curated Essays', value: '42' }, { label: 'Avg Stay', value: '9 Nights' }, { label: 'Local Hosts', value: '110+' }, { label: 'Max Pace', value: '1 City/4d' }],
        itinerarySteps: [
          { dayOrLeg: 'Morning', title: 'Quiet Market Walk With Local Baker', detail: 'No megaphones or rushed checklists—explore neighborhood alleys before crowds arrive.' },
          { dayOrLeg: 'Afternoon', title: 'Ceramics, Architecture & Studio Visits', detail: 'Private tea inside third-generation artisan workshops.' },
          { dayOrLeg: 'Dusk', title: 'Long-Table Regional Wine & Harvest Supper', detail: 'Dine alongside winemakers and local historians.' },
        ],
        items: [
          { id: 'ta-e1', title: 'Oaxaca Mezcal, Looms & Clay', subtitle: '8 Days · Artisanal Villages & Courtyards', category: 'Culture', price: 2650, priceUnit: '/ guest', meta: 'Max 8 Readers', highlights: ['Teotitlan Looms', 'Market Cooking', 'Adobe Courtyard'] },
          { id: 'ta-e2', title: 'Umbria Abbeys & Olive Harvest', subtitle: '7 Days · Stone Hilltop Monasteries', category: 'Slow Italy', price: 2980, priceUnit: '/ guest', meta: 'Fall Harvest', highlights: ['Olive Press Visit', 'Truffle Foraging', 'Library Stay'] },
          { id: 'ta-e3', title: 'Fez & Atlas Kasbah Notebook', subtitle: '6 Days · Medina Craft & Cedar Trails', category: 'Morocco', price: 2390, priceUnit: '/ guest', meta: 'Private Riad', highlights: ['Zellij Tile Master', 'Atlas Picnic', 'Hammam Ritual'] },
          { id: 'ta-e4', title: 'Copenhagen Design & Coastal Craft', subtitle: '5 Days · Timber Architecture & Bakeries', category: 'Nordic', price: 2740, priceUnit: '/ guest', meta: 'Architecture Lead', highlights: ['Studio Tours', 'Cardamom Bun Walk', 'Canal Boat'] },
        ],
        reviews: [
          { name: 'Clara Beaumont', role: 'Architecture Editor', quote: 'Visiting private Oaxaca weavers without a tour bus felt like stepping into a living magazine.', rating: 5 },
          { name: 'Julian Vance', role: 'Documentary Photographer', quote: 'Three nights in a single Umbrian valley allowed us to truly know the people and light.', rating: 5 },
          { name: 'Ananya Sen', role: 'Culinary Writer', quote: 'Every meal had a story and a personal introduction to the farmer or baker.', rating: 5 },
        ],
        liveEvents: ['Oaxaca Fall Harvest Dispatch published', 'Umbria Stone Abbeys: 2 suites remaining', 'Fez Medina Riad private buyout available'],
      },
      visual: {
        brandName: 'Horizon Wild Journeys',
        badge: 'SIGNATURE 2026 PHOTO EXPEDITIONS',
        headline: 'Iconic Horizons, Effortless Logistics.',
        subheadline: 'Cinema-scale photography routes led by local storytellers and boutique wilderness hosts.',
        ctaLabel: 'Explore Routes',
        toolTitle: 'Golden-Hour Expedition & Lens Planner',
        toolSubtitle: 'Configure helicopter scenic drops, private 4x4 vehicles, and dawn access permits.',
        stats: [{ label: 'Scenic Routes', value: '28' }, { label: '4x4 Fleet', value: 'Private' }, { label: 'Dawn Access', value: 'Permitted' }, { label: 'Pro Guides', value: '18' }],
        itinerarySteps: [
          { dayOrLeg: 'Pre-Dawn', title: 'Golden-Hour Ridge & Reflection Access', detail: 'Early-entry park permits timed strictly for first light.' },
          { dayOrLeg: 'Midday', title: 'Scenic Helicopter or Fjord Vessel', detail: 'Aerial and water perspectives away from highway lookouts.' },
          { dayOrLeg: 'Night', title: 'Dark-Sky Astrophotography Camp', detail: 'Heated glass-dome cabins beneath zero-light-pollution skies.' },
        ],
        items: [
          { id: 'ta-v1', title: 'Lofoten Aurora & Fjord Mirror', subtitle: '6 Days · Arctic Sea Cabins', category: 'Arctic', price: 3790, priceUnit: '/ guest', meta: 'Northern Lights', highlights: ['Rorbuer Cabins', 'Zodiac Fjord Tour', 'Astro Guide'] },
          { id: 'ta-v2', title: 'Namibia Red Dunes & Skeleton Coast', subtitle: '8 Days · Fly-In Desert Lodges', category: 'Africa', price: 4650, priceUnit: '/ guest', meta: 'Cessna Transfers', highlights: ['Sossusvlei Dawn', '4x4 Dunes', 'Star Beds'] },
          { id: 'ta-v3', title: 'Atacama Salt Flats & Altiplano', subtitle: '6 Days · High-Desert Observatories', category: 'South America', price: 3290, priceUnit: '/ guest', meta: 'Dark Sky Reserve', highlights: ['Geyser Dawn', 'Laguna Miscanti', 'Thermal Pools'] },
          { id: 'ta-v4', title: 'Faroe Islands Cliff & Sea Trail', subtitle: '5 Days · Dramatic Atlantic Ridges', category: 'North Atlantic', price: 2940, priceUnit: '/ guest', meta: 'Heli Hopper', highlights: ['Kalsoy Lighthouse', 'Sea Stacks', 'Local Chefs'] },
        ],
        reviews: [
          { name: 'Liam O’Connor', role: 'Landscape Photographer', quote: 'Our Namibia bush-plane timing put us over the dunes right at golden hour.', rating: 5 },
          { name: 'Mei-Ling Zhou', role: 'Visual Producer', quote: 'Private Zodiacs in Lofoten gave us angles nobody on the main road ever sees.', rating: 5 },
          { name: 'Tariq Al-Sayed', role: 'Explorer', quote: 'Every lodge combined remote wilderness views with genuinely warm hospitality.', rating: 5 },
        ],
        liveEvents: ['Lofoten Aurora KP-5 forecast alert active', 'Namibia Fly-In Safari: 1 Cessna seat open', 'Atacama Clear-Sky Observatory night confirmed'],
      },
      'app-style': {
        brandName: 'NomadPass Pocket Tours',
        badge: 'MOBILE COMPANION · OFFLINE MAPS & QR',
        headline: 'Your Entire Guided Trip in One Tap.',
        subheadline: 'Day-by-day pocket passes, instant audio walks, and 1-tap WhatsApp concierge on the move.',
        ctaLabel: 'Build Pocket Trip',
        toolTitle: '1-Tap Weekend & City Pass Builder',
        toolSubtitle: 'Bundle airport express, skip-the-line museums, and food walks into one mobile QR pass.',
        stats: [{ label: 'City Passes', value: '45' }, { label: 'Offline Ready', value: '100%' }, { label: 'Instant QR', value: '< 5s' }, { label: 'App Rating', value: '4.9 ★' }],
        itinerarySteps: [
          { dayOrLeg: 'Tap 1', title: 'Activate Your City Pass at Arrival Gate', detail: 'Instant airport express rail QR unlocks the moment you land.' },
          { dayOrLeg: 'Tap 2', title: 'Skip-the-Line Entry & Audio Neighborhoods', detail: 'GPS-triggered local stories in your earbuds as you stroll.' },
          { dayOrLeg: 'Tap 3', title: '1-Tap Evening Food & Rooftop Table', detail: 'Reserve local chef counters with zero booking fees.' },
        ],
        items: [
          { id: 'ta-a1', title: 'Tokyo 72h Metro + Shibuya Pass', subtitle: 'Instant QR · Bullet & Subway Ready', category: 'City Pass', price: 149, priceUnit: '/ pass', meta: 'Offline Maps', highlights: ['Suica Digital', 'TeamLab Slot', 'Street Food Map'] },
          { id: 'ta-a2', title: 'Paris Museum & Seine Express', subtitle: '48h Timed Entry Bundle', category: 'City Pass', price: 175, priceUnit: '/ pass', meta: 'Skip-the-Line', highlights: ['Louvre Priority', 'Orsay Entry', 'Sunset Cruise'] },
          { id: 'ta-a3', title: 'Barcelona Gaudi & Tapas Walk', subtitle: 'Weekend Pocket Bundle', category: 'Weekend', price: 135, priceUnit: '/ pass', meta: 'Audio Guide', highlights: ['Sagrada Entry', 'Park Güell', '3 Tapas Stops'] },
          { id: 'ta-a4', title: 'Singapore Gardens & Night Safari', subtitle: 'Family 3-Day Mobile Wallet', category: 'Family', price: 190, priceUnit: '/ pass', meta: '1-Tap Entry', highlights: ['Cloud Forest', 'Tram Priority', 'Hawker Credit'] },
        ],
        reviews: [
          { name: 'Priya Nair', role: 'Solo Traveler', quote: 'Having my Tokyo subway QR and museum timed slots in one offline screen was a lifesaver.', rating: 5 },
          { name: 'Samir Patel', role: 'Weekend Flyer', quote: 'Saved €45 on Paris entries and walked straight past a 90-minute queue.', rating: 5 },
          { name: 'Chloe Martin', role: 'Family Trip', quote: 'Four family passes scanned cleanly at Singapore Gardens in ten seconds.', rating: 5 },
        ],
        liveEvents: ['Tokyo 72h Pass: 120 downloaded today', 'Paris Louvre 10:00 AM slot open now', 'Instant offline map pack v4.2 synced'],
      },
    },
  },
  hotel: {
    primary: '#B45309',
    accent: '#D97706',
    variants: {
      corporate: {
        brandName: 'The Mercer Urban Hotel',
        badge: 'BEST DIRECT RATE GUARANTEED',
        headline: 'A Quiet Sanctuary in the Heart of the City.',
        subheadline: 'Soundproofed suites, rooftop conservatory dining, and guaranteed 2 PM late checkout.',
        ctaLabel: 'Book Your Stay',
        toolTitle: 'Direct Suite Rate & Check-In Calculator',
        toolSubtitle: 'Select nights, room category, and direct-booking perks (free breakfast & 2 PM late checkout).',
        stats: [{ label: 'Guest Rating', value: '4.9 ★' }, { label: 'Late Checkout', value: '2:00 PM' }, { label: 'Suites', value: '112' }, { label: 'Walk Score', value: '98' }],
        itinerarySteps: [
          { dayOrLeg: 'Check-In 2 PM', title: 'Express Digital Key & Welcome Espresso', detail: 'Skip the front desk queue and head straight to your soundproofed suite.' },
          { dayOrLeg: 'Evening', title: 'Rooftop Conservatory & Cedar Sauna', detail: 'Complimentary aperitivo hour and 24/7 private wellness suite access.' },
          { dayOrLeg: 'Next Day 2 PM', title: 'Artisanal Breakfast & Late Checkout', detail: 'Enjoy unhurried morning dining before guaranteed 2:00 PM departure.' },
        ],
        items: [
          { id: 'ht-c1', title: 'Atelier King Room', subtitle: '340 sq ft · Courtyard View', category: 'Room', price: 265, priceUnit: '/ night', meta: 'Free Breakfast', highlights: ['Belgian Linen', 'Rain Shower', 'Marshall Audio'] },
          { id: 'ht-c2', title: 'Corner Terrace Suite', subtitle: '580 sq ft · Private Balcony', category: 'Suite', price: 420, priceUnit: '/ night', meta: 'Mini-Bar Included', highlights: ['Soaking Tub', 'Lounge Salon', '2 PM Checkout'] },
          { id: 'ht-c3', title: 'Skyline Loft Penthouse', subtitle: '1,100 sq ft · Panoramic Terrace', category: 'Penthouse', price: 890, priceUnit: '/ night', meta: 'VIP Chauffeur', highlights: ['Private Fireplace', 'Dining for 6', 'Butler Service'] },
          { id: 'ht-c4', title: 'Executive Studio Residence', subtitle: '460 sq ft · Ergonomic Workspace', category: 'Suite', price: 340, priceUnit: '/ night', meta: '1 Gbps Fiber', highlights: ['Standing Desk', 'Espresso Bar', 'Pressing Credit'] },
        ],
        reviews: [
          { name: 'Sophia Alvarez', role: 'Architectural Guest', quote: 'Dead-quiet acoustic glazing above SoHo plus 2 PM checkout made our 3-day trip feel twice as long.', rating: 5 },
          { name: 'David Chen', role: 'Executive Stay', quote: 'Direct booking included breakfast and complimentary garment pressing with zero hidden resort fees.', rating: 5 },
          { name: 'Amira Hassan', role: 'Weekend Escape', quote: 'The rooftop conservatory espresso and cedar sauna felt like a private members club.', rating: 5 },
        ],
        liveEvents: ['3 Corner Terrace Suites open for tonight', 'Rooftop Conservatory aperitivo starts 5:30 PM', 'Direct Perks: Free Breakfast + 2 PM Checkout active'],
      },
      dashboard: {
        brandName: 'ConciergeGrid Suites',
        badge: 'LIVE ROOM INVENTORY & CORPORATE RATES',
        headline: 'Instant Suite Inventory & Corporate Rates.',
        subheadline: 'Live room allocation, conference floor booking, and instant digital GST/VAT invoice billing.',
        ctaLabel: 'Reserve Suite',
        toolTitle: 'Corporate Block & Conference Floor Estimator',
        toolSubtitle: 'Allocate multi-room executive blocks with live floor occupancy and fiber-SLA tiers.',
        stats: [{ label: 'Live Keys Open', value: '24 / 140' }, { label: 'Check-In Time', value: '45 sec' }, { label: 'Fiber SLA', value: '2 Gbps' }, { label: 'Boardrooms', value: '8 Open' }],
        itinerarySteps: [
          { dayOrLeg: 'Pre-Arrival', title: 'Auto-Assigned Quiet Wing & Digital Key', detail: 'Mobile NFC room key dispatched 4 hours before flight arrival.' },
          { dayOrLeg: 'Workday', title: 'Dedicated Acoustic Pod & Espresso Bar', detail: 'Complimentary 2-hour glass boardroom credit on executive floor.' },
          { dayOrLeg: 'Checkout', title: 'Instant Expense-Ready PDF Folio', detail: 'Zero front-desk wait; itemized invoice emailed automatically.' },
        ],
        items: [
          { id: 'ht-d1', title: 'WorkPod Smart King', subtitle: 'Floor 14 · Dual 4K Monitor Dock', category: 'Business', price: 235, priceUnit: '/ night', meta: '2 Gbps Dedicated', highlights: ['Herman Miller Chair', '4K USB-C Dock', 'Express Laundry'] },
          { id: 'ht-d2', title: 'Boardroom Floor Suite', subtitle: 'Floor 18 · Private Meeting Alcove', category: 'Executive', price: 395, priceUnit: '/ night', meta: 'Lounge Access', highlights: ['6-Seat Alcove', 'Acoustic Glass', 'Airport Sedan'] },
          { id: 'ht-d3', title: '10-Room Team Offsite Block', subtitle: 'Adjoining Floor + Private Salon', category: 'Group Block', price: 2150, priceUnit: '/ night', meta: '18% Corp Discount', highlights: ['Dedicated Host', 'AV Ready Room', 'Unified Folio'] },
          { id: 'ht-d4', title: 'Day-Use Transit Suite (8h)', subtitle: '09:00 AM – 05:00 PM Flex Block', category: 'Day Pass', price: 145, priceUnit: '/ 8 hrs', meta: 'Instant Confirm', highlights: ['Shower + Nap', 'Gym & Sauna', 'High-Speed Wi-Fi'] },
        ],
        reviews: [
          { name: 'Rohan Kulkarni', role: 'VP Engineering', quote: 'Dual-monitor USB-C dock inside the WorkPod saved me from lugging gear for our 4-day summit.', rating: 5 },
          { name: 'Claire Jenkins', role: 'Travel Manager', quote: 'Booking 10 adjoining rooms with unified corporate billing took under four minutes.', rating: 5 },
          { name: 'Kenji Watanabe', role: 'Transit Flyer', quote: 'The 8-hour Day-Use Transit Suite between red-eye flights is genius.', rating: 5 },
        ],
        liveEvents: ['Floor 14 WorkPod: 6 keys available tonight', 'Boardroom B booked 2–4 PM · 7 rooms open', 'Instant Corporate GST invoice sync active'],
      },
      editorial: {
        brandName: 'Maison Aurelia Boutique',
        badge: 'HERITAGE TOWNHOUSE · 48 KEYS',
        headline: 'Warm Limestone, Linen & Morning Light.',
        subheadline: 'Restored 19th-century townhouse architecture tailored for unhurried artistic stays.',
        ctaLabel: 'Explore Rooms',
        toolTitle: 'Atelier Stay & Salon Dining Composer',
        toolSubtitle: 'Pair garden-terrace suites with candlelit courtyard dinners and museum passes.',
        stats: [{ label: 'Heritage Keys', value: '48' }, { label: 'Built Year', value: '1892' }, { label: 'Library Books', value: '3,400' }, { label: 'Courtyard', value: 'Private' }],
        itinerarySteps: [
          { dayOrLeg: 'Morning', title: 'Warm Brioche & Garden Conservatory Coffee', detail: 'Served on hand-thrown stoneware beside olive trees.' },
          { dayOrLeg: 'Afternoon', title: 'Private Reading Salon & Vinyl Listening', detail: 'Browse 3,400 curated art monographs with herbal aperitifs.' },
          { dayOrLeg: 'Evening', title: 'Candlelit Limestone Terrace Supper', detail: 'Seasonal small-plate menu paired with natural cellar wines.' },
        ],
        items: [
          { id: 'ht-e1', title: 'Garden Atelier Chambre', subtitle: 'French Doors to Olive Courtyard', category: 'Garden', price: 310, priceUnit: '/ night', meta: 'Clawfoot Tub', highlights: ['Original Parquet', 'Aesop Bath', 'Morning Pastries'] },
          { id: 'ht-e2', title: 'Mansard Artist Loft', subtitle: 'Top Floor · Skylights & Easel Desk', category: 'Loft', price: 445, priceUnit: '/ night', meta: 'Vinyl Turntable', highlights: ['Skylight Ceiling', 'Curated Records', 'Herbal Bar'] },
          { id: 'ht-e3', title: 'Library Salon Suite', subtitle: '720 sq ft · Private Book Alcove', category: 'Suite', price: 590, priceUnit: '/ night', meta: 'Fireplace', highlights: ['Marble Hearth', 'Private Balcony', 'Salon Tasting'] },
          { id: 'ht-e4', title: 'Townhouse Writer Residency', subtitle: '4-Night Quiet Creative Stay', category: 'Residency', price: 1120, priceUnit: '/ stay', meta: 'Includes Dinners', highlights: ['Quiet Wing', 'Daily Tea Service', 'Museum Pass'] },
        ],
        reviews: [
          { name: 'Elena Rostova', role: 'Novelist', quote: 'Waking up under the Mansard skylights with French press coffee felt timeless.', rating: 5 },
          { name: 'Olivier Marchand', role: 'Art Curator', quote: 'No fluorescent lobbies—just limestone staircases, warm linen, and quiet hospitality.', rating: 5 },
          { name: 'Meera Nair', role: 'Design Director', quote: 'The Library Salon Suite had more character than any five-star chain.', rating: 5 },
        ],
        liveEvents: ['Mansard Artist Loft open for weekend stay', 'Friday Vinyl Listening Salon at 8 PM', 'Garden Courtyard Dinner Menu updated for Winter'],
      },
      visual: {
        brandName: 'Noir Skyline Hotel',
        badge: 'ROOFTOP & THERMAL WELLNESS SANCTUARY',
        headline: 'Floor-to-Ceiling Skyline Nights.',
        subheadline: 'Dramatic glass skyline suites, subterranean thermal pool, and midnight vinyl lounge.',
        ctaLabel: 'View Penthouses',
        toolTitle: 'Skyline View & Subterranean Spa Builder',
        toolSubtitle: 'Select floor elevation, rooftop infinity pool cabana, and private thermal ritual.',
        stats: [{ label: 'Top Floor', value: '46th' }, { label: 'Sky Pool', value: 'Heated' }, { label: 'Thermal Spa', value: 'Midnight' }, { label: 'Glass Facade', value: '360°' }],
        itinerarySteps: [
          { dayOrLeg: 'Sunset', title: '46th-Floor Glass Pool & Skyline Bar', detail: 'Private heated infinity lane overlooking city lights.' },
          { dayOrLeg: 'Night', title: 'Subterranean Candlelit Cold Plunge & Steam', detail: 'Open exclusively to hotel guests until midnight.' },
          { dayOrLeg: 'Morning', title: 'Automated Blackout Curtains & Rain Shower', detail: 'Wake up to panoramic skyline views from bed.' },
        ],
        items: [
          { id: 'ht-v1', title: 'High-Floor Glass Corner', subtitle: 'Floors 32–40 · 270° City Glow', category: 'Skyline', price: 390, priceUnit: '/ night', meta: 'Smart Lighting', highlights: ['270° Glass', 'Midnight Spa', 'Dyson Haircare'] },
          { id: 'ht-v2', title: 'Obsidian Terrace Suite', subtitle: 'Private Outdoor Firepit Deck', category: 'Terrace', price: 620, priceUnit: '/ night', meta: 'Firepit Lounge', highlights: ['Private Terrace', 'Japanese Tub', 'Cocktail Cart'] },
          { id: 'ht-v3', title: 'The 45th Sky Penthouse', subtitle: '1,650 sq ft · Private Pool Access', category: 'Penthouse', price: 1350, priceUnit: '/ night', meta: 'VIP Elevator', highlights: ['2 Bedrooms', 'Dining Salon', 'Private Sommelier'] },
          { id: 'ht-v4', title: 'Thermal Night & Stay Package', subtitle: '2 Nights + Private Spa Suite', category: 'Package', price: 880, priceUnit: '/ stay', meta: 'Couples Ritual', highlights: ['90m Massage', 'Champagne', '2 PM Checkout'] },
        ],
        reviews: [
          { name: 'Zara Vance', role: 'Creative Director', quote: 'Swimming on the 46th floor at 10 PM with snow falling over the skyline was unforgettable.', rating: 5 },
          { name: 'Andre Baptiste', role: 'Music Producer', quote: 'The Obsidian Terrace firepit and acoustic vinyl room are unmatched in the city.', rating: 5 },
          { name: 'Nina Patel', role: 'Architecture Fan', quote: 'Floor-to-ceiling low-iron glass gave completely unobstructed night views.', rating: 5 },
        ],
        liveEvents: ['46th-Floor Heated Sky Pool open until 11:30 PM', '2 Obsidian Terrace Suites open this Friday', 'Subterranean Thermal Spa slots available tonight'],
      },
      'app-style': {
        brandName: 'StayPulse Urban Rooms',
        badge: 'MOBILE KEY · 30-SEC CURB CHECK-IN',
        headline: 'Check In From the Curb in 30 Seconds.',
        subheadline: 'Pick your exact floor on your phone, customize pillows, and unlock your room door with NFC.',
        ctaLabel: 'Instant Check-In',
        toolTitle: '1-Tap Stay Customizer & Pillow Picker',
        toolSubtitle: 'Choose room temperature, arrival hour, and 24/7 digital room-service credits.',
        stats: [{ label: 'Check-In', value: '30 sec' }, { label: 'Room Service', value: '18 min' }, { label: 'Mobile Keys', value: 'NFC + QR' }, { label: 'Free Cancel', value: 'Until 6 PM' }],
        itinerarySteps: [
          { dayOrLeg: '10:00 AM', title: 'Pick Your Exact Floor & Corner in App', detail: 'Choose elevator proximity or quiet courtyard facing before landing.' },
          { dayOrLeg: 'Arrival', title: 'Tap Phone to Door Lock — Zero Queue', detail: 'Walk straight past the lobby to a pre-cooled room.' },
          { dayOrLeg: 'Stay', title: '1-Tap Late Checkout & Room-Service Chat', detail: 'Extend checkout or order midnight ramen in two taps.' },
        ],
        items: [
          { id: 'ht-a1', title: 'Smart Pod Compact Queen', subtitle: 'App-Controlled Lighting & Blinds', category: 'Compact', price: 159, priceUnit: '/ night', meta: 'Instant NFC Key', highlights: ['Blackout Shades', 'Apple TV 4K', 'Rain Shower'] },
          { id: 'ht-a2', title: 'Flex-Stay Studio King', subtitle: '24h Rolling Check-In Window', category: 'Flex', price: 215, priceUnit: '/ 24 hrs', meta: 'Check In Any Hour', highlights: ['24h Exact Clock', 'Espresso Machine', 'Free Gym'] },
          { id: 'ht-a3', title: 'Friends Bunk + Loft Suite', subtitle: 'Sleeps 4 · Dual Baths', category: 'Group', price: 295, priceUnit: '/ night', meta: 'Split-Pay Ready', highlights: ['4 Plush Beds', '2 Bathrooms', 'Arcade Lounge'] },
          { id: 'ht-a4', title: 'Weekend Late-Check Bundle', subtitle: 'Fri–Sun + 4 PM Sunday Exit', category: 'Bundle', price: 410, priceUnit: '/ wknd', meta: '4 PM Checkout', highlights: ['Brunch Credit', '4 PM Sunday', 'Bike Rentals'] },
        ],
        reviews: [
          { name: 'Karan Mehta', role: 'Frequent Flyer', quote: 'Rolling 24-hour check-in meant arriving at 8 PM and keeping the room until 8 PM next day.', rating: 5 },
          { name: 'Tessa Brooks', role: 'Weekend Traveler', quote: 'Unlocked my room straight from Uber with Apple Wallet NFC—didn’t wait a second.', rating: 5 },
          { name: 'Leo Park', role: 'Design Lead', quote: 'Super clean mobile interface—ordered cold brew to the room in 12 minutes.', rating: 5 },
        ],
        liveEvents: ['14 Smart Pods ready for instant curb check-in', '24h Flex-Stay window open for today arrivals', 'Avg digital room-service drop: 16 mins'],
      },
    },
  },
  resort: {
    primary: '#0D9488',
    accent: '#F59E0B',
    variants: {
      corporate: {
        brandName: 'Solstice Coral Sanctuary',
        badge: 'ECO-CERTIFIED ISLAND RETREAT',
        headline: 'Barefoot Horizon Living, Perfected.',
        subheadline: 'Private plunge-pool villas, protected coral lagoons, and five oceanfront dining rooms.',
        ctaLabel: 'Reserve Villa',
        toolTitle: 'All-Inclusive Villa & Spa Composer',
        toolSubtitle: 'Customize nights, private plunge villa tier, and sunset catamaran or thalasso spa add-ons.',
        stats: [{ label: 'Private Villas', value: '42' }, { label: 'Reef Lagoon', value: '1.8 km' }, { label: 'Dining Venues', value: '5' }, { label: 'Transfer', value: 'Seaplane' }],
        itinerarySteps: [
          { dayOrLeg: 'Arrival', title: 'Seaplane Pier & Chilled Coconut Welcome', detail: 'Direct speedboat or seaplane arrival right to your overwater villa deck.' },
          { dayOrLeg: 'Daytime', title: 'Coral Reef Snorkel & Thalasso Spa', detail: 'Guided marine biologist reef swim followed by warm ocean-salt hydrotherapy.' },
          { dayOrLeg: 'Sunset', title: 'Private Sandbank Candlelit Dinner', detail: 'Chef-grilled catch of the day under open island stars.' },
        ],
        items: [
          { id: 'rs-c1', title: 'Lagoon Overwater Villa', subtitle: 'Private Infinity Plunge Deck', category: 'Villa', price: 780, priceUnit: '/ night', meta: 'Direct Reef Steps', highlights: ['Glass Floor Lounge', 'Sunset Deck', 'Private Butler'] },
          { id: 'rs-c2', title: 'Beachfront Palm Pavilion', subtitle: 'Direct White-Sand Access', category: 'Beach', price: 540, priceUnit: '/ night', meta: 'Outdoor Rain Shower', highlights: ['Hammock Terrace', 'Breakfast Included', 'Kayaks'] },
          { id: 'rs-c3', title: 'Two-Bedroom Horizon Residence', subtitle: 'Family & Friends Sanctuary', category: 'Residence', price: 1290, priceUnit: '/ night', meta: 'Private Chef Option', highlights: ['22m Pool', 'Dedicated Host', 'Airport Speedboat'] },
          { id: 'rs-c4', title: 'Wellness & Spa Escape Pack', subtitle: '5-Night All-Inclusive Retreat', category: 'Package', price: 3150, priceUnit: '/ stay', meta: 'Daily Spa Ritual', highlights: ['All Meals & Drinks', '2 Excursions', 'Yoga Sunrise'] },
        ],
        reviews: [
          { name: 'Isabella Rossi', role: 'Honeymoon Guest', quote: 'Stepping directly from our plunge deck onto living coral each morning was magical.', rating: 5 },
          { name: 'James Thornton', role: 'Marine Conservationist', quote: '100% solar microgrid and zero single-use plastics without compromising five-star comfort.', rating: 5 },
          { name: 'Noor Al-Hashimi', role: 'Family Stay', quote: 'Our dedicated host scheduled snorkeling and sandbank dinners effortlessly.', rating: 5 },
        ],
        liveEvents: ['Seaplane Transfer Window open · Tide Optimal', 'Bioluminescent Reef Kayak tonight at 8 PM', '2 Lagoon Overwater Villas open next week'],
      },
      dashboard: {
        brandName: 'LagoonOps Island Club',
        badge: 'LIVE CABANA & EXCURSION SCHEDULER',
        headline: 'Schedule Your Island Stay Seamlessly.',
        subheadline: 'Book dive charters, spa suites, and seaplane transfers from one live itinerary board.',
        ctaLabel: 'Open Planner',
        toolTitle: 'Live Charter, Dive & Cabana Slot Matrix',
        toolSubtitle: 'Coordinate boat departures, tide tables, and private wellness pavilions.',
        stats: [{ label: 'Visibility', value: '28m Clear' }, { label: 'Boats Ready', value: '6 Yachts' }, { label: 'Spa Suites', value: '4 Open' }, { label: 'Solar Grid', value: '100%' }],
        itinerarySteps: [
          { dayOrLeg: '07:30 AM', title: 'High-Tide Manta Ray Boat Dispatch', detail: 'Live marine telemetry guarantees high visibility reef sites.' },
          { dayOrLeg: '02:00 PM', title: 'Cabana & Hydrotherapy Suite Slot', detail: 'Private shaded lagoon daybed with chilled electrolyte service.' },
          { dayOrLeg: '06:00 PM', title: 'Catamaran Sunset & Stargazing Deck', detail: 'Real-time wind & swell index synced with captain dispatch.' },
        ],
        items: [
          { id: 'rs-d1', title: 'Diver’s Reef Bungalow + Tank Pass', subtitle: 'Includes 2 Guided Boat Dives Daily', category: 'Dive Stay', price: 640, priceUnit: '/ night', meta: 'PADI 5-Star', highlights: ['Nitrox Included', 'Gear Locker', 'Pier Access'] },
          { id: 'rs-d2', title: 'Remote Work Ocean Loft', subtitle: 'Starlink Maritime + Acoustic Deck', category: 'Workation', price: 495, priceUnit: '/ night', meta: '300 Mbps Fiber', highlights: ['Standing Desk', 'Espresso Bar', 'Evening Kayak'] },
          { id: 'rs-d3', title: 'Private Catamaran Charter Day', subtitle: '48ft Sailing Yacht · Up to 8 Guests', category: 'Charter', price: 1150, priceUnit: '/ day', meta: 'Captain + Chef', highlights: ['Sandbank Lunch', 'Paddleboards', 'Snorkel Gear'] },
          { id: 'rs-d4', title: '7-Night Executive Island Reset', subtitle: 'All Transfers + Daily Recovery', category: 'Retreat', price: 3890, priceUnit: '/ stay', meta: 'All-Inclusive', highlights: ['Cryo + Sauna', 'Personal Trainer', 'Private Jetty'] },
        ],
        reviews: [
          { name: 'Alexei Volkov', role: 'Remote Founder', quote: 'Having 300 Mbps Starlink in a reef bungalow let me finish sprint reviews before sunset dives.', rating: 5 },
          { name: 'Maya Deshmukh', role: 'PADI Divemaster', quote: 'Boat slot scheduling and Nitrox tank readiness ran like clockwork.', rating: 5 },
          { name: 'Chris Bennett', role: 'Yacht Charter', quote: 'We booked the 48ft catamaran straight from the resort board in two clicks.', rating: 5 },
        ],
        liveEvents: ['Reef Visibility: 28m · Wind 8 kts NW', 'Sunset Catamaran: 1 charter berth left today', 'Thalasso Spa Suite 03 open at 4:00 PM'],
      },
      editorial: {
        brandName: 'Palm & Stone Retreat',
        badge: 'SLOW ISLAND ARCHITECTURE · FARM-TO-REEF',
        headline: 'Timber, Salt Air & Unhurried Tides.',
        subheadline: 'Handcrafted limestone villas shaded by palms with farm-to-reef coastal cooking.',
        ctaLabel: 'Discover Villas',
        toolTitle: 'Coastal Harvest & Craft Retreat Planner',
        toolSubtitle: 'Pair open-air stone casitas with foraging walks, pottery, and open-fire dinners.',
        stats: [{ label: 'Stone Casitas', value: '22' }, { label: 'Garden Acres', value: '14' }, { label: 'TVs in Room', value: 'Zero' }, { label: 'Local Craft', value: '100%' }],
        itinerarySteps: [
          { dayOrLeg: 'Dawn', title: 'Foraging Walk & Heirloom Coconut Harvest', detail: 'Explore permaculture gardens with our island botanist.' },
          { dayOrLeg: 'Noon', title: 'Shaded Hammock Reading & Sea Swim', detail: 'Unplug completely with curated paperback libraries in every villa.' },
          { dayOrLeg: 'Evening', title: 'Wood-Fired Catch on the Beach', detail: 'Long wooden table lit exclusively by beeswax lanterns.' },
        ],
        items: [
          { id: 'rs-e1', title: 'Limestone Cliff Casita', subtitle: 'Hand-Troweled Plaster & Ocean Breeze', category: 'Casita', price: 510, priceUnit: '/ night', meta: 'Outdoor Bathtub', highlights: ['Linen Canopies', 'Garden Terrace', 'Ceramics Bar'] },
          { id: 'rs-e2', title: 'Banyan Canopy Treehouse', subtitle: 'Elevated Teak Pavilion in Jungle', category: 'Treehouse', price: 620, priceUnit: '/ night', meta: 'Birdsong Wing', highlights: ['Copper Shower', 'Yoga Deck', 'Private Path'] },
          { id: 'rs-e3', title: 'Fisherman’s Cove Residence', subtitle: 'Private Steps to Quiet Crescent Bay', category: 'Residence', price: 980, priceUnit: '/ night', meta: '2 Bedrooms', highlights: ['Outdoor Kitchen', 'Wooden Boat', 'Evening Fire'] },
          { id: 'rs-e4', title: '4-Night Ceramic & Culinary Retreat', subtitle: 'Wheel-Throwing + Open-Fire Kitchen', category: 'Workshop', price: 2450, priceUnit: '/ guest', meta: 'Small Group (6)', highlights: ['Kiln Firing', 'Tasting Dinners', 'Botanical Spa'] },
        ],
        reviews: [
          { name: 'Freya Lindholm', role: 'Ceramicist', quote: 'No screens, warm plaster walls, and wood-fired octopus under the palms—pure restoration.', rating: 5 },
          { name: 'Gabriel Silva', role: 'Architect', quote: 'Passive sea-breeze cross-ventilation meant we never once turned on air conditioning.', rating: 5 },
          { name: 'Anjali Rao', role: 'Author', quote: 'Spent five peaceful mornings writing on the Banyan Treehouse deck.', rating: 5 },
        ],
        liveEvents: ['Winter Ceramic & Culinary Residency: 2 spots left', 'Permaculture harvest dinner menu tonight', 'Low-tide reef walk departs 4:30 PM'],
      },
      visual: {
        brandName: 'Azure Cove Villas',
        badge: 'OVERWATER GLASS VILLAS & SUNSET CHARTERS',
        headline: 'Wake Above Turquoise Lagoon Waters.',
        subheadline: 'Panoramic glass villas, bioluminescent night kayaks, and open-air cinema nights.',
        ctaLabel: 'Explore Cove',
        toolTitle: 'Sunset Deck & Marine Experience Stage',
        toolSubtitle: 'Customize overwater hammock villas, drone memory reels, and private sandbank picnics.',
        stats: [{ label: 'Lagoon Villas', value: '30' }, { label: 'Water Temp', value: '28°C' }, { label: 'Sea Cinema', value: 'Nightly' }, { label: 'Glass Decks', value: '100%' }],
        itinerarySteps: [
          { dayOrLeg: 'Morning', title: 'Floating Breakfast Tray in Lagoon Infinity Pool', detail: 'Fresh tropical fruit, pastries, and iced matcha delivered by paddleboard.' },
          { dayOrLeg: 'Afternoon', title: 'Glass-Bottom Kayak & Whale Shark Safari', detail: 'Guided small-group open ocean encounter.' },
          { dayOrLeg: 'Night', title: 'Overwater Floating Cinema Under Stars', detail: 'Wireless headphones and wood-fired flatbreads on beanbags.' },
        ],
        items: [
          { id: 'rs-v1', title: 'Infinity Slide Overwater Villa', subtitle: 'Private Water Slide Into Lagoon', category: 'Overwater', price: 960, priceUnit: '/ night', meta: 'Sunset Orientation', highlights: ['Lagoon Slide', 'Overwater Hammock', 'Glass Floor'] },
          { id: 'rs-v2', title: 'Glass-Roof Starlight Suite', subtitle: 'Retractable Roof Above King Bed', category: 'Stargaze', price: 840, priceUnit: '/ night', meta: 'Zero Light Pollution', highlights: ['Telescope', 'Plunge Pool', 'Champagne Bar'] },
          { id: 'rs-v3', title: 'Sandbank Private Glamping Dome', subtitle: '1-Night Exclusive Tide Island', category: 'Exclusive', price: 1450, priceUnit: '/ night', meta: 'Private Chef', highlights: ['Entire Sandbank', 'Bonfire Lounge', 'Speedboat'] },
          { id: 'rs-v4', title: 'Underwater Dining + Villa Stay', subtitle: '3 Nights + Coral Reef Restaurant', category: 'Signature', price: 2890, priceUnit: '/ stay', meta: '5m Below Sea', highlights: ['7-Course Reef Menu', 'Drone Shoot', 'Spa Included'] },
        ],
        reviews: [
          { name: 'Chloe Laurent', role: 'Travel Creator', quote: 'Sliding straight from our upper terrace into 28°C turquoise water never gets old.', rating: 5 },
          { name: 'Mateo Ruiz', role: 'Honeymooner', quote: 'Sleeping under the retractable glass roof watching the Milky Way was unreal.', rating: 5 },
          { name: 'Hannah Kim', role: 'Guest', quote: 'The floating cinema and bioluminescent kayak tour were worth the entire flight.', rating: 5 },
        ],
        liveEvents: ['Sunset Slide Villa #12 open this Thursday', 'Floating Cinema screening at 8:15 PM', 'Bioluminescent bay brightness: High tonight'],
      },
      'app-style': {
        brandName: 'SunWave Resort Pass',
        badge: 'POCKET ISLAND CONCIERGE · 1-TAP BUGGY',
        headline: 'Cabanas, Spas & Dining in One Tap.',
        subheadline: 'Order poolside drinks, book reef snorkels, and call electric buggies right from your phone.',
        ctaLabel: 'Get Resort Pass',
        toolTitle: 'Pocket Stay & Day-Pass Wristband Estimator',
        toolSubtitle: 'Build all-inclusive digital credits for cabanas, water sports, and kids club.',
        stats: [{ label: 'Buggy ETA', value: '3 min' }, { label: 'Pool Bars', value: '4' }, { label: 'Kids Club', value: 'Included' }, { label: 'Wristband', value: 'Cashless' }],
        itinerarySteps: [
          { dayOrLeg: '1-Tap Arrive', title: 'RFID Wristband Replaces Keys & Wallet', detail: 'Unlock your villa, sign for gelato, and check into kayaks with one tap.' },
          { dayOrLeg: 'Midday', title: 'Pin Your Pool Lounger for Drink Delivery', detail: 'Order chilled coconuts or wood-fired pizza right to lounger #18.' },
          { dayOrLeg: 'Evening', title: 'Tap Live Shows & Sunset Paddle Slots', detail: 'Instant push alerts 15 minutes before fire-dance or snorkel trips.' },
        ],
        items: [
          { id: 'rs-a1', title: 'Family Splash Lagoon Suite', subtitle: '2 Connecting Suites + Kids Cove', category: 'Family', price: 480, priceUnit: '/ night', meta: 'Kids Eat Free', highlights: ['Splash Park', 'Bunk Alcove', 'Babysitting Opt'] },
          { id: 'rs-a2', title: 'Day-Pass Pool & Cabana Bundle', subtitle: '10 AM – 8 PM + $100 Dining Credit', category: 'Day Pass', price: 185, priceUnit: '/ guest', meta: 'No Overnight Req', highlights: ['Private Cabana', 'Kayak + SUP', '$100 Food Credit'] },
          { id: 'rs-a3', title: 'Couples Weekend Express', subtitle: '2 Nights + Speedboat + Couples Massage', category: 'Weekend', price: 990, priceUnit: '/ couple', meta: 'Fast Transfer', highlights: ['25m Boat Ride', '60m Spa', 'Late 3 PM Out'] },
          { id: 'rs-a4', title: 'Water-Sports Unlimited Add-On', subtitle: 'Jet-Ski, Wing-Foil & Wakeboard', category: 'Activities', price: 240, priceUnit: '/ stay', meta: 'All Gear Incl.', highlights: ['Unlimited SUP', '1 Wake Session', 'Snorkel Trips'] },
        ],
        reviews: [
          { name: 'Riya Sharma', role: 'Family Vacation', quote: 'Ordering poolside lunches straight to Cabana 7 without chasing waiters was bliss.', rating: 5 },
          { name: 'Tomás García', role: 'Day-Pass Guest', quote: 'The $185 Day-Pass with $100 dining credit gave us a full resort Sunday near the city.', rating: 5 },
          { name: 'Evelyn Brooks', role: 'Guest', quote: 'RFID wristband made traveling with kids zero-stress—no room cards lost in the sand.', rating: 5 },
        ],
        liveEvents: ['Electric Buggy avg pickup: 2m 40s', 'Poolside Cabana #4 & #9 open today', 'Kids Marine Craft session starts in 25 mins'],
      },
    },
  },
  'flight-booking': {
    primary: '#2563EB',
    accent: '#06B6D4',
    variants: {
      corporate: {
        brandName: 'SkyBridge Fare Desk',
        badge: 'TRANSPARENT GLOBAL AIRFARES · ZERO MARKUP',
        headline: 'Book Smarter Routes With Zero Hidden Fees.',
        subheadline: 'Compare 320+ airlines with upfront baggage rules, 24-hour fare locks, and human support.',
        ctaLabel: 'Search Flights',
        toolTitle: 'Multi-City Fare & Cabin Class Estimator',
        toolSubtitle: 'Compare Economy, Premium, and Lie-Flat Business fares with baggage and carbon-offset options.',
        stats: [{ label: 'Airlines', value: '320+' }, { label: 'Price Alerts', value: 'Instant' }, { label: 'Zero Markup', value: '100%' }, { label: 'Support', value: '24/7 Live' }],
        itinerarySteps: [
          { dayOrLeg: 'Search', title: 'Transparent Total Fare With Zero Surprise Fees', detail: 'See carry-on, checked bag, and seat selection included upfront before checkout.' },
          { dayOrLeg: 'Hold 24h', title: 'Lock Any International Fare for 24 Hours', detail: 'Freeze your ticket price while confirming hotel or visa dates.' },
          { dayOrLeg: 'Fly', title: 'Real-Time Gate, Lounge & Delay Alerts', detail: 'Proactive rebooking support and instant mobile boarding wallet.' },
        ],
        items: [
          { id: 'fl-c1', title: 'NYC (JFK) → Tokyo (HND)', subtitle: 'Nonstop · 13h 45m · Dreamliner', category: 'Long-Haul', price: 890, priceUnit: 'roundtrip', meta: '2 Bags Included', highlights: ['Free Wi-Fi Pass', '24h Price Lock', 'Flex Change'] },
          { id: 'fl-c2', title: 'London (LHR) → Zurich (ZRH)', subtitle: 'Nonstop · 1h 40m · Morning Jet', category: 'Regional', price: 185, priceUnit: 'roundtrip', meta: 'Fast-Track Security', highlights: ['Carry-On Included', 'Lounge Upgrade', 'Zero Fee Change'] },
          { id: 'fl-c3', title: 'SFO → Paris (CDG) Lie-Flat', subtitle: 'Business Suite · 10h 55m', category: 'Business', price: 2950, priceUnit: 'roundtrip', meta: 'Flagship Lounge', highlights: ['1-2-1 Direct Aisle', 'Chef Dining', 'Chauffeur Credit'] },
          { id: 'fl-c4', title: 'Singapore (SIN) → Sydney (SYD)', subtitle: 'Premium Economy · 7h 45m', category: 'Premium', price: 940, priceUnit: 'roundtrip', meta: '38" Legroom', highlights: ['Priority Boarding', 'Noise Canceling', '2×23kg Bags'] },
        ],
        reviews: [
          { name: 'Arjun Malhotra', role: 'International Consultant', quote: '24-hour fare lock saved me $340 while waiting for client sign-off on our Tokyo dates.', rating: 5 },
          { name: 'Sophie Turner', role: 'Frequent Flyer', quote: 'Seeing exact carry-on dimensions and seat pitch upfront ended airline checkout surprises.', rating: 5 },
          { name: 'Henrik Lind', role: 'Corporate Buyer', quote: 'Human support rebooked our missed Frankfurt connection in under four minutes.', rating: 5 },
        ],
        liveEvents: ['JFK → HND nonstop fare dropped $65 today', '320+ partner airlines live · 0 booking markup', '24-Hour Free Fare Lock enabled on all routes'],
      },
      dashboard: {
        brandName: 'AeroRoute Live Fare',
        badge: 'LIVE FARE & SEAT TELEMETRY MATRIX',
        headline: 'Monitor Live Route Drops & Corporate Travel.',
        subheadline: 'Real-time cabin seat maps, multi-city leg builder, and automated GST/VAT ticket receipts.',
        ctaLabel: 'Open Fare Grid',
        toolTitle: 'Corporate Route Telemetry & Seat Load Estimator',
        toolSubtitle: 'Inspect live load factors, upgrade probabilities, and multi-passenger policy compliance.',
        stats: [{ label: 'Live Routes', value: '1,420' }, { label: 'Avg Savings', value: '14.6%' }, { label: 'Rebook SLA', value: '< 90s' }, { label: 'On-Time Index', value: '91.8%' }],
        itinerarySteps: [
          { dayOrLeg: 'Telemetry', title: 'Live Load Factor & Upgrade Odds', detail: 'See exact open business and exit-row seats before ticketing.' },
          { dayOrLeg: 'Policy', title: 'Auto-Enforce Travel Budget & Carbon Cap', detail: 'Instant manager approval inside Slack or email.' },
          { dayOrLeg: 'Disruption', title: 'Automated Rerouting Engine', detail: 'Instant backup flight holds triggered if inbound leg delays > 45m.' },
        ],
        items: [
          { id: 'fl-d1', title: 'BLR → SFO (One-Stop Star Alliance)', subtitle: '19h 10m · 6 Business Seats Open', category: 'Tech Corridor', price: 1180, priceUnit: 'roundtrip', meta: '94% On-Time', highlights: ['Wi-Fi Voucher', 'GST Invoice', 'Free Seat Map'] },
          { id: 'fl-d2', title: 'NYC (EWR) → London (LHR) Red-Eye', subtitle: 'Nonstop · 6h 55m · A321XLR / 777', category: 'Transatlantic', price: 620, priceUnit: 'roundtrip', meta: 'High Upgrade Odds', highlights: ['Fast-Track LHR', 'Same-Day Swap', 'Corporate Flex'] },
          { id: 'fl-d3', title: 'Frankfurt → Dubai → Mumbai Multi', subtitle: '3-Leg Open-Jaw Executive Ticket', category: 'Multi-City', price: 1490, priceUnit: 'multi-leg', meta: 'Stopover Incl.', highlights: ['48h Dubai Stop', 'Lounge Pass', '30kg Baggage'] },
          { id: 'fl-d4', title: 'Tokyo (NRT) → Seoul (ICN) Shuttle', subtitle: 'Hourly Shuttle · 2h 25m', category: 'Asia Shuttle', price: 210, priceUnit: 'roundtrip', meta: 'Flex Same-Day', highlights: ['Swap Any Hour', 'Priority Bag', 'Express Security'] },
        ],
        reviews: [
          { name: 'Siddharth Rao', role: 'Travel Ops Lead', quote: 'Seeing live seat load factors cut our last-minute middle-seat complaints to zero.', rating: 5 },
          { name: 'Rachel Greenwald', role: 'CFO', quote: 'Automated VAT/GST recovery invoices saved $18k in quarterly tax filings.', rating: 5 },
          { name: 'David Kim', role: 'Engineering VP', quote: 'Proactive rerouting held a backup seat before the airline even announced the delay.', rating: 5 },
        ],
        liveEvents: ['BLR → SFO Star Alliance: 4 exit rows unlocked', 'LHR Terminal 5 Fast-Track active', 'Auto-reroute monitor watching 18 active trips'],
      },
      editorial: {
        brandName: 'FirstCabin Journal',
        badge: 'CURATED LONG-HAUL & LOUNGE GUIDE',
        headline: 'Fly Rested Across Every Time Zone.',
        subheadline: 'In-depth cabin architecture reviews, quiet airport sanctuary guides, and lie-flat fare alerts.',
        ctaLabel: 'Compare Cabins',
        toolTitle: 'Circadian Comfort & Lie-Flat Cabin Finder',
        toolSubtitle: 'Match aircraft acoustics, 1-2-1 privacy doors, and humane departure hours to beat jet lag.',
        stats: [{ label: 'Cabins Tested', value: '84' }, { label: 'Quiet Lounges', value: '52' }, { label: 'Aircraft Types', value: 'A350 / 787' }, { label: 'Sleep Score', value: '9.4 / 10' }],
        itinerarySteps: [
          { dayOrLeg: 'Pre-Flight', title: 'Quiet Terrace Lounge & Shower Suite', detail: 'Dine before boarding so you can sleep the full 10 hours aloft.' },
          { dayOrLeg: 'Aloft', title: 'A350 / 787 Low Cabin Altitude Acoustics', detail: 'Curated routes with humidified cabins and 79-inch flat beds.' },
          { dayOrLeg: 'Landing', title: 'Arrival Shower & Espresso Transfer', detail: 'Walk into your 9 AM meeting completely refreshed.' },
        ],
        items: [
          { id: 'fl-e1', title: 'Zurich → Tokyo (A350 Suite)', subtitle: '1-2-1 Sliding Door · 12h 20m', category: 'First & Biz', price: 3280, priceUnit: 'roundtrip', meta: 'Sleep Score 9.7', highlights: ['79" Flat Bed', 'Sommelier Menu', 'Arrival Lounge'] },
          { id: 'fl-e2', title: 'Paris (CDG) → Montreal (787)', subtitle: 'Daytime Crossing · 7h 25m', category: 'Daylight', price: 1120, priceUnit: 'roundtrip', meta: 'Zero Red-Eye', highlights: ['Afternoon Arrival', 'Bistro Service', 'Extra Legroom'] },
          { id: 'fl-e3', title: 'Milan → New York (All-Business)', subtitle: 'Boutique 76-Seat A321neo', category: 'Boutique Air', price: 2450, priceUnit: 'roundtrip', meta: 'Private Terminal', highlights: ['100% Flat Seats', '20m Boarding', 'Italian Menu'] },
          { id: 'fl-e4', title: 'Singapore → Melbourne (787-10)', subtitle: 'Quiet-Zone Premium Cabin', category: 'Premium', price: 980, priceUnit: 'roundtrip', meta: 'Child-Free Zone', highlights: ['Calf Rests', 'Book-the-Cook', 'Priority Bag'] },
        ],
        reviews: [
          { name: 'Beatrice Vance', role: 'Design Editor', quote: 'Filtering exclusively for A350/787 cabins and daytime crossings cured my transatlantic jet lag.', rating: 5 },
          { name: 'Thomas Laurent', role: 'Collector', quote: 'The Milan all-business A321neo departed from a calm boutique lounge in 15 minutes.', rating: 5 },
          { name: 'Kavita Iyer', role: 'Architect', quote: 'Accurate seat-pitch and cabin noise notes saved me from noisy galley rows.', rating: 5 },
        ],
        liveEvents: ['Milan → NYC Boutique Business drop: $2,450 RT', 'A350 Quiet-Zone alert: Zurich → Tokyo', 'New Lounge Review: Haneda Centurion Sanctuary'],
      },
      visual: {
        brandName: 'JetStream Horizon',
        badge: 'CARBON-OFFSET GLOBAL ROUTES · EXPLORE MAP',
        headline: 'Every Continent, One Seamless Boarding Pass.',
        subheadline: 'Explore nonstop routes by climate season, visa-free hubs, and verified carbon-offset aircraft.',
        ctaLabel: 'Explore Routes',
        toolTitle: 'Season-by-Season Fare & Stopover Explorer',
        toolSubtitle: 'Build free 48-hour stopovers in Reykjavik, Istanbul, Doha, or Singapore at zero extra fare.',
        stats: [{ label: 'Nonstop Hubs', value: '92' }, { label: 'Free Stopover', value: 'Up to 72h' }, { label: 'SAF Offset', value: 'Included' }, { label: 'Best Deals', value: 'Daily' }],
        itinerarySteps: [
          { dayOrLeg: 'Leg 1', title: 'Fly Outbound to Iconic Stopover Hub', detail: 'Add 48 hours in Reykjavik or Singapore on the exact same ticket price.' },
          { dayOrLeg: 'Leg 2', title: 'Continue Refreshed to Final Destination', detail: 'Checked baggage held or cleared smoothly per your stopover length.' },
          { dayOrLeg: 'Offset', title: 'Verified Sustainable Aviation Fuel Credit', detail: 'Every ticket funds certified SAF blending.' },
        ],
        items: [
          { id: 'fl-v1', title: 'BOS → Reykjavik → Amsterdam', subtitle: 'Free 48h Iceland Stopover Included', category: 'Stopover', price: 540, priceUnit: 'roundtrip', meta: '2 Cities · 1 Fare', highlights: ['Blue Lagoon Bus', 'No Fare Hike', 'Carry-On Incl.'] },
          { id: 'fl-v2', title: 'LAX → Tahiti (PPT) Nonstop', subtitle: '8h 15m Overnight French Bee / ATN', category: 'Island Hop', price: 820, priceUnit: 'roundtrip', meta: 'Dreamliner', highlights: ['Moorea Ferry', 'Sunset Arrival', '23kg Bag'] },
          { id: 'fl-v3', title: 'DEL → Istanbul → Lisbon', subtitle: 'Free 2-Night Istanbul Stopover', category: 'Eurasia', price: 690, priceUnit: 'roundtrip', meta: 'Hotel Voucher', highlights: ['Bosphorus Cruise', '30kg Luggage', 'Hot Meals'] },
          { id: 'fl-v4', title: 'MIA → Cusco / Sacred Valley', subtitle: 'One-Stop Andean Gateway', category: 'South America', price: 485, priceUnit: 'roundtrip', meta: 'Morning Arrival', highlights: ['Altitude Timing', 'Flex Date', '2 Bags'] },
        ],
        reviews: [
          { name: 'Lucas Fernandez', role: 'Photographer', quote: 'Turning a boring layover into 48 hours in Iceland for the exact same fare was incredible.', rating: 5 },
          { name: 'Aisha Khan', role: 'Traveler', quote: 'DEL → Lisbon with a complimentary two-night Istanbul stopover felt like two vacations in one.', rating: 5 },
          { name: 'Emma Wright', role: 'Surfer', quote: 'Transparent surfboard baggage rules upfront made Tahiti planning effortless.', rating: 5 },
        ],
        liveEvents: ['Flash Fare: LAX → Tahiti $820 RT nonstop', 'Free 48h Reykjavik Stopover unlocked on EU routes', '1,840 tons CO2 offset via SAF this month'],
      },
      'app-style': {
        brandName: 'WingTap Mobile Air',
        badge: '1-TAP BOARDING & FARE DROP ALERTS',
        headline: 'Instant Alerts When Your Route Drops.',
        subheadline: 'Track live gate changes, baggage limits, and 1-tap ticket rebooking straight in your pocket.',
        ctaLabel: 'Set Fare Alert',
        toolTitle: '1-Tap Weekend Escape & Price-Drop Watcher',
        toolSubtitle: 'Pick your home airport and max weekend budget for instant mobile drop notifications.',
        stats: [{ label: 'Alert Speed', value: 'Real-Time' }, { label: 'Check-In', value: 'Auto 24h' }, { label: 'Rebook', value: '1 Tap' }, { label: 'Price Freeze', value: '7 Days' }],
        itinerarySteps: [
          { dayOrLeg: 'Watch', title: 'Tap Routes You Want Under $350', detail: 'Push alert fires the moment mistake fares or flash drops appear.' },
          { dayOrLeg: 'Auto Check-In', title: 'We Grab Window/Aisle Seats at T-24h', detail: 'Boarding pass lands straight in Apple/Google Wallet automatically.' },
          { dayOrLeg: 'At Airport', title: 'Live Gate, Baggage Carousel & Lounge Map', detail: 'Works offline during taxiing and international arrivals.' },
        ],
        items: [
          { id: 'fl-a1', title: 'SFO → Cabo (SJD) Weekend Drop', subtitle: 'Fri Morning → Mon Noon · Nonstop', category: 'Flash Deal', price: 245, priceUnit: 'roundtrip', meta: '-38% Drop Now', highlights: ['Auto Check-In', 'Carry-On Incl.', '7d Freeze Opt'] },
          { id: 'fl-a2', title: 'DEL → Goa (GOX) Express', subtitle: '2h 30m Nonstop · Morning Jet', category: 'Domestic', price: 115, priceUnit: 'roundtrip', meta: 'Zero Conv. Fee', highlights: ['Instant Wallet Pass', '15kg Bag', 'UPI 1-Tap'] },
          { id: 'fl-a3', title: 'LHR → Lisbon (LIS) Sun Break', subtitle: 'Thu Night → Sun Night · Tap/BA', category: 'Europe Break', price: 142, priceUnit: 'roundtrip', meta: 'Fast Security', highlights: ['Window Seat Lock', 'Mobile QR', 'Free Cancel 24h'] },
          { id: 'fl-a4', title: 'JFK → Montreal (YUL) Autumn', subtitle: '1h 35m Nonstop · Weekend', category: 'Short-Haul', price: 189, priceUnit: 'roundtrip', meta: 'Top Rated', highlights: ['Overhead Bin Lock', 'Live Gate Alert', 'No Markup'] },
        ],
        reviews: [
          { name: 'devon_k', role: 'Weekend Explorer', quote: 'WingTap pinged me at 7 AM for a $245 Cabo weekend flight—booked in 20 seconds.', rating: 5 },
          { name: 'Ananya M.', role: 'Commuter', quote: 'Auto check-in at T-24h got me exit row 14A without setting an alarm.', rating: 5 },
          { name: 'Jake Ross', role: 'Traveler', quote: 'Gate change alert arrived 12 minutes before the airport screens updated.', rating: 5 },
        ],
        liveEvents: ['PRICE DROP: SFO → Cabo $245 (-38%)', 'Auto Check-In active for 412 flights today', 'LHR → Lisbon weekend seats moving fast'],
      },
    },
  },
  'adventure-trips': {
    primary: '#EA580C',
    accent: '#10B981',
    variants: {
      corporate: {
        brandName: 'SummitLine Alpine Guides',
        badge: 'IFMGA CERTIFIED MOUNTAIN GUIDES',
        headline: 'High-Altitude Expeditions Built on Safety.',
        subheadline: 'Guided alpine traverses, sea-kayaking fjords, and Himalayan treks with 1:4 guide ratios.',
        ctaLabel: 'View Expeditions',
        toolTitle: 'Expedition Difficulty & Gear Estimator',
        toolSubtitle: 'Filter treks by altitude, group ratio, and included technical expedition gear.',
        stats: [{ label: 'Peaks & Trails', value: '38' }, { label: 'Guide Ratio', value: '1 : 4' }, { label: 'Safety Tech', value: 'Garmin SOS' }, { label: 'Success Rate', value: '97%' }],
        itinerarySteps: [
          { dayOrLeg: 'Prep', title: '6-Week Conditioning & Gear Fit Check', detail: 'Receive custom altitude training schedules and packing checklist.' },
          { dayOrLeg: 'Summit Push', title: 'IFMGA Certified Guides & Satellite Support', detail: 'Daily pulse-oximetry monitoring, heated basecamp tents, and warm expedition meals.' },
          { dayOrLeg: 'Return', title: 'Basecamp Recovery & Celebration Dinner', detail: 'Hot stone sauna recovery and high-res expedition photo archive.' },
        ],
        items: [
          { id: 'ad-c1', title: 'Dolomites Alta Via 1 Traverse', subtitle: '6 Days · Rifugio Hut-to-Hut', category: 'Alpine', price: 1890, priceUnit: '/ trekker', meta: 'Moderate · 2,750m', highlights: ['Mountain Huts', 'Luggage Transfer', 'Half-Board Meals'] },
          { id: 'ad-c2', title: 'Ladakh Markha Valley High Trek', subtitle: '9 Days · 5,200m Kongmaru La', category: 'Himalaya', price: 2240, priceUnit: '/ trekker', meta: 'Challenging · 5,200m', highlights: ['Acclimatization Days', 'Oxygen & Pulse-Ox', 'Local Sherpa Team'] },
          { id: 'ad-c3', title: 'Iceland Glacier & Volcano Kayaking', subtitle: '5 Days · Sea & Ice Fjords', category: 'Arctic', price: 2450, priceUnit: '/ guest', meta: 'Drysuits Included', highlights: ['Glacier Crampons', 'Hot Springs', 'Aurora Lodge'] },
          { id: 'ad-c4', title: 'Machu Picchu Salkantay Express', subtitle: '5 Days · Cloud Forest & Pass', category: 'Andes', price: 1680, priceUnit: '/ trekker', meta: 'Permits Included', highlights: ['Glass Domes', 'Vistadome Train', 'Porters Included'] },
        ],
        reviews: [
          { name: 'Callum Reid', role: 'Dolomites Trekker', quote: '1:4 guide ratio and luggage transfers between alpine huts let us hike light and safely.', rating: 5 },
          { name: 'Dr. Meera Joshi', role: 'Ladakh Expedition', quote: 'Daily SpO2 checks and gradual acclimatization days got our entire team cleanly over 5,200m.', rating: 5 },
          { name: 'Soren Lind', role: 'Arctic Paddler', quote: 'Top-tier drysuits and warm basecamp meals made sub-zero fjords pure joy.', rating: 5 },
        ],
        liveEvents: ['Dolomites Alta Via 1: 3 hut beds open for July', 'Ladakh weather window: Clear 7-day ridge forecast', 'IFMGA Safety Briefings updated for 2026'],
      },
      dashboard: {
        brandName: 'BaseCamp Trail Telemetry',
        badge: 'LIVE WEATHER, PERMIT & ALTITUDE TRACKER',
        headline: 'Track Expedition Windows & Trail Permits.',
        subheadline: 'Real-time elevation telemetry, group roster slots, and satellite safety protocols.',
        ctaLabel: 'Inspect Trails',
        toolTitle: 'Altitude Acclimatization & Permit Slot Matrix',
        toolSubtitle: 'Inspect daily elevation gain, park permit quotas, and emergency evac insurance tiers.',
        stats: [{ label: 'Live Permits', value: '18 Trails' }, { label: 'Sat Beacons', value: '100%' }, { label: 'Basecamp O2', value: 'On-Site' }, { label: 'Group Fill', value: '82%' }],
        itinerarySteps: [
          { dayOrLeg: 'Permit Lock', title: 'Real-Time National Park Quota Allocation', detail: 'Instant Inca Trail, Torres del Paine, and Chamonix refuge confirmations.' },
          { dayOrLeg: 'Telemetry', title: 'Live Freezing-Level & Wind Gust Forecast', detail: '48-hour ridge weather updates synced to guide inReach devices.' },
          { dayOrLeg: 'Check-In', title: 'Family Live Map Ping Every Evening', detail: 'Automated satellite camp coordinates shared with emergency contacts.' },
        ],
        items: [
          { id: 'ad-d1', title: 'Tour du Mont Blanc Express (7d)', subtitle: '3 Countries · Refuge Permits Locked', category: 'Alps Ops', price: 2350, priceUnit: '/ trekker', meta: '4 Slots Left', highlights: ['Refuge Beds', 'Bag Courier', 'Chamonix Base'] },
          { id: 'ad-d2', title: 'Torres del Paine W-Circuit Fast', subtitle: '5 Days · Refugio + Catamaran', category: 'Patagonia', price: 2180, priceUnit: '/ trekker', meta: '2 Permits Left', highlights: ['CONAF Permits', 'Wind-Rated Tents', 'Satellite SOS'] },
          { id: 'ad-d3', title: 'Kilimanjaro Lemosho 8-Day Route', subtitle: '5,895m · High-Success Acclim Profile', category: 'Africa Summit', price: 2890, priceUnit: '/ climber', meta: '98% Summit', highlights: ['Hyperbaric Bag', 'Pulse-Ox 2x/Day', 'KPAP Crew'] },
          { id: 'ad-d4', title: 'Everest Gokyo Lakes & Cho La', subtitle: '13 Days · 5,420m · Heli Option', category: 'Nepal', price: 2640, priceUnit: '/ trekker', meta: 'Clear Window', highlights: ['TIMS + Permits', 'Warm Tea Houses', 'Sherpa Lead'] },
        ],
        reviews: [
          { name: 'Owen Gallagher', role: 'Mont Blanc Trekker', quote: 'Knowing every French, Italian, and Swiss refuge bed was confirmed months ahead was priceless.', rating: 5 },
          { name: 'Priyanka Das', role: 'Kilimanjaro Climber', quote: 'KPAP-certified porter care and daily telemetry logs gave our family total peace of mind.', rating: 5 },
          { name: 'Martin Weber', role: 'Patagonia Hiker', quote: 'W-Circuit campsite permits usually sell out in minutes—BaseCamp locked ours instantly.', rating: 5 },
        ],
        liveEvents: ['Torres del Paine: 2 W-Circuit permits open Nov', 'Kilimanjaro Team 14 reached 5,895m Uhuru Peak', 'TMB Refuge telemetry synced · 0 trail closures'],
      },
      editorial: {
        brandName: 'WildPath Field Notes',
        badge: 'EXPEDITION DISPATCHES & BACKCOUNTRY ROUTES',
        headline: 'Earn Every Ridgeline View on Foot.',
        subheadline: 'Thoughtful small-team mountain journeys crafted with local porters, huts, and eco-camps.',
        ctaLabel: 'Read Field Notes',
        toolTitle: 'Backcountry Pace & Hut-to-Hut Planner',
        toolSubtitle: 'Select walking hours per day, alpine botany or glacier guides, and regional hut dining.',
        stats: [{ label: 'Field Routes', value: '24' }, { label: 'Max Team', value: '6 Guests' }, { label: 'Plastic Bottles', value: 'Zero' }, { label: 'Local Guides', value: '100%' }],
        itinerarySteps: [
          { dayOrLeg: 'Dawn Walk', title: 'Silent Morning Ascents Above the Timberline', detail: 'Start early to catch alpenglow and wildlife before valley mist rises.' },
          { dayOrLeg: 'Noon Sketch', title: 'Alpine Meadow Lunch & Field Journal Pause', detail: 'Fresh mountain cheese, rye bread, and botanical stops along ridgelines.' },
          { dayOrLeg: 'Hut Evening', title: 'Wood-Stove Soup & Starlit Trails', detail: 'Unplug in historic stone refuges run by third-generation families.' },
        ],
        items: [
          { id: 'ad-e1', title: 'Kumano Kodo Ancient Cedar Trail', subtitle: '6 Days · Shrines & Onsen Ryokans', category: 'Japan Trail', price: 2590, priceUnit: '/ walker', meta: 'Onsen Every Night', highlights: ['Cedar Forests', 'Thermal Baths', 'Local Inns'] },
          { id: 'ad-e2', title: 'Georgia Svaneti Watchtowers Trek', subtitle: '7 Days · Caucasus High Villages', category: 'Caucasus', price: 1940, priceUnit: '/ walker', meta: 'Remote Valleys', highlights: ['Ushguli Towers', 'Home Suppers', 'Glacier Views'] },
          { id: 'ad-e3', title: 'Scottish Hebrides Sea & Moor', subtitle: '5 Days · Skye & Harris Wilderness', category: 'Highlands', price: 1790, priceUnit: '/ walker', meta: 'Coastal Ridges', highlights: ['Bothy Lunches', 'Sea Eagles', 'Peat Fire Inn'] },
          { id: 'ad-e4', title: 'Bhutan Snowman Foothills Walk', subtitle: '8 Days · Prayer Flags & Pine Camps', category: 'Himalaya', price: 3250, priceUnit: '/ walker', meta: 'Sustainable Fee Incl.', highlights: ['Bhutan Visa', 'Camp Chefs', 'Monastery Visits'] },
        ],
        reviews: [
          { name: 'Clara Lindqvist', role: 'Botanical Illustrator', quote: 'Walking the Kumano Kodo cedar steps and soaking in hot spring inns each night was sublime.', rating: 5 },
          { name: 'Paul O’Brien', role: 'Trail Writer', quote: 'Ushguli village homestays in Georgia felt far removed from commercial trekking.', rating: 5 },
          { name: 'Ananya Deshmukh', role: 'Hiker', quote: 'Six guests meant real silence on the trail and unforgettable hut dinners.', rating: 5 },
        ],
        liveEvents: ['Kumano Kodo Autumn Maple trek: 2 inns left', 'New Field Essay: Caucasus High Pastures', 'Bhutan Visa & SDF included on all 2026 dates'],
      },
      visual: {
        brandName: 'GlacierEdge Expeditions',
        badge: 'SMALL-TEAM POLAR, VOLCANO & ALPINE',
        headline: 'Cross Glaciers, Ridges & Wild Fjords.',
        subheadline: 'Bucket-list wilderness expeditions with technical crampons, drysuits, and basecamp chefs.',
        ctaLabel: 'Join Expedition',
        toolTitle: 'Polar & Alpine Gear + Expedition Builder',
        toolSubtitle: 'Bundle ice-climbing axes, heated basecamp domes, and helicopter glacier landings.',
        stats: [{ label: 'Polar Trips', value: '14' }, { label: 'Glaciers', value: '9' }, { label: 'Basecamp', value: 'Heated Dome' }, { label: 'Pro Photos', value: 'Included' }],
        itinerarySteps: [
          { dayOrLeg: 'Outfit', title: 'Full Technical Polar & Crampon Kit Issued', detail: 'Zero need to buy $2,000 gear for one trip—we fit everything at basecamp.' },
          { dayOrLeg: 'Traverse', title: 'Rope-Team Blue Ice Caves & Volcano Rims', detail: 'Guided small rope teams of 4 across dramatic seracs and lava ridges.' },
          { dayOrLeg: 'Recover', title: 'Wood-Fired Basecamp Sauna & Feast', detail: 'Steaming hot drinks and heated sleeping domes every night.' },
        ],
        items: [
          { id: 'ad-v1', title: 'Vatnajökull Blue Ice Cave & Ridge', subtitle: '4 Days · Crampons & Rope Team', category: 'Glacier', price: 2150, priceUnit: '/ explorer', meta: 'All Ice Gear Incl.', highlights: ['Blue Ice Caves', 'Heli Option', 'Aurora Cabin'] },
          { id: 'ad-v2', title: 'Antarctica Peninsula Sail & Ski', subtitle: '10 Days · Polar Ice-Class Yacht', category: 'Polar', price: 6890, priceUnit: '/ berth', meta: '12 Guests Max', highlights: ['Zodiac Landings', 'Kayak Penguins', 'Polar Plunge'] },
          { id: 'ad-v3', title: 'Kamchatka / Etna Volcano Rim', subtitle: '6 Days · Active Crater & Lava Fields', category: 'Volcano', price: 2490, priceUnit: '/ explorer', meta: 'Geologist Guide', highlights: ['Crater Ascent', 'Thermal Springs', '4x4 Overland'] },
          { id: 'ad-v4', title: 'Greenland Ice-Cap Sea Kayak', subtitle: '7 Days · Scoresby Sund Icebergs', category: 'Arctic', price: 3950, priceUnit: '/ explorer', meta: 'Drysuit Kit Incl.', highlights: ['Camp by Icebergs', 'Musk Ox Trail', 'Inuit Guides'] },
        ],
        reviews: [
          { name: 'Erik Lindstrom', role: 'Alpinist', quote: 'Climbing inside Vatnajökull’s blue ice cathedral with a 1:3 guide team was surreal.', rating: 5 },
          { name: 'Natasha Verma', role: 'Adventurer', quote: 'Sailing Antarctica on a 12-person yacht meant we landed everywhere big cruise ships couldn’t.', rating: 5 },
          { name: 'Ben Carter', role: 'Kayaker', quote: 'Paddling beside cathedral-sized icebergs in Greenland changed my perspective forever.', rating: 5 },
        ],
        liveEvents: ['Antarctica 12-Guest Yacht: 2 berths open Dec', 'Vatnajökull Blue Ice season open now', 'All technical drysuits & crampons included'],
      },
      'app-style': {
        brandName: 'TrailGo Pocket Gear',
        badge: 'OFFLINE TOPO MAPS & 1-TAP GUIDE BOOKING',
        headline: 'Pick Your Trail. Pack With Confidence.',
        subheadline: 'Filter treks by weekend duration, tap off your gear checklist, and book certified local guides.',
        ctaLabel: 'Find My Trail',
        toolTitle: 'Weekend Trail & Packing Checklist Builder',
        toolSubtitle: 'Choose elevation, weekend timeframe, and instant rental gear delivery to trailhead.',
        stats: [{ label: 'Weekend Trails', value: '52' }, { label: 'Gear Rentals', value: 'Trailhead' }, { label: 'Offline Topo', value: 'Included' }, { label: 'Instant Book', value: '< 1 min' }],
        itinerarySteps: [
          { dayOrLeg: 'Pick', title: 'Swipe Trails by Distance, Drive Time & Difficulty', detail: 'Curated 2–4 day escapes within easy reach of major hubs.' },
          { dayOrLeg: 'Pack', title: '1-Tap Missing Gear Rental at Trailhead', detail: 'Rent ultralight poles, tents, or sleeping bags picked up at the start.' },
          { dayOrLeg: 'Go', title: 'Offline 3D Topo & Live Emergency Check-In', detail: 'Zero cell signal required once downloaded.' },
        ],
        items: [
          { id: 'ad-a1', title: 'Coorg Western Ghats 2-Day Ridge', subtitle: '2 Days · Mist Peaks & Coffee Estate', category: 'Weekend', price: 145, priceUnit: '/ trekker', meta: 'Beginner Friendly', highlights: ['Tent Included', 'Forest Permit', 'Estate Meals'] },
          { id: 'ad-a2', title: 'Yosemite Half Dome / Mist Guide', subtitle: '2 Days · Permit + Sunrise Pace', category: 'Day/Wknd', price: 390, priceUnit: '/ hiker', meta: 'Cables Guide', highlights: ['Permit Assistance', 'Headlamps Incl.', 'Trail Snacks'] },
          { id: 'ad-a3', title: 'Chamonix Aiguille Midi Day Climb', subtitle: '1 Day · Guided Glacier Walk', category: '1-Day Alpine', price: 280, priceUnit: '/ hiker', meta: 'Crampons Incl.', highlights: ['IFMGA Guide', 'Cable Car Tips', 'Harness Kit'] },
          { id: 'ad-a4', title: 'Moab Red-Rock Canyoneer Day', subtitle: '1 Day · Rappels & Slot Canyons', category: 'Canyon', price: 220, priceUnit: '/ guest', meta: 'All Ropes Incl.', highlights: ['3 Rappels', 'Dry Bag', 'Shuttle Included'] },
        ],
        reviews: [
          { name: 'Rohan S.', role: 'Weekend Hiker', quote: 'Having forest permits, tent, and offline topo sorted in 60 seconds made Friday departures easy.', rating: 5 },
          { name: 'Ashley P.', role: 'Climber', quote: 'Trailhead crampon pickup in Chamonix saved an entire checked bag on my flight.', rating: 5 },
          { name: 'Noah T.', role: 'Moab Visitor', quote: 'Booked a guided slot canyon rappel the night before—best day of our road trip.', rating: 5 },
        ],
        liveEvents: ['Moab Red-Rock: 3 morning spots open tomorrow', 'Chamonix Aiguille conditions: Firm snow & sunny', 'Offline Topo Pack v5.1 downloaded 890x today'],
      },
    },
  },
};

export const TRAVEL25_CONFIGS: Record<string, TravelTemplateConfig> = (() => {
  const out: Record<string, TravelTemplateConfig> = {};
  (Object.keys(BRANDS) as TravelDomainId[]).forEach((domainId) => {
    const b = BRANDS[domainId];
    (['corporate', 'dashboard', 'editorial', 'visual', 'app-style'] as BaseLayoutId[]).forEach((layoutId, idx) => {
      const n = idx + 1;
      const ls = LAYOUT_STYLES[layoutId];
      const v = b.variants[layoutId];
      const id = `${domainId}-${layoutId}`;
      out[id] = {
        id,
        domainId,
        layoutId,
        brandName: v.brandName,
        badge: v.badge,
        tagline: v.subheadline,
        headline: v.headline,
        subheadline: v.subheadline,
        ctaLabel: v.ctaLabel,
        palette: { bg: ls.bg, surface: ls.surface, text: ls.text, muted: ls.muted, primary: b.primary, accent: b.accent, border: ls.border },
        fontHeading: ls.fontH,
        fontBody: ls.fontB,
        heroImage: `/images/open-source/${domainId}/${((n - 1) % 6) + 1}.jpg`,
        showcaseImage: `/images/open-source/${domainId}/${(n % 6) + 1}.jpg`,
        stats: v.stats,
        toolTitle: v.toolTitle,
        toolSubtitle: v.toolSubtitle,
        itinerarySteps: v.itinerarySteps,
        reviews: v.reviews,
        liveEvents: v.liveEvents,
        items: v.items.map((item, i) => ({
          ...item,
          id: `${id}-${item.id}`,
          image: `/images/open-source/${domainId}/${((i + n) % 6) + 1}.jpg`,
        })),
      };
    });
  });
  return out;
})();
