import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, Layers, Pencil, Download, Clock } from 'lucide-react';
import { getTemplateDocument } from '../data';
import { TemplateThumbnail } from '../templates/TemplateThumbnail';
import { listSavedEdits } from '../engine/storage';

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
    desc: 'Inspect responsive Desktop, Tablet, and Mobile views with live interactive sections.',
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
  const savedEdits = listSavedEdits();
  const featuredDocs = FEATURED_IDS.map((id) => getTemplateDocument(id)).filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-20">
      {/* What We Do */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-5">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
            What We Do
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
            From Industry Blueprint to Production Code in Minutes.
          </h1>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            TemplateHub combines a curated library of 250 industry-specific templates with a browser-based visual editor. Every template is powered by clean, scoped CSS variables—meaning zero framework lock-in when you export.
          </p>
          <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            {[
              '50 domains with domain-specific interactive widgets (calculators, directories, schedulers)',
              '5 radically different base layouts per domain (Corporate, Dashboard, Editorial, Visual, App Style)',
              'Instant localStorage auto-save with full Undo/Redo and Reset',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* How It Works */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WORKFLOW_STEPS.map((w) => (
            <div
              key={w.step}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                  <w.icon className="w-5 h-5" />
                </span>
                <span className="font-mono text-xs font-bold text-slate-400">{w.step}</span>
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{w.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Edits Resume Bar */}
      {savedEdits.length > 0 && (
        <section className="p-6 rounded-2xl border border-brand-500/30 bg-brand-500/5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-brand-500" />
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Continue Your Saved Edits
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {savedEdits.slice(0, 6).map((edit) => (
              <Link
                key={edit.templateId}
                to={`/editor/${edit.templateId}`}
                className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-500 transition-colors"
              >
                <div>
                  <div className="font-semibold text-sm text-slate-900 dark:text-white">{edit.name}</div>
                  <div className="text-xs text-slate-500">
                    Saved {new Date(edit.updatedAt).toLocaleDateString()}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-500" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Templates */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Featured Templates
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Live previews across all 5 base layouts. Click Preview or Customize on any card.
            </p>
          </div>
          <Link
            to="/verticals"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline"
          >
            Browse all 250 templates <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDocs.map((doc) =>
            doc ? (
              <div
                key={doc.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
              >
                <TemplateThumbnail doc={doc} />
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                        {doc.layoutId}
                      </span>
                      <span className="text-xs text-slate-500">{doc.navMode} nav</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-1">
                      {doc.brandName}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{doc.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/preview/${doc.id}`}
                      className="flex-1 text-center py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-500"
                    >
                      Preview
                    </Link>
                    <Link
                      to={`/editor/${doc.id}`}
                      className="flex-1 text-center py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold"
                    >
                      Customize
                    </Link>
                  </div>
                </div>
              </div>
            ) : null
          )}
        </div>
      </section>
    </div>
  );
};
