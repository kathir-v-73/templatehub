export type BldTemplateId =
  | 'builder-corporate'
  | 'builder-dashboard'
  | 'builder-editorial'
  | 'builder-visual'
  | 'builder-app-style';

export type BldPageId =
  | 'home'
  | 'about'
  | 'projects'
  | 'project-detail'
  | 'floor-plans'
  | 'gallery'
  | 'progress'
  | 'services'
  | 'visit'
  | 'brochure'
  | 'careers'
  | 'contact'
  | 'login'
  | 'customer'
  | 'staff'
  | 'admin'
  | 'unique'
  | 'not-found';

export type BldRole = 'customer' | 'staff' | 'admin';

export type BldUniqueKind =
  | 'bld-tower-unit'
  | 'bld-masterplan'
  | 'bld-office-planner'
  | 'bld-cost-calc'
  | 'bld-before-after';

export interface BldProject {
  id: string;
  name: string;
  location: string;
  phaseStatus: 'Ongoing' | 'Completed' | 'Upcoming';
  priceFrom: number;
  priceLabel: string;
  reraApprovalNo: string;
  completionPct: number;
  unitsAvailable: number;
  amenities: string[];
  specs: string[];
  description: string;
  elevationImg: string;
  interiorImg: string;
  floorPlanImg: string;
  progressImg: string;
}

export interface BldLead {
  id: string;
  name: string;
  email: string;
  projectInterest: string;
  type: 'Enquiry' | 'Callback';
  status: 'New' | 'Contacted';
  createdAt: string;
}

export interface BldVisit {
  id: string;
  projectId: string;
  projectName: string;
  customerEmail: string;
  customerName: string;
  date: string;
  slot: string;
  status: 'Scheduled' | 'Completed';
}

export interface BldProgressUpdate {
  id: string;
  projectId: string;
  projectName: string;
  milestone: string;
  pct: number;
  photoLabel: string;
  updatedAt: string;
}

export interface BldAccount {
  id: string;
  name: string;
  email: string;
  role: BldRole;
  salt: string;
  passwordHash: string;
  active: boolean;
}

export interface BldSharedState {
  projects: BldProject[];
  leads: BldLead[];
  visits: BldVisit[];
  progressLogs: BldProgressUpdate[];
  accounts: BldAccount[];
  bookings: { id: string; customerEmail: string; unitLabel: string; projectName: string; milestonePaid: string; nextDue: string }[];
}

export interface BldTemplateConfig {
  id: BldTemplateId;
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
  teamImage: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  projects: BldProject[];
  uniqueFeature: {
    kind: BldUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
  };
  services: { title: string; desc: string }[];
  testimonials: { name: string; role: string; quote: string }[];
  careers: { role: string; loc: string; exp: string }[];
  faqs: { q: string; a: string }[];
  helpline: string;
  email: string;
  address: string;
}
