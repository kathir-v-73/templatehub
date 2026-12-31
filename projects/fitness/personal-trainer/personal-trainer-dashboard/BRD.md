# Business Requirements Document (BRD) ? CoachDesk Macro OS

- **Template ID:** `personal-trainer-dashboard`
- **Project Path:** `projects/fitness/personal-trainer/personal-trainer-dashboard/`
- **Industry Category:** Fitness (`fitness`)
- **Subdomain:** Personal Trainer (`personal-trainer`)
- **Layout Edition:** Dashboard (`dashboard`)
- **Default Navigation Mode:** `left-sidebar` (switchable live across all 9 navigation modes)
- **Document Status:** Approved for Development ? Release 2026

---

## 1. Executive Summary
**CoachDesk Macro OS** is a standalone, production-ready web application tailored specifically for the **Personal Trainer** sector within **Fitness**, built on the **Dashboard** architectural layout. 1-on-1 body recomposition, strength coaching, and sustainable nutrition.

This project is designed as a **100% unique, independent codebase** with bespoke brand identity, domain-specific interactive workflows, exclusive local vector imagery (zero shared assets with any of the other 249 templates), and full live visual customization support.

---

## 2. Target Audience & User Personas
1. **Primary End-User / Customer:** Seeks intuitive discovery, transparent pricing/specifications, interactive calculation or scheduling tools, and seamless mobile/desktop booking or inquiry submission for **Personal Trainer**.
2. **Operations / Domain Manager:** Requires clear service/catalog presentation, instant lead/order/booking state persistence (`localStorage`), and high-trust credibility signals.
3. **Brand Designer / Developer (A? TemplateHub Studio):** Needs complete live control over CSS theme tokens, typography pairings, 12 morphism archetypes, 11 surface patterns, 100 CSS animations, 9 navigation modes, inline copy/image replacement, and standalone Vite + React + TypeScript export.

---

## 3. Visual & Architectural Identity
- **Layout Archetype:** Operational workspace with left sidebar navigation, live KPI strip, telemetry panels, and dense actionable cards.
- **Primary Brand Color:** `#ea580c`
- **Secondary / Structural Color:** `#18181b`
- **Accent Highlight Color:** `#facc15`
- **Hero Value Proposition:** *"Built Around Your Schedule & Biology."*
- **Primary Call-to-Action:** `Book Free Consult`

---

## 4. Functional Requirements
| Req ID | Module | Requirement Description |
|--------|--------|-------------------------|
| FR-01 | Multi-Page Navigation | Support all 9 navigation shells (`top`, `bottom`, `left-sidebar`, `right-sidebar`, `icon-rail`, `expandable-sidebar`, `hamburger-drawer`, `mega-menu`, `floating-dock`) with zero page reloads. |
| FR-02 | Domain Interactive Core | Provide **Client Check-In Metrics, Macro Targets & Session Booking** with real-time state updates and form validation. |
| FR-03 | Catalog / Service Explorer | Filterable, searchable catalog of Personal Trainer offerings with dedicated detail view and wishlist/saved persistence. |
| FR-04 | Inquiry / Booking / Cart Desk | Persistent `localStorage` request bag / reservation workflow with instant confirmation receipts. |
| FR-05 | Live Studio Customization | Real-time theme studio supporting color tokens, font pairings, radius, spacing, shadows, glass blur, 12 morphisms, 11 patterns, 100 animations, and scoped Custom CSS. |

---

## 5. Unique Image Asset Manifest (Zero Duplicates)
Every image slot in **CoachDesk Macro OS** uses a dedicated local asset exclusive to `personal-trainer-dashboard`:
1. `/images/fitness25/pt2-hero.svg`
2. `/images/fitness25/pt2-showcase.svg`
3. `/images/fitness25/pt2-card1.svg`
4. `/images/fitness25/pt2-card2.svg`
5. `/images/fitness25/pt2-card3.svg`
6. `/images/fitness25/pt2-card4.svg`

---

## 6. Non-Functional & Quality Requirements
- **Zero Errors:** Strict TypeScript (`tsc -b`) and Vite production build compliance with zero runtime console errors.
- **Responsive Viewports:** Verified across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`).
- **Accessibility:** Minimum WCAG 2.1 AA contrast ratio between text and surface tokens, keyboard-accessible dialogs, and `44px+` touch targets.
- **Standalone Portability:** Runs independently as a self-contained Vite + React + TypeScript project under `projects/fitness/personal-trainer/personal-trainer-dashboard/`.
