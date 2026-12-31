export type FinDomainKey = 'bank' | 'insurance' | 'investment' | 'accounting' | 'loan-services';

export type FinTemplateId =
  | 'bank-corporate'
  | 'bank-dashboard'
  | 'bank-editorial'
  | 'bank-visual'
  | 'bank-app-style'
  | 'insurance-corporate'
  | 'insurance-dashboard'
  | 'insurance-editorial'
  | 'insurance-visual'
  | 'insurance-app-style'
  | 'investment-corporate'
  | 'investment-dashboard'
  | 'investment-editorial'
  | 'investment-visual'
  | 'investment-app-style'
  | 'accounting-corporate'
  | 'accounting-dashboard'
  | 'accounting-editorial'
  | 'accounting-visual'
  | 'accounting-app-style'
  | 'loan-services-corporate'
  | 'loan-services-dashboard'
  | 'loan-services-editorial'
  | 'loan-services-visual'
  | 'loan-services-app-style';

export type FinPageId =
  | 'home'
  | 'about'
  | 'products'
  | 'product-detail'
  | 'calculator'
  | 'apply'
  | 'dashboard'
  | 'unique'
  | 'contact'
  | 'legal';

export type FinUniqueKind =
  // Bank (5)
  | 'bank-spending-insights'
  | 'bank-savings-goals'
  | 'bank-card-freeze'
  | 'bank-bill-scheduler'
  | 'bank-senior-multilang'
  // Insurance (5)
  | 'ins-premium-estimator'
  | 'ins-plan-compare'
  | 'ins-claim-tracker'
  | 'ins-family-planner'
  | 'ins-cashless-finder'
  // Investment (5)
  | 'inv-sip-calc'
  | 'inv-goal-planner'
  | 'inv-portfolio-chart'
  | 'inv-fund-compare'
  | 'inv-virtual-trading'
  // Accounting (5)
  | 'acc-gst-invoice'
  | 'acc-quote-to-sales'
  | 'acc-stock-alerts'
  | 'acc-pnl-dashboard'
  | 'acc-due-reminders'
  // Loan (5)
  | 'loan-emi-schedule'
  | 'loan-eligibility'
  | 'loan-compare'
  | 'loan-doc-upload'
  | 'loan-prepayment';

export interface FinImageSet {
  hero: string;
  about: string;
  prod1: string;
  prod2: string;
  prod3: string;
  feature: string;
}

export interface FinProductItem {
  id: string;
  title: string;
  category: string;
  rateOrFeeLabel: string;
  eligibilityOrTerms: string;
  summary: string;
  highlights: string[];
  imageKey: 'prod1' | 'prod2' | 'prod3';
}

export interface FinTemplateConfig {
  id: FinTemplateId;
  domain: FinDomainKey;
  variantIndex: 1 | 2 | 3 | 4 | 5;
  brandName: string;
  shortName: string;
  tagline: string;
  trustBadge: string;
  helpline: string;
  email: string;
  address: string;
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
  images: FinImageSet;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  quickActions: { label: string; target: FinPageId }[];
  aboutStory: string;
  securityPillars: string[];
  howItWorks: { step: string; desc: string }[];
  products: FinProductItem[];
  calculatorMode: 'emi' | 'sip' | 'gst' | 'premium';
  calculatorTitle: string;
  testimonials: { name: string; role: string; quote: string }[];
  faqs: { q: string; a: string }[];
  dashboardSeed: {
    demoId: string;
    userName: string;
    accountLabel: string;
    balanceOrSummary: string;
    notifications: string[];
    transactionsOrItems: { id: string; date: string; label: string; amount: string; status: string }[];
  };
  uniqueFeature: {
    kind: FinUniqueKind;
    navLabel: string;
    title: string;
    subtitle: string;
    data: Record<string, any>;
  };
  branchOrLocator: { name: string; city: string; hours: string; code: string }[];
}
