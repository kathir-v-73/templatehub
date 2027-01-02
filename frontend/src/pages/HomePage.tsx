import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Download,
  Eye,
  Layers,
  MousePointerClick,
  Pencil,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, getTemplateDocument } from '../data';
import { BaseLayoutId } from '../types/template';
import { BASE_LAYOUTS } from '../data/layouts';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { TemplateThumbnail } from '../templates/TemplateThumbnail';
import { listSavedEdits } from '../engine/storage';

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

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Layers,
    title: 'Choose',
    desc: 'Browse 10 industries and 50 domains, each available in 5 distinct base layouts.',
  },
  {
    step: '02',
    icon: Eye,
    title: 'Preview',
    desc: 'Inspect responsive Desktop, Tablet, and Mobile views with live multi-page navigation.',
  },
  {
    step: '03',
    icon: Pencil,
    title: 'Edit',
    desc: 'Customize text, colors, fonts, spacing, animations, custom CSS, and 9 navigation modes.',
  },
  {
    step: '04',
    icon: Download,
    title: 'Export',
    desc: 'Copy clean HTML, scoped CSS, and animations or download a runnable standalone ZIP.',
  },
];

const FEATURED_IDS = [
  'hospital-corporate',
  'saas-dashboard',
  'fine-dining-editorial',
  'resort-visual',
  'gym-app-style',
  'investment-corporate',
];

