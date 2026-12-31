# Business Requirements Document (BRD) ? Summit Competitive Prep (Dashboard)

- **Template ID:** `coaching-center-dashboard`
- **Project Path:** `projects/education/coaching-center/coaching-center-dashboard/`
- **Industry Category:** Education (`education`)
- **Subdomain:** Coaching Center (`coaching-center`)
- **Layout Edition:** Dashboard (`dashboard`)
- **Default Navigation Mode:** `left-sidebar` (switchable live across all 9 navigation modes)
- **Document Status:** Approved for Development ? Release 2026

---

## 1. Executive Summary
**Summit Competitive Prep (Dashboard)** is a standalone, production-ready web application tailored specifically for the **Coaching Center** sector within **Education**, built on the **Dashboard** architectural layout. Targeted test prep, mock analytics, and small-batch mentoring for top ranks.

This project is designed as a **100% unique, independent codebase** with bespoke brand identity, domain-specific interactive workflows, exclusive local vector imagery (zero shared assets with any of the other 249 templates), and full live visual customization support.

---

## 2. Target Audience & User Personas
1. **Primary End-User / Customer:** Seeks intuitive discovery, transparent pricing/specifications, interactive calculation or scheduling tools, and seamless mobile/desktop booking or inquiry submission for **Coaching Center**.
2. **Operations / Domain Manager:** Requires clear service/catalog presentation, instant lead/order/booking state persistence (`localStorage`), and high-trust credibility signals.
3. **Brand Designer / Developer (A? TemplateHub Studio):** Needs complete live control over CSS theme tokens, typography pairings, 12 morphism archetypes, 11 surface patterns, 100 CSS animations, 9 navigation modes, inline copy/image replacement, and standalone Vite + React + TypeScript export.

---

## 3. Visual & Architectural Identity
- **Layout Archetype:** Operational workspace with left sidebar navigation, live KPI strip, telemetry panels, and dense actionable cards.
- **Primary Brand Color:** `#d97706`
- **Secondary / Structural Color:** `#1c1917`
- **Accent Highlight Color:** `#f59e0b`
- **Hero Value Proposition:** *"Crack Competitive Exams with Confidence."*
- **Primary Call-to-Action:** `Book Free Demo Class`

---

## 4. Functional Requirements
| Req ID | Module | Requirement Description |
|--------|--------|-------------------------|
| FR-01 | Multi-Page Navigation | Support all 9 navigation shells (`top`, `bottom`, `left-sidebar`, `right-sidebar`, `icon-rail`, `expandable-sidebar`, `hamburger-drawer`, `mega-menu`, `floating-dock`) with zero page reloads. |
| FR-02 | Domain Interactive Core | Provide **Coaching Center Interactive Explorer, Booking & Custom Estimator** with real-time state updates and form validation. |
| FR-03 | Catalog / Service Explorer | Filterable, searchable catalog of Coaching Center offerings with dedicated detail view and wishlist/saved persistence. |
| FR-04 | Inquiry / Booking / Cart Desk | Persistent `localStorage` request bag / reservation workflow with instant confirmation receipts. |
| FR-05 | Live Studio Customization | Real-time theme studio supporting color tokens, font pairings, radius, spacing, shadows, glass blur, 12 morphisms, 11 patterns, 100 animations, and scoped Custom CSS. |

---

## 5. Unique Image Asset Manifest (Zero Duplicates)
Every image slot in **Summit Competitive Prep (Dashboard)** uses a dedicated local asset exclusive to `coaching-center-dashboard`:
1. `/images/edu20/e-cch-2-hero.svg`
2. `/images/edu20/e-cch-2-showcase.svg`
3. `/images/edu20/e-cch-2-card1.svg`
4. `/images/edu20/e-cch-2-card2.svg`
5. `/images/edu20/e-cch-2-card3.svg`
6. `/images/edu20/e-cch-2-card4.svg`

---

## 6. Non-Functional & Quality Requirements
- **Zero Errors:** Strict TypeScript (`tsc -b`) and Vite production build compliance with zero runtime console errors.
- **Responsive Viewports:** Verified across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`).
- **Accessibility:** Minimum WCAG 2.1 AA contrast ratio between text and surface tokens, keyboard-accessible dialogs, and `44px+` touch targets.
- **Standalone Portability:** Runs independently as a self-contained Vite + React + TypeScript project under `projects/education/coaching-center/coaching-center-dashboard/`.
