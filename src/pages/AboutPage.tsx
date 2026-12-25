import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Palette, Rocket, Users, ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-16">
      <section className="space-y-5">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400">
          About TemplateHub
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
          Why We Created TemplateHub
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          Designers and developers spend countless hours rebuilding the same structural foundations—hero sections, specialist directories, pricing tables, booking forms, and responsive navigation—every time a new client industry comes along. We built TemplateHub to give you professional, domain-accurate, visually editable starting points for 50 industries so you can focus on craft and launch in a fraction of the time.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <Rocket className="w-7 h-7 text-brand-500 mb-4" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
            Our Mission
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Bridge the gap between visual design tools and clean production front-end code. Every template is structured around semantic HTML and scoped CSS variables—never bloated or locked to a proprietary runtime.
          </p>
        </div>

        <div className="p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <Users className="w-7 h-7 text-cyan-500 mb-4" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
            Who It Is For
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            UI/UX designers prototyping client concepts, freelance web developers shipping small-business sites, product teams spinning up landing pages, and agencies standardizing multi-industry deliverables.
          </p>
        </div>
      </section>

      <section className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-brand-400 text-sm font-semibold">
            <Palette className="w-4 h-4" />
            <span>50 Domains · 5 Layouts · 9 Nav Modes</span>
          </div>
          <h3 className="font-display text-2xl font-bold">Ready to customize your first template?</h3>
        </div>
        <Link
          to="/verticals"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shrink-0"
        >
          <span>Browse Verticals</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
