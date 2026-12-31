import {
  BaseLayoutId,
  DomainConfig,
  TemplateDocument,
  TemplateSection,
  TemplateThemeTokens,
} from '../types/template';
import { getLayoutMeta } from '../data/layouts';
import { CATEGORY_LAYOUT_IMAGES } from '../data/presets';

const DEFAULT_TOKENS: TemplateThemeTokens = {
  primary: '#0284c7',
  secondary: '#0f172a',
  accent: '#06b6d4',
  background: '#f8fafc',
  surface: '#ffffff',
  text: '#0f172a',
  muted: '#64748b',
  border: '#e2e8f0',
  fontHeading: "'Plus Jakarta Sans', system-ui, sans-serif",
  fontBody: "'Inter', system-ui, sans-serif",
  baseFontSize: 16,
  radius: 12,
  shadow: 'md',
  sectionPaddingY: 68,
  containerWidth: 1180,
  animationType: 'fade-up',
  animationSpeed: 'normal',
  hoverEffect: 'lift',
};

function getLayoutTokenOverrides(layoutId: BaseLayoutId): Partial<TemplateThemeTokens> {
  switch (layoutId) {
    case 'corporate':
      return {
        radius: 10,
        shadow: 'md',
        animationType: 'fade-up',
        hoverEffect: 'lift',
      };
    case 'dashboard':
      return {
        radius: 12,
        shadow: 'sm',
        sectionPaddingY: 36,
        containerWidth: 1280,
        animationType: 'fade-in',
        hoverEffect: 'border',
      };
    case 'editorial':
      return {
        fontHeading: "'Playfair Display', Georgia, serif",
        fontBody: "'Inter', system-ui, sans-serif",
        radius: 4,
        shadow: 'none',
        sectionPaddingY: 88,
        animationType: 'fade-up',
        hoverEffect: 'none',
      };
    case 'visual':
      return {
        fontHeading: "'Space Grotesk', system-ui, sans-serif",
        fontBody: "'DM Sans', system-ui, sans-serif",
        radius: 16,
        shadow: 'lg',
        animationType: 'zoom-in',
        hoverEffect: 'glow',
      };
    case 'app-style':
      return {
        fontHeading: "'Outfit', system-ui, sans-serif",
        fontBody: "'Manrope', system-ui, sans-serif",
        radius: 20,
        shadow: 'md',
        sectionPaddingY: 48,
        containerWidth: 980,
        animationType: 'slide-left',
        hoverEffect: 'scale',
      };
  }
}

export function buildTemplateDocument(
  domain: DomainConfig,
  layoutId: BaseLayoutId
): TemplateDocument {
  const layoutMeta = getLayoutMeta(layoutId);
  const layoutTokens = getLayoutTokenOverrides(layoutId);

  const theme: TemplateThemeTokens = {
    ...DEFAULT_TOKENS,
    ...domain.defaultTheme,
    ...layoutTokens,
  };

  // Preserve domain's heading font if editorial/visual don't override intentionally,
  // while keeping editorial distinct with serif if domain uses sans
  if (layoutId === 'editorial' && !domain.defaultTheme.fontHeading?.includes('Playfair')) {
    theme.fontHeading = "'Playfair Display', Georgia, serif";
  }

  const pool = CATEGORY_LAYOUT_IMAGES[domain.categoryId] || [];
  const layoutIdx = ['corporate', 'dashboard', 'editorial', 'visual', 'app-style'].indexOf(layoutId);
  const domainHash = domain.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const uniqueHeroImage =
    layoutIdx === 0
      ? domain.hero.image
      : pool.length > 0
      ? pool[(domainHash + layoutIdx) % pool.length]
      : domain.hero.image;

  const baseSections: TemplateSection[] = [
    {
      id: 'sec-hero',
      type: 'hero',
      label: 'Hero Banner',
      visible: true,
      variant: layoutId,
      content: { ...domain.hero, image: uniqueHeroImage },
    },
    {
      id: 'sec-stats',
      type: 'stats',
      label: 'Key Metrics',
      visible: true,
      content: { items: domain.hero.stats },
    },
    {
      id: 'sec-features',
      type: 'features',
      label: 'Core Capabilities',
      visible: true,
      content: {
        eyebrow: 'Why Choose Us',
        title: `Built for Modern ${domain.name}`,
        subtitle: domain.tagline,
        items: domain.features,
      },
    },
    ...domain.domainSections.map((s) => ({
      ...s,
      content: JSON.parse(JSON.stringify(s.content)),
    })),
    {
      id: 'sec-testimonials',
      type: 'testimonials',
      label: 'Client Testimonials',
      visible: true,
      content: {
        eyebrow: 'Trusted Voices',
        title: 'What People Say',
        items: domain.testimonials,
      },
    },
    {
      id: 'sec-faq',
      type: 'faq',
      label: 'Frequently Asked Questions',
      visible: true,
      content: {
        eyebrow: 'Answers',
        title: 'Common Questions',
        items: domain.faq,
      },
    },
    {
      id: 'sec-cta',
      type: 'cta',
      label: 'Call to Action',
      visible: true,
      content: {
        title: `Ready to Experience ${domain.brandName}?`,
        subtitle: domain.tagline,
        primaryCta: domain.hero.primaryCta,
        secondaryCta: domain.hero.secondaryCta,
      },
    },
    {
      id: 'sec-footer',
      type: 'footer',
      label: 'Footer',
      visible: true,
      content: {
        brandName: domain.brandName,
        ...domain.footer,
      },
    },
  ];

  // Layout-specific section ordering so each of the 5 layouts feels structurally distinct
  let sections = baseSections;
  if (layoutId === 'dashboard') {
    // Dashboard puts Key Metrics & Domain Interactive Sections right up front
    const hero = baseSections[0];
    const stats = baseSections[1];
    const domainSecs = baseSections.slice(3, 3 + domain.domainSections.length);
    const features = baseSections[2];
    const rest = baseSections.slice(3 + domain.domainSections.length);
    sections = [stats, hero, ...domainSecs, features, ...rest];
  }

  return {
    id: `${domain.id}-${layoutId}`,
    categoryId: domain.categoryId,
    domainId: domain.id,
    layoutId,
    name: `${domain.name} — ${layoutMeta.name}`,
    navMode: layoutMeta.defaultNavMode,
    brandName: domain.brandName,
    logoIcon: domain.logoIcon,
    navItems: domain.navItems.map((n) => ({ ...n })),
    ctaLabel: domain.ctaLabel,
    theme,
    sections,
    elementOverrides: {},
    customCss: '',
  };
}
