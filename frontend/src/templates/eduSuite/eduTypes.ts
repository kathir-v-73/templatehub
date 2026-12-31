export type EduDomainKey = 'college' | 'online-courses' | 'coaching-center' | 'preschool';

export type EduTemplateId =
  | 'college-corporate'
  | 'college-dashboard'
  | 'college-editorial'
  | 'college-visual'
  | 'college-app-style'
  | 'online-courses-corporate'
  | 'online-courses-dashboard'
  | 'online-courses-editorial'
  | 'online-courses-visual'
  | 'online-courses-app-style'
  | 'coaching-center-corporate'
  | 'coaching-center-dashboard'
  | 'coaching-center-editorial'
  | 'coaching-center-visual'
  | 'coaching-center-app-style'
  | 'preschool-corporate'
  | 'preschool-dashboard'
  | 'preschool-editorial'
  | 'preschool-visual'
  | 'preschool-app-style';

export type EduPageId =
  | 'home'
  | 'about'
  | 'programs'
  | 'program-detail'
  | 'apply'
  | 'dashboard'
  | 'unique'
  | 'gallery'
  | 'contact';

export type EduHeroLayout = 'split' | 'dashboard' | 'editorial' | 'visual' | 'app';
export type EduCardStyle = 'classic' | 'compact' | 'hairline' | 'elevated' | 'pill';

export type UniqueFeatureKind =
  // College (5)
  | 'college-placement-tracker'
  | 'college-dept-explorer'
  | 'college-hostel-booking'
  | 'college-alumni-mentor'
  | 'college-scholarship-checker'
  // Online Courses (5)
  | 'course-video-progress'
  | 'course-timed-quiz'
  | 'course-certificate-id'
  | 'course-live-calendar'
  | 'course-career-path'
  // Coaching (5)
  | 'coaching-mock-test'
  | 'coaching-rank-charts'
  | 'coaching-batch-booking'
  | 'coaching-doubt-upload'
  | 'coaching-study-planner'
  // Preschool (5)
  | 'preschool-activity-diary'
  | 'preschool-meal-nap'
  | 'preschool-pickup-list'
  | 'preschool-milestone-journal'
  | 'preschool-visit-booking';

export interface EduImageSet {
  hero: string;
  about: string;
  prog1: string;
  prog2: string;
  prog3: string;
  feature: string;
  gallery1: string;
  gallery2: string;
}

export interface EduProgramItem {
  id: string;
  title: string;
  category: string;
  eligibilityOrLevel: string;
  durationOrTiming: string;
  seatsOrMetric: string;
  feeInr: number;
  instructorOrLead: string;
  summary: string;
  syllabus: string[];
  imageKey: 'prog1' | 'prog2' | 'prog3';
  rating: number;
}

export interface EduTestimonial {
  name: string;
  role: string;
  quote: string;
}

export interface EduNewsNotice {
  id: string;
  type: 'Notice' | 'Event' | 'Update';
  date: string;
  title: string;
  detail: string;
}

export interface EduDashboardSeed {
  demoId: string;
  userName: string;
  roleLabel: string;
  subtitle: string;
  stats: { label: string; value: string }[];
  checklistTitle: string;
  items: { id: string; title: string; meta: string; done: boolean }[];
}

export interface EduTemplateConfig {
  id: EduTemplateId;
  domain: EduDomainKey;
  variantIndex: 1 | 2 | 3 | 4 | 5;
  brandName: string;
  shortName: string;
  tagline: string;
  establishedOrBadge: string;
  helpline: string;
  email: string;
  address: string;
  heroLayout: EduHeroLayout;
  cardStyle: EduCardStyle;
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
  images: EduImageSet;
  heroTitle: string;
  heroSubtitle: string;
  heroMainCtaLabel: string;
  heroMainCtaTarget: EduPageId;
  searchPlaceholder: string;
  aboutStory: string;
  leadershipNote: string;
  whyUs: { title: string; desc?: string; description?: string }[];
  numbers: { label: string; value: string }[];
  programs: EduProgramItem[];
  testimonials: EduTestimonial[];
  news: EduNewsNotice[];
  faqs: { q: string; a: string }[];
  safetyOrPolicy: string[];
  uniqueFeature: {
    kind: UniqueFeatureKind;
    navLabel: string;
    title: string;
    subtitle: string;
    previewSummary: string;
    data: Record<string, any>;
  };
  dashboard: {
    primaryRole: EduDashboardSeed;
    secondaryRole?: EduDashboardSeed;
  };
  domainExtras: {
    navLabels?: Partial<Record<EduPageId, string>>;
    applyTitle: string;
    paymentTitle: string;
    highlightsLabel: string;
    highlights: { title: string; meta: string }[];
  };
}
