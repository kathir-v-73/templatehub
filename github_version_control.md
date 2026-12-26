# GitHub Version Control & Change Log — TemplateHub

Repository: `https://github.com/kathir-v-73/templatehub`  
Primary Branch: `main`

---

## Release 1 — Initial Platform Build (Phases 1–5)
- **Commit:** `57a0176` (`feat: build TemplateHub with 250 industry templates, visual editor, 9-mode nav, and ZIP export`)
- **Problem Solved:** Needed a complete zero-backend web application offering 250 industry templates (10 categories × 50 domains × 5 base layouts) with a Figma-like visual editor, 9-mode navigation switcher, live custom CSS, and clean standalone HTML/CSS/JS/ZIP export without Tailwind leakage into exported templates.
- **Files & Code Sets Added:**
  - **App Shell & 5 Pages:** `src/App.tsx`, `src/components/layout/AppNavbar.tsx`, `src/components/layout/AppFooter.tsx`, `src/pages/LandingPage.tsx`, `src/pages/HomePage.tsx`, `src/pages/VerticalsPage.tsx`, `src/pages/AboutPage.tsx`, `src/pages/HelpPage.tsx`, `src/pages/PreviewPage.tsx`.
  - **Scoped Template Engine (Zero Tailwind):** `src/templates/styles/base.css`, `animations.css`, `navigation.css`, and 5 layout stylesheets (`corporate.css`, `dashboard.css`, `editorial.css`, `visual.css`, `appStyle.css`), plus `TemplateRenderer.tsx`, `TemplateThumbnail.tsx`, `NavigationShell.tsx`, and `SectionRenderer.tsx`.
  - **Visual Editor & Persistence:** `src/pages/EditorPage.tsx`, `src/components/editor/EditorToolbar.tsx`, `LayersPanel.tsx`, `PropertiesPanel.tsx`, `CustomCssPanel.tsx`, `MediaIconPickerModal.tsx`, `ExportModal.tsx`, and `src/engine/storage.ts`.
  - **Export Engine:** `src/engine/exportEngine.ts` (generates standalone `index.html`, `styles.css`, `animations.css`, `script.js`, `README.md`, and downloadable `.zip` via `JSZip`).
  - **Data Registry (10 Categories, 50 Domains, 250 Templates):** `src/data/index.ts`, `src/data/layouts.ts`, `src/data/presets.ts`, `src/data/domainHelper.ts`, `src/engine/templateBuilder.ts`, and all 10 files in `src/data/categories/` (`healthcare.ts`, `education.ts`, `finance.ts`, `ecommerce.ts`, `realEstate.ts`, `foodRestaurant.ts`, `travel.ts`, `technology.ts`, `fitness.ts`, `manufacturing.ts`).

---

## Release 2 — Apex Medical Center (18-Page Hospital Corporate Template)
- **Problem Solved:** `hospital-corporate` needed a full Cleveland-Clinic-inspired 18-page medical center experience (doctors directory & profiles, locations with map & parking, A–Z departments, `localStorage` appointments with reschedule/cancel/check-in, virtual visits + device checklist, virtual second opinion, urgent care triage, MyHealth demo portal, patients/visitors, billing & insurance estimator, A–Z health library, blog/podcasts/newsletter, giving, careers, help/contact, and legal/design reference) without altering other templates, the editor, or export.
- **Files & Code Sets Added / Changed:**
  - `src/templates/apexMedical/apexData.ts` — Realistic sample data for doctors, locations, departments, appointments, health library articles, blog posts, podcasts, and careers.
  - `src/templates/apexMedical/apex.css` — Scoped `.th-apex` styles inheriting `--th-*` CSS custom properties so editor theme/font/spacing/custom CSS controls apply live.
  - `src/templates/apexMedical/ApexShell.tsx` — Common header, emergency/appointment bar, live site search, inner-page menu tabs, breadcrumbs, and footer.
  - `src/templates/apexMedical/pages/ApexHome.tsx`, `ApexDoctors.tsx`, `ApexCare.tsx`, `ApexPortal.tsx`, `ApexResources.tsx` — All 18 interactive inner pages with demo banners and `localStorage` state.
  - `src/templates/apexMedical/ApexMedicalCenterTemplate.tsx` — Main orchestrator wrapped in `NavigationShell` so all 9 navigation modes work across all 18 pages.
  - `src/templates/TemplateRenderer.tsx` — Added a 4-line conditional dispatch when `doc.id === 'hospital-corporate'`, leaving all other 249 templates untouched.

---

## Release 3 — True Mobile/Tablet Viewports, Unique Template Images, Card Nav Switcher & Multi-Page Templates
- **Problems Solved:**
  1. **Mobile/Tablet Preview Frame Bug:** `@media (max-width: 640px)` rules did not trigger inside `w-[390px]` or `w-[768px]` preview containers on desktop screens, causing mobile views to stay in desktop multi-column layout.
  2. **Duplicate Hero Images Across Layouts:** All 5 base layouts of a domain shared the same `domain.hero.image`, making the 5 cards look visually repetitive.
  3. **Navigation Customization Visibility:** Users saw 5 different default navigation modes on the 5 layout cards and couldn't switch navigation styles directly before opening the editor.
  4. **Single-Page Anchor Scrolling:** Clicking `Overview`, `Services`, `Explore`, `Reviews`, or `FAQ` in the other 249 templates only scrolled down a single page instead of opening dedicated inner pages.
- **Files & Code Sets Changed & Why:**
  - `src/templates/styles/base.css` & `src/templates/styles/navigation.css` — Added explicit `.th-tpl[data-viewport='mobile']` and `.th-tpl[data-viewport='tablet']` rules so all grids, hero actions, sidebars, and top bars reflow cleanly inside 390px/768px device frames.
  - `src/pages/PreviewPage.tsx` & `src/pages/EditorPage.tsx` — Passed `viewport={viewport}` into `TemplateRenderer` and added `?nav=` query parameter support so chosen card navigation carries directly into Preview and Editor.
  - `src/data/presets.ts` & `src/engine/templateBuilder.ts` — Added `CATEGORY_LAYOUT_IMAGES` (5 distinct category-matched photos per category) and deterministic per-layout image selection so every layout of every domain displays a unique hero image.
  - `src/pages/VerticalsPage.tsx` — Added an inline 9-mode **Nav** selector directly on every template card, forwarding `?nav=<mode>` to Preview and Customize links.
  - `src/templates/NavigationShell.tsx` & `src/templates/TemplateRenderer.tsx` — Added `activeNavId` / `onNavigate` page-switching and `getPageSections()` so clicking any nav link (`Home`, `Services`, `Explore`, `Reviews`, `FAQ`) renders a dedicated inner page with breadcrumbs and a **← Back to Home** button across all 250 templates.
