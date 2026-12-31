export type IntTemplateId =
  | 'interior-design-corporate'
  | 'interior-design-dashboard'
  | 'interior-design-editorial'
  | 'interior-design-visual'
  | 'interior-design-app-style';

export type IntPageId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'project-detail'
  | 'ideas'
  | 'packages'
  | 'estimate'
  | 'consult'
  | 'tracking'
  | 'contact'
  | 'login'
  | 'client'
  | 'designer'
  | 'admin'
  | 'unique'
  | 'not-found';

export type IntRole = 'client' | 'designer' | 'admin';

export type IntUniqueKind =
  | 'int-room-estimator'
  | 'int-360-panorama'
  | 'int-kitchen-config'
  | 'int-office-planner'
  | 'int-style-moodboard';

export interface IntProject {
  id: string;
  title: string;
  room: 'Living Room' | 'Bedroom' | 'Kitchen' | 'Bathroom' | 'Office';
  style: string;
  budget: number;
  areaSqFt: number;
  materials: string[];
  description: string;
  image: string;
  gallery: string[];
}

export interface IntQuotation {
  id: string;
  clientEmail: string;
  clientName: string;
  title: string;
  estimatedAmount: number;
  status: 'Quotation Draft' | 'Approved Project';
  createdAt: string;
}

export interface IntMilestonePayment {
  id: string;
  quotationId: string;
  clientEmail: string;
  projectTitle: string;
  milestone: string;
  amount: number;
  status: 'Due' | 'Paid (Demo)';
}

export interface IntLead {
  id: string;
  name: string;
  email: string;
  roomScope: string;
  floorPlanFile?: string;
  status: 'New' | 'Consult Scheduled';
  createdAt: string;
}

export interface IntProgressUpdate {
  id: string;
  projectTitle: string;
  stage: string;
  pct: number;
  conceptNote: string;
  updatedAt: string;
}

export interface IntAccount {
  id: string;
  name: string;
  email: string;
  role: IntRole;
  salt: string;
  passwordHash: string;
  active: boolean;
}

export interface IntSharedState {
  projects: IntProject[];
  quotations: IntQuotation[];
  payments: IntMilestonePayment[];
  leads: IntLead[];
  updates: IntProgressUpdate[];
  packages: { name: string; ratePerSqFt: number; includes: string }[];
  accounts: IntAccount[];
}

export interface IntTemplateConfig {
  id: IntTemplateId;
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
  panoramaImage: string;
  panoramaIsRealPhoto: boolean;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  projects: IntProject[];
  ideas: { id: string; title: string; room: string; image: string }[];
  packages: { name: string; ratePerSqFt: number; includes: string }[];
  uniqueFeature: {
    kind: IntUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
  };
  services: { title: string; desc: string }[];
  testimonials: { name: string; role: string; quote: string }[];
  faqs: { q: string; a: string }[];
  helpline: string;
  email: string;
}