export const HomePage: React.FC = () => {
  const [heroDomain, setHeroDomain] = useState<'hospital' | 'saas' | 'fine-dining'>('hospital');
  const [heroLayout, setHeroLayout] = useState<BaseLayoutId>('corporate');
  const heroBoxRef = useRef<HTMLDivElement>(null);
  const [heroScale, setHeroScale] = useState(0.56);

  useEffect(() => {
    const el = heroBoxRef.current;
    if (!el) return;
    const upd = () => {
      if (el.clientWidth > 0) setHeroScale(el.clientWidth / 1280);
    };
    upd();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(upd);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', upd);
    return () => window.removeEventListener('resize', upd);
  }, []);

  const liveDoc = getTemplateDocument(`${heroDomain}-${heroLayout}`);
  const savedEdits = listSavedEdits();
  const featuredDocs = FEATURED_IDS.map((id) => getTemplateDocument(id)).filter(Boolean);

  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section (Merged from Landing + Home) */}
      <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 a2-gradient-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-[0.16em] uppercase font-semibold bg-[#1B1934] text-[#F6F3EC] dark:bg-[#FF5F2E]/15 dark:text-[#FF5F2E] border border-[#FF5F2E]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#FF5F2E]" />
              A² Technologies · 250 Templates
            </span>

            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1B1934] dark:text-[#F6F3EC] leading-[1.06]">
              Design-Ready Industry Templates.{' '}
              <span className="bg-gradient-to-r from-[#1B1934] via-[#483d8b] to-[#FF5F2E] dark:from-[#F6F3EC] dark:to-[#FF5F2E] bg-clip-text text-transparent">
                Visual Editing Built In.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#5F5C72] dark:text-[#C9C6D8] leading-relaxed">
              Pick from 250 handcrafted multi-page templates across Healthcare, Finance, SaaS, Real Estate, and more. Customize visually like Figma, switch between 9 navigation layouts, and export clean standalone HTML &amp; CSS.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/design-your-own-website"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl a2-gradient text-white font-semibold shadow-lg shadow-[#FF5F2E]/25 hover:opacity-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Design Your Own Website</span>
              </Link>
              <Link
                to="/verticals"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#1B1934]/20 dark:border-[#C9C6D8]/25 bg-white dark:bg-[#1B1934]/60 hover:border-[#FF5F2E] text-[#1B1934] dark:text-[#F6F3EC] font-semibold transition-all"
              >
                <span>Explore 250 Templates</span>
                <ArrowRight className="w-4 h-4 text-[#FF5F2E]" />
              </Link>
              <Link
                to={`/editor/${heroDomain}-${heroLayout}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#1B1934]/20 dark:border-[#C9C6D8]/25 bg-white/70 dark:bg-[#1B1934]/40 hover:border-[#FF5F2E] text-[#1B1934] dark:text-[#F6F3EC] font-semibold transition-all"
              >
                <Sliders className="w-4 h-4 text-[#FF5F2E]" />
                <span>Quick Editor</span>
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
            <div className="rounded-2xl border border-[#1B1934]/15 dark:border-[#C9C6D8]/20 bg-white dark:bg-[#141229] shadow-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[#1B1934]/10 dark:border-white/10 bg-[#1B1934] text-[#F6F3EC] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F2E]" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-mono text-[#C9C6D8]">live-preview</span>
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
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                        heroDomain === d.id
                          ? 'bg-[#FF5F2E] text-white'
                          : 'bg-white/10 text-[#C9C6D8] hover:text-white'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                  <span className="text-[#C9C6D8]/40 px-1">|</span>
                  {BASE_LAYOUTS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setHeroLayout(l.id)}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                        heroLayout === l.id
                          ? 'bg-[#F6F3EC] text-[#1B1934] font-bold'
                          : 'text-[#C9C6D8] hover:text-white'
                      }`}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
              </div>

              <div ref={heroBoxRef} className="h-[420px] overflow-hidden relative bg-slate-100 dark:bg-slate-950">
                {liveDoc && (
                  <div
                    className="origin-top-left"
                    style={{ width: 1280, transform: `scale(${heroScale})`, transformOrigin: 'top left' }}
                  >
                    <TemplateRenderer doc={{ ...liveDoc, sections: liveDoc.sections.slice(0, 4) }} />
                  </div>
                )}
                <div className="absolute bottom-3 right-3 flex gap-2 z-20">
                  <Link
                    to={`/preview/${heroDomain}-${heroLayout}?full=1`}
                    className="px-3 py-1.5 rounded-lg bg-[#1B1934]/95 text-white text-xs font-semibold backdrop-blur hover:bg-[#1B1934] shadow-lg"
                  >
                    Open Full Website ↗
                  </Link>
                  <Link
                    to={`/editor/${heroDomain}-${heroLayout}`}
                    className="px-3 py-1.5 rounded-lg bg-[#FF5F2E] text-white text-xs font-semibold backdrop-blur hover:opacity-90 shadow-lg"
                  >
                    Customize Live
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Key Features */}
      <section className="py-16 border-y border-[#1B1934]/10 dark:border-white/10 bg-white/70 dark:bg-[#141229]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF5F2E] font-semibold">
              Platform Capabilities
            </span>
            <h2 className="font-display text-3xl font-bold text-[#1B1934] dark:text-[#F6F3EC] mt-2">
              Everything You Need to Ship Faster
            </h2>
            <p className="mt-2 text-[#5F5C72] dark:text-[#C9C6D8]">
              Built by A² Technologies for product designers, agencies, and front-end developers.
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
                className="p-6 rounded-2xl border border-[#1B1934]/10 dark:border-white/10 bg-[#F6F3EC]/60 dark:bg-[#1B1934] shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl a2-gradient text-white flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#1B1934] dark:text-[#F6F3EC] mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-[#5F5C72] dark:text-[#C9C6D8] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What We Do & How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <span className="inline-block px-3 py-1 rounded-full font-mono text-xs uppercase tracking-widest font-semibold bg-[#FF5F2E]/12 text-[#FF5F2E]">
              How It Works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1B1934] dark:text-[#F6F3EC] leading-tight">
              From Industry Blueprint to Production Code in Minutes.
            </h2>
            <p className="text-[#5F5C72] dark:text-[#C9C6D8] leading-relaxed">
              Every template uses its own independent industry palette, typography, and scoped CSS variables—keeping your exported code clean and completely separate from the A² TemplateHub workspace UI.
            </p>
            <ul className="space-y-2.5 text-sm text-[#1B1934] dark:text-[#F6F3EC]">
              {[
                '50 domains with multi-page navigation and interactive industry widgets',
                '5 distinct website editions per domain (Enterprise Flagship, Live Ops Console, Atelier Journal, Cinema Showcase, Pocket Web App)',
                'Instant localStorage auto-save with full Undo/Redo and Reset',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5F2E] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKFLOW_STEPS.map((w) => (
              <div
                key={w.step}
                className="p-5 rounded-2xl border border-[#1B1934]/12 dark:border-white/10 bg-white dark:bg-[#141229] shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-10 h-10 rounded-xl bg-[#FF5F2E]/12 text-[#FF5F2E] flex items-center justify-center">
                    <w.icon className="w-5 h-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#5F5C72] dark:text-[#C9C6D8]">
                    {w.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#1B1934] dark:text-[#F6F3EC]">
                  {w.title}
                </h3>
                <p className="text-xs text-[#5F5C72] dark:text-[#C9C6D8] mt-1.5 leading-relaxed">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Saved Edits Resume Bar */}
        {savedEdits.length > 0 && (
          <div className="p-6 rounded-2xl border border-[#FF5F2E]/35 bg-[#FF5F2E]/5">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4 text-[#FF5F2E]" />
              <h2 className="font-display font-bold text-lg text-[#1B1934] dark:text-[#F6F3EC]">
                Continue Your Saved Edits
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {savedEdits.slice(0, 6).map((edit) => (
                <Link
                  key={edit.templateId}
                  to={`/editor/${edit.templateId}`}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#141229] border border-[#1B1934]/12 dark:border-white/10 hover:border-[#FF5F2E] transition-colors"
                >
                  <div>
                    <div className="font-semibold text-sm text-[#1B1934] dark:text-[#F6F3EC]">
                      {edit.name}
                    </div>
                    <div className="text-xs text-[#5F5C72] dark:text-[#C9C6D8]">
                      Saved {new Date(edit.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#FF5F2E]" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 4. 10 Industry Categories */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#1B1934] dark:text-[#F6F3EC]">
                10 Industry Verticals
              </h2>
              <p className="mt-1 text-[#5F5C72] dark:text-[#C9C6D8]">
                Each vertical includes 5 specialized domains and 25 tailored templates.
              </p>
            </div>
            <Link
              to="/verticals"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5F2E] hover:underline"
            >
              View all 50 domains <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/verticals?category=${cat.id}`}
                className="group p-5 rounded-2xl border border-[#1B1934]/12 dark:border-white/10 bg-white dark:bg-[#141229] hover:border-[#FF5F2E] transition-all shadow-sm hover:shadow-md"
              >
                <div className="w-10 h-10 rounded-xl a2-gradient flex items-center justify-center text-white font-bold mb-3">
                  {cat.name.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="font-display font-bold text-[#1B1934] dark:text-[#F6F3EC] group-hover:text-[#FF5F2E] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#5F5C72] dark:text-[#C9C6D8] mt-1 line-clamp-2">
                  {cat.domains.map((d) => d.name).join(' · ')}
                </p>
                <div className="mt-3 text-xs font-semibold text-[#FF5F2E]">25 Templates →</div>
              </Link>
            ))}
          </div>
        </div>

        {/* 5. Featured Templates */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B1934] dark:text-[#F6F3EC]">
                Featured Templates
              </h2>
              <p className="text-sm text-[#5F5C72] dark:text-[#C9C6D8] mt-1">
                Live previews across all 5 base layouts. Click Preview or Customize on any card.
              </p>
            </div>
            <Link
              to="/verticals"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5F2E] hover:underline"
            >
              Browse all 250 templates <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDocs.map((doc) =>
              doc ? (
                <div
                  key={doc.id}
                  className="rounded-2xl border border-[#1B1934]/12 dark:border-white/10 bg-white dark:bg-[#141229] overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
                >
                  <Link to={`/preview/${doc.id}?full=1`} className="block">
                    <TemplateThumbnail doc={doc} height={250} />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF5F2E]">
                          {doc.layoutId}
                        </span>
                        <span className="text-xs text-[#5F5C72] dark:text-[#C9C6D8]">
                          {doc.navMode} nav
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#1B1934] dark:text-[#F6F3EC] mt-1">
                        {doc.brandName}
                      </h3>
                      <p className="text-xs text-[#5F5C72] dark:text-[#C9C6D8] mt-0.5">{doc.name}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        to={`/preview/${doc.id}?full=1`}
                        className="flex-1 text-center py-2 rounded-xl border border-[#1B1934]/15 dark:border-white/15 text-xs font-semibold text-[#1B1934] dark:text-[#F6F3EC] hover:border-[#FF5F2E]"
                      >
                        Live Website
                      </Link>
                      <Link
                        to={`/editor/${doc.id}`}
                        className="flex-1 text-center py-2 rounded-xl a2-gradient text-white text-xs font-semibold hover:opacity-95"
                      >
                        Customize
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
