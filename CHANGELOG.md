# Changelog

All notable changes for **TemplateHub** across Phases 1–5.

## [1.0.0] - 2026-12-25

### Phase 1 — App Shell & All 5 Pages
- Scaffolded React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion + React Router v6.
- Added light/dark mode toggle persisted in `localStorage` (`src/engine/storage.ts`).
- Built **LandingPage** (`src/pages/LandingPage.tsx`) with live interactive hero template preview, layout/domain switcher, key features, and 10 industry categories.
- Built **HomePage** (`src/pages/HomePage.tsx`) with "What We Do", "How It Works (Choose > Preview > Edit > Export)", saved edits resume bar, and featured templates.
- Built **VerticalsPage** (`src/pages/VerticalsPage.tsx`) with search, layout filters, and Category → Domain → 5 Base Templates flow.
- Built **AboutPage** (`src/pages/AboutPage.tsx`) and **HelpPage** (`src/pages/HelpPage.tsx`) with step-by-step visual SVG diagrams.

### Phase 2 — Scoped CSS Template Engine, 5 Base Layouts & Hospital
- Built zero-Tailwind scoped CSS engine (`src/templates/styles/base.css`, `animations.css`, `navigation.css`) using `.th-tpl` and `--th-*` CSS custom properties.
- Implemented 5 distinct base layouts (`corporate.css`, `dashboard.css`, `editorial.css`, `visual.css`, `appStyle.css`).
- Built `TemplateRenderer`, `TemplateThumbnail`, `SectionRenderer`, and `PreviewPage` (Desktop / Tablet / Mobile).

### Phase 3 — Figma-Like Visual Editor & 9-Mode Navigation Switcher
- Built `NavigationShell` supporting all 9 navigation modes: `top`, `bottom`, `left-sidebar`, `right-sidebar`, `icon-rail`, `expandable-sidebar`, `hamburger-drawer`, `mega-menu`, and `floating-dock`.
- Built `EditorPage`, `EditorToolbar`, `LayersPanel` (drag-to-reorder, add, duplicate, hide/show, delete), `PropertiesPanel` (colors, fonts, sizes, spacing, radius, shadows, alignment, motion & hover), and `MediaIconPickerModal` (URL, file upload, stock presets, vector SVG icons).
- Added Undo/Redo history stack, Reset, and `localStorage` persistence.

### Phase 4 — Custom CSS Live Preview & Standalone ZIP Export
- Built `CustomCssPanel` with live scoped CSS preview and snippet chips.
- Built `exportEngine.ts` and `ExportModal.tsx` to copy standalone HTML, scoped CSS, Animations CSS, and vanilla JS or download a complete runnable `.zip` via `JSZip`.

### Phase 5 — All 50 Domains & 250 Templates Across 10 Categories
- Created 10 dedicated category data files under `src/data/categories/` (`healthcare.ts`, `education.ts`, `finance.ts`, `ecommerce.ts`, `realEstate.ts`, `foodRestaurant.ts`, `travel.ts`, `technology.ts`, `fitness.ts`, `manufacturing.ts`), totaling 50 domains × 5 base layouts = **250 complete templates** with realistic copy, palettes, fonts, images, and 2+ domain-specific interactive sections per domain.
