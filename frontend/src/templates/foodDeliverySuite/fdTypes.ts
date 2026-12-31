export type FdRole = 'customer' | 'restaurant' | 'partner' | 'admin';

export type FdOrderStatus =
  | 'Placed'
  | 'Accepted'
  | 'Preparing'
  | 'Ready'
  | 'Picked up'
  | 'Delivered'
  | 'Cancelled';

export type FdPageId =
  | 'home'
  | 'search'
  | 'restaurant'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'orders'
  | 'account'
  | 'login'
  | 'partner-rest'
  | 'partner-delivery'
  | 'admin'
  | 'not-found';

export interface FdAddOn {
  id: string;
  name: string;
  price: number;
}

export interface FdDish {
  id: string;
  restaurantId: string;
  name: string;
  category: 'Starters' | 'Mains' | 'Sides & Breads' | 'Desserts & Drinks';
  price: number;
  veg: boolean;
  bestseller: boolean;
  soldOut: boolean;
  description: string;
  image: string;
  addOns: FdAddOn[];
}

export interface FdRestaurant {
  id: string;
  name: string;
  cuisine: string;
  area: string;
  rating: number;
  etaMins: number;
  costForTwo: number;
  pureVeg: boolean;
  open: boolean;
  prepMins: number;
  image: string;
  dishes: FdDish[];
}

export interface FdCartLine {
  lineId: string;
  restaurantId: string;
  dishId: string;
  qty: number;
  addOnIds: string[];
}

export interface FdBillBreakdown {
  itemTotal: number;
  discount: number;
  discountedSubtotal: number;
  tax: number;
  deliveryFee: number;
  platformFee: number;
  total: number;
}

export interface FdOrder {
  id: string;
  idempotencyKey?: string;
  customerEmail: string;
  customerName: string;
  restaurantId: string;
  restaurantName: string;
  partnerEmail?: string;
  partnerName?: string;
  address: string;
  instructions: string;
  paymentMethod: 'UPI (Demo)' | 'Card (Demo)' | 'Cash on Delivery (Demo)';
  items: { dishId: string; name: string; qty: number; unitPrice: number; addOns: string[]; lineTotal: number }[];
  couponCode?: string;
  bill: FdBillBreakdown;
  status: FdOrderStatus;
  prepMins: number;
  rating?: number;
  refundStatus: 'None' | 'Requested' | 'Refunded (Demo)';
  helpNote?: string;
  createdAt: string;
}

export interface FdCoupon {
  code: string;
  title: string;
  discountType: 'percent' | 'flat';
  value: number;
  minItemTotal: number;
  active: boolean;
}

export interface FdAccount {
  id: string;
  name: string;
  email: string;
  role: FdRole;
  restaurantId?: string;
  salt: string;
  passwordHash: string;
  active: boolean;
  addresses: string[];
  favourites: string[];
}

export interface FdDatabase {
  restaurants: FdRestaurant[];
  orders: FdOrder[];
  coupons: FdCoupon[];
  accounts: FdAccount[];
}

export interface FdThemePalette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  primary: string;
  accent: string;
  border: string;
  headingFont: string;
  bodyFont: string;
}

export interface FdVariantConfig {
  id: 'food-delivery-corporate' | 'food-delivery-dashboard' | 'food-delivery-editorial' | 'food-delivery-visual' | 'food-delivery-app-style';
  layoutId: 'corporate' | 'dashboard' | 'editorial' | 'visual' | 'app-style';
  brandName: string;
  badge: string;
  headline: string;
  subheadline: string;
  heroImage: string;
  locations: string[];
  cuisines: string[];
  coupons: FdCoupon[];
  restaurants: FdRestaurant[];
  palette: FdThemePalette;
  liveEvents: string[];
  stats: { label: string; value: string }[];
  specialWidgetTitle: string;
}

