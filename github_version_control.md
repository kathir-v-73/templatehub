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

---

## Release 4 — A² TemplateHub Branding, Unified Home Page & A² Organisation Details
- **Problem Solved:** Applied the official **Artificial Augment Technologies (A² Technologies)** Brand & Organisation Guide (Ink Navy `#1B1934`, Augment Orange `#FF5F2E`, Cream `#F6F3EC`, Tagline Grey `#5F5C72`, Lavender Grey `#C9C6D8`, `Bricolage Grotesque` + `IBM Plex Mono`, and official A² bracket-arrow logo) to the app shell (`Home`, `Verticals`, `About`, `Help`, Navbar, Footer) while keeping all 250 templates' own industry palettes/fonts untouched and keeping the GitHub repo name (`kathir-v-73/templatehub`) unchanged. Merged the separate Landing page into the single `Home` page (`/`).
- **Files & Code Sets Changed & Why:**
  - `index.html` & `tailwind.config.js` & `src/index.css` — Loaded Google Fonts `Bricolage Grotesque` and `IBM Plex Mono`, configured A² brand tokens and `.a2-gradient` utility classes for the app UI only.
  - `src/components/layout/A2Logo.tsx`, `AppNavbar.tsx`, `AppFooter.tsx` — Implemented the official A² Technologies SVG mark, `A² TemplateHub` wordmark, `ARTIFICIAL AUGMENT` mono tagline, 4-link navigation (`Home`, `Verticals`, `About`, `Help`), and A² Technologies footer details (Bengaluru HQ, Salem Branch, Udyam `UDYAM-TN-20-0255974`).
  - `src/pages/HomePage.tsx` & `src/App.tsx` (removed `LandingPage.tsx`) — Merged the live hero template preview, key features, 10 industry categories, workflow steps, saved edits, and featured templates into `/` (`HomePage`), redirecting `/home` to `/`.
  - `src/pages/AboutPage.tsx`, `src/pages/VerticalsPage.tsx`, `src/pages/HelpPage.tsx` — Updated `AboutPage` with A² Technologies' 6 core domains, placement record, offices, Udyam registration, and contact channels; styled `VerticalsPage` and `HelpPage` with A² colours and gradients.

---

## Release 5 — 100 CSS Animations & Morphism / Pattern Edit Panels
- **Problem Solved:** Extracted the 100 CSS animations (across 5 categories: Entrance, Hover, Loop/Ambient, Attention, 3D & Morph) and the 12 Morphism/Style Archetypes (`Polymorphism`, `Isomorphism`, `Glassmorphism`, `Neumorphism`, `Claymorphism`, `Neo-Brutalism`, `Neon/Cyberpunk`, `Skeuomorphism`, `Bento Grid`, `Swiss Editorial`, `Dense ERP`, `Standard`) + 11 Surface Patterns + Glass Blur into the A² TemplateHub Visual Editor's right-hand Properties Panel and standalone exporter.
- **Files & Code Sets Added / Changed & Why:**
  - `src/data/studioPresets.ts` — Catalog of all 100 animations (`STUDIO_ANIMATIONS`), 12 morphism/style archetypes (`STUDIO_ARCHETYPES`), and 11 surface patterns (`STUDIO_PATTERNS`).
  - `src/templates/styles/morphisms.css` — Scoped `.th-tpl[data-archetype="..."]` and `.th-tpl[data-pattern="..."]` CSS rules using `--th-*` CSS variables.
  - `src/types/template.ts` — Added optional `archetype`, `surfacePattern`, `glassBlur`, `studioAnimId`, `studioAnimTarget`, and `studioAnimDuration` fields to `TemplateThemeTokens`.
  - `src/templates/TemplateRenderer.tsx` & `src/engine/exportEngine.ts` — Applied `data-archetype`, `data-pattern`, `--th-blur`, and dynamic scoped animation CSS both on the live canvas and in exported `styles.css` / `animations.css` / ZIP bundles.
  - `src/components/editor/PropertiesPanel.tsx` — Added 3 tabs (`Design` | `Morphism` | `Anims (100)`) with search, category filters, target selector, speed slider, replay button, and glass blur slider.

---

## Release 6 — 5 Distinct Multi-Page Fashion Websites (`fashion-*`)
- **Problem Solved:** All 5 Fashion templates previously shared the generic template layout. Replaced them with 5 completely distinct, studio-grade fashion websites—each with its own brand identity, color palette, typography, photography, collections, lookbooks, and working multi-page e-commerce functionality (`Home`, `Collections`, `Shop`, `Product Detail`, `Lookbook`, `About`, `Help`, `Wishlist`, `Cart + Demo Checkout` with `localStorage` persistence).
- **The 5 Fashion Brands:**
  1. `fashion-corporate` → **MAISON VEYRA** (Haute Couture & Milanese Tailoring — `#F7F3EC` / `#171412` / `#A8874A`)
  2. `fashion-dashboard` → **KRUSH/09** (Heavyweight Streetwear Drops — `#0B0B0B` / `#F2F2F2` / `#D7FF00`)
  3. `fashion-editorial` → **Linen & Loam** (Sustainable Flax & Botanical Dyes — `#EFE8DC` / `#2F3A2E` / `#B5623E`)
  4. `fashion-visual` → **OMBRE ATELIER** (Avant-Garde Runway & Eveningwear — `#121016` / `#EDE6F2` / `#B48CFF`)
  5. `fashion-app-style` → **POP PARADE** (Gen-Z Color Capsules & Mix-and-Match Sets — `#FFF4E0` / `#1E1B4B` / `#FF3D8A`)
- **Files & Code Sets Added / Changed:**
  - `src/templates/fashion/fashionData.ts` — Unique collections, products (with primary & hover photography, sizes, colorways, fabric notes, ratings), lookbook items, about pillars, and help FAQs for all 5 brands.
  - `src/templates/fashion/fashion.css` — Brand-specific scoped CSS (`data-fashion-brand`) + mobile/tablet device frame responsiveness.
  - `src/templates/fashion/FashionTemplate.tsx` — Multi-page storefront with search, category/collection filters, sorting, hover-swap product cards, wishlist, cart with promo codes (`ATELIER10`, `PARADE15`), and demo checkout.
  - `src/templates/TemplateRenderer.tsx` — Dispatches `doc.domainId === 'fashion'` to `<FashionTemplate doc={doc} />`.

---

## Release 7 — Full Multi-Page Website Experience & 5 Distinct Visual Editions Across All 250 Templates
- **Problem Solved:** Upgraded all remaining 48 domains × 5 layouts (240 templates, alongside `hospital-corporate` and the 5 `fashion-*` sites = all 250 templates) to deliver the same studio-grade multi-page experience: 5 radically distinct visual palettes/geometries per domain, category-matched photography on every card and collection, and 9 separate working inner pages (`Home`, `Collections`, `Explore`, `Detail`, `Showcase`, `About`, `Help`, `Saved ♡`, `Request Bag`) with `localStorage` persistence.
- **Files & Code Sets Added / Changed:**
  - `src/templates/studio/layoutThemes.ts` — 5 distinct visual brand themes (`corporate`, `dashboard`, `editorial`, `visual`, `app-style`) with unique palettes, radii, borders, and typography.
  - `src/templates/studio/universalSite.css` — Scoped `.th-u` styling with mobile/tablet device frame responsiveness (`data-viewport="mobile" | "tablet"`).
  - `src/templates/studio/UniversalSiteTemplate.tsx` — Universal 9-page interactive website engine extracting domain collections, items, calculators, schedulers, reviews, FAQs, and category photography, with `localStorage` saved items and request bag.
  - `src/templates/TemplateRenderer.tsx` — Routes all non-`hospital-corporate` / non-`fashion` previews through `<UniversalSiteTemplate doc={doc} />`.

---

## Release 8 — Full-Project Cross-Sector Audit & Single-Header UI/UX Polish
- **Problem Solved:** Audited all 10 categories, 50 domains, and 250 templates for cross-sector leaks or missing templates (0 issues found) and eliminated the duplicate stacked header in `FashionTemplate` and `UniversalSiteTemplate` by integrating `extraActions` (`♡ Saved`, `Bag / Requests`) directly into `NavigationShell`.
- **Files Changed:**
  - `src/templates/NavigationShell.tsx` — Added `extraActions` slot so wishlist/saved counters live inside the unified 9-mode navigation bar.
  - `src/templates/fashion/FashionTemplate.tsx` & `src/templates/studio/UniversalSiteTemplate.tsx` — Removed redundant inner `<header>` bars so every template renders a single, clean navigation bar across all 9 modes.

---

## Release 9 — 25 Production-Grade B2B Manufacturing Templates (`manufacturing`)
- **Problem Solved:** Upgraded all 5 Manufacturing domains × 5 base layouts (**25 templates**) into authentic B2B industrial portals with field-specific SKU catalogs, tolerance/grade/MOQ/lead-time specs, interactive RFQ/sample/demo/cost-estimator desks, QA certifications, and `localStorage` Saved Specs + Consolidated RFQ Quote Carts.
- **The 5 Manufacturing Domains (25 Templates):**
  1. **Automobile Parts (`automobile-parts-*`)** — *TorqueForge Precision* (IATF 16949, EV thermal plates, rotor shafts, forged control arms, OEM RFQ Desk)
  2. **Textiles (`textiles-*`)** — *LoomCraft Technical Mills* (GOTS & OEKO-TEX 100, 380 GSM French Terry, recycled ripstop, Belgian flax, Mill Sample & Lab Dip Order)
  3. **Machinery (`machinery-*`)** — *Kinetics Heavy Systems* (CE & UL, 5-axis CNC, 12kW fiber laser, 6-axis palletizers, Live Factory Cutting Demo)
  4. **Chemicals (`chemicals-*`)** — *ChemPure Industrial* (ISO 9001 & SEMI C41, electronic-grade IPA, bio-resins, ultrapure DI water, Bulk Supply & SDS/COA Inquiry)
  5. **Packaging (`packaging-*`)** — *EcoBox & Pack Solutions* (100% FSC recycled, E-flute mailers, magnetic boxes, compostable pouches, molded fiber, Interactive Volume Cost Estimator)
- **Files Added / Changed:**
  - `src/templates/manufacturing/manufacturingData.ts`
  - `src/templates/manufacturing/ManufacturingTemplate.tsx`
  - `src/templates/TemplateRenderer.tsx`

---

