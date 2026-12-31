# Business Requirements Document (BRD) ? Verdant Atelier

- **Template ID:** `interior-design-dashboard`
- **Project Path:** `projects/real-estate/interior-design/interior-design-dashboard/`
- **Industry Category:** Real Estate (`real-estate`)
- **Subdomain:** Interior Design (`interior-design`)
- **Layout Edition:** Dashboard (`dashboard`)
- **Default Navigation Mode:** `left-sidebar` (switchable live across all 9 navigation modes)
- **Document Status:** Approved for Development ? Release 2026

---

## 1. Executive Summary
**Verdant Atelier** is a standalone, production-ready web application tailored specifically for the **Interior Design** sector within **Real Estate**, built on the **Dashboard** architectural layout. Bespoke residential & hospitality interiors blending warmth and spatial calm.

This project is designed as a **100% unique, independent codebase** with bespoke brand identity, domain-specific interactive workflows, exclusive local vector imagery (zero shared assets with any of the other 249 templates), and full live visual customization support.

---

## 2. Target Audience & User Personas
1. **Primary End-User / Customer:** Seeks intuitive discovery, transparent pricing/specifications, interactive calculation or scheduling tools, and seamless mobile/desktop booking or inquiry submission for **Interior Design**.
2. **Operations / Domain Manager:** Requires clear service/catalog presentation, instant lead/order/booking state persistence (`localStorage`), and high-trust credibility signals.
3. **Brand Designer / Developer (A? TemplateHub Studio):** Needs complete live control over CSS theme tokens, typography pairings, 12 morphism archetypes, 11 surface patterns, 100 CSS animations, 9 navigation modes, inline copy/image replacement, and standalone Vite + React + TypeScript export.

---

## 3. Visual & Architectural Identity
- **Layout Archetype:** Operational workspace with left sidebar navigation, live KPI strip, telemetry panels, and dense actionable cards.
- **Primary Brand Color:** `#78350f`
- **Secondary / Structural Color:** `#1c1917`
- **Accent Highlight Color:** `#d97706`
- **Hero Value Proposition:** *"Spaces Shaped Around How You Live."*
- **Primary Call-to-Action:** `Start Your Project`

---

## 4. Functional Requirements
| Req ID | Module | Requirement Description |
|--------|--------|-------------------------|
| FR-01 | Multi-Page Navigation | Support all 9 navigation shells (`top`, `bottom`, `left-sidebar`, `right-sidebar`, `icon-rail`, `expandable-sidebar`, `hamburger-drawer`, `mega-menu`, `floating-dock`) with zero page reloads. |
| FR-02 | Domain Interactive Core | Provide **BOQ Cost Estimator, Vendor Milestone Tracker & Client Signoff** with real-time state updates and form validation. |
| FR-03 | Catalog / Service Explorer | Filterable, searchable catalog of Interior Design offerings with dedicated detail view and wishlist/saved persistence. |
| FR-04 | Inquiry / Booking / Cart Desk | Persistent `localStorage` request bag / reservation workflow with instant confirmation receipts. |
| FR-05 | Live Studio Customization | Real-time theme studio supporting color tokens, font pairings, radius, spacing, shadows, glass blur, 12 morphisms, 11 patterns, 100 animations, and scoped Custom CSS. |

---

## 5. Unique Image Asset Manifest (Zero Duplicates)
Every image slot in **Verdant Atelier** uses a dedicated local asset exclusive to `interior-design-dashboard`:
1. `/images/int5/int2-hero.svg`
2. `/images/int5/int2-showcase.svg`
3. `/images/int5/int2-card1.svg`
4. `/images/int5/int2-card2.svg`
5. `/images/int5/int2-card3.svg`
6. `/images/int5/int2-card4.svg`

---

## 6. Non-Functional & Quality Requirements
- **Zero Errors:** Strict TypeScript (`tsc -b`) and Vite production build compliance with zero runtime console errors.
- **Responsive Viewports:** Verified across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`).
- **Accessibility:** Minimum WCAG 2.1 AA contrast ratio between text and surface tokens, keyboard-accessible dialogs, and `44px+` touch targets.
- **Standalone Portability:** Runs independently as a self-contained Vite + React + TypeScript project under `projects/real-estate/interior-design/interior-design-dashboard/`.
