import { DomainConfig, NavItem, TemplateSection } from '../types/template';

export interface DomainSeed {
  id: string;
  categoryId: string;
  name: string;
  brandName: string;
  tagline: string;
  logoIcon: string;
  primary: string;
  secondary: string;
  accent: string;
  fontHeading?: string;
  fontBody?: string;
  image: string;
  ctaLabel: string;
  badge: string;
  headline: string;
  subheadline: string;
  stats: { label: string; value: string }[];
  features: { title: string; description: string; icon: string }[];
  domainSections: TemplateSection[];
  testimonials?: { name: string; role: string; quote: string; rating: number }[];
  faq?: { question: string; answer: string }[];
  address?: string;
  phone?: string;
  email?: string;
}

export function createDomain(seed: DomainSeed): DomainConfig {
  const navItems: NavItem[] = [
    { id: 'home', label: 'Overview', href: '#sec-hero', icon: 'home' },
    { id: 'features', label: 'Services', href: '#sec-features', icon: 'layers' },
    {
      id: 'interactive',
      label: seed.domainSections[0]?.label || 'Explore',
      href: `#${seed.domainSections[0]?.id || 'sec-features'}`,
      icon: seed.logoIcon,
    },
    { id: 'reviews', label: 'Reviews', href: '#sec-testimonials', icon: 'star' },
    { id: 'faq', label: 'FAQ', href: '#sec-faq', icon: 'book' },
  ];

  return {
    id: seed.id,
    categoryId: seed.categoryId,
    name: seed.name,
    tagline: seed.tagline,
    brandName: seed.brandName,
    logoIcon: seed.logoIcon,
    defaultTheme: {
      primary: seed.primary,
      secondary: seed.secondary,
      accent: seed.accent,
      fontHeading: seed.fontHeading || "'Plus Jakarta Sans', system-ui, sans-serif",
      fontBody: seed.fontBody || "'Inter', system-ui, sans-serif",
    },
    navItems,
    ctaLabel: seed.ctaLabel,
    hero: {
      badge: seed.badge,
      headline: seed.headline,
      subheadline: seed.subheadline,
      primaryCta: seed.ctaLabel,
      secondaryCta: 'Explore Services',
      image: seed.image,
      stats: seed.stats,
    },
    features: seed.features,
    domainSections: seed.domainSections,
    testimonials: seed.testimonials || [
      {
        name: 'Elena Vance',
        role: `${seed.name} Client`,
        quote: `${seed.brandName} delivered an effortless, transparent experience from our very first interaction.`,
        rating: 5,
      },
      {
        name: 'Marcus Chen',
        role: 'Operations Director',
        quote: 'Reliable, fast, and remarkably attentive to every detail. Easily our top recommendation.',
        rating: 5,
      },
      {
        name: 'Priya Nair',
        role: 'Verified Member',
        quote: 'The clarity and speed of service set a completely new benchmark in this industry.',
        rating: 5,
      },
    ],
    faq: seed.faq || [
      {
        question: `How do I get started with ${seed.brandName}?`,
        answer: `Simply use the interactive booking or inquiry form above, or click "${seed.ctaLabel}" to connect with our team within minutes.`,
      },
      {
        question: 'Are pricing and schedules transparent?',
        answer: 'Yes. All plans, availability windows, and service specifications are published upfront with zero hidden fees.',
      },
      {
        question: 'Can I modify or reschedule my request?',
        answer: 'Absolutely—you can update or reschedule anytime with instant confirmation.',
      },
    ],
    footer: {
      description: seed.tagline,
      address: seed.address || '450 Innovation Way, Suite 300',
      phone: seed.phone || '+1 (555) 234-8910',
      email: seed.email || `hello@${seed.id.replace(/-/g, '')}.com`,
      columns: [
        { title: 'Services', links: seed.features.map((f) => f.title) },
        { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Contact'] },
        { title: 'Resources', links: ['Help Center', 'Privacy Policy', 'Terms of Use'] },
      ],
    },
  };
}
