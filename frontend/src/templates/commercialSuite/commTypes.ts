export type CommTemplateId =
  | 'commercial-space-corporate'
  | 'commercial-space-dashboard'
  | 'commercial-space-editorial'
  | 'commercial-space-visual'
  | 'commercial-space-app-style';

export type CommPageId =
  | 'home'
  | 'spaces'
  | 'detail'
  | 'compare'
  | 'saved'
  | 'visit'
  | 'booking'
  | 'calculator'
  | 'list-space'
  | 'contact'
  | 'login'
  | 'tenant'
  | 'owner'
  | 'agent'
  | 'admin'
  | 'unique'
  | 'not-found';

export type CommRole = 'tenant' | 'owner' | 'agent' | 'admin';

export type CommUniqueKind =
  | 'comm-seat-calc'
  | 'comm-retail-footfall'
  | 'comm-cowork-book'
  | 'comm-warehouse-match'
  | 'comm-event-hourly';

export interface CommSpace {
  id: string;
  title: string;
  location: string;
  spaceType: string;
  dealMode: 'Rent' | 'Sale';
  areaSqFt: number;
  price: number;
  deposit: number;
  maintenance: number;
  availability: 'Immediate' | 'Next Month' | 'Booked';
  approved: boolean;
  parkingBays: number;
  powerKva: number;
  clearHeightFt: number;
  loadingDock: boolean;
  amenities: string[];
  description: string;
  image: string;
  floorPlanImg: string;
  gallery: string[];
  mapCoords: { x: number; y: number };
}

export interface CommBookingReq {
  id: string;
  spaceId: string;
  spaceTitle: string;
  tenantEmail: string;
  tenantName: string;
  startDate: string;
  totalEstimate: number;
  status: 'Pending Owner' | 'Approved' | 'Rejected';
  createdAt: string;
}

export interface CommVisit {
  id: string;
  spaceId: string;
  spaceTitle: string;
  visitorEmail: string;
  visitorName: string;
  date: string;
  slot: string;
  status: 'Scheduled' | 'Completed';
}

export interface CommInvoice {
  id: string;
  tenantEmail: string;
  spaceTitle: string;
  label: string;
  amount: number;
  status: 'Due' | 'Paid (Demo)';
}

export interface CommAccount {
  id: string;
  name: string;
  email: string;
  role: CommRole;
  salt: string;
  passwordHash: string;
  active: boolean;
}

export interface CommSharedState {
  spaces: CommSpace[];
  bookings: CommBookingReq[];
  visits: CommVisit[];
  invoices: CommInvoice[];
  coworkSlots: { unit: string; date: string; slot: string; userName: string }[];
  eventSlots: { hall: string; date: string; startHour: number; hours: number; hostName: string }[];
  accounts: CommAccount[];
}

export interface CommTemplateConfig {
  id: CommTemplateId;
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
  spaceTypes: string[];
  spaces: CommSpace[];
  uniqueFeature: {
    kind: CommUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
  };
  faqs: { q: string; a: string }[];
  helpline: string;
  email: string;
}
