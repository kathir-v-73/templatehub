export type CafeTemplateId =
  | 'cafe-corporate'
  | 'cafe-dashboard'
  | 'cafe-editorial'
  | 'cafe-visual'
  | 'cafe-app-style';

export type CafePageId =
  | 'home'
  | 'menu'
  | 'item'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'reserve'
  | 'offers'
  | 'story'
  | 'gallery'
  | 'contact'
  | 'login'
  | 'customer'
  | 'staff'
  | 'admin'
  | 'unique'
  | 'not-found';

export type CafeRole = 'customer' | 'staff' | 'admin';

export type CafeUniqueKind =
  | 'cafe-coffee-builder'
  | 'cafe-work-seats'
  | 'cafe-cake-preorder'
  | 'cafe-book-events'
  | 'cafe-quick-pickup';

export interface CafeMenuItem {
  id: string;
  name: string;
  category: 'Coffee' | 'Tea & Matcha' | 'Bakery' | 'All-Day Food';
  basePrice: number;
  veg: boolean;
  allergens: string[];
  soldOut: boolean;
  description: string;
  image: string;
  rating: number;
}

export interface CafeCartItem {
  lineId: string;
  itemId: string;
  name: string;
  size: 'Small' | 'Medium' | 'Large';
  addOns: string[];
  unitPrice: number;
  qty: number;
  image: string;
  note?: string;
}

export interface CafeOrder {
  id: string;
  customerEmail: string;
  customerName: string;
  mode: 'Dine-In' | 'Takeaway';
  pickupTime?: string;
  items: { name: string; size: string; addOns: string[]; qty: number; lineTotal: number }[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  total: number;
  status: 'Placed' | 'Preparing' | 'Ready' | 'Completed';
  createdAt: string;
}

export interface CafeSeatBooking {
  id: string;
  seatLabel: string;
  plugInfo: string;
  wifiInfo: string;
  customerEmail: string;
  customerName: string;
  date: string;
  slot: string;
  guests: number;
  status: 'Confirmed' | 'Cancelled';
}

export interface CafeCakePreorder {
  id: string;
  flavour: string;
  weight: '500g' | '1kg' | '2kg';
  eggless: boolean;
  message: string;
  pickupDate: string;
  total: number;
  customerName: string;
  status: 'Scheduled (48h+ Notice)';
}

export interface CafeEventBooking {
  id: string;
  eventTitle: string;
  date: string;
  seats: number;
  guestName: string;
  status: 'Booked';
}

export interface CafeOffer {
  code: string;
  title: string;
  discountType: 'percent' | 'flat';
  value: number;
  minSubtotal: number;
  active: boolean;
}

export interface CafeAccount {
  id: string;
  name: string;
  email: string;
  role: CafeRole;
  salt: string;
  passwordHash: string;
  active: boolean;
  stamps: number;
}

export interface CafeSharedState {
  menu: CafeMenuItem[];
  orders: CafeOrder[];
  seatBookings: CafeSeatBooking[];
  cakePreorders: CafeCakePreorder[];
  eventBookings: CafeEventBooking[];
  offers: CafeOffer[];
  accounts: CafeAccount[];
  reviews: { id: string; author: string; rating: number; comment: string }[];
}

export interface CafeTemplateConfig {
  id: CafeTemplateId;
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
  baristaImage: string;
  eventImage: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  openingHours: string;
  address: string;
  phone: string;
  email: string;
  storyText: string;
  menu: CafeMenuItem[];
  uniqueFeature: {
    kind: CafeUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
  };
  faqs: { q: string; a: string }[];
}
