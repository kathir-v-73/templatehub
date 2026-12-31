export type ReTemplateId =
  | 'property-listings-corporate'
  | 'property-listings-dashboard'
  | 'property-listings-editorial'
  | 'property-listings-visual'
  | 'property-listings-app-style';

export type RePageId =
  | 'home'
  | 'listings'
  | 'detail'
  | 'compare'
  | 'saved'
  | 'post'
  | 'visit'
  | 'emi'
  | 'about'
  | 'contact'
  | 'login'
  | 'user'
  | 'agent'
  | 'admin'
  | 'unique'
  | 'not-found';

export type ReRole = 'customer' | 'agent' | 'admin';

export type ReUniqueKind =
  | 're-villa-tour'
  | 're-apt-map'
  | 're-rental-afford'
  | 're-comm-compare'
  | 're-plot-grid';

export interface ReProperty {
  id: string;
  title: string;
  location: string;
  type: string;
  listingMode: 'Buy' | 'Rent';
  price: number;
  sizeSqFt: number;
  bedrooms: number;
  approved: boolean;
  status: 'Available' | 'Reserved' | 'Sold / Leased';
  agentName: string;
  agentEmail: string;
  agentPhone: string;
  amenities: string[];
  description: string;
  image: string;
  gallery: string[];
  commuteMin?: number;
  mapCoords: { x: number; y: number };
}

export interface ReEnquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  customerEmail: string;
  customerName: string;
  message: string;
  status: 'New' | 'Replied';
  reply?: string;
  createdAt: string;
}

export interface ReVisitBooking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  customerEmail: string;
  customerName: string;
  date: string;
  slot: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface ReAccount {
  id: string;
  name: string;
  email: string;
  role: ReRole;
  salt: string;
  passwordHash: string;
  active: boolean;
}

export interface ReSharedState {
  properties: ReProperty[];
  enquiries: ReEnquiry[];
  visits: ReVisitBooking[];
  accounts: ReAccount[];
}

export interface ReTemplateConfig {
  id: ReTemplateId;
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
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  propertyTypes: string[];
  properties: ReProperty[];
  uniqueFeature: {
    kind: ReUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
  };
  aboutStory: string;
  helpline: string;
  email: string;
  address: string;
}
