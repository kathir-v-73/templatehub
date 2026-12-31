export type EcomDomainKey = 'fashion' | 'electronics' | 'grocery' | 'furniture' | 'beauty';

export type EcomTemplateId =
  | 'fashion-corporate'
  | 'fashion-dashboard'
  | 'fashion-editorial'
  | 'fashion-visual'
  | 'fashion-app-style'
  | 'electronics-corporate'
  | 'electronics-dashboard'
  | 'electronics-editorial'
  | 'electronics-visual'
  | 'electronics-app-style'
  | 'grocery-corporate'
  | 'grocery-dashboard'
  | 'grocery-editorial'
  | 'grocery-visual'
  | 'grocery-app-style'
  | 'furniture-corporate'
  | 'furniture-dashboard'
  | 'furniture-editorial'
  | 'furniture-visual'
  | 'furniture-app-style'
  | 'beauty-corporate'
  | 'beauty-dashboard'
  | 'beauty-editorial'
  | 'beauty-visual'
  | 'beauty-app-style';

export type EcomPageId =
  | 'home'
  | 'category'
  | 'products'
  | 'product-detail'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'tracking'
  | 'returns'
  | 'help'
  | 'login'
  | 'user'
  | 'staff'
  | 'admin'
  | 'unique'
  | 'not-found';

export type EcomRole = 'customer' | 'staff' | 'admin';

export type EcomUniqueKind =
  // Fashion (5)
  | 'fashion-size-finder'
  | 'fashion-outfit-builder'
  | 'fashion-quick-view'
  | 'fashion-drop-countdown'
  | 'fashion-style-quiz'
  // Electronics (5)
  | 'elec-compare'
  | 'elec-spec-filters'
  | 'elec-compatibility'
  | 'elec-emi-calc'
  | 'elec-warranty-reg'
  // Grocery (5)
  | 'groc-subscription'
  | 'groc-delivery-slots'
  | 'groc-recipe-cart'
  | 'groc-farm-source'
  | 'groc-quick-reorder'
  // Furniture (5)
  | 'furn-room-fit'
  | 'furn-configurator'
  | 'furn-room-sets'
  | 'furn-assembly-booking'
  | 'furn-dimensions'
  // Beauty (5)
  | 'bty-skin-quiz'
  | 'bty-shade-finder'
  | 'bty-ingredients'
  | 'bty-routine-builder'
  | 'bty-refill-reminders';

export interface EcomImageSet {
  hero: string;
  prod1: string;
  prod2: string;
  prod3: string;
  prod4: string;
  feature: string;
}

export interface EcomProductColor {
  name: string;
  hex: string;
}

export interface EcomProduct {
  id: string;
  sku: string;
  title: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  stock: number;
  variants: string[];
  colors?: EcomProductColor[];
  badge?: string;
  description: string;
  specs: string[];
  imageKey: 'prod1' | 'prod2' | 'prod3' | 'prod4';
  imageUrl?: string;
  gallery?: string[];
}

export interface EcomCartItem {
  productId: string;
  variant: string;
  qty: number;
}

export interface EcomOrder {
  id: string;
  customerEmail: string;
  customerName: string;
  isGuest: boolean;
  items: { productId: string; title: string; variant: string; qty: number; price: number }[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'Placed' | 'Packed' | 'Shipped' | 'Delivered';
  createdAt: string;
  shippingAddress: string;
  assignedStaffEmail?: string;
}

export interface EcomReturnReq {
  id: string;
  orderId: string;
  customerEmail: string;
  reason: string;
  status: 'Requested' | 'Approved' | 'Refunded (Demo)';
  createdAt: string;
}

export interface EcomSupportQuery {
  id: string;
  customerEmail: string;
  subject: string;
  message: string;
  reply?: string;
  status: 'Open' | 'Resolved';
  createdAt: string;
}

export interface EcomCoupon {
  code: string;
  pct: number;
  active: boolean;
}

export interface EcomAccountRecord {
  id: string;
  name: string;
  email: string;
  role: EcomRole;
  salt: string;
  passwordHash: string;
  active: boolean;
  addresses?: string[];
}

export interface EcomSharedState {
  products: EcomProduct[];
  orders: EcomOrder[];
  returns: EcomReturnReq[];
  queries: EcomSupportQuery[];
  coupons: EcomCoupon[];
  accounts: EcomAccountRecord[];
  storeSettings: {
    storeName: string;
    freeShippingAbove: number;
    taxPct: number;
    maintenanceBanner: string;
  };
}

export interface EcomTemplateConfig {
  id: EcomTemplateId;
  domain: EcomDomainKey;
  variantIndex: 1 | 2 | 3 | 4 | 5;
  brandName: string;
  shortName: string;
  tagline: string;
  heroLayout: 'split' | 'dashboard' | 'editorial' | 'visual' | 'app';
  cardStyle: 'classic' | 'compact' | 'hairline' | 'elevated' | 'pill';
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
  images: EcomImageSet;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  categories: string[];
  products: EcomProduct[];
  uniqueFeature: {
    kind: EcomUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
    data: Record<string, any>;
  };
  faqs: { q: string; a: string }[];
  helpline: string;
  supportEmail: string;
}
