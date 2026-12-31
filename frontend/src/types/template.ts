export type BaseLayoutId =
  | 'corporate'
  | 'dashboard'
  | 'editorial'
  | 'visual'
  | 'app-style';

export type NavMode =
  | 'top'
  | 'bottom'
  | 'left-sidebar'
  | 'right-sidebar'
  | 'icon-rail'
  | 'expandable-sidebar'
  | 'hamburger-drawer'
  | 'mega-menu'
  | 'floating-dock';

export type AnimationType =
  | 'none'
  | 'fade-up'
  | 'fade-in'
  | 'slide-left'
  | 'slide-right'
  | 'zoom-in'
  | 'stagger';

export type AnimationSpeed = 'fast' | 'normal' | 'slow';
export type HoverEffect = 'none' | 'lift' | 'scale' | 'glow' | 'border';
export type ShadowLevel = 'none' | 'sm' | 'md' | 'lg' | 'glow';

export interface TemplateThemeTokens {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  fontHeading: string;
  fontBody: string;
  baseFontSize: number;
  radius: number;
  shadow: ShadowLevel;
  sectionPaddingY: number;
  containerWidth: number;
  animationType: AnimationType;
  animationSpeed: AnimationSpeed;
  hoverEffect: HoverEffect;
  archetype?: string;
  surfacePattern?: string;
  glassBlur?: number;
  studioAnimId?: string;
  studioAnimTarget?: 'cards' | 'all' | 'buttons' | 'hero';
  studioAnimDuration?: number;
}

export type SectionType =
  | 'hero'
  | 'stats'
  | 'features'
  | 'directory-finder'
  | 'booking-scheduler'
  | 'catalog-grid'
  | 'menu-pricing'
  | 'calculator'
  | 'schedule-itinerary'
  | 'showcase-gallery'
  | 'spec-matrix'
  | 'testimonials'
  | 'faq'
  | 'cta'
  | 'footer';

export interface ElementStyleOverride {
  color?: string;
  backgroundColor?: string;
  fontSize?: number;
  fontWeight?: number;
  textAlign?: 'left' | 'center' | 'right';
  padding?: number;
  borderRadius?: number;
  shadow?: ShadowLevel;
}

export interface TemplateSection {
  id: string;
  type: SectionType;
  label: string;
  visible: boolean;
  variant?: string;
  animation?: AnimationType;
  animationSpeed?: AnimationSpeed;
  style?: {
    background?: string;
    textColor?: string;
    paddingY?: number;
    textAlign?: 'left' | 'center' | 'right';
  };
  content: Record<string, any>;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  children?: { label: string; description: string; href: string }[];
}

export interface DomainConfig {
  id: string;
  categoryId: string;
  name: string;
  tagline: string;
  brandName: string;
  logoIcon: string;
  defaultTheme: Partial<TemplateThemeTokens>;
  navItems: NavItem[];
  ctaLabel: string;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    stats: { label: string; value: string }[];
  };
  features: { title: string; description: string; icon: string }[];
  domainSections: TemplateSection[];
  testimonials: { name: string; role: string; quote: string; rating: number }[];
  faq: { question: string; answer: string }[];
  footer: {
    description: string;
    address: string;
    phone: string;
    email: string;
    columns: { title: string; links: string[] }[];
  };
}

export interface CategoryConfig {
  id: string;
  name: string;
  icon: string;
  description: string;
  accentColor: string;
  domains: DomainConfig[];
}

export interface BaseLayoutMeta {
  id: BaseLayoutId;
  name: string;
  subtitle: string;
  description: string;
  defaultNavMode: NavMode;
  badgeColor: string;
}

export interface TemplateDocument {
  id: string;
  categoryId: string;
  domainId: string;
  layoutId: BaseLayoutId;
  name: string;
  navMode: NavMode;
  brandName: string;
  logoIcon: string;
  navItems: NavItem[];
  ctaLabel: string;
  theme: TemplateThemeTokens;
  themeCustomized?: boolean;
  sections: TemplateSection[];
  elementOverrides: Record<string, ElementStyleOverride>;
  customCss: string;
  updatedAt?: string;
}
