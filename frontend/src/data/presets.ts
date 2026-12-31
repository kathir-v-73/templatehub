export interface ColorPalettePreset {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
}

export const COLOR_PALETTES: ColorPalettePreset[] = [
  {
    id: 'ocean-trust',
    name: 'Ocean Trust',
    primary: '#0284c7',
    secondary: '#0f172a',
    accent: '#06b6d4',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#64748b',
    border: '#e2e8f0',
  },
  {
    id: 'emerald-care',
    name: 'Emerald Care',
    primary: '#059669',
    secondary: '#064e3b',
    accent: '#34d399',
    background: '#f4fbf7',
    surface: '#ffffff',
    text: '#0f172a',
    muted: '#475569',
    border: '#d1fae5',
  },
  {
    id: 'royal-indigo',
    name: 'Royal Indigo',
    primary: '#4f46e5',
    secondary: '#1e1b4b',
    accent: '#8b5cf6',
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#111827',
    muted: '#6b7280',
    border: '#e5e7eb',
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian Gold',
    primary: '#d97706',
    secondary: '#18181b',
    accent: '#f59e0b',
    background: '#09090b',
    surface: '#18181b',
    text: '#fafafa',
    muted: '#a1a1aa',
    border: '#27272a',
  },
  {
    id: 'crimson-studio',
    name: 'Crimson Studio',
    primary: '#e11d48',
    secondary: '#1f2937',
    accent: '#fb7185',
    background: '#fffbfb',
    surface: '#ffffff',
    text: '#111827',
    muted: '#6b7280',
    border: '#ffe4e6',
  },
  {
    id: 'midnight-cyber',
    name: 'Midnight Cyber',
    primary: '#38bdf8',
    secondary: '#020617',
    accent: '#a855f7',
    background: '#020617',
    surface: '#0f172a',
    text: '#f8fafc',
    muted: '#94a3b8',
    border: '#1e293b',
  },
  {
    id: 'warm-editorial',
    name: 'Warm Editorial',
    primary: '#92400e',
    secondary: '#292524',
    accent: '#d97706',
    background: '#faf8f5',
    surface: '#ffffff',
    text: '#1c1917',
    muted: '#78716c',
    border: '#e7e5e4',
  },
];

export const FONT_PAIRS: { id: string; label: string; heading: string; body: string }[] = [
  {
    id: 'jakarta-inter',
    label: 'Plus Jakarta + Inter',
    heading: "'Plus Jakarta Sans', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
  },
  {
    id: 'playfair-inter',
    label: 'Playfair Display + Inter',
    heading: "'Playfair Display', Georgia, serif",
    body: "'Inter', system-ui, sans-serif",
  },
  {
    id: 'space-dm',
    label: 'Space Grotesk + DM Sans',
    heading: "'Space Grotesk', system-ui, sans-serif",
    body: "'DM Sans', system-ui, sans-serif",
  },
  {
    id: 'cormorant-lora',
    label: 'Cormorant + Lora',
    heading: "'Cormorant Garamond', Georgia, serif",
    body: "'Lora', Georgia, serif",
  },
  {
    id: 'outfit-manrope',
    label: 'Outfit + Manrope',
    heading: "'Outfit', system-ui, sans-serif",
    body: "'Manrope', system-ui, sans-serif",
  },
  {
    id: 'sora-ibm',
    label: 'Sora + IBM Plex Sans',
    heading: "'Sora', system-ui, sans-serif",
    body: "'IBM Plex Sans', system-ui, sans-serif",
  },
];

// Clean inline SVG paths so exported standalone HTML has crisp icons without external icon libraries
export const TEMPLATE_ICONS: Record<string, string> = {
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  stethoscope: '<path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  graduation: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
  chart: '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  factory: '<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
};

export function renderIconSvg(iconKey: string, size = 20): string {
  const path = TEMPLATE_ICONS[iconKey] || TEMPLATE_ICONS.sparkles;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}

