import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Compass,
  Download,
  Layers,
  MousePointerClick,
  Palette,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, getTemplateDocument } from '../data';
import { BaseLayoutId } from '../types/template';
import { BASE_LAYOUTS } from '../data/layouts';
import { TemplateRenderer } from '../templates/TemplateRenderer';

const HERO_FEATURES = [
  {
    icon: Layers,
    title: '250 Production Templates',
    desc: '10 industries × 50 domains × 5 distinct base layouts with realistic domain content.',
  },
  {
    icon: MousePointerClick,
    title: 'Figma-Like Visual Editor',
    desc: 'Click any element to edit text inline, swap images/icons, reorder layers, and style tokens.',
  },
  {
    icon: Compass,
    title: '9-Mode Navigation Switcher',
    desc: 'Switch any template between top, bottom, sidebars, icon rail, mega menu, or floating dock.',
  },
  {
    icon: Download,
    title: 'Clean Scoped CSS & ZIP Export',
    desc: 'Zero Tailwind in templates. Copy clean HTML/CSS/animations or download a standalone ZIP.',
  },
];

export const LandingPage: React.FC = () => {
  const [heroDomain, setHeroDomain] = useState<'hospital' | 'saas' | 'fine-dining'>('hospital');
  const [heroLayout, setHeroLayout] = useState<BaseLayoutId>('corporate');

  const liveDoc = getTemplateDocument(`${heroDomain}-${heroLayout}`);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-500/15 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              10 Industries · 50 Domains · 250 Templates
            </span>

            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Design-Ready Industry Templates.{' '}
              <span className="bg-gradient-to-r from-brand-500 to-cyan-500 bg-clip-text text-transparent">
                Visual Editing Built In.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Pick from 250 handcrafted templates across Healthcare, Finance, SaaS, Real Estate, and more. Customize visually like Figma, switch between 9 navigation layouts, and export clean standalone HTML &amp; CSS.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/verticals"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold shadow-lg shadow-brand-600/25 transition-all"
              >
                <span>Explore Templates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/editor/${heroDomain}-${heroLayout}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-brand-500 text-slate-800 dark:text-slate-200 font-semibold transition-all"
              >
                <Sliders className="w-4 h-4" />
                <span>Open Visual Editor</span>
              </Link>
            </div>
          </motion.div>

          {/* Live Interactive Hero Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
              {/* Browser Chrome + Live Switchers */}
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-mono text-slate-500">live-preview</span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'hospital', label: 'Hospital' },
                      { id: 'saas', label: 'SaaS' },
                      { id: 'fine-dining', label: 'Fine Dining' },
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setHeroDomain(d.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                        heroDomain === d.id
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                  <span className="text-slate-400 px-1">|</span>
                  {BASE_LAYOUTS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setHeroLayout(l.id)}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                        heroLayout === l.id
                          ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                          : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scaled Live Template Canvas */}
              <div className="h-[380px] overflow-hidden relative bg-slate-100 dark:bg-slate-950">
                {liveDoc && (
                  <div
                    className="origin-top-left pointer-events-none"
                    style={{ width: 1200, transform: 'scale(0.58)', transformOrigin: 'top left' }}
                  >
                    <TemplateRenderer
                      doc={{ ...liveDoc, sections: liveDoc.sections.slice(0, 3) }}
                    />
                  </div>
                )}
                <div className="absolute bottom-3 right-3 flex gap-2">
                  <Link
                    to={`/preview/${heroDomain}-${heroLayout}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-900/85 text-white text-xs font-semibold backdrop-blur hover:bg-slate-900"
                  >
                    Full Preview
                  </Link>
                  <Link
                    to={`/editor/${heroDomain}-${heroLayout}`}
                    className="px-3 py-1.5 rounded-lg bg-brand-600/95 text-white text-xs font-semibold backdrop-blur hover:bg-brand-500"
                  >
                    Customize Live
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 border-y border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              Everything You Need to Ship Faster
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Built for product designers, agencies, and front-end developers who refuse to start from blank canvases.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HERO_FEATURES.map((f, idx) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                10 Industry Verticals
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Each vertical includes 5 specialized domains and 25 tailored templates.
              </p>
            </div>
            <Link
              to="/verticals"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
            >
              View all 50 domains <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/verticals?category=${cat.id}`}
                className="group p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500 transition-all shadow-sm hover:shadow-md"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold mb-3"
                  style={{ backgroundColor: cat.accentColor }}
                >
                  {cat.name.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {cat.domains.map((d) => d.name).join(' · ')}
                </p>
                <div className="mt-3 text-xs font-semibold text-brand-600 dark:text-brand-400">
                  25 Templates →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
