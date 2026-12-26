import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowLeft, Layers, Eye, Pencil } from 'lucide-react';
import { CATEGORIES, getCategoryById, getDomainById, getTemplatesForDomain } from '../data';
import { BASE_LAYOUTS, NAV_MODES } from '../data/layouts';
import { NavMode } from '../types/template';
import { TemplateThumbnail } from '../templates/TemplateThumbnail';

export const VerticalsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [layoutFilter, setLayoutFilter] = useState<string>('all');
  const [cardNavMode, setCardNavMode] = useState<Record<string, NavMode>>({});

  const selectedCategoryId = searchParams.get('category') || '';
  const selectedDomainId = searchParams.get('domain') || '';

  const selectedCategory = selectedCategoryId ? getCategoryById(selectedCategoryId) : undefined;
  const selectedDomain = selectedDomainId ? getDomainById(selectedDomainId) : undefined;

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.domains.some((d) => d.name.toLowerCase().includes(q) || d.brandName.toLowerCase().includes(q))
    );
  }, [query]);

  const domainTemplates = useMemo(() => {
    if (!selectedDomain) return [];
    const list = getTemplatesForDomain(selectedDomain.id);
    if (layoutFilter === 'all') return list;
    return list.filter((t) => t.layoutId === layoutFilter);
  }, [selectedDomain, layoutFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header + Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4" />
            <span>Verticals Explorer · 10 Categories · 50 Domains · 250 Templates</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {selectedDomain
              ? `${selectedDomain.name} — 5 Base Templates`
              : selectedCategory
              ? `${selectedCategory.name} — Choose a Domain`
              : 'Browse All Industry Verticals'}
          </h1>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search industry or domain (e.g. Hospital, SaaS)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* Breadcrumbs */}
      {(selectedCategory || selectedDomain) && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Categories
          </button>
          {selectedCategory && (
            <>
              <span className="text-slate-400">/</span>
              <button
                type="button"
                onClick={() => setSearchParams({ category: selectedCategory.id })}
                className={`px-3 py-1.5 rounded-lg font-medium ${
                  !selectedDomain
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                {selectedCategory.name}
              </button>
            </>
          )}
          {selectedDomain && (
            <>
              <span className="text-slate-400">/</span>
              <span className="px-3 py-1.5 rounded-lg bg-brand-600 text-white font-medium">
                {selectedDomain.name}
              </span>
            </>
          )}
        </div>
      )}

      {/* STEP 3: 5 Templates for Selected Domain */}
      {selectedDomain ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <div>
              <div className="font-bold text-slate-900 dark:text-white">{selectedDomain.brandName}</div>
              <div className="text-xs text-slate-500">{selectedDomain.tagline}</div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setLayoutFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  layoutFilter === 'all'
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                All 5 Layouts
              </button>
              {BASE_LAYOUTS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLayoutFilter(l.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    layoutFilter === l.id
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domainTemplates.map((rawDoc) => {
              const meta = BASE_LAYOUTS.find((l) => l.id === rawDoc.layoutId)!;
              const activeNav = cardNavMode[rawDoc.id] || rawDoc.navMode;
              const doc = { ...rawDoc, navMode: activeNav };
              return (
                <div
                  key={doc.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <TemplateThumbnail doc={doc} height={220} />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
                          style={{ backgroundColor: meta.badgeColor }}
                        >
                          {meta.name}
                        </span>
                        <select
                          value={activeNav}
                          onChange={(e) =>
                            setCardNavMode((prev) => ({ ...prev, [doc.id]: e.target.value as NavMode }))
                          }
                          aria-label="Switch navigation style"
                          className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                        >
                          {NAV_MODES.map((m) => (
                            <option key={m.id} value={m.id}>
                              Nav: {m.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-2">
                        {meta.name} — {selectedDomain.name}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{meta.description}</p>
                    </div>
                    <div className="flex gap-2.5">
                      <Link
                        to={`/preview/${doc.id}?nav=${activeNav}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-500"
                      >
                        <Eye className="w-3.5 h-3.5" /> Preview
                      </Link>
                      <Link
                        to={`/editor/${doc.id}?nav=${activeNav}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Customize
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : selectedCategory ? (
        /* STEP 2: 5 Domains in Selected Category */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedCategory.domains
            .filter(
              (d) =>
                !query.trim() ||
                d.name.toLowerCase().includes(query.toLowerCase()) ||
                d.brandName.toLowerCase().includes(query.toLowerCase())
            )
            .map((domain) => (
              <div
                key={domain.id}
                onClick={() => setSearchParams({ category: selectedCategory.id, domain: domain.id })}
                className="cursor-pointer group p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="px-2.5 py-1 rounded-lg text-xs font-bold text-white"
                      style={{ backgroundColor: domain.defaultTheme.primary }}
                    >
                      {domain.name}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">5 Templates</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors">
                    {domain.brandName}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{domain.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.domainSections.map((sec) => (
                      <span
                        key={sec.id}
                        className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                      >
                        + {sec.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                  View 5 Base Layouts →
                </div>
              </div>
            ))}
        </div>
      ) : (
        /* STEP 1: All 10 Categories */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-brand-500 transition-all flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: cat.accentColor }}
                    >
                      {cat.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                        {cat.name}
                      </h2>
                      <span className="text-xs text-slate-500">5 Domains · 25 Templates</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchParams({ category: cat.id })}
                    className="px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold"
                  >
                    Open Vertical
                  </button>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{cat.description}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.domains.map((dom) => (
                  <button
                    key={dom.id}
                    type="button"
                    onClick={() => setSearchParams({ category: cat.id, domain: dom.id })}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-brand-500 hover:text-brand-500 transition-colors"
                  >
                    {dom.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
