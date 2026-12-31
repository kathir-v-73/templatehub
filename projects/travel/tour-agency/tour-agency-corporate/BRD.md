# Business Requirements Document (BRD) ? WanderCraft Expeditions

- **Template ID:** `tour-agency-corporate`
- **Project Path:** `projects/travel/tour-agency/tour-agency-corporate/`
- **Industry Category:** Travel (`travel`)
- **Subdomain:** Tour Agency (`tour-agency`)
- **Layout Edition:** Corporate (`corporate`)
- **Default Navigation Mode:** `top` (switchable live across all 9 navigation modes)
- **Document Status:** Approved for Development ? Release 2026

---

## 1. Executive Summary
**WanderCraft Expeditions** is a standalone, production-ready web application tailored specifically for the **Tour Agency** sector within **Travel**, built on the **Corporate** architectural layout. Small-group cultural & scenic itineraries led by local storytellers.

This project is designed as a **100% unique, independent codebase** with bespoke brand identity, domain-specific interactive workflows, exclusive local vector imagery (zero shared assets with any of the other 249 templates), and full live visual customization support.

---

## 2. Target Audience & User Personas
1. **Primary End-User / Customer:** Seeks intuitive discovery, transparent pricing/specifications, interactive calculation or scheduling tools, and seamless mobile/desktop booking or inquiry submission for **Tour Agency**.
2. **Operations / Domain Manager:** Requires clear service/catalog presentation, instant lead/order/booking state persistence (`localStorage`), and high-trust credibility signals.
3. **Brand Designer / Developer (A? TemplateHub Studio):** Needs complete live control over CSS theme tokens, typography pairings, 12 morphism archetypes, 11 surface patterns, 100 CSS animations, 9 navigation modes, inline copy/image replacement, and standalone Vite + React + TypeScript export.

---

## 3. Visual & Architectural Identity
- **Layout Archetype:** Structured enterprise authority, crisp top navigation, 2-column hero, trust metrics, and balanced card grid.
- **Primary Brand Color:** `#0284c7`
- **Secondary / Structural Color:** `#0c4a6e`
- **Accent Highlight Color:** `#f59e0b`
- **Hero Value Proposition:** *"Travel Deeper, Never Like a Tourist."*
- **Primary Call-to-Action:** `Plan My Trip`

---

## 4. Functional Requirements
| Req ID | Module | Requirement Description |
|--------|--------|-------------------------|
| FR-01 | Multi-Page Navigation | Support all 9 navigation shells (`top`, `bottom`, `left-sidebar`, `right-sidebar`, `icon-rail`, `expandable-sidebar`, `hamburger-drawer`, `mega-menu`, `floating-dock`) with zero page reloads. |
| FR-02 | Domain Interactive Core | Provide **7-Day Route Itinerary, Group Size Cap & Custom Trip Planner** with real-time state updates and form validation. |
| FR-03 | Catalog / Service Explorer | Filterable, searchable catalog of Tour Agency offerings with dedicated detail view and wishlist/saved persistence. |
| FR-04 | Inquiry / Booking / Cart Desk | Persistent `localStorage` request bag / reservation workflow with instant confirmation receipts. |
| FR-05 | Live Studio Customization | Real-time theme studio supporting color tokens, font pairings, radius, spacing, shadows, glass blur, 12 morphisms, 11 patterns, 100 animations, and scoped Custom CSS. |

---

## 5. Unique Image Asset Manifest (Zero Duplicates)
Every image slot in **WanderCraft Expeditions** uses a dedicated local asset exclusive to `tour-agency-corporate`:
1. `/images/travel25/ta1-hero.svg`
2. `/images/travel25/ta1-showcase.svg`
3. `/images/travel25/ta1-card1.svg`
4. `/images/travel25/ta1-card2.svg`
5. `/images/travel25/ta1-card3.svg`
6. `/images/travel25/ta1-card4.svg`

---

## 6. Non-Functional & Quality Requirements
- **Zero Errors:** Strict TypeScript (`tsc -b`) and Vite production build compliance with zero runtime console errors.
- **Responsive Viewports:** Verified across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`).
- **Accessibility:** Minimum WCAG 2.1 AA contrast ratio between text and surface tokens, keyboard-accessible dialogs, and `44px+` touch targets.
- **Standalone Portability:** Runs independently as a self-contained Vite + React + TypeScript project under `projects/travel/tour-agency/tour-agency-corporate/`.