## Release 10 — 25 Truly Separate Manufacturing Websites & Dark-Mode Contrast Fix
- **Problem Solved:**
  1. Fixed `.th-tpl .th-u h1..h4` CSS specificity bug where dark-themed layouts (`Dashboard` and `Visual`) inherited dark `--th-text` instead of light `--u-text` on dark backgrounds.
  2. Replaced the off-topic car image on `Machinery` with authentic CNC/industrial photography.
  3. Replaced the shared 1-layout-per-domain structure in Manufacturing with **25 genuinely distinct websites** (5 unique brand names, unique headlines, unique photos, unique SKUs, AND 5 completely different Home UI architectures: `corporate` split hero, `dashboard` live ops telemetry console + spec table, `editorial` oversized centered serif + 21:9 banner, `visual` full-bleed atmospheric overlay hero, and `app-style` instant search/filter pill app).
- **Files Changed:**
  - `src/templates/studio/universalSite.css` — Fixed heading contrast specificity (`color: var(--u-text) !important`).
  - `src/templates/manufacturing/manufacturingData.ts` — Expanded to 25 distinct brand variants (`getManufacturingConfig(domainId, layoutId)`).
  - `src/templates/manufacturing/ManufacturingTemplate.tsx` — Implemented 5 structurally distinct Home UI architectures.

---

## Release 11 — Web-Researched Domain UX Widgets & HomePage-Inspired 5-Layout Architecture Across All 250 Templates
- **Problem Solved:** Brought the clean, high-craft rhythm of `HomePage.tsx` (Hero + 4-step workflow + interactive feature widget + collections + featured cards) to every template across all 50 domains, differentiated all 5 base layouts (`corporate`, `dashboard`, `editorial`, `visual`, `app-style`) structurally across every domain, and integrated real-world 2026 UX features discovered via web research.
- **Files Added / Changed:**
  - `src/templates/studio/domainWidgets.tsx` — Industry-specific interactive widgets (`technology`: Live Sandbox & Annual/Seat Pricing; `finance`: Transparent Scenario Simulator; `healthcare`: Symptom/Care Triage Wizard; `real-estate`: Instant Affordability & HOA Estimator; `food-restaurant`: Live Table Slot Picker; `fitness`: Daily Calorie & Goal Calculator; `travel`/`education`/`ecommerce`: Custom Package & Budget Planner).
  - `src/templates/studio/UniversalSiteTemplate.tsx` — Added 5 distinct Home hero architectures (`corporate` split hero, `dashboard` live ops workspace, `editorial` centered serif + 21:9 banner, `visual` full-bleed overlay hero, `app-style` instant search & pill-filter app) plus the HomePage-inspired 4-step domain workflow + `DomainInteractiveWidget`.

---

## Release 12 — Domain-Authentic 8-Page Navigation & Figma-Grade Editor Features
- **Problem Solved:**
  1. Replaced generic `Collections / Explore / Showcase / Help` labels across all templates with industry-authentic 8-page navigation labels (`domainNavConfig.ts` — e.g., Education: `Programs / Courses & Faculty / Campus Life / Our Academy / Admissions FAQ / Shortlist / Apply`; Finance: `Solutions / Rates & Plans / Client Stories / Trust & Security / Support / Watchlist / Open Account`; Health Care: `Specialties / Doctors & Care / Facilities / Our Care Team / Patient Help / Saved Doctors / Appointments`).
  2. Added Figma-grade design & reverse-engineering tools to the Visual Editor: Canvas Zoom (`50%–125%`), 24px Alignment Grid overlay, Keyboard Shortcuts (`Ctrl+Z`, `Ctrl+Y`/`Ctrl+Shift+Z`, `Ctrl+S`, `Escape`), live WCAG Contrast Ratio Checker (`AAA` / `AA` / `Low`), Container Max-Width slider, and 1-click Reverse-Engineered CSS Inspector.
- **Files Added / Changed:**
  - `src/templates/studio/domainNavConfig.ts`
  - `src/templates/studio/UniversalSiteTemplate.tsx`
  - `src/components/editor/EditorToolbar.tsx`
  - `src/components/editor/PropertiesPanel.tsx`
  - `src/pages/EditorPage.tsx`

---

## Release 13 — Hospital Template 1 (`hospital-corporate`): 12-Page Indian Hospital Upgrade & Personal Health Record Timeline
- **Problem Solved:**
  1. Upgraded `hospital-corporate` (**Apex Medical Center**) to a full 12-page Indian tertiary-care hospital website: Home (8-section rhythm with emergency header, quick actions, key numbers, 8 specialties, health packages, featured doctors, patient stories, FAQs), About, Specialties (searchable), Specialty Detail, Find a Doctor (filters + sort), Doctor Profile, Book Appointment (demo slot booking + confirmation), Video Consultation, Health Packages (inclusions + comparison table), Patient Portal (sample reports, prescriptions, bills + **Apollo Prism-inspired Personal Health Record Timeline** with category filter & `+ Add (Demo)`), International Patients, and Emergency & Contact (ambulance simulation + campus map).
  2. Fixed `NavigationShell` link routing by passing `activeNavId` and `onNavigate` in `ApexMedicalCenterTemplate.tsx` so both top/sidebar/mobile `NavigationShell` links and `ApexShell` menu links switch pages cleanly.
  3. Replaced all duplicated images with 25 distinct, non-repeating Unsplash photos (`T1_IMAGES` in `apexImages.ts`) covering hospital building, reception, ward, operation theatre, lab, ambulance, nursing, patients, video consult, international desk, 6 unique doctors, and 8 specialties.
  4. Labeled all doctors, prices, numbers, reviews, and accreditations as Sample Data, with on-screen demo notices for booking, video consult, payments, and health record additions.
- **Files Added / Changed / Removed:**
  - `src/templates/apexMedical/apexImages.ts` (added)
  - `src/templates/apexMedical/apexData.ts` (rewritten for 12-page structure & Indian hospital sample data)
  - `src/templates/apexMedical/ApexShell.tsx` (updated emergency header, live search, breadcrumbs, 12-page navigation & footer)
  - `src/templates/apexMedical/ApexMedicalCenterTemplate.tsx` (wired `NavigationShell` `activeNavId`/`onNavigate` + 12-page router)
  - `src/templates/apexMedical/pages/ApexHome.tsx` (8-section home page)
  - `src/templates/apexMedical/pages/ApexAboutAndSpecialties.tsx` (added)
  - `src/templates/apexMedical/pages/ApexCareAndPortal.tsx` (added)
  - Removed obsolete `ApexCare.tsx`, `ApexResources.tsx`, `ApexPortal.tsx`

---

## Release 14 — Hospital Template 2 (`hospital-dashboard`): SuryaMed Super Speciality 12-Page Upgrade & EN/TA/HI Language Switcher
- **Problem Solved:**
  1. Upgraded `hospital-dashboard` (**SuryaMed Super Speciality**) into a 12-page clinical command-dashboard hospital website with a dark slate sidebar (`#0F172A`), emerald/teal clinical palette (`#064E3B` / `#0D9488`), and amber emergency accents (`#F59E0B`), completely distinct from Template 1.
  2. Added the **Fortis-inspired Language Switcher** (`English`, `தமிழ்`, `हिन्दी`) in the top emergency utility bar, persisted in `localStorage` (`suryamed_lang_v1`), translating navigation, hero, quick actions, section headings, and demo banners.
  3. Added 25 completely unique Unsplash images (`T2_IMAGES` in `suryaImages.ts`) with **0 overlap** against `T1_IMAGES` and **0 internal duplicates**.
  4. Wired `NavigationShell` `activeNavId` and `onNavigate` in `SuryaMedDashboardTemplate.tsx` so both `NavigationShell` and `SuryaShell` route seamlessly across all 12 pages.
- **Files Added / Changed:**
  - `src/templates/suryaMed/suryaImages.ts` (25 unique images)
  - `src/templates/suryaMed/suryaI18n.ts` (EN / TA / HI dictionary)
  - `src/templates/suryaMed/suryaData.ts` (12-page sample data for SuryaMed)
  - `src/templates/suryaMed/SuryaShell.tsx` (command sidebar, live search, language switcher, breadcrumbs, footer)
  - `src/templates/suryaMed/pages/SuryaHome.tsx` (8-section Home)
  - `src/templates/suryaMed/pages/SuryaAboutSpecialtiesDoctors.tsx` (About, Specialties, Specialty Detail, Find a Doctor, Doctor Profile)
  - `src/templates/suryaMed/pages/SuryaCareAndPortal.tsx` (Appointments, Video Consult, Packages, Patient Portal, International, Emergency & Contact)
  - `src/templates/suryaMed/SuryaMedDashboardTemplate.tsx`
  - `src/templates/TemplateRenderer.tsx` (routed `hospital-dashboard` to `SuryaMedDashboardTemplate`)

---

## Release 15 — Navigation Fix on Templates 1–2 & Full 12-Page Upgrade of Hospital Templates 3, 4, and 5
- **Problem Solved:**
  1. **Eliminated Duplicate/Generic Navigation on Templates 1 & 2:** Updated `ApexMedicalCenterTemplate.tsx` and `SuryaMedDashboardTemplate.tsx` to pass each hospital's real brand name (`Apex Medical Center` / `SuryaMed Super Speciality`) and real hospital pages (`Home`, `About`, `Specialties`, `Find a Doctor`, `Appointments`, etc.) directly to `NavigationShell` (replacing `ApexCare Medical Center | Overview | Services | Doctor Finder | Reviews | FAQ`), and removed the redundant duplicate sidebar from `SuryaShell.tsx` so `NavigationShell` acts as the single customizable navigation switcher.
  2. **Fixed Dark-Hero Contrast in Template 2:** Added `#surya-hero-title { color: #FFFFFF !important; }` in `SuryaHome.tsx` so the hero headline stays crisp white on the dark emerald gradient.
  3. **Upgraded Hospital Templates 3, 4, and 5 (12 Pages Each + Distinct Special Features + 25 Unique Images Each):**
     - **Template 3 (`hospital-editorial` — PranaCare Institute of Medical Sciences):** Editorial ivory/burgundy palette, Manipal-inspired **Doctor Availability (`Available Today`, `Next 3 Days`, `24x7 On-Call`) & Visit Type (`In-Person OPD`, `Video Consult`, `Home Visit`) filters with clickable time slots**, and `T3_IMAGES`.
     - **Template 4 (`hospital-visual` — VedaMax Health City):** Bold navy/cyan/coral palette, Max-inspired **WhatsApp Booking Demo Modal + "Talk to a Doctor Now" Live Video Queue**, and `T4_IMAGES`.
     - **Template 5 (`hospital-app-style` — NavaJeevan Health Network):** Mobile-first sky-blue/mint palette, Narayana Health-inspired **Overseas Patient Medical Report Upload** (file picker + demo MRI attach + triage tracker), and `T5_IMAGES`.
