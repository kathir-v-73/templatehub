export type RntTemplateId =
  | 'rentals-corporate'
  | 'rentals-dashboard'
  | 'rentals-editorial'
  | 'rentals-visual'
  | 'rentals-app-style';

export type RntPageId =
  | 'home'
  | 'listings'
  | 'detail'
  | 'saved'
  | 'visit'
  | 'booking'
  | 'agreement'
  | 'payments'
  | 'maintenance'
  | 'list-property'
  | 'help'
  | 'login'
  | 'tenant'
  | 'owner'
  | 'staff'
  | 'admin'
  | 'unique'
  | 'not-found';

export type RntRole = 'tenant' | 'owner' | 'staff' | 'admin';

export type RntUniqueKind =
  | 'rnt-family-nearby'
  | 'rnt-pg-beds'
  | 'rnt-coliving-match'
  | 'rnt-vacation-cal'
  | 'rnt-comm-lease';

export interface RntProperty {
  id: string;
  title: string;
  location: string;
  type: string;
  furnishing: 'Furnished' | 'Semi-Furnished' | 'Unfurnished';
  availability: 'Immediate' | 'Next Month' | 'Booked';
  monthlyRent: number;
  deposit: number;
  maintenanceFee: number;
  utilityEstimate: number;
  approved: boolean;
  ownerEmail: string;
  ownerName: string;
  amenities: string[];
  rules: string[];
  cancellationPolicy: string;
  description: string;
  image: string;
  gallery: string[];
}

export interface RntApplication {
  id: string;
  propertyId: string;
  propertyTitle: string;
  tenantEmail: string;
  tenantName: string;
  moveInDate: string;
  moveOutDate?: string;
  monthlyTotal: number;
  initialMoveInTotal: number;
  status: 'Pending Owner' | 'Approved' | 'Rejected';
  createdAt: string;
}

export interface RntRentDue {
  id: string;
  tenantEmail: string;
  propertyTitle: string;
  monthLabel: string;
  amount: number;
  status: 'Due' | 'Paid (Demo)';
  receiptId?: string;
}

export interface RntMaintenanceReq {
  id: string;
  tenantEmail: string;
  propertyTitle: string;
  issue: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  staffNote?: string;
  createdAt: string;
}

export interface RntVisit {
  id: string;
  propertyId: string;
  propertyTitle: string;
  visitorEmail: string;
  visitorName: string;
  date: string;
  slot: string;
  status: 'Scheduled' | 'Completed';
}

export interface RntDispute {
  id: string;
  partyEmail: string;
  subject: string;
  status: 'Open' | 'Resolved';
  resolution?: string;
}

export interface RntAccount {
  id: string;
  name: string;
  email: string;
  role: RntRole;
  salt: string;
  passwordHash: string;
  active: boolean;
}

export interface RntSharedState {
  properties: RntProperty[];
  applications: RntApplication[];
  rentDues: RntRentDue[];
  maintenance: RntMaintenanceReq[];
  visits: RntVisit[];
  disputes: RntDispute[];
  vacationBookings: { propertyId: string; startDate: string; endDate: string; guestName: string }[];
  accounts: RntAccount[];
}

export interface RntTemplateConfig {
  id: RntTemplateId;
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
  rentalTypes: string[];
  properties: RntProperty[];
  uniqueFeature: {
    kind: RntUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
  };
  faqs: { q: string; a: string }[];
  helpline: string;
  email: string;
}
