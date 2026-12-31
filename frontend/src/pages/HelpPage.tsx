import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Code2, Layers, MousePointerClick } from 'lucide-react';

export const HelpPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-14">
      <div className="space-y-3">
        <span className="inline-block px-3 py-1 rounded-full font-mono text-xs uppercase tracking-widest font-semibold bg-[#FF5F2E]/12 text-[#FF5F2E]">
          A² TemplateHub · Documentation
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1B1934] dark:text-[#F6F3EC]">
          How to Use A² TemplateHub
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Step-by-step visual guides on choosing a vertical, editing visually, switching navigation modes, and exporting clean standalone code.
        </p>
      </div>

      {/* Guide 1: Choosing a Vertical */}
      <section className="p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </span>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            1. Choosing a Vertical, Domain &amp; Base Layout
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Follow the 3-step funnel in <Link to="/verticals" className="text-brand-500 underline">Verticals</Link>: pick one of the 10 Industry Categories, select your specific Domain (50 total), and compare all 5 Distinct Editions (Enterprise Flagship, Live Ops Console, Atelier Journal, Cinema Showcase, Pocket Web App).
        </p>
        {/* Diagram 1 */}
        <svg viewBox="0 0 760 110" className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2">
          <rect x="16" y="22" width="160" height="66" rx="10" fill="#4f46e5" />
          <text x="96" y="50" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">10 Categories</text>
          <text x="96" y="68" textAnchor="middle" fill="#c7d2fe" fontSize="10">e.g. Health Care</text>
          <path d="M184 55 L212 55" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow)" />
          <rect x="220" y="22" width="160" height="66" rx="10" fill="#0284c7" />
          <text x="300" y="50" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">50 Domains</text>
          <text x="300" y="68" textAnchor="middle" fill="#bae6fd" fontSize="10">e.g. Hospital</text>
          <path d="M388 55 L416 55" stroke="#94a3b8" strokeWidth="2" />
          <rect x="424" y="22" width="150" height="66" rx="10" fill="#059669" />
          <text x="499" y="50" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">5 Base Layouts</text>
          <text x="499" y="68" textAnchor="middle" fill="#a7f3d0" fontSize="10">250 Total Templates</text>
          <path d="M582 55 L610 55" stroke="#94a3b8" strokeWidth="2" />
          <rect x="618" y="22" width="126" height="66" rx="10" fill="#d97706" />
          <text x="681" y="50" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Preview / Edit</text>
          <text x="681" y="68" textAnchor="middle" fill="#fde68a" fontSize="10">Desktop · Tablet · Mobile</text>
        </svg>
      </section>

      {/* Guide 2: Editing a Template */}
      <section className="p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <MousePointerClick className="w-5 h-5" />
          </span>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            2. Using the Figma-Like Visual Editor
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600 dark:text-slate-400">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <strong className="text-slate-900 dark:text-white block mb-1">Left: Layers Panel</strong>
            Drag sections to reorder, toggle visibility, duplicate, delete, or add new universal/domain sections.
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <strong className="text-slate-900 dark:text-white block mb-1">Center: Live Canvas</strong>
            Click any headline, paragraph, or button to edit text directly. Click images or icons to swap them.
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <strong className="text-slate-900 dark:text-white block mb-1">Right: Properties &amp; CSS</strong>
            Adjust colors, Google Fonts, font size, spacing, radius, shadows, animation type/speed, and live Custom CSS.
          </div>
        </div>
      </section>

      {/* Guide 3: Changing Navigation */}
      <section className="p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </span>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            3. Switching Among All 9 Navigation Modes
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Use the Navigation Switcher in the Editor Toolbar or Preview Page. All menu items stay intact while the layout container adapts automatically so content never overlaps:
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-xs font-medium text-center">
          {[
            'Top Bar',
            'Bottom Bar',
            'Left Sidebar',
            'Right Sidebar',
            'Icon Rail',
            'Expandable Sidebar',
            'Hamburger Drawer',
            'Mega Menu',
            'Floating Dock',
          ].map((mode) => (
            <div
              key={mode}
              className="py-2.5 px-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300"
            >
              {mode}
            </div>
          ))}
        </div>
      </section>

      {/* Guide 4: Copying Code & ZIP Export */}
      <section className="p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <Code2 className="w-5 h-5" />
          </span>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            4. Copying HTML, CSS, Animations &amp; Downloading ZIP
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Click <strong>Export</strong> in the Editor Toolbar. You can copy clean standalone <strong>HTML</strong>, scoped <strong>CSS</strong> (with your CSS variables and Custom CSS), or <strong>Animations CSS</strong> individually—or click <strong>Download ZIP</strong> to get a complete runnable project (`index.html`, `styles.css`, `animations.css`, `script.js`, `README.md`).
        </p>
      </section>
    </div>
  );
};
