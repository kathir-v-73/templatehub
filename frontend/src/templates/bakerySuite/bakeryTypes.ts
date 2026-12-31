export type BakeryTemplateId =
  | 'bakery-corporate'
  | 'bakery-dashboard'
  | 'bakery-editorial'
  | 'bakery-visual'
  | 'bakery-app-style';

export type BakeryPageId =
  | 'home'
  | 'products'
  | 'detail'
  | 'custom'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'offers'
  | 'story'
  | 'gallery'
  | 'stores'
  | 'contact'
  | 'login'
  | 'customer'
  | 'staff'
  | 'admin'
  | 'unique'
  | 'not-found';

export type BakeryRole = 'customer' | 'staff' | 'admin';

export type BakeryUniqueKind =
  | 'bk-cake-designer'
  | 'bk-bread-schedule'
  | 'bk-gift-box'
  | 'bk-healthy-dietary'
  | 'bk-bulk-quote';

export interface BakeryProduct {
  id: string;
  name: string;
  category: 'Cakes' | 'Artisan Breads' | 'Sweets & Pastries' | 'Gift Boxes';
  basePrice: number;
  egglessAvailable: boolean;
  allergens: string[];
  dietaryTags: string[];
  ingredients: string;
  storageAdvice: string;
  minNoticeDays: number;
  inStock: boolean;
  description: string;
  image: string;
  rating: number;
}

export interface BakeryCartItem {
  lineId: string;
  productId: string;
  name: string;
  weight: '500g' | '1kg' | '2kg' | 'Box';
  flavour: string;
  eggless: boolean;
  messageOnCake?: string;
  unitPrice: number;
  qty: number;
  image: string;
}

export interface BakeryOrder {
  id: string;
  customerEmail: string;
  customerName: string;
  mode: 'Delivery' | 'Pickup';
  scheduledDate: string;
  scheduledSlot: string;
  items: { name: string; weight: string; eggless: boolean; qty: number; lineTotal: number }[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  total: number;
  status: 'Queued' | 'Baking' | 'Decorating' | 'Ready' | 'Delivered';
  createdAt: string;
}

export interface BakeryCustomRequest {
  id: string;
  customerEmail: string;
  customerName: string;
  summary: string;
  pickupDate: string;
  estimatedPrice: number;
  status: 'Pending Review' | 'Approved';
}

export interface BakeryBulkQuote {
  id: string;
  customerEmail: string;
  customerName: string;
  packageName: string;
  quantity: number;
  quotedTotal: number;
  receivedAmount: number;
  status: 'Quotation (₹0 Received)' | 'Converted to Order';
  createdAt: string;
}

export interface BakeryOffer {
  code: string;
  title: string;
  discountType: 'percent' | 'flat';
  value: number;
  minSubtotal: number;
  active: boolean;
}

export interface BakeryAccount {
  id: string;
  name: string;
  email: string;
  role: BakeryRole;
  salt: string;
  passwordHash: string;
  active: boolean;
  savedDates: string[];
}

export interface BakerySharedState {
  products: BakeryProduct[];
  orders: BakeryOrder[];
  customRequests: BakeryCustomRequest[];
  bulkQuotes: BakeryBulkQuote[];
  batchAlerts: { id: string; batchName: string; contact: string }[];
  deliverySlots: string[];
  offers: BakeryOffer[];
  accounts: BakeryAccount[];
  reviews: { id: string; author: string; rating: number; comment: string }[];
}

export interface BakeryTemplateConfig {
  id: BakeryTemplateId;
  variantIndex: 1 | 2 | 3 | 4 | 5;
  brandName: string;
  shortName: string;
  tagline: string;
  theme: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    primary: string;
    accent: string;
    heroBg: string;
    heroText: string;
    border: string;
    headingFont: string;
    bodyFont: string;
    radius: number;
  };
  heroImage: string;
  bakerImage: string;
  showcaseImage: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  openingHours: string;
  stores: { name: string; address: string; hours: string; phone: string }[];
  email: string;
  storyText: string;
  products: BakeryProduct[];
  uniqueFeature: {
    kind: BakeryUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
  };
  faqs: { q: string; a: string }[];
}
