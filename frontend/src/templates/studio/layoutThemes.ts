import { BaseLayoutId } from '../../types/template';

export interface LayoutBrandTheme {
  id: BaseLayoutId;
  slug: string;
  label: string;
  radius: number;
  btnRadius: number;
  borderWidth: number;
  palette: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    border: string;
    onPrimary: string;
  };
  useDomainPrimary: boolean;
  darkHeroSpotlight?: boolean;
  fontHeading: string;
  fontBody: string;
}

export const LAYOUT_BRAND_THEMES: Record<BaseLayoutId, LayoutBrandTheme> = {
  corporate: {
    id: 'corporate',
    slug: 'corp-heritage',
    label: 'Enterprise Flagship',
    radius: 6,
    btnRadius: 4,
    borderWidth: 1,
    palette: {
      bg: '#F7F5F0',
      surface: '#FFFFFF',
      text: '#171412',
      muted: '#64605C',
      border: '#E5DFD3',
      onPrimary: '#FFFFFF',
    },
    useDomainPrimary: true,
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Inter', system-ui, sans-serif",
  },
  dashboard: {
    id: 'dashboard',
    slug: 'dash-studio',
    label: 'Live Ops Console',
    radius: 0,
    btnRadius: 0,
    borderWidth: 1,
    palette: {
      bg: '#0B0B0E',
      surface: '#141419',
      text: '#F3F4F6',
      muted: '#9CA3AF',
      border: '#27272F',
      onPrimary: '#0B0B0E',
    },
    useDomainPrimary: false,
    fontHeading: "'Space Grotesk', system-ui, sans-serif",
    fontBody: "'Inter', system-ui, sans-serif",
  },
  editorial: {
    id: 'editorial',
    slug: 'edit-calm',
    label: 'Atelier Journal',
    radius: 14,
    btnRadius: 999,
    borderWidth: 1,
    palette: {
      bg: '#EFE8DC',
      surface: '#FAF6EE',
      text: '#232B24',
      muted: '#636B62',
      border: '#DDD3C2',
      onPrimary: '#FAF6EE',
    },
    useDomainPrimary: true,
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Manrope', system-ui, sans-serif",
  },
  visual: {
    id: 'visual',
    slug: 'visual-nocturne',
    label: 'Cinema Showcase',
    radius: 16,
    btnRadius: 999,
    borderWidth: 1,
    palette: {
      bg: '#121016',
      surface: '#1B1824',
      text: '#EDE6F2',
      muted: '#A89FB8',
      border: '#2F2940',
      onPrimary: '#121016',
    },
    useDomainPrimary: false,
    darkHeroSpotlight: true,
    fontHeading: "'Space Grotesk', system-ui, sans-serif",
    fontBody: "'DM Sans', system-ui, sans-serif",
  },
  'app-style': {
    id: 'app-style',
    slug: 'app-pop',
    label: 'Pocket Web App',
    radius: 24,
    btnRadius: 999,
    borderWidth: 2,
    palette: {
      bg: '#FFF6E8',
      surface: '#FFFFFF',
      text: '#1E1B4B',
      muted: '#5B5482',
      border: '#EFE0C6',
      onPrimary: '#FFFFFF',
    },
    useDomainPrimary: true,
    fontHeading: "'Outfit', system-ui, sans-serif",
    fontBody: "'Manrope', system-ui, sans-serif",
  },
};
