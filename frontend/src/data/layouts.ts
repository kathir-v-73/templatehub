import { BaseLayoutId, BaseLayoutMeta, NavMode } from '../types/template';

export const BASE_LAYOUTS: BaseLayoutMeta[] = [
  {
    id: 'corporate',
    name: 'Enterprise Flagship',
    subtitle: 'Authority & Full Concierge',
    description:
      'Structured enterprise website with a crisp top bar, live concierge availability ticker, comparison grid, and guided booking desk.',
    defaultNavMode: 'top',
    badgeColor: '#2563eb',
  },
  {
    id: 'dashboard',
    name: 'Live Ops Console',
    subtitle: 'Real-Time Telemetry & Queue',
    description:
      'Dark command-center workspace with left navigation rail, live KPI sparklines, real-time activity feed, and interactive tables.',
    defaultNavMode: 'left-sidebar',
    badgeColor: '#0ea5e9',
  },
  {
    id: 'editorial',
    name: 'Atelier Journal',
    subtitle: 'Magazine Storytelling & Curation',
    description:
      'Warm paper editorial layout with oversized serif typography, curated pull-quotes, asymmetric spreads, and provenance notes.',
    defaultNavMode: 'top',
    badgeColor: '#8b5cf6',
  },
  {
    id: 'visual',
    name: 'Cinema Showcase',
    subtitle: 'Full-Bleed Stage & Motion',
    description:
      'Immersive dark full-bleed hero stage, interactive spotlight switcher, floating dock navigation, and bold visual gallery cards.',
    defaultNavMode: 'floating-dock',
    badgeColor: '#ec4899',
  },
  {
    id: 'app-style',
    name: 'Pocket Web App',
    subtitle: '1-Tap Launcher & Bottom Dock',
    description:
      'Mobile-first web app with instant search header, quick-filter chips, 1-tap action drawers, and sticky bottom bar.',
    defaultNavMode: 'bottom',
    badgeColor: '#10b981',
  },
];

export const NAV_MODES: {
  id: NavMode;
  label: string;
  description: string;
}[] = [
  { id: 'top', label: 'Top Bar', description: 'Horizontal header with brand, links & CTA' },
  { id: 'bottom', label: 'Bottom Bar', description: 'Thumb-friendly mobile-first bottom nav' },
  { id: 'left-sidebar', label: 'Left Sidebar', description: 'Fixed 240px left workspace rail' },
  { id: 'right-sidebar', label: 'Right Sidebar', description: 'Fixed 240px right workspace rail' },
  { id: 'icon-rail', label: 'Collapsed Icon Rail', description: 'Slim 68px icon-only rail with tooltips' },
  { id: 'expandable-sidebar', label: 'Expandable Sidebar', description: 'Collapsible rail that expands on toggle' },
  { id: 'hamburger-drawer', label: 'Hamburger Drawer', description: 'Clean header with slide-out drawer menu' },
  { id: 'mega-menu', label: 'Mega Menu', description: 'Rich multi-column dropdown navigation' },
  { id: 'floating-dock', label: 'Floating Dock', description: 'Glassmorphic floating pill dock at bottom' },
];

export function getLayoutMeta(id: BaseLayoutId): BaseLayoutMeta {
  return BASE_LAYOUTS.find((l) => l.id === id) || BASE_LAYOUTS[0];
}