export const STOCK_MEDIA_PRESETS: { label: string; category: string; url: string }[] = [
  { label: 'Modern Hospital Atrium', category: 'Health Care', url: '/images/open-source/hospital/1.jpg' },
  { label: 'Medical Consultation', category: 'Health Care', url: '/images/open-source/hospital/2.jpg' },
  { label: 'University Campus', category: 'Education', url: '/images/open-source/college/3.jpg' },
  { label: 'Modern Finance Office', category: 'Finance', url: '/images/open-source/bank/4.jpg' },
  { label: 'Minimal Fashion Store', category: 'E-commerce', url: '/images/open-source/fashion/5.jpg' },
  { label: 'Luxury Architectural Home', category: 'Real Estate', url: '/images/open-source/property-listings/6.jpg' },
  { label: 'Fine Dining Table', category: 'Food & Restaurant', url: '/images/open-source/fine-dining/1.jpg' },
  { label: 'Coastal Resort Pool', category: 'Travel', url: '/images/open-source/resort/2.jpg' },
  { label: 'Tech Workspace & Code', category: 'Technology', url: '/images/open-source/saas/3.jpg' },
  { label: 'Athletic Gym Studio', category: 'Fitness', url: '/images/open-source/gym/4.jpg' },
  { label: 'Precision Manufacturing', category: 'Manufacturing', url: '/images/open-source/machinery/5.jpg' },
];

export const CATEGORY_LAYOUT_IMAGES: Record<string, string[]> = {
  healthcare: [
    '/images/open-source/hospital/1.jpg',
    '/images/open-source/dental-clinic/2.jpg',
    '/images/open-source/pharmacy/3.jpg',
    '/images/open-source/diagnostic-lab/4.jpg',
    '/images/open-source/telemedicine/5.jpg',
  ],
  education: [
    '/images/open-source/school/1.jpg',
    '/images/open-source/college/2.jpg',
    '/images/open-source/online-courses/3.jpg',
    '/images/open-source/coaching-center/4.jpg',
    '/images/open-source/preschool/5.jpg',
  ],
  finance: [
    '/images/open-source/bank/1.jpg',
    '/images/open-source/insurance/2.jpg',
    '/images/open-source/investment/3.jpg',
    '/images/open-source/accounting/4.jpg',
    '/images/open-source/loan-services/5.jpg',
  ],
  ecommerce: [
    '/images/open-source/fashion/1.jpg',
    '/images/open-source/electronics/2.jpg',
    '/images/open-source/grocery/3.jpg',
    '/images/open-source/furniture/4.jpg',
    '/images/open-source/beauty/5.jpg',
  ],
  'real-estate': [
    '/images/open-source/property-listings/1.jpg',
    '/images/open-source/builder/2.jpg',
    '/images/open-source/rentals/3.jpg',
    '/images/open-source/interior-design/4.jpg',
    '/images/open-source/commercial-space/5.jpg',
  ],
  'food-restaurant': [
    '/images/open-source/cafe/1.jpg',
    '/images/open-source/bakery/2.jpg',
    '/images/open-source/food-delivery/3.jpg',
    '/images/open-source/catering/4.jpg',
    '/images/open-source/fine-dining/5.jpg',
  ],
  travel: [
    '/images/open-source/tour-agency/1.jpg',
    '/images/open-source/hotel/2.jpg',
    '/images/open-source/resort/3.jpg',
    '/images/open-source/flight-booking/4.jpg',
    '/images/open-source/adventure-trips/5.jpg',
  ],
  technology: [
    '/images/open-source/saas/1.jpg',
    '/images/open-source/it-services/2.jpg',
    '/images/open-source/ai-startup/3.jpg',
    '/images/open-source/cybersecurity/4.jpg',
    '/images/open-source/mobile-app/5.jpg',
  ],
  fitness: [
    '/images/open-source/gym/1.jpg',
    '/images/open-source/yoga-studio/2.jpg',
    '/images/open-source/personal-trainer/3.jpg',
    '/images/open-source/sports-club/4.jpg',
    '/images/open-source/wellness-center/5.jpg',
  ],
  manufacturing: [
    '/images/open-source/automobile-parts/1.jpg',
    '/images/open-source/textiles/2.jpg',
    '/images/open-source/machinery/3.jpg',
    '/images/open-source/chemicals/4.jpg',
    '/images/open-source/packaging/5.jpg',
  ],
};
