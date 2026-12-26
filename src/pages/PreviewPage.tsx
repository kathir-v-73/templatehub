import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Monitor, Tablet, Smartphone, Pencil } from 'lucide-react';
import { getTemplateDocument } from '../data';
import { loadTemplateEdit } from '../engine/storage';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { NavMode } from '../types/template';
import { NAV_MODES } from '../data/layouts';
import { ViewportMode } from '../types/editor';

export const PreviewPage: React.FC = () => {
  const { templateId = 'hospital-corporate' } = useParams();
  const [searchParams] = useSearchParams();
  const baseDoc = useMemo(() => {
    return loadTemplateEdit(templateId) || getTemplateDocument(templateId);
  }, [templateId]);

  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [navOverride, setNavOverride] = useState<NavMode | null>(
    (searchParams.get('nav') as NavMode) || null
  );

  if (!baseDoc) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Template Not Found</h1>
        <Link to="/verticals" className="text-brand-500 underline">
          Back to Verticals
        </Link>
      </div>
    );
  }

  const doc = navOverride ? { ...baseDoc, navMode: navOverride } : baseDoc;
  const widthClass =
    viewport === 'desktop' ? 'w-full' : viewport === 'tablet' ? 'w-[768px]' : 'w-[390px]';

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex flex-col">
      {/* Preview Top Bar */}
      <div className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={`/verticals?category=${doc.categoryId}&domain=${doc.domainId}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Link>
          <div>
            <div className="font-display font-bold text-sm text-slate-900 dark:text-white">{doc.brandName}</div>
            <div className="text-[11px] text-slate-500">{doc.name}</div>
          </div>
        </div>

        {/* Viewport Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {(
            [
              { id: 'desktop', icon: Monitor, label: 'Desktop' },
              { id: 'tablet', icon: Tablet, label: 'Tablet' },
              { id: 'mobile', icon: Smartphone, label: 'Mobile' },
            ] as const
          ).map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setViewport(v.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewport === v.id
                  ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <v.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{v.label}</span>
            </button>
          ))}
        </div>

        {/* Nav Mode + Customize */}
        <div className="flex items-center gap-2.5">
          <select
            value={doc.navMode}
            onChange={(e) => setNavOverride(e.target.value as NavMode)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            {NAV_MODES.map((m) => (
              <option key={m.id} value={m.id}>
                Nav: {m.label}
              </option>
            ))}
          </select>

          <Link
            to={`/editor/${doc.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold"
          >
            <Pencil className="w-3.5 h-3.5" /> Customize
          </Link>
        </div>
      </div>

      {/* Responsive Frame */}
      <div className="flex-1 p-4 sm:p-6 flex justify-center overflow-auto">
        <div
          className={`${widthClass} max-w-full bg-white rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300`}
        >
          <TemplateRenderer doc={doc} viewport={viewport} />
        </div>
      </div>
    </div>
  );
};
