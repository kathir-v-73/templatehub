# A² TemplateHub (by Artificial Augment Technologies)

A library of **250 industry-ready multi-page website templates** across **10 categories**, **50 domains**, and **5 base layouts**, paired with a **Figma-like visual editor** and clean standalone HTML/CSS/JS/ZIP export.

> **Version Control & Detailed Change Log:** See [github_version_control.md](./github_version_control.md) for full commit-by-commit technical notes, problems solved, and file lists.

## Repository Structure

```
.
├── frontend/          React + Vite + TypeScript app (Vercel project #1)
│   ├── public/brand/  Official A² logo and icon files from the brand guide
│   ├── src/           Components, pages, data catalogue, editor and export logic
│   └── vercel.json    SPA rewrites
├── backend/           Express + TypeScript API (Vercel project #2)
│   ├── api/index.ts   Vercel serverless entry point
│   ├── src/           App, routes, validation, company config, tests
│   └── vercel.json    Routes all requests to the API
├── projects/          250 standalone project folders, each with a BRD.md
├── DEPLOYMENT.md      Step-by-step Vercel deployment guide
└── .gitignore         Ignored files (dependencies, builds, secrets)
```

Frontend and backend are independent packages with their own `package.json`, lockfile and `.env.example`. Never commit `.env` files.

## Features
- **A² Technologies Branded App Shell**: Built with Ink Navy (`#1B1934`), Augment Orange (`#FF5F2E`), Cream (`#F6F3EC`), `Bricolage Grotesque`, and `IBM Plex Mono` (while keeping all 250 templates' own industry palettes and fonts independent).
- **10 Categories, 50 Domains, 250 Multi-Page Templates**: Health Care, Education, Finance, E-commerce, Real Estate, Food & Restaurant, Travel, Technology, Fitness, and Manufacturing—each with unique per-layout hero images and working inner pages (`Home`, `Services`, `Explore`, `Reviews`, `FAQ`).
- **Apex Medical Center (`hospital-corporate`)**: Full 18-page healthcare experience with doctor finder, appointments (`localStorage`), MyHealth demo portal, A–Z health library, and more.
- **5 Distinct Base Layouts**: Corporate, Dashboard, Editorial, Visual, and App Style.
- **9-Mode Navigation Switcher**: Top Bar, Bottom Bar, Left Sidebar, Right Sidebar, Collapsed Icon Rail, Expandable Sidebar, Hamburger Drawer, Mega Menu, and Floating Dock—switchable directly on template cards, Preview, and Editor.
- **True Mobile & Tablet Preview**: Viewport-driven CSS (`data-viewport="mobile" | "tablet"`) inside Preview and Editor frames.
- **Clean Standalone Export**: Templates use scoped plain CSS (`--th-*` variables) with zero Tailwind dependency. Copy HTML, CSS, Animations, or download a runnable ZIP.
- **Enquiry API**: The About page form posts to `backend/` (`POST /api/inquiries`) with server-side validation.

## Run Locally

Start the API and the frontend in two terminals:

```bash
# Terminal 1: API on http://localhost:4000/api
cd backend
npm ci
cp .env.example .env    # Windows: copy .env.example .env
npm run dev

# Terminal 2: frontend on http://localhost:5173
cd frontend
npm ci
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

## Production Build

```bash
cd frontend && npm run build   # outputs frontend/dist
cd backend  && npm run build   # outputs backend/dist
```

Deployment to Vercel (two projects, Root Directory `frontend` and `backend`) is described in [DEPLOYMENT.md](./DEPLOYMENT.md).


## Organisation
**Artificial Augment Technologies (A² Technologies)**  
Main Office: Koramangala 8th Block, Bengaluru 560095 · Branch Office: Swarnapuri, Salem 636016  
Website: `www.artificialaugmenttechnologies.com` · Email: `admin@artificialaugmenttechnologies.com`