- **Files Added / Changed:**
  - `src/templates/apexMedical/ApexMedicalCenterTemplate.tsx`
  - `src/templates/suryaMed/SuryaMedDashboardTemplate.tsx`
  - `src/templates/suryaMed/SuryaShell.tsx`
  - `src/templates/suryaMed/pages/SuryaHome.tsx`
  - `src/templates/hospitalSuite/hospitalSuiteImages.ts` (added)
  - `src/templates/hospitalSuite/hospitalSuiteData.ts` (added)
  - `src/templates/hospitalSuite/HospitalSuiteTemplate.tsx` (added)
  - `src/templates/TemplateRenderer.tsx` (routed `hospital-editorial`, `hospital-visual`, `hospital-app-style` to `HospitalSuiteTemplate`)

---

## Release 16 — 5 Dental Clinic Chain Templates (12 Pages Each, 105 Unique Verified Images, 5 Signature Features)
- **Problem Solved:** Upgraded all 5 `dental-clinic-*` templates to large corporate dental chain standards, each with its own brand name, color palette, typography, 12 working pages, sample-data labels, simulated demo booking/payments, and **105 unique non-repeating images** (`60` local generated clinical/architectural SVGs in `public/images/dental/` + `45` HTTP-200 verified Wikimedia Commons / Openverse free-licence photos):
  1. **`dental-clinic-corporate` (PearlCrest Dental Hospitals):** Dental Health Membership Plans & annual savings calculator.
  2. **`dental-clinic-dashboard` (DentGrid Clinical Network):** Interactive Treatment Cost Estimator with 1-click Free Consultation booking.
  3. **`dental-clinic-editorial` (IvoryArch Cosmetic & Implant Studio):** Guided 4-Step Online Dentist Consultation Flow.
  4. **`dental-clinic-visual` (NovaBite Smile Studio & Ortho):** Zero-Cost EMI Calculator (3–18 months) & Corporate/TPA Dental Insurance Coverage Check.
  5. **`dental-clinic-app-style` (SmilePulse Care Chain):** Draggable Before/After Smile Transformation Slider + Overseas Dental Visit Planner.
- **Files Added / Changed:**
  - `public/images/dental/t1-*.svg` ... `t5-*.svg` (60 unique local generated clinical/architectural SVGs)
  - `src/templates/dentalSuite/dentalImages.ts` (105-image manifest; 0 duplicates, 0 broken URLs)
  - `src/templates/dentalSuite/dentalData.ts` (5 distinct dental chain configurations)
  - `src/templates/dentalSuite/DentalSuiteTemplate.tsx` (12-page multi-template dental suite + `NavigationShell` integration)
  - `src/templates/TemplateRenderer.tsx` (routed `domainId === 'dental-clinic'` to `DentalSuiteTemplate`)

---

## Release 17 — 5 Online Pharmacy Templates (14 Pages Each, Safety Gates & Unbranded Assets)
- **Problem Solved:** Upgraded all 5 `pharmacy-*` templates (`MedVault Care Pharmacy`, `CurePulse Rx Network`, `BotanicaRx Apothecary & Wellness`, `VeloceMed 30-Min Pharmacy`, `ApnaPharma Express & Stores`) with 14 interconnected pages (`Home`, `Categories`, `Product Listing`, `Product Detail`, `Upload Prescription`, `Cart`, `Checkout`, `Order Tracking`, `My Account & Records`, `Lab Tests`, `Doctor Consultation`, `Offers`, `Store Locator`, `Help & Contact`) and strict clinical safety controls:
  - Prescription medicines (`rxRequired`) require BOTH an uploaded prescription file and simulated **Pharmacist Approval** before Checkout is unlocked.
  - Zero automatic medicine substitution (`Ask your doctor or pharmacist` warning required), made-up fictional medicine names (`CardioCalm-XR`, `GlucoBalance-SR`, `VitaShield-D3`, `PulseCheck`), and zero dosing advice.
  - **5 Signature Features:**
    1. `pharmacy-corporate`: Medicine Information & Manual Substitute Comparison.
    2. `pharmacy-dashboard`: Online Consultation leading to Sample E-Prescription (`RX-DEMO-2026`) & Order.
    3. `pharmacy-editorial`: Pill Reminders (time-slot labels only, no dosing advice) & Refill Subscription (`30/60/90` days).
    4. `pharmacy-visual`: Monthly Medicine Delivery Scheduler (day-of-month & courier window).
    5. `pharmacy-app-style`: Store Stock Search, 2-Hour Click-and-Pick & HealthPoints Redemption.
  - Assigned **19 completely unique verified images** (`13` photorealistic unbranded `.jpg` images generated into `public/images/pharmacy/` + `6` HTTP-verified Wikimedia device photos) with `0` duplicates, `0` real drug brand packaging, and `null` placeholders for ungenerated image slots (listed explicitly rather than duplicated).
- **Files Added / Changed:**
  - `public/images/pharmacy/*.jpg` (13 generated photorealistic unbranded JPEGs)
  - `src/templates/pharmacySuite/pharmacyData.ts`
  - `src/templates/pharmacySuite/pharmacyImages.ts`
  - `src/templates/pharmacySuite/PharmacySuiteTemplate.tsx`
  - `src/templates/TemplateRenderer.tsx` (routed `domainId === 'pharmacy'` to `PharmacySuiteTemplate`)

---

## Release 18 — 5 Diagnostic Lab Templates (12 Pages Each, 5 Distinct Themes & Clinical Features, Verified Lab Images)
- **Problem Solved:** Upgraded all 5 `diagnostic-lab-*` templates with 12 complete pages (`Home`, `All Tests`, `Test Detail`, `Health Packages`, `Book Collection`, `Upload Prescription`, `Cart & Payment`, `Track Booking`, `Patient Reports`, `Branches`, `About & Quality`, `Help & Contact`), WhatsApp quick concierge, test/package search, simulated sample report downloads, and strict non-diagnostic disclaimers (`Sample reports never diagnose — always consult a licensed doctor`):
  1. **`diagnostic-lab-corporate` (VeriLine Clinical Labs — Clinical Trust):** White & Deep Navy palette + Multi-Visit Biomarker Health Trend Charts.
  2. **`diagnostic-lab-dashboard` (ClarityPath Smart Diagnostics — Smart Report):** Teal card-based hub + Colour-Coded Report (Green/Amber/Red) with plain educational notes.
  3. **`diagnostic-lab-editorial` (HomePulse Rapid Labs — Home Care):** Warm Cream & Coral palette with large tap buttons + Interactive 5-Stage Live Collector Tracking.
  4. **`diagnostic-lab-visual` (GreenLeaf Family Diagnostics — Family Wellness):** Soft Green & Sage palette + Household Family Profile Switcher (`Self`, `Spouse`, `Senior`) & 3/6/12-month Retest Reminders.
  5. **`diagnostic-lab-app-style` (AurumGenomics & Executive Lab — Premium):** Dark Navy & Warm Gold palette + Health Concern Test Finder & Side-by-Side Package Matrix.
- **Files Added / Changed:**
  - `src/templates/labSuite/labData.ts`
  - `src/templates/labSuite/labImages.ts` (`19` unique HTTP-200 Wikimedia Commons clinical lab/tube/technician/reception photos; `0` duplicates, `0` broken)
  - `src/templates/labSuite/LabSuiteTemplate.tsx`
  - `src/templates/TemplateRenderer.tsx` (routed `domainId === 'diagnostic-lab'` to `LabSuiteTemplate`)

---

## Release 19 — 5 Telemedicine Templates (12 Pages Each, 5 Distinct Themes & Clinical Workflows)
- **Problem Solved:** Upgraded all 5 `telemedicine-*` templates with 12 complete pages (`Home`, `Specialities`, `Find Doctor`, `Doctor Profile`, `Booking & Consent`, `Waiting Room`, `Consultation Room`, `Sample Prescription`, `Patient Dashboard`, `Doctor Dashboard`, `Health Records`, `Help, Privacy & Emergency`), mandatory Patient Consent before waiting/consultation rooms, Video/Audio/Chat consultation modes, sample Rx downloads with zero AI diagnosis or auto-prescribing, and prominent Emergency ER warnings (`108` / `112`):
  1. **`telemedicine-corporate` (QuickCall TeleClinic — Instant Care):** Blue & White layout + Interactive Virtual Waiting Room with queue ticket progress (`#Q-104`).
  2. **`telemedicine-dashboard` (KinCare Virtual Health — Family Health):** Soft Green modular cards + Household Family Profiles (`Self`, `Child`, `Senior Parent`) synced across Dashboard & Records.
  3. **`telemedicine-editorial` (ApexBoard Second Opinion — Specialist Connect):** Deep Navy academic palette + Structured Second-Opinion Request flow.
  4. **`telemedicine-visual` (ContinuumCare TeleHealth — Care Continuity):** Purple palette + Chronological Follow-Up Timeline & Care Reminders.
  5. **`telemedicine-app-style` (GraminHealth Reach — Rural Reach):** High-Contrast accessible large buttons + **Tamil / Hindi / English** language switcher & **Low-Bandwidth Audio-Only Mode**.
- **Files Added / Changed:**
  - `src/templates/telemedSuite/telemedData.ts`
  - `src/templates/telemedSuite/telemedImages.ts` (`8` unique HTTP-200 Wikimedia Commons images; `0` cross-domain/template duplicates, `0` broken)
  - `src/templates/telemedSuite/TelemedSuiteTemplate.tsx`
  - `src/templates/TemplateRenderer.tsx` (routed `domainId === 'telemedicine'` to `TelemedSuiteTemplate`)

---

## Release 20 — Full 25-Template Healthcare Audit, Zero-Duplicate Image Cleanup, Code Splitting & Browser QA
- **Problem Solved:** Performed an end-to-end engineering, developer, and adversarial QA audit across all 25 healthcare templates (`hospital-*`, `dental-clinic-*`, `pharmacy-*`, `diagnostic-lab-*`, `telemedicine-*`):
  1. **Zero-Duplicate & Broken Image Remediation:** Eliminated `66` duplicate image assignments across the initial `278` healthcare image entries (primarily in `T2_IMAGES`, `T3_IMAGES`, `T4_IMAGES`, and `T5_IMAGES`), replaced `2` HTTP-429 rate-limited Wikimedia links in `dentalImages.ts` with verified Flickr photos, cached `public/images/hospital/t3-doc3.jpg`, and left unfilled slots explicitly `null` (`renderMedia` descriptive cards) to reach **`239` unique assets with `0` canonical duplicates and `0` broken HTTP links**.
  2. **Dental SVG XML Escaping Fix:** Escaped raw unescaped `&` characters (`&amp;`) across `20` local SVG files (`public/images/dental/t*-equipment.svg`, `t*-smileBefore.svg`, `t*-smileAfter.svg`, `t*-trtAligners.svg`) that failed strict browser XML parsing despite HTTP 200.
  3. **Bundle & Lazy Code Splitting:** Added `React.lazy` + `<Suspense>` in `src/templates/TemplateRenderer.tsx`, shrinking the main JS bundle from `1,300.66 kB` (`352.09 kB` gzip) to `716.66 kB` (`214.51 kB` gzip) with on-demand lazy suite chunks (`44.26 kB`–`76.00 kB`).
  4. **Validation, Navigation Persistence, Double-Click & Responsive Fixes:** Added shared `src/templates/shared/templateUtils.ts` (`usePersistedTemplatePage` supporting `#p=<pageId>` URL hash + `sessionStorage` + `popstate`/`hashchange`, `getTodayIso`, `isNotPastDate`, `isValidPhone`, `isValidEmail`, `clampText`); added strict empty/phone/past-date validation, `isSubmitting` double-click guards, empty-state Reset Filters, and `role="dialog" aria-modal="true"` modals; fixed the Dental Before/After slider horizontal overflow (`clipPath` instead of fractional inner width); and fixed `.th-brand` wrapping (`white-space: normal; overflow-wrap: anywhere;`) in `src/templates/styles/navigation.css` for multi-line Tamil/Hindi titles on desktop & 360px mobile.
  5. **Security Audit:** Verified 0 exposed API keys or private secrets across `src/**/*.ts` and `src/**/*.tsx`.
