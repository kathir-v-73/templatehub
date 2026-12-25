import { BaseLayoutId, BaseLayoutMeta, NavMode } from '../types/template';

export const BASE_LAYOUTS: BaseLayoutMeta[] = [
  {
    id: 'corporate',
    name: 'Corporate',
    subtitle: 'Trustworthy & Structured',
    description:
      'Classic enterprise authority with a crisp top navigation bar, balanced 2-column hero, and high-trust content rhythm.',
    defaultNavMode: 'top',
    badgeColor: '#2563eb',
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    subtitle: 'Sidebar Workspace',
    description:
      'Left sidebar navigation with compact KPI header, operational quick-actions, and data-dense card grids.',
    defaultNavMode: 'left-sidebar',
    badgeColor: '#0ea5e9',
  },
  {
    id: 'editorial',
    name: 'Editorial',
    subtitle: 'Minimal & Typographic',
    description:
      'Generous whitespace, oversized display serif/sans typography, asymmetric split layouts, and calm reading cadence.',
    defaultNavMode: 'top',
    badgeColor: '#8b5cf6',
  },
  {
    id: 'visual',
    name: 'Visual',
    subtitle: 'Full-Screen & Bold Motion',
    description:
      'Immersive full-bleed hero banner, floating dock navigation, expressive gradients, and kinetic scroll reveals.',
    defaultNavMode: 'floating-dock',
    badgeColor: '#ec4899',
  },
  {
    id: 'app-style',
    name: 'App Style',
    subtitle: 'Mobile-First & Bottom Nav',
    description:
      'Tactile rounded cards, thumb-friendly bottom navigation bar, quick-pill filters, and app-like responsiveness.',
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
