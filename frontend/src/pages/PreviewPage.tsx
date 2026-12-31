import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Monitor, Tablet, Smartphone, Pencil, FileText, Maximize2, Minimize2 } from 'lucide-react';
import { ALL_DOMAINS, getTemplateDocument } from '../data';
import { loadTemplateEdit } from '../engine/storage';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { BrdViewerModal } from '../components/BrdViewerModal';
import { BaseLayoutId, NavMode } from '../types/template';
import { BASE_LAYOUTS, NAV_MODES } from '../data/layouts';
import { ViewportMode } from '../types/editor';

export const PreviewPage: React.FC = () => {
  const { templateId = 'hospital-corporate' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const baseDoc = useMemo(() => {
    return loadTemplateEdit(templateId) || getTemplateDocument(templateId);
  }, [templateId]);

  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [showBrd, setShowBrd] = useState(false);
  const [fullWebsiteMode, setFullWebsiteMode] = useState(searchParams.get('full') === '1');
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

  const switchTemplate = (domainId: string, layoutId: BaseLayoutId) => {
    setNavOverride(null);
    navigate(`/preview/${domainId}-${layoutId}${fullWebsiteMode ? '?full=1' : ''}`);
  };

  if (fullWebsiteMode) {
    return (
      <div className="min-h-screen bg-white relative">
        <TemplateRenderer doc={doc} viewport="desktop" />

        {/* Unobtrusive floating bar to switch layouts/domains or exit Full Website Mode */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-wrap items-center gap-2 px-3 py-2 rounded-2xl bg-[#1B1934]/95 text-[#F6F3EC] shadow-2xl border border-white/15 backdrop-blur-md text-xs">
          <span className="font-bold text-[#FF5F2E] px-1">{doc.brandName}</span>
          <div className="flex items-center gap-1">
            {BASE_LAYOUTS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => switchTemplate(doc.domainId, l.id)}
                className={`px-2 py-1 rounded-lg font-semibold transition-colors ${
                  doc.layoutId === l.id ? 'bg-[#FF5F2E] text-white' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>
          <select
            value={doc.navMode}
            onChange={(e) => setNavOverride(e.target.value as NavMode)}
            className="px-2 py-1 rounded-lg bg-white/10 border border-white/15 text-xs text-white"
          >
            {NAV_MODES.map((m) => (
              <option key={m.id} value={m.id} className="text-slate-900">
                Nav: {m.label}
              </option>
            ))}
          </select>
          <Link
            to={`/editor/${doc.id}`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 font-semibold"
          >
            <Pencil className="w-3 h-3" /> Edit
          </Link>
          <button
            type="button"
            onClick={() => setFullWebsiteMode(false)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white text-[#1B1934] font-bold"
          >
            <Minimize2 className="w-3 h-3" /> Studio Bar
          </button>
        </div>
      </div>
    );
  }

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
          <select
            value={doc.domainId}
            onChange={(e) => switchTemplate(e.target.value, doc.layoutId)}
            aria-label="Switch domain"
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
          >
            {ALL_DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.brandName})
              </option>
            ))}
          </select>
        </div>

        {/* 5-Layout Switcher + Viewport Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden xl:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {BASE_LAYOUTS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => switchTemplate(doc.domainId, l.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  doc.layoutId === l.id
                    ? 'bg-white dark:bg-slate-900 text-[#FF5F2E] shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>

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
        </div>

        {/* Nav Mode + Full Website + BRD + Customize */}
        <div className="flex items-center gap-2 flex-wrap">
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

          <button
            type="button"
            onClick={() => setFullWebsiteMode(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1B1934] text-white text-xs font-semibold hover:opacity-90"
            title="View template edge-to-edge like a live deployed website"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#FF5F2E]" /> Full Website
          </button>

          <button
            type="button"
            onClick={() => setShowBrd(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#FF5F2E]"
          >
            <FileText className="w-3.5 h-3.5 text-[#FF5F2E]" /> BRD
          </button>

          <Link
            to={`/editor/${doc.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold"
          >
            <Pencil className="w-3.5 h-3.5" /> Customize
          </Link>
        </div>
      </div>

      {/* Responsive Frame */}
      <div className={`flex-1 ${viewport === 'desktop' ? 'p-0' : 'p-4 sm:p-6'} flex justify-center overflow-auto`}>
        <div
          className={`${widthClass} max-w-full bg-white ${viewport === 'desktop' ? '' : 'rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800'} overflow-hidden transition-all duration-300`}
        >
          <TemplateRenderer doc={doc} viewport={viewport} />
        </div>
      </div>

      {showBrd && <BrdViewerModal templateId={doc.id} onClose={() => setShowBrd(false)} />}
    </div>
  );
};