- **Files Added / Changed:**
  - `src/templates/shared/templateUtils.ts` (added)
  - `public/images/hospital/t3-doc3.jpg` (added)
  - `public/images/dental/t*-equipment.svg`, `t*-smileBefore.svg`, `t*-smileAfter.svg`, `t*-trtAligners.svg` (20 SVGs XML-escaped)
  - `src/templates/TemplateRenderer.tsx`, `src/templates/styles/navigation.css`
  - `src/templates/suryaMed/suryaImages.ts`, `SuryaMedDashboardTemplate.tsx`, `pages/SuryaCareAndPortal.tsx`
  - `src/templates/apexMedical/ApexMedicalCenterTemplate.tsx`, `pages/ApexCareAndPortal.tsx`
  - `src/templates/hospitalSuite/hospitalSuiteImages.ts`, `hospitalSuiteData.ts`, `HospitalSuiteTemplate.tsx`
  - `src/templates/dentalSuite/dentalImages.ts`, `DentalSuiteTemplate.tsx`
  - `src/templates/pharmacySuite/PharmacySuiteTemplate.tsx`
  - `src/templates/labSuite/LabSuiteTemplate.tsx`
  - `src/templates/telemedSuite/TelemedSuiteTemplate.tsx`

---

## Release 21 — 5 Distinct K–12 School Templates (`school-corporate`..`school-app-style`), 80 Unique Local Assets & Role-Isolated Portals
- **Problem Solved:** Upgraded all 5 `school-*` templates into distinct, complete 12-page multi-layout K–12 school portals (`Home`, `About & Principal`, `Academics`, `Admissions + Status Tracker`, `Faculty`, `Facilities`, `Student Life + Signature Module`, `Gallery + Lightbox`, `News, Events & Calendar`, `Fees, Simulated Payment, Bus Routes & Downloads`, `Role-Isolated Portals`, `Contact, SVG Campus Map, FAQs & Child Safety Policy`):
  1. **5 Distinct Brands, Palettes, Fonts & Layouts:**
     - `school-corporate` (**St. Bede's Charter Academy — Classic Academy**): Navy `#0F274A` & Gold `#C59B27`, `Libre Baskerville` + `Plus Jakarta Sans`, Split Heritage Hero + **Inter-House Shield & Merit Leaderboard** (`Phoenix`, `Griffin`, `Orion`, `Pegasus` with teacher point simulator).
     - `school-dashboard` (**Sunbeam Montessori & Primary — Little Learners**): Sunny Orange `#F97316` & Sky `#0284C7` on Cream `#FFFBEB`, `Fredoka` + `Nunito`, Bright Playful Cards + **Parent Daily Activity Diary** (child switcher, activity timeline & parent reply notes).
     - `school-editorial` (**NovaSpark Smart STEM School — Smart School**): Teal `#0F766E` & Indigo `#4338CA`, `Space Grotesk` + `Inter`, Editorial STEM Journal + **Online Classes & Assignment Submission** (live demo stream dialog + assignment status updates).
     - `school-visual` (**ApexStride Sports & Arts Academy — Sports & Arts**): Bold Orange `#EA580C` & Charcoal `#111827`, `Barlow Condensed` + `DM Sans`, Full-Bleed Stadium Track Hero + **Club & Activity Registration** (seat capacity tracking & timetable clash detection).
     - `school-app-style` (**Verdant Valley International School — International School**): Minimalist Forest Green `#14532D` & Mint `#ECFDF5`, `Outfit` + `IBM Plex Sans`, App-Style Layout + **6-Zone Virtual Campus Tour & Persistent English/தமிழ்/हिन्दी Switcher**.
  2. **80-Asset Zero-Duplicate & Child-Safe Image Plan:** Combined `26` locally verified free-licence Wikimedia Commons architectural/facility/library/lab/track/bus photographs with `54` bespoke XML-validated local SVG illustrations (`20` adult educator portraits + `25` student-life/gallery/signature scenes + `9` studio/campus illustrations) — guaranteeing **0 repeated URLs/files (`80/80` unique)**, **0 real children's photography**, and **0 external broken links**.
  3. **Strict Role-Isolated Demo Portals (`STU-*` / `PAR-*` / `TCH-*`):** Student view shows only that logged-in student's attendance, homework, timetable, and exam marks; Parent view shows only their own linked child; Teacher view shows only their assigned homeroom attendance toggle & grading queue. Wrong Demo IDs are rejected with an access-denied alert.
  4. **Browser QA Fixes Resolved & Re-Tested:**
     - Fixed mid-word `.th-brand` wrapping (`word-break: normal; white-space: nowrap` desktop / `white-space: normal` below 768px) and `360px` Top-Bar overflow in `src/templates/styles/navigation.css`.
     - Wired `#sec-cta` click handlers across Drawer/Sidebar/Floating Dock in `src/templates/NavigationShell.tsx`.
     - Placed the EN / தமிழ் / हिन्दी language switcher into `SchoolSuiteTemplate`'s top utility bar so it remains accessible across all 9 navigation modes (including Bottom Bar) without crowding 360px mobile headers, and replaced T5's garden photo with `t5-hero.svg`.
- **Files Added / Changed:**
  - `public/images/school/*` (`26` Wikimedia JPEGs + `54` bespoke XML-valid SVGs = `80` local files)
  - `src/templates/schoolSuite/schoolImages.ts`, `schoolI18n.ts`, `schoolData.ts`, `SchoolSignatureModules.tsx`, `SchoolPortalsSection.tsx`, `SchoolSuiteTemplate.tsx`
  - `src/engine/fontLoader.ts`, `src/templates/TemplateRenderer.tsx`, `src/templates/NavigationShell.tsx`, `src/templates/styles/navigation.css`

---

## Release 22 — 20 Config-Driven Education Templates (`5 College`, `5 Online Course`, `5 Coaching`, `5 Preschool`)
- **Problem Solved:** Built all 20 templates across College (`college-*`), Online Courses (`online-courses-*`), Coaching (`coaching-center-*`), and Preschool (`preschool-*`) from a single config-driven modular architecture (`EduSuiteTemplate`, `EduSharedComponents`, `EduUniqueFeatures`, `eduTypes`) wrapped cleanly inside `NavigationShell`:
  1. **Exact 8-Page + Gallery Multi-Page Structure & Ordered Home:** Every template implements `Home` (ordered Header -> Hero w/ 1 Main Button -> Search/Quick Enquiry -> Programs -> Why Us -> Unique Feature Preview -> Numbers -> Testimonials -> News -> FAQs -> Footer), `About`, `Programs`, `Program Detail`, `Apply / Enrol` (+ Cart & Simulated Payment w/ `localStorage` persistence), `Login Dashboard` (single-user isolation), `Unique Signature Feature`, `Gallery` (+ `Escape`-closable Lightbox), and `Contact` (+ SVG Campus Map, FAQs & Policy).
  2. **20 Distinct Signature Features (`localStorage` Persisted):**
     - **College (5):** Placement Tracker by Year & Company (`college-corporate`), Department & Course Explorer (`college-dashboard`), Hostel Room Booking (`college-editorial`), Alumni Directory & Mentor Request (`college-visual`), Scholarship Eligibility Checker (`college-app-style`).
     - **Online Courses (5):** Video Lessons w/ Saved Progress (`online-courses-corporate`), Timed Quiz w/ Score & Explanations (`online-courses-dashboard`), Certificate Generator + Sample ID Verification (`online-courses-editorial`), Live Class Calendar + Reminders (`online-courses-visual`), Career Learning Path w/ Milestones (`online-courses-app-style`).
     - **Coaching (5):** Timed Mock Test w/ Question Palette (`coaching-center-corporate`), Subject Rank Analysis Charts (`coaching-center-dashboard`), Batch Comparison & Seat Booking (`coaching-center-editorial`), Doubt Posting w/ Simulated Photo Upload (`coaching-center-visual`), Daily Target Study Planner (`coaching-center-app-style`).
     - **Preschool (5):** Daily Activity Diary (`preschool-corporate`), Meal & Nap Log (`preschool-dashboard`), Authorised Pickup List (`preschool-editorial`), Child Milestone Journal (`preschool-visual`), School Visit Slot Booking (`preschool-app-style`).
  3. **160 Unique Child-Safe Local Assets (`8` per Template):** `24` verified free-licence Wikimedia architectural/lab/workspace/book JPEGs (`0` real children) + `136` bespoke XML-validated local SVGs (`public/images/edu20/`), zero repeated images across all 20 templates (`Edu20ImageRefs=160 Unique=160 Dups=0 Missing=0`).
  4. **QA Bugs Caught & Fixed Live:**
     - Fixed `.th-nav-bottom` 5-column responsive grid + ellipsis text clamping in `src/templates/styles/navigation.css` to eliminate `360px` bottom bar clipping (`Cart / Pay` concise label).
     - Fixed inline timer ticks on `Timed Quiz` & `Mock Test` and added `Retake Mock` reset control in `EduUniqueFeatures.tsx`.
     - Fixed word/alias-aware `"AI"` quick search (`artificial intelligence`), aligned T2–T5 per-college program titles with SVG illustrations, eliminated duplicate `(Sample)` suffix on RankMetric charts, set instant `window.scrollTo(0, 0)` on route changes, and added `noValidate` so past-date `role="alert"` banners show uniformly.
- **Files Added / Changed:**
  - `public/images/edu20/*` (`24` JPEGs + `136` XML-valid SVGs = `160` local assets)
  - `src/templates/eduSuite/eduTypes.ts`, `eduImages.ts`, `eduCollegeData.ts`, `eduCoursesData.ts`, `eduCoachingData.ts`, `eduPreschoolData.ts`, `EduSharedComponents.tsx`, `EduUniqueFeatures.tsx`, `EduSuiteTemplate.tsx`, `Edu20Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `src/templates/styles/navigation.css`


---

## Release 23 — 25 Config-Driven High-Trust Finance Templates (`5 Bank`, `5 Insurance`, `5 Investment`, `5 Accounting`, `5 Loan`)
- **Problem Solved:** Built all 25 high-trust Finance templates across Bank (`bank-*`), Insurance (`insurance-*`), Investment (`investment-*`), Accounting (`accounting-*`), and Loan Services (`loan-services-*`) from a single config-driven modular architecture (`FinSuiteTemplate`, `FinSharedComponents`, `FinUniqueFeatures`, `finMath`, `finTypes`) wrapped inside `NavigationShell`:
  1. **10 Interconnected Pages & High-Trust Home Flow:** Every template implements `Home` (Header -> Hero -> Quick Actions -> Products -> Calculator Preview -> Unique Feature Preview -> Security & Trust -> How It Works -> Testimonials -> FAQs -> Footer), `About`, `Products`, `Product Detail`, `Calculator`, `Apply / Sign Up`, `Dashboard` (demo login/logout, notifications, security tips, simulated transaction log, downloadable sample `.txt` statement), `Unique Feature`, `Contact` (Branch/Locator & FAQs), and `Legal` (Privacy, Terms & Non-Advisory Disclosures).
  2. **25 Distinct Domain Features (`localStorage` Persisted):**
     - **Bank (5):** Spending Insights Chart (`bank-corporate`), Savings Goals (`bank-dashboard`), Card Freeze & Limits (`bank-editorial`), Bill Payment Scheduler (`bank-visual`), Senior-Friendly Mode w/ Large Text & EN/தமிழ்/हिन्दी Switcher (`bank-app-style`).
     - **Insurance (5):** Premium Estimator (`insurance-corporate`), Plan Comparison (`insurance-dashboard`), Claim Tracker w/ Simulated Document Upload (`insurance-editorial`), Family Cover Planner (`insurance-visual`), Cashless Hospital & Garage Finder (`insurance-app-style`).
     - **Investment (5):** Start-of-Month SIP Calculator (`investment-corporate`), Goal-Based Planner (`investment-dashboard`), Portfolio Allocation Charts (`investment-editorial`), Fund Comparison (`investment-visual`), Practice Trading w/ ₹1,00,000 Virtual Capital (`investment-app-style`).
     - **Accounting (5):** GST Invoice w/ CGST/SGST/IGST Split (`accounting-corporate`), Quotation to Sales Conversion w/ ₹0 Received on Draft Quotes (`accounting-dashboard`), Stock & Low-Stock Alerts (`accounting-editorial`), Profit & Loss Dashboard (`accounting-visual`), Payment Due Reminders (`accounting-app-style`).
     - **Loan Services (5):** EMI Calculator w/ Month-by-Month Repayment Schedule (`loan-services-corporate`), Eligibility Checker (`loan-services-dashboard`), Loan Comparison (`loan-services-editorial`), Document Checklist & Simulated Upload (`loan-services-visual`), Prepayment Savings Calculator (`loan-services-app-style`).
  3. **Verified Exact Finance Math (`finMath.ts`):**
     - EMI (`100000` at `12%` p.a. for `12` months) = **`₹8,884.88`** (`0%` interest = **`₹8,333.33`**).
     - SIP (`5000` monthly, start of month, `12%` p.a. for `12` months) = **`₹64,046.64`**.
     - GST (`1000` at `18%` intra-state) = **`CGST ₹90 + SGST ₹90, Total ₹1,180`**.
  4. **150 Unique Brand-Free Local Assets (`6` per Template):** `150` XML-validated local SVGs in `public/images/fin25/` (`Fin25ImageRefs=150 Unique=150 Dups=0 Missing=0`), `0` real bank/company names, and strict safety notices (never requesting real Aadhaar, PAN, card numbers, OTP, or bank passwords).
  5. **Browser QA Fixes Resolved & Re-Tested:**
     - Fixed `FinApplyPanel` phone validation in `src/templates/finSuite/FinSharedComponents.tsx` to reject negative/non-phone strings (e.g. `"-12345678"`).
     - Fixed `FinDashboardPanel` `txns` state to persist simulated transactions to `localStorage` (`th_fin_txns_${cfg.id}`) across `page.reload()`.
- **Files Added / Changed:**
  - `public/images/fin25/*` (`150` XML-valid local SVGs)
  - `src/templates/finSuite/finMath.ts`, `finTypes.ts`, `finImages.ts`, `finBankData.ts`, `finInsuranceData.ts`, `finInvestmentData.ts`, `finAccountingData.ts`, `finLoanData.ts`, `FinSharedComponents.tsx`, `FinUniqueFeatures.tsx`, `FinSuiteTemplate.tsx`, `Fin25Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 24 — 25 Config-Driven E-Commerce Templates (`5 Fashion`, `5 Electronics`, `5 Organic Grocery`, `5 Furniture`, `5 Beauty`) + Unified RBAC & 3 Role Panels
- **Problem Solved:** Built and upgraded all 25 E-commerce templates across Fashion (`fashion-*`), Electronics (`electronics-*`), Organic Grocery (`grocery-*`), Furniture (`furniture-*`), and Beauty (`beauty-*`) on a shared config-driven storefront + operations engine (`EcomSuiteTemplate`, `EcomAuthAndPanels`, `EcomUniqueFeatures`, `ecomAuthService`, `ecomStore`, `ecomUI.css`) wrapped inside `NavigationShell`:
  1. **11 Storefront Pages + Auth + 3 Role Panels + 404:**
     - Storefront: `Home`, `Categories`, `Product List` (search, category/sort + Mobile Filter Bottom Sheet), `Product Detail` (variants, stock, wishlist/cart), `Wishlist`, `Cart` (qty +/-, coupons `SAVE10` / `WELCOME15`), `Checkout` (Guest & Customer options + simulated payment notice), `Order Tracking`, `Returns`, `Help` (FAQs + Support Query form), and `404 Page Not Found`.
     - **Split-Screen Auth (`#p=login`):** Desktop split-screen / mobile single card with Sign In, Sign Up (creates `customer` role only), Forgot Password simulation, Show/Hide password toggle, salted SHA-256 verification (`ecomAuthService.ts`), and Demo User/Staff/Admin quick-fill credentials.
     - **Three Shared-State Panels (`User`, `Staff`, `Admin`) with Strict Route & Action RBAC:** Customers see only their own orders/addresses/returns; Staff manage assigned orders, stock, returns, and queries (blocked `403` from Admin roles/settings); Admin manages sales charts, products/categories/stock, all orders, customers, coupons, staff roles, `.txt` reports, and store settings. Logout + browser Back re-checks session and blocks access cleanly.
  2. **25 Domain-Specific Unique Features:**
     - **Fashion (5):** Size Finder, Outfit Builder, Quick View Studio, New-Drop Countdown, Style Quiz.
     - **Electronics (5):** Spec Compare, Spec Filter Lab, Port Compatibility Checker, Hardware EMI Calculator, Serial Warranty Registration.
     - **Organic Grocery (5):** Harvest Box Subscriptions, 2-Hour Delivery Slots, 1-Click Recipe to Cart, Farm Source Provenance, 1-Tap Quick Reorder.
     - **Furniture (5):** Room Fit Checker, Colour/Material Configurator, Curated Room Sets, White-Glove Assembly Booking, Interactive Dimension Blueprints.
     - **Beauty (5):** Skin Type Quiz, Shade Finder, Active Ingredient Explainer, AM/PM Routine Builder, Smart Refill Reminders.
  3. **Mobile-First & Navigation:** Sticky 5-item Mobile Bottom Bar (`Home`, `Categories`, `Search`, `Cart`, `Account`), `44px` minimum touch targets, `16px` inputs, Filter Bottom Sheet, Panel Sidebar Drawer & stacked card tables on mobile, and verified `0` horizontal overflow at `360px`, `390px`, `768px`, `1024px`, and `1280px`.
  4. **150 Unique Local Assets:** `150` XML-valid local SVGs in `public/images/ecom25/` (`Ecom25ImageRefs=150 Unique=150 Dups=0 Missing=0`, `SecretHits=0`).
  5. **QA Bugs Caught & Fixed Live:**
     - Routed `NavigationShell` CTA (`#sec-cta` / `interactive`) to `#p=cart` and shortened desktop top-nav to 6 single-row items.
     - Added `.ec-root h1..h4 { color: inherit; }` and `a.th-btn.th-btn-primary { color: #ffffff !important; }` for crisp contrast on dark hero and CTA buttons.
     - Converted `addToCart` to a functional state updater so multi-item bundles (`Recipe to Cart`, `Quick Reorder`, `Room Sets`, `Routine Builder`) never drop earlier items.
     - Escaped `&` -> `&amp;` in all 6 `ec-u4-*.svg` assets and added interactive product selector buttons to `furniture-app-style` Dimension Blueprints.
- **Files Added / Changed:**
  - `public/images/ecom25/*` (`150` XML-valid local SVGs)
  - `src/templates/ecomSuite/ecomTypes.ts`, `ecomImages.ts`, `ecomAuthService.ts`, `ecomStore.ts`, `ecomUI.css`, `EcomAuthAndPanels.tsx`, `EcomUniqueFeatures.tsx`, `EcomSuiteTemplate.tsx`, `Ecom25Entry.tsx`
  - `src/templates/ecomSuite/ecomFashionData.ts`, `ecomElectronicsData.ts`, `ecomGroceryData.ts`, `ecomFurnitureData.ts`, `ecomBeautyData.ts`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 25 — Fashion Storefronts Upgrade (8 Unique Products, Galleries, Colour Swatches & Generated Hero Photos)
- **Problem Solved:** Upgraded all 5 Fashion templates (`fashion-corporate` **Atelier Vera**, `fashion-dashboard` **Moda Studio**, `fashion-editorial` **Maison Solene**, `fashion-visual` **Kinetic Drop**, `fashion-app-style` **Curve Collective**) to 8 distinct products each (**40 unique products total**, 0 repeated listings), multi-image Product Detail galleries, interactive colour swatches across cards/detail/Quick View, light card hover & page-reveal animations (`prefers-reduced-motion` compliant), and bespoke generated studio hero photography:
  1. **Photorealistic Generated Hero Photos (`public/images/fashion-pro/`):**
     - `f2-hero.jpg` (**Moda Studio**), `f3-hero.jpg` (**Maison Solene**), `f4-hero.jpg` (**Kinetic Drop**), `f5-hero.jpg` (**Curve Collective**). (`f1-hero` for **Atelier Vera** uses bespoke `ec-f1-hero.svg` due to upstream image-generator `503` capacity error.)
  2. **20 Additional Unique Product SVGs (`public/images/ecom25/ec-f1..f5-prod5..8.svg`):** Ensuring all 40 Fashion products have their own non-repeated image (`prod1`–`prod8`).
  3. **Upgraded Shared Engine (`EcomSuiteTemplate`, `EcomUniqueFeatures`, `ecomTypes`, `ecomUI.css`):**
     - Added `colors?: { name; hex }[]`, `imageUrl?`, and `gallery?: string[]` to `EcomProduct`.
     - Added clickable 3-thumbnail galleries and colour swatch selectors on `#p=product-detail` and `#p=unique` (`fashion-quick-view`).
     - Added automatic `localStorage` catalog sync when `shared.products.length < config.products.length` so existing sessions immediately see all 8 products without losing orders/accounts.
- **Files Added / Changed:**
  - `public/images/fashion-pro/f2-hero.jpg`, `f3-hero.jpg`, `f4-hero.jpg`, `f5-hero.jpg`
  - `public/images/ecom25/ec-f1..f5-prod5..8.svg` (`20` unique SVGs)
  - `src/templates/ecomSuite/ecomTypes.ts`, `ecomUI.css`, `EcomUniqueFeatures.tsx`, `EcomSuiteTemplate.tsx`, `ecomFashionData.ts`, `github_version_control.md`


---

## Release 26 — 5 Real Estate Property Listing Templates (`property-listings-corporate`..`app-style`) + 3 Role Panels & Simulated Maps
- **Problem Solved:** Built all 5 Real Estate Property Listing templates (`property-listings-corporate` **Aurelia Estates** Luxury Villas, `property-listings-dashboard` **Skyline Metro Homes** City Apartments, `property-listings-editorial` **Verdant Rentals** Rental Homes, `property-listings-visual` **MetroCore Commercial** Commercial Spaces, `property-listings-app-style` **TerraForm Plots** Plots & Land) on a unified config-driven architecture (`ReSuiteTemplate`, `ReAuthAndPanels`, `ReUniqueFeatures`, `reAuthService`, `reStore`, `reUI.css`) wrapped inside `NavigationShell`:
  1. **All 12+ Pages & Core Real Estate Flows:** `Home`, `Listings` (search by location, type, buy/rent, max price, min size, bedrooms, sort, List & Simulated Map views, Mobile Filter Bottom Sheet), `Property Detail` (gallery, amenities, agent profile, wishlist, enquiry form, site visit), `Compare`, `Saved Properties`, `Post Property` (submits Pending Admin Approval), `Book Site Visit`, `EMI Calculator`, `About`, `Contact`, `Login / Sign Up` (split-screen desktop / single card mobile), `404 Page Not Found`.
  2. **5 Domain-Specific Themes & Unique Features:**
     - **Luxury Villas (Black/Gold):** Virtual Tour room switcher (`Exterior Dusk`, `Double-Height Living`, `Chef Kitchen`, `Floor Plan`).
     - **City Apartments (Blue/White):** Simulated Metro Commute Map with max-commute slider.
     - **Rental Homes (Green):** Rent Affordability Checker (30% rule) + immediate visit booking.
     - **Commercial Spaces (Neutral Grey):** Side-by-side comparison table with exact `₹/sq ft` calculation.
     - **Plots & Land (Brown/Green):** Clickable interactive Plot Layout grid (`Available`, `Reserved`, `Sold`) with instant hold inquiry.
  3. **Three Unified Panels & Strict RBAC (`User`, `Agent`, `Admin`):** Salted SHA-256 demo auth, public sign-up restricted to `customer`, Agent listing/leads/visits management (blocked `403` from Admin approvals/roles), Admin listing approvals (unapproved listings hidden publicly until approved), user/agent role manager, `.txt` report export, and logout + browser Back session guard.
  4. **Unique Assets (`36` local files, `0` repeats):** `6` generated photorealistic property/interior/aerial `.jpg` files (`villa-ext.jpg`, `villa-living.jpg`, `apt-ext.jpg`, `rental-ext.jpg`, `comm-office.jpg`, `plots-aerial.jpg`) + `30` unique XML-valid architectural SVGs in `public/images/re5/` (`Re5PrimaryImages=20 Unique=20 Dups=0 Missing=0`).
- **Files Added / Changed:**
  - `public/images/re5/*` (`6` generated `.jpg` + `30` bespoke `.svg`)
  - `src/templates/realEstateSuite/reTypes.ts`, `reAuthService.ts`, `reStore.ts`, `reUI.css`, `ReAuthAndPanels.tsx`, `ReUniqueFeatures.tsx`, `reData.ts`, `ReSuiteTemplate.tsx`, `Re5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 27 — 5 Builder & Property Developer Templates (`builder-corporate`..`app-style`) + 3 Role Panels
- **Problem Solved:** Built all 5 Builder & Property Developer templates (`builder-corporate` **Creststone Luxury** Black/Champagne, `builder-dashboard` **Verdant Township** Green, `builder-editorial` **Apex Steel Commercial** Navy/Steel, `builder-visual` **ForgeHome Builders** Orange, `builder-app-style` **Atelier Reno** Beige) on a shared config-driven engine (`BldSuiteTemplate`, `BldAuthAndPanels`, `BldUniqueFeatures`, `bldAuthService`, `bldStore`, `bldUI.css`) wrapped inside `NavigationShell`:
  1. **All 15+ Pages & Developer Workflows:** `Home`, `About` (w/ architectural leadership team portrait), `Projects` (Ongoing, Completed, Upcoming filters, location search, max price), `Project Detail` (RERA approval IDs, amenities, specs, Home Loan EMI Estimator), `Floor Plans`, `Gallery` (all visualizations labeled `"Artist's impression"`), `Construction Progress`, `Services`, `Book Site Visit`, `Brochure Download` (`.txt` sample brochure), `Careers`, `Contact` (Enquiry/Callback form + FAQs), `Login / Sign Up`, `404 Page Not Found`.
  2. **5 Domain-Specific Unique Features:**
     - **Luxury (`builder-corporate`):** Unit Selector by Tower (`A/B/C`) and Floor (`5–36`) with unit booking link.
     - **Township (`builder-dashboard`):** Clickable 4-Zone Master Plan (`Lake & Trails`, `Villa Cluster`, `Clubhouse`, `School & Retail`).
     - **Commercial (`builder-editorial`):** Interactive Office Space Planner (headcount + meeting rooms -> sq ft floorplate).
     - **Home Construction (`builder-visual`):** Construction Cost Calculator with editable structure & finish ₹/sq ft rates.
     - **Renovation (`builder-app-style`):** Interactive Before/After comparison slider (`10%–90%`) + selectable `Essential`, `Signature`, and `Full Structural` packages with sample rates.
  3. **Three Unified Panels & Strict RBAC:** Customer (`booking`, `payment schedule`, `sample documents`, `progress updates`), Staff (`leads`, `site visits`, `simulated progress photo upload`, blocked `403` from Admin), Admin (`projects & unit inventory`, `customers`, `staff & roles`, `.txt` reports), salted SHA-256 demo auth, and logout + browser Back protection.
  4. **Assets (`34` local files, `0` broken):** `3` generated `.jpg` photos (`bld-construct-stage.jpg`, `bld-reno-after.jpg`, `bld-team.jpg`) + `31` unique local architectural `.svg` files (`public/images/bld5/*`), with XML ampersands escaped across all 5 affected SVGs. (`3` `image-generator` elevation calls hit upstream `503` capacity errors and use bespoke local architectural SVGs.)
- **Files Added / Changed:**
  - `public/images/bld5/*` (`3` generated `.jpg` + `31` bespoke `.svg`)
  - `src/templates/builderSuite/bldTypes.ts`, `bldAuthService.ts`, `bldStore.ts`, `bldUI.css`, `BldAuthAndPanels.tsx`, `BldUniqueFeatures.tsx`, `bldData.ts`, `BldSuiteTemplate.tsx`, `Bld5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 28 — 5 Property Rental Templates (`rentals-corporate`..`app-style`) + 4 Role Panels & Anti-Double-Booking Calendar
- **Problem Solved:** Built all 5 Property Rental templates (`rentals-corporate` **NestLease Family** Family Homes, `rentals-dashboard` **HivePG Hostels** PG & Hostels, `rentals-editorial` **Kinship Co-Living** Co-living, `rentals-visual` **Coastline Stays** Vacation Stays, `rentals-app-style` **WorkSpace Lease** Commercial) on a unified config-driven engine (`RntSuiteTemplate`, `RntAuthAndPanels`, `RntUniqueFeatures`, `rntAuthService`, `rntStore`, `rntUI.css`) wrapped inside `NavigationShell`:
  1. **All 13+ Pages & Transparent Pricing:** `Home`, `Listings` (location search + rent, type, furnishing & availability filters in a Mobile Bottom Sheet), `Property Detail` (gallery, amenities, itemized monthly rent + maintenance + utilities + security deposit + move-in total, house rules, cancellation policy), `Saved`, `Book Visit` (past-date guard), `Booking / Application`, `Agreement` (explicitly labeled sample/not legal advice), `Rent Payments` (simulated receipts), `Maintenance Requests`, `List Your Property` (submits Pending Admin Approval), `Help`, `Login / Sign Up`, `404 Page Not Found`.
  2. **5 Domain-Specific Unique Features:**
     - **Family Homes (`rentals-corporate`):** Sample nearby schools, hospitals & public transport.
     - **PG & Hostels (`rentals-dashboard`):** Live bed availability & meal plan selector (`None`, `Veg Meals`, `All Meals`).
     - **Co-living (`rentals-editorial`):** Roommate matching strictly by lifestyle preferences (sleep schedule & WFH habits—zero sensitive demographics).
     - **Vacation Stays (`rentals-visual`):** Conflict-free Stay Calendar blocking past dates and overlapping reservations (zero double booking).
     - **Commercial (`rentals-app-style`):** Commercial Lease & CAM Cost Calculator (`sq ft × (Base + CAM)`).
  3. **Four Unified Panels & Strict RBAC (`Tenant`, `Owner`, `Staff`, `Admin`):** Tenant (applications, rent dues, simulated receipts, complaints), Owner (listings, tenant request approve/reject, income report), Staff (visits, maintenance updates), Admin (users/roles, listing approvals, disputes, `.txt` reports), salted SHA-256 demo auth, and logout + browser Back session guard.
  4. **Assets (`34` local files, `0` broken):** `4` generated `.jpg` photos (`family-living.jpg`, `pg-twin.jpg`, `coliving-lounge.jpg`, `vacation-pool.jpg`) + `30` unique bespoke `.svg` files (`public/images/rnt5/*`, `Rnt5PrimaryImages=15 Unique=15 Dups=0 Missing=0`). (`1` `image-generator` Commercial Suite call hit `HTTP 429 RESOURCE_EXHAUSTED` and uses bespoke `rnt5-1.svg`.)
- **Files Added / Changed:**
  - `public/images/rnt5/*` (`4` generated `.jpg` + `30` bespoke `.svg`)
  - `src/templates/rentalSuite/rntTypes.ts`, `rntAuthService.ts`, `rntStore.ts`, `rntUI.css`, `RntAuthAndPanels.tsx`, `RntUniqueFeatures.tsx`, `rntData.ts`, `RntSuiteTemplate.tsx`, `Rnt5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 29 — 5 Interior Design Templates (`interior-design-corporate`..`app-style`) + Quotation-to-Payment Lock & 3 Role Panels
- **Problem Solved:** Built all 5 Interior Design templates (`interior-design-corporate` **Oakhouse Interiors** White/Oak Modern Home, `interior-design-dashboard` **Verdant Atelier** Green/Brass Luxury, `interior-design-editorial` **Terra Kitchens** White/Terracotta Modular Kitchen, `interior-design-visual` **SlateWork Studio** Slate/Blue Office, `interior-design-app-style` **PastelNest Makeover** Pastel Budget Makeover) on a unified config-driven engine (`IntSuiteTemplate`, `IntAuthAndPanels`, `IntUniqueFeatures`, `intAuthService`, `intStore`, `intUI.css`) wrapped inside `NavigationShell`:
  1. **All 13+ Pages & Studio Workflows:** `Home` (with same-layout Before/After slider), `About`, `Services`, `Portfolio` (filters by room, style & budget in Mobile Bottom Sheet), `Project Detail` (materials palette & gallery), `Design Ideas` (save ideas), `Packages`, `Cost Estimate`, `Book Consultation` (with simulated floor plan upload), `Project Tracking`, `Contact` (with FAQs), `Login / Sign Up`, `404 Page Not Found`.
  2. **5 Domain-Specific Unique Features:**
     - **Modern Home (`interior-design-corporate`):** Room-wise Cost Estimator (Living, Kitchen, Bedroom) with editable sq ft and ₹/sq ft rates.
     - **Luxury (`interior-design-dashboard`):** 360° Concept Walkthrough horizontal panner (`0°–360°`) with honest notice regarding `HTTP 429 RESOURCE_EXHAUSTED` on external panorama generation.
     - **Modular Kitchen (`interior-design-editorial`):** Layout (`L-Shaped`, `Parallel Galley`, `Island`) & Finish (`Terracotta Matte`, `Warm White PU`, `Fluted Oak`) configurator.
     - **Office (`interior-design-visual`):** Team-size Space Planner with acoustic focus pods.
     - **Budget Makeover (`interior-design-app-style`):** Style Quiz & Mood Board generator (`Pastel Minimal`, `Warm Japandi`, `Playful Scandi`).
  3. **Strict Quotation-to-Payment Rule & 3-Role RBAC (`Client`, `Designer`, `Admin`):** Quotations strictly record zero received amounts and zero payments until the Client clicks `Approve Design`, which unlocks the Stage 1 milestone payment schedule; Designer (leads, simulated concept upload, site updates) and Admin (projects, packages, clients, staff roles, `.txt` reports) protected with `403` guards and logout + browser Back protection.
  4. **Assets (`32` local SVGs, `0` broken):** Unique living room, bedroom, kitchen, bathroom, office, and material concept SVGs (`public/images/int5/int1..5-*.svg`) plus same-layout Before/After pair (`int-ba-before.svg`, `int-ba-after.svg`), all clearly labeled as design concepts (not completed work).
- **Files Added / Changed:**
  - `public/images/int5/*` (`32` unique bespoke `.svg` files)
  - `src/templates/interiorSuite/intTypes.ts`, `intAuthService.ts`, `intStore.ts`, `intUI.css`, `IntAuthAndPanels.tsx`, `IntUniqueFeatures.tsx`, `intData.ts`, `IntSuiteTemplate.tsx`, `Int5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 30 — 5 Commercial Property Templates (`commercial-space-corporate`..`app-style`) + 4 Role Panels & Overlap-Safe Booking
- **Problem Solved:** Built all 5 Commercial Property templates (`commercial-space-corporate` **Meridian Grade-A Offices** Navy/White Offices, `commercial-space-dashboard` **HighStreet Retail Grid** Black/Orange Retail, `commercial-space-editorial` **HiveWork Coworking Studios** Yellow/Charcoal Coworking, `commercial-space-visual` **IronDock Logistics Parks** Grey/Green Warehouses, `commercial-space-app-style` **VelvetHall Showrooms & Events** Plum/Gold Events/Showrooms) on a unified config-driven engine (`CommSuiteTemplate`, `CommAuthAndPanels`, `CommUniqueFeatures`, `commAuthService`, `commStore`, `commUI.css`) wrapped inside `NavigationShell`:
  1. **All 12+ Pages & Transparent Commercial Breakdown:** `Home`, `Spaces` (filters for location, area, rent/sale, price & availability in Mobile Bottom Sheet + Simulated Map vs List view toggle), `Space Detail` (floor plans, gallery, parking bays, power kVA, clear height, loading dock, amenities), `Compare`, `Saved`, `Book Visit` (past-date guard), `Lease Enquiry/Booking`, `Cost Calculator` (term + annual escalation + deposit), `List Your Space` (submits Pending Admin Approval), `Contact` (with FAQs), `Login / Sign Up`, `404 Page Not Found`. Base rent, security deposit, and CAM maintenance are displayed separately across cards, details, comparisons, and calculators.
  2. **5 Domain-Specific Unique Features:**
     - **Offices (`commercial-space-corporate`):** Seat Capacity Calculator with editable area per person (sq ft) and circulation buffer.
     - **Retail (`commercial-space-dashboard`):** Sample Footfall & Nearby-Business Comparison table.
     - **Coworking (`commercial-space-editorial`):** Desk & Meeting Room Scheduler blocking past dates and overlapping reservations (zero double booking).
     - **Warehouses (`commercial-space-visual`):** Warehouse Matcher filtering by minimum sq ft area, clear eaves height (ft), connected kVA power, and loading dock bays.
     - **Events/Showrooms (`commercial-space-app-style`):** Hourly Event Calendar computing hourly rental pricing while blocking past dates and overlapping hour windows.
  3. **Four Unified Panels & Strict RBAC (`Tenant`, `Owner`, `Agent`, `Admin`):** Tenant (lease enquiries, site visits, simulated demo invoices), Owner (listings & availability cycle, booking request Approve/Reject, income summary), Agent (leads & site visit toggle), Admin (listing approvals publishing submitted spaces, user account activation, portal reports), salted SHA-256 demo auth, `403` route/action guards (`assertCommRole`, `canAccessCommPanel`), and mobile bottom nav (`360px`–`390px`) with zero horizontal overflow.
  4. **Assets (`30` local SVGs, `0` broken):** Unique SVG assets in `public/images/comm5/comm1..5-*.svg` (`Comm5PrimaryImages=15 Unique=15 Dups=0 Missing=0`, `SVGs=30 BadSVG=0`). External `image-generator` quota (`HTTP 429 RESOURCE_EXHAUSTED`) prevented photorealistic generation, so bespoke architectural SVGs were generated locally.
- **Files Added / Changed:**
  - `public/images/comm5/*` (`30` unique bespoke `.svg` files)
  - `src/templates/commercialSuite/commTypes.ts`, `commAuthService.ts`, `commStore.ts`, `commUI.css`, `CommAuthAndPanels.tsx`, `CommUniqueFeatures.tsx`, `commData.ts`, `CommSuiteTemplate.tsx`, `Comm5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 31 — 5 Cafe Templates (`cafe-corporate`..`app-style`) + 3 Role Panels & Custom Cafe Tools
- **Problem Solved:** Built all 5 Cafe templates (`cafe-corporate` **Roast & Crumb Coffee House** Brown/Cream, `cafe-dashboard` **DeskBrew Work Cafe** Teal/White, `cafe-editorial` **SugarBloom Patisserie & Bakery** Pink/Yellow, `cafe-visual` **Leaf & Spine Book Cafe** Green/Tan, `cafe-app-style` **BoltCup Quick Grab** Black/Orange) on a unified config-driven engine (`CafeSuiteTemplate`, `CafeAuthAndPanels`, `CafeUniqueFeatures`, `cafeAuthService`, `cafeStore`, `cafeUI.css`) wrapped inside `NavigationShell`:
  1. **All 13+ Pages & Cafe Commerce:** `Home`, `Menu` (search, category, veg-only & allergen tags), `Item Detail` (sizes, add-ons, veg/non-veg marks, allergens, sold-out guard), `Cart` (qty `+/-`, remove, coupon codes `CAFE10` / `BREW50`), `Checkout` (Dine-In or Takeaway with past pickup time validation & simulated payment), `Order Tracking`, `Reserve a Seat` (past-date & double-booking guard), `Offers`, `Our Story` (hours & guest reviews), `Gallery & Events`, `Contact` (with FAQs & enquiry), `Login / Sign Up`, `404 Page Not Found`.
  2. **5 Domain-Specific Unique Features:**
     - **Coffee House (`cafe-corporate`):** Interactive Coffee Builder (bean, brew, size, milk, extra shot, syrup) with live ₹ total and one-click Add to Cart.
     - **Work Cafe (`cafe-dashboard`):** Seat Booking with plug point & Wi-Fi Mbps specs, blocking past dates and double bookings.
     - **Bakery (`cafe-editorial`):** Custom Cake Pre-Order enforcing a strict 48-hour minimum notice period.
     - **Book Cafe (`cafe-visual`):** Filterable in-cafe Book Shelf + Literary Event Booking with past-date protection.
     - **Quick Grab (`cafe-app-style`):** Order-ahead pickup window scheduler (blocking past times) + 8-stamp loyalty punch card.
  3. **Three Unified Panels & Strict RBAC (`Customer`, `Staff`, `Admin`):** Customer (orders, bookings, favourites, loyalty stamps), Staff (live order queue status advance + sold-out switch syncing immediately to Menu/Cart), Admin (menu pricing controls, coupon manager, staff accounts, sales reports), `403` route/action guards, and sticky mobile cart bar (`<= 768px`) with zero horizontal overflow.
  4. **Assets (`35` local SVGs, `0` broken):** Unique bespoke `.svg` assets in `public/images/cafe5/cafe1..5-*.svg` (`Cafe5MenuImages=20 UniqueMenu=20 TotalRefs=35 UniqueRefs=35 Dups=0 Missing=0`).
- **Files Added / Changed:**
  - `public/images/cafe5/*` (`35` unique bespoke `.svg` files)
  - `src/templates/cafeSuite/cafeTypes.ts`, `cafeAuthService.ts`, `cafeStore.ts`, `cafeUI.css`, `CafeAuthAndPanels.tsx`, `CafeUniqueFeatures.tsx`, `cafeData.ts`, `CafeSuiteTemplate.tsx`, `Cafe5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 32 — 5 Bakery Templates (`bakery-corporate`..`app-style`) + 3 Role Panels & Custom Bakery Tools
- **Problem Solved:** Built all 5 Bakery templates (`bakery-corporate` **Velvet & Cocoa Cake Studio** Pink/Chocolate, `bakery-dashboard` **Golden Crumb Bread House** Wheat/Cream, `bakery-editorial` **Lavande Sweet Boutique** Lavender, `bakery-visual` **Oat & Olive Wholesome Bakery** Olive/Oat, `bakery-app-style` **Crimson Crown Bulk Orders** Red/Gold) on a unified config-driven engine (`BakerySuiteTemplate`, `BakeryAuthAndPanels`, `BakeryUniqueFeatures`, `bakeryAuthService`, `bakeryStore`, `bakeryUI.css`) wrapped inside `NavigationShell`:
  1. **All 14+ Pages & Bakery Commerce:** `Home`, `Products` (category search, eggless filter, allergen & storage tags), `Product Detail` (weight, flavour, eggless, message on cake, allergens, storage advice, sold-out guard), `Custom Order` (48h minimum notice validation), `Cart` (qty `+/-`, remove, coupon codes `SWEET10` / `CAKE100`), `Checkout` (Delivery/Pickup date & time slot + past-date & minimum-notice validation + simulated payment), `Order Tracking`, `Offers`, `Our Story` (hours & reviews), `Gallery`, `Store Locator`, `Contact` (with FAQs & allergy confirmation banner), `Login / Sign Up`, `404 Page Not Found`.
  2. **5 Domain-Specific Unique Features:**
     - **Cake Studio (`bakery-corporate`):** Cake Designer with illustrative SVG live preview, weight/eggless live pricing, 2-day minimum notice check, and one-click Add to Cart.
     - **Bread House (`bakery-dashboard`):** Daily Baking Schedule table + Sample Batch Alerts subscription.
     - **Sweet Boutique (`bakery-editorial`):** 4/8/12-piece Gift Box Builder with custom ribbon message.
     - **Healthy Bakery (`bakery-visual`):** Dietary Filters (`Vegan`, `Gluten-Free`, `Refined Sugar-Free`, `Eggless`) with full ingredient lists and allergy confirmation warning.
     - **Bulk Orders (`bakery-app-style`):** Quantity Calculator & Quotation strictly recording `₹0 Received` (`Quotation (₹0 Received)`) until converted to an actual order in Admin/Staff panels.
  3. **Three Unified Panels & Strict RBAC (`Customer`, `Staff`, `Admin`):** Customer (orders, custom requests, saved dates, tracking), Staff (live baking queue status updates + stock switch syncing immediately to Products/Cart), Admin (products & pricing, coupons, delivery slots, bulk quotation conversion, staff accounts, sales reports), `403` route/action guards, and sticky mobile cart bar (`<= 768px`) with zero horizontal overflow.
  4. **Assets (`35` local SVGs, `0` broken):** Unique bespoke `.svg` assets in `public/images/bakery5/bk1..5-*.svg` (`Bakery5ProductImages=20 UniqueProducts=20 TotalRefs=35 UniqueRefs=35 Dups=0 Missing=0`).
- **Files Added / Changed:**
  - `public/images/bakery5/*` (`35` unique bespoke `.svg` files)
  - `src/templates/bakerySuite/bakeryTypes.ts`, `bakeryAuthService.ts`, `bakeryStore.ts`, `bakeryUI.css`, `BakeryAuthAndPanels.tsx`, `BakeryUniqueFeatures.tsx`, `bakeryData.ts`, `BakerySuiteTemplate.tsx`, `Bakery5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 33 — ZestDash Food Delivery Web App (`food-delivery` + 12 Restaurants × 8 Dishes + Server Engine)
- **Problem Solved:** Built **ZestDash**, a mobile-first food delivery web app (`#FFFBF7` warm white, `#EA3815` orange-red accent, `Plus Jakarta Sans`, `8px` spacing, skeleton loaders, 5-item mobile bottom bar, tablet 2-col and desktop 3-col grids) wired for `doc.domainId === 'food-delivery'`:
  1. **Customer Flow:** `Home` (location selector, search, cuisine strip, filters, 12 restaurant cards including `CLOSED` state), `Restaurant` (sticky scrolling category tabs, veg/non-veg marks, bestseller badges, add-ons, sold-out/closed guards), `Cart` (single-restaurant replacement confirmation modal, qty controls, coupon codes `ZEST10` / `FEAST50`, server-calculated itemized bill), `Checkout` (saved addresses, instructions, simulated UPI/Card/COD, double-tap submit lock), `Tracking` (`Placed > Accepted > Preparing > Ready > Picked up > Delivered`, ETA, cancel-only-before-Accepted guard, clearly labeled Simulated Delivery Map), `Orders` (history, reorder, sample invoice modal, 5★ rating, help/refund request).
  2. **Server-Side-Style Engine & Shared Live DB (`fdServerEngine.ts`, `fdStore.ts`, `BroadcastChannel`):** All bills (`calculateServerBill` with 5% tax on discounted subtotal + ₹40 delivery + ₹5 platform fee), status transitions (`transitionOrderStatus`), salted SHA-256 passwords (`fdAuthService.ts`), and role-filtered order views (`getVisibleOrdersForRole`) are enforced consistently across `Customer`, `Restaurant Partner`, `Delivery Partner`, and `Admin` (with SVG analytics chart & refunds).
  3. **Data & Assets (`108` unique local SVGs, `0` broken):** `12` sample restaurants × `8` dishes (`96` dishes) + `12` restaurant hero SVGs (`public/images/fd/r1..12.svg` and `r*-d1..8.svg`, `DiskSVGs=108 Missing=0`).
  4. **Verified Proofs:** Live Chromium QA confirmed exact `₹498.60` bill (`2 × 180 + 1 × 120 = 480`, `ZEST10` `-48` = `432`, `5%` tax `21.60`, delivery `40`, platform `5`), double-tap Pay lock (1 order created), full 4-role order lifecycle (`Placed` → `Delivered`), `403` RBAC, reload & Back button, and `360x800` / `768x900` / `1280x800` zero overflow.
- **Files Added / Changed:**
  - `public/images/fd/*` (`108` unique bespoke `.svg` files)
  - `src/templates/foodDeliverySuite/fdTypes.ts`, `fdServerEngine.ts`, `fdAuthService.ts`, `fdData.ts`, `fdStore.ts`, `fdUI.css`, `FdAuthAndPanels.tsx`, `ZestDashApp.tsx`, `FdEntry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`


---

## Release 34 — 5 Catering Booking Web Apps (`catering-corporate`..`app-style`) + 4 Role Panels & `₹85,290` Server Proof
- **Problem Solved:** Built **SaffronLeaf Royal Catering** (`catering-corporate`, Cream/Deep Maroon/Gold flagship) plus **4 additional themed catering designs** sharing the same server-verified engine (`CateringSuiteTemplate`, `CateringAuthAndPanels`, `CateringSpecialFeatures`, `cateringServerEngine`, `cateringAuthService`, `cateringStore`, `cateringUI.css`) wired for `doc.domainId === 'catering'`:
  1. **5 Distinct Designs & Special Features:**
     - `catering-corporate` (**SaffronLeaf Royal Catering**, Cream/Maroon/Gold): Flagship Event Planner, Course Menu Builder, Tasting Request & Cancellation Rules.
     - `catering-dashboard` (**Maharaja Heritage Weddings**, Ivory/Royal Indigo/Gold): **Multi-Day Wedding Planner** (Mehendi, Sangeet, Reception).
     - `catering-editorial` (**Boardroom Table Corporate**, Slate/Emerald): **Recurring Corporate Meal Scheduler** (Mon–Fri / weekly cadence).
     - `catering-visual` (**Confetti & Crumb Birthdays**, Warm White/Coral/Berry): **Birthday Theme Add-Ons Configurator** (Balloon Arch, Live Waffle Bar, Candy Cart, Hampers).
     - `catering-app-style` (**GrihaBhojan Home Functions**, Sandalwood/Terracotta/Leaf Green): **Per-Plate Meal Box Builder** (Eco Banana-Leaf, Executive Thali, Puja Boxes).
  2. **Server-Side-Style Engine & Strict Rules (`cateringServerEngine.ts`):**
     - `calculateCateringServerBill`: `200 × ₹350 + ₹8,000 counter + ₹6,000 staff = ₹84,000`, `5%` discount (`-₹4,200`) = `₹79,800`, `5%` sample tax (`₹3,990`), untaxed transport (`₹1,500`) → **`₹85,290` Total, `₹25,587` (30% Advance), `₹59,703` (70% Balance)**.
     - Enforces zero-guest rejection, past-date rejection, unavailable-date (`2027-01-26`) & daily capacity (`2027-02-20` `2/2`) rejection, expired-quotation (`EVT-EXP-99`) rejection, `₹0` received on quotations until accepted, and double-payment click lock.
  3. **Four Unified Panels & Live Sync (`BroadcastChannel` + `localStorage`):** `Customer` (quotations, bookings, payments, messages), `Admin` (enquiries, menus/prices, packages, calendar/unavailable dates, daily capacity, staff, SVG revenue charts), `Kitchen Staff` (event sheets, scaled dish quantities, prep checklists, `Confirmed → Preparing → Delivered`), `Service Staff` (assigned venue/timing, `Delivered → Completed`).
  4. **Assets (`40` local SVGs, `0` broken):** `CateringSVGs=40 Missing=0` in `public/images/catering5/ct1..5-*.svg`.
- **Files Added / Changed:**
  - `public/images/catering5/*` (`40` unique bespoke `.svg` files)
  - `src/templates/cateringSuite/cateringTypes.ts`, `cateringServerEngine.ts`, `cateringAuthService.ts`, `cateringStore.ts`, `cateringData.ts`, `cateringUI.css`, `CateringAuthAndPanels.tsx`, `CateringSpecialFeatures.tsx`, `CateringSuiteTemplate.tsx`, `Catering5Entry.tsx`
  - `src/templates/TemplateRenderer.tsx`, `github_version_control.md`
