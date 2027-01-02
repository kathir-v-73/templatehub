import React, { useEffect, useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { LAYOUT_BRAND_THEMES } from '../studio/layoutThemes';
import { EditionLiveTicker } from '../shared/BespokeEditionFrame';
import { getManufacturingConfig, MfgCatalogItem } from './manufacturingData';
import '../studio/universalSite.css';
import '../shared/bespokeSuite.css';

type MfgPageId =
  | 'home'
  | 'about'
  | 'catalog'
  | 'detail'
  | 'specs'
  | 'capabilities'
  | 'quality'
  | 'rfq'
  | 'portal'
  | 'contact'
  | 'saved'
  | 'quote-bag';

interface MfgBagEntry {
  sku: string;
  name: string;
  unitPrice: string;
  qty: number;
}

interface ManufacturingTemplateProps {
  doc: TemplateDocument;
}

export const ManufacturingTemplate: React.FC<ManufacturingTemplateProps> = ({ doc }) => {
  const data = getManufacturingConfig(doc.domainId, doc.layoutId);
  const layoutTheme = LAYOUT_BRAND_THEMES[doc.layoutId] || LAYOUT_BRAND_THEMES.corporate;

  const savedKey = `mfg:saved:${doc.id}`;
  const bagKey = `mfg:rfq:${doc.id}`;

  const [page, setPage] = useState<MfgPageId>('home');
  const [catFilter, setCatFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<MfgCatalogItem>(data.items[0]);
  const [toast, setToast] = useState('');

  // Reset activeItem when switching between templates
  useEffect(() => {
    setActiveItem(data.items[0]);
    setPage('home');
    setCatFilter('All');
  }, [doc.id]);

  // Interactive Volume Cost Estimator
  const [estQty, setEstQty] = useState(5000);
  const [estMonths, setEstMonths] = useState(12);

  // RFQ / Sample / Demo Form State
  const [rfqType, setRfqType] = useState(data.rfqOptions[0]);
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqNotes, setRfqNotes] = useState('');
  const [rfqSubmitted, setRfqSubmitted] = useState('');
  const [contactSent, setContactSent] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mfgRole, setMfgRole] = useState<'buyer' | 'qa' | 'plant'>('buyer');
  const [rfqLedger, setRfqLedger] = useState<{ id: string; company: string; email: string; type: string; status: 'Quoted' | 'QA Approved' | 'In Production' }[]>(() => {
    try {
      const raw = localStorage.getItem(`mfg:ledger:${doc.id}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 'RFQ-58201', company: 'Apex Mobility OEM', email: 'sourcing@apexmobility.com', type: data.rfqOptions[0], status: 'QA Approved' },
      { id: 'RFQ-58214', company: 'Meridian Industrial', email: 'procurement@meridian.io', type: data.rfqOptions[1] || data.rfqOptions[0], status: 'Quoted' },
    ];
  });

  useEffect(() => {
    try { localStorage.setItem(`mfg:ledger:${doc.id}`, JSON.stringify(rfqLedger)); } catch {}
  }, [rfqLedger, doc.id]);

  const [savedSkus, setSavedSkus] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(savedKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bag, setBag] = useState<MfgBagEntry[]>(() => {
    try {
      const raw = localStorage.getItem(bagKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { localStorage.setItem(savedKey, JSON.stringify(savedSkus)); } catch { /* ignore */ }
  }, [savedSkus, savedKey]);

  useEffect(() => {
    try { localStorage.setItem(bagKey, JSON.stringify(bag)); } catch { /* ignore */ }
  }, [bag, bagKey]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const toggleSave = (sku: string) => {
    setSavedSkus((prev) => {
      const exists = prev.includes(sku);
      notify(exists ? 'Removed from Saved Specs' : 'Saved Spec Sheet');
      return exists ? prev.filter((x) => x !== sku) : [...prev, sku];
    });
  };

  const addToQuoteBag = (item: MfgCatalogItem) => {
    setBag((prev) => {
      const existing = prev.find((b) => b.sku === item.sku);
      if (existing) {
        return prev.map((b) => (b.sku === item.sku ? { ...b, qty: b.qty + 1 } : b));
      }
      return [...prev, { sku: item.sku, name: item.name, unitPrice: item.unitPrice, qty: 1 }];
    });
    notify(`Added ${item.sku} to RFQ Quote List`);
  };

  const categories = ['All', ...Array.from(new Set(data.items.map((i) => i.category)))];
  const filteredItems = useMemo(() => {
    return data.items.filter((it) => {
      if (catFilter !== 'All' && it.category !== catFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          it.name.toLowerCase().includes(q) ||
          it.sku.toLowerCase().includes(q) ||
          it.toleranceOrGrade.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [data.items, catFilter, searchQuery]);

  const accent = doc.themeCustomized ? doc.theme.primary : data.accentColor;
  const cssVars = (
    doc.themeCustomized
      ? {
          '--u-bg': doc.theme.background,
          '--u-surface': doc.theme.surface,
          '--u-text': doc.theme.text,
          '--u-muted': doc.theme.muted,
          '--u-border': doc.theme.border,
          '--u-accent': accent,
          '--u-on-accent': '#FFFFFF',
          '--u-radius': `${doc.theme.radius}px`,
          '--u-btn-radius': `${doc.theme.radius}px`,
          '--u-border-w': '1px',
          '--u-heading': doc.theme.fontHeading,
          '--u-body': doc.theme.fontBody,
          '--th-text': doc.theme.text,
          '--th-bg': doc.theme.background,
          '--th-surface': doc.theme.surface,
          '--th-muted': doc.theme.muted,
          '--th-border': doc.theme.border,
          '--th-primary': accent,
          '--th-font-heading': doc.theme.fontHeading,
          '--th-font-body': doc.theme.fontBody,
        }
      : {
          '--u-bg': layoutTheme.palette.bg,
          '--u-surface': layoutTheme.palette.surface,
          '--u-text': layoutTheme.palette.text,
          '--u-muted': layoutTheme.palette.muted,
          '--u-border': layoutTheme.palette.border,
          '--u-accent': accent,
          '--u-on-accent': '#FFFFFF',
          '--u-radius': `${layoutTheme.radius}px`,
          '--u-btn-radius': `${layoutTheme.btnRadius}px`,
          '--u-border-w': `${layoutTheme.borderWidth}px`,
          '--u-heading': layoutTheme.fontHeading,
          '--u-body': layoutTheme.fontBody,
          '--th-text': layoutTheme.palette.text,
          '--th-bg': layoutTheme.palette.bg,
          '--th-surface': layoutTheme.palette.surface,
          '--th-muted': layoutTheme.palette.muted,
          '--th-border': layoutTheme.palette.border,
          '--th-primary': accent,
          '--th-font-heading': layoutTheme.fontHeading,
          '--th-font-body': layoutTheme.fontBody,
        }
  ) as React.CSSProperties;

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: 'Plant', href: '#about', icon: 'book' },
    { id: 'catalog', label: 'Catalog', href: '#catalog', icon: 'layers' },
    { id: 'capabilities', label: 'Capabilities', href: '#capabilities', icon: 'cpu' },
    { id: 'specs', label: 'Spec Matrix', href: '#specs', icon: 'chart' },
    { id: 'rfq', label: data.interactiveToolTitle.split(' ')[0] + ' Desk', href: '#rfq', icon: 'factory' },
    { id: 'quality', label: 'QA & Certs', href: '#quality', icon: 'shield' },
    { id: 'portal', label: 'Ops Portal', href: '#portal', icon: 'users' },
  ];

  const bagCount = bag.reduce((s, b) => s + b.qty, 0);

  const renderProductCard = (item: MfgCatalogItem) => {
    const isSaved = savedSkus.includes(item.sku);
    return (
      <div key={item.sku} className="th-u-card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          className="th-u-card-img"
          style={{ cursor: 'pointer' }}
          onClick={() => { setActiveItem(item); setPage('detail'); }}
        >
          <img src={item.image} alt={item.name} loading="lazy" />
          <span
            style={{
              position: 'absolute', top: 10, left: 10, padding: '4px 10px',
              background: 'var(--u-accent)', color: '#FFFFFF',
              fontSize: '0.68rem', fontWeight: 700, borderRadius: 'var(--u-btn-radius)',
            }}
          >
            {item.sku} · {item.specBadge}
          </span>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); toggleSave(item.sku); }}
            style={{
              position: 'absolute', top: 10, right: 10, width: 32, height: 32,
              borderRadius: 999, border: '1px solid var(--u-border)',
              background: 'var(--u-surface)', color: isSaved ? '#e11d48' : 'var(--u-text)',
              cursor: 'pointer', fontWeight: 700,
            }}
          >
            {isSaved ? '♥' : '♡'}
          </button>
        </div>

        <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--u-muted)' }}>
            <span>{item.category}</span>
            <strong style={{ color: 'var(--u-accent)' }}>{item.unitPrice}</strong>
          </div>
          <h3
            onClick={() => { setActiveItem(item); setPage('detail'); }}
            style={{ fontSize: '1.06rem', fontWeight: 700, margin: 0, cursor: 'pointer' }}
          >
            {item.name}
          </h3>
          <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--u-accent)' }}>
            {item.toleranceOrGrade} · MOQ {item.moq} · {item.leadTime}
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--u-muted)', margin: 0 }}>{item.description}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
            <button
              type="button"
              onClick={() => addToQuoteBag(item)}
              className="th-u-btn-primary"
              style={{ flex: 1, padding: '9px 12px', fontSize: '0.8rem' }}
            >
              Add to RFQ
            </button>
            <button
              type="button"
              onClick={() => { setActiveItem(item); setPage('detail'); }}
              className="th-u-btn-outline"
              style={{ padding: '9px 12px', fontSize: '0.8rem' }}
            >
              Datasheet
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="th-u" data-u-layout={doc.layoutId} style={cssVars}>
    <NavigationShell
      navMode={doc.navMode}
      brandName={data.brandName}
      logoIcon="factory"
      navItems={navItems}
      ctaLabel={`RFQ List (${bagCount})`}
      activeNavId={page}
      onNavigate={(id) => {
        if (id === 'interactive') setPage('quote-bag');
        else setPage(id as MfgPageId);
      }}
      extraActions={
        <button
          type="button"
          onClick={() => setPage('saved')}
          className="th-btn th-btn-secondary"
          style={{ padding: '7px 12px', fontSize: '0.8rem' }}
        >
          ♡ {savedSkus.length}
        </button>
      }
    >
      <div>
        <div className="th-u-announce">{data.brandName} · {data.certBadge}</div>
        <div style={{ maxWidth: 1220, margin: '12px auto 0', padding: '0 20px' }}>
          <EditionLiveTicker
            edition={doc.layoutId}
            brandName={data.brandName}
            events={[
              `${data.brandName}: ${data.stats[0]?.label} ${data.stats[0]?.value} live`,
              `Latest RFQ Ledger: ${rfqLedger[0]?.id || 'RFQ-58201'} (${rfqLedger[0]?.status || 'Active'})`,
              `Batch Lead Time: ${data.items[0]?.leadTime || '7d'} dispatch active`,
            ]}
            quickActionLabel="Open RFQ Desk"
            onQuickAction={() => setPage('rfq')}
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
            {([
              ['home', 'Home'],
              ['about', 'Plant & Story'],
              ['catalog', 'Industrial Catalog'],
              ['detail', 'SKU Datasheet'],
              ['capabilities', 'Machinery & Lines'],
              ['specs', 'Spec Matrix'],
              ['quality', 'QA & Certs'],
              ['rfq', data.interactiveToolTitle],
              ['portal', 'B2B Ops Portal'],
              ['contact', 'Export & FAQ'],
              ['saved', `Saved (${savedSkus.length})`],
              ['quote-bag', `RFQ Bag (${bagCount})`],
            ] as [MfgPageId, string][]).map(([pid, lbl]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPage(pid)}
                className={`th-u-nav-btn ${page === pid ? 'is-active' : ''}`}
                style={{ border: '1px solid var(--u-border)', fontSize: '0.78rem', padding: '6px 12px' }}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {toast && (
          <div
            style={{
              position: 'fixed', bottom: 24, right: 24, zIndex: 70,
              padding: '10px 18px', borderRadius: 999,
              background: 'var(--u-accent)', color: '#FFFFFF',
              fontWeight: 700, fontSize: '0.84rem', boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
            }}
          >
            ✓ {toast}
          </div>
        )}

        {/* PAGE 1: HOME — 5 GENUINELY DIFFERENT UI ARCHITECTURES */}
        {page === 'home' && (
          <div className="th-u-container" style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
            {/* ARCHETYPE A: CORPORATE (Classic B2B Split Hero + 4-KPI Strip) */}
            {doc.layoutId === 'corporate' && (
              <>
                <section className="th-u-hero">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--u-accent)' }}>
                      {data.certBadge}
                    </span>
                    <h1 style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.3rem)', fontWeight: 800, lineHeight: 1.08, margin: 0 }}>
                      {data.heroHeadline}
                    </h1>
                    <p style={{ fontSize: '1.02rem', color: 'var(--u-muted)', lineHeight: 1.6, margin: 0 }}>
                      {data.heroSubheadline}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                      <button type="button" onClick={() => setPage('catalog')} className="th-u-btn-primary">
                        Browse Industrial Catalog
                      </button>
                      <button type="button" onClick={() => setPage('rfq')} className="th-u-btn-outline">
                        {data.interactiveToolTitle}
                      </button>
                    </div>
                  </div>
                  <div className="th-u-hero-media">
                    <img src={data.heroImage} alt={data.brandName} />
                  </div>
                </section>
                <section className="th-u-grid-4">
                  {data.stats.map((st) => (
                    <div key={st.label} className="th-u-card" style={{ padding: 20 }}>
                      <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--u-accent)' }}>{st.value}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--u-muted)', marginTop: 4 }}>{st.label}</div>
                    </div>
                  ))}
                </section>
              </>
            )}

            {/* ARCHETYPE B: DASHBOARD (Live Plant Telemetry Console + Spec Table) */}
            {doc.layoutId === 'dashboard' && (
              <>
                <section className="th-u-card" style={{ padding: 24, borderLeft: '4px solid var(--u-accent)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                    <div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--u-accent)', letterSpacing: '0.14em' }}>
                        ● LIVE OPERATIONS CONSOLE · {data.brandName.toUpperCase()}
                      </span>
                      <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '6px 0 4px' }}>{data.heroHeadline}</h1>
                      <p style={{ fontSize: '0.9rem', color: 'var(--u-muted)', margin: 0 }}>{data.heroSubheadline}</p>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <button type="button" onClick={() => setPage('rfq')} className="th-u-btn-primary">
                        + New {data.interactiveToolTitle}
                      </button>
                      <button type="button" onClick={() => setPage('specs')} className="th-u-btn-outline">
                        Full Spec Matrix
                      </button>
                    </div>
                  </div>
                </section>

                <section className="th-u-grid-4">
                  {data.stats.map((st) => (
                    <div key={st.label} className="th-u-card" style={{ padding: 18, borderTop: '2px solid var(--u-accent)' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--u-muted)', textTransform: 'uppercase' }}>{st.label}</div>
                      <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--u-accent)', marginTop: 4 }}>{st.value}</div>
                    </div>
                  ))}
                </section>

                <section className="th-u-card" style={{ padding: 20, overflowX: 'auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Active Production Matrix</h2>
                    <button type="button" onClick={() => setPage('specs')} className="th-u-btn-outline" style={{ padding: '5px 12px', fontSize: '0.76rem' }}>
                      View All Specs →
                    </button>
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.86rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--u-border)', color: 'var(--u-muted)' }}>
                        {data.specColumns.map((col) => <th key={col} style={{ padding: '8px 10px' }}>{col}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {data.specRows.map((r, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--u-border)' }}>
                          {r.map((cell, ci) => <td key={ci} style={{ padding: '9px 10px', fontWeight: ci === 0 ? 700 : 400 }}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              </>
            )}

            {/* ARCHETYPE C: EDITORIAL (Centered Oversized Serif + Wide 21:9 Banner) */}
            {doc.layoutId === 'editorial' && (
              <>
                <section style={{ textAlign: 'center', maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.18em', color: 'var(--u-accent)' }}>
                    {data.certBadge}
                  </span>
                  <h1 style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4rem)', fontWeight: 700, lineHeight: 1.05, margin: 0 }}>
                    {data.heroHeadline}
                  </h1>
                  <p style={{ fontSize: '1.08rem', color: 'var(--u-muted)', maxWidth: 640, margin: '0 auto' }}>
                    {data.heroSubheadline}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 12, paddingTop: 6 }}>
                    <button type="button" onClick={() => setPage('catalog')} className="th-u-btn-primary">
                      Explore Collection
                    </button>
                    <button type="button" onClick={() => setPage('quality')} className="th-u-btn-outline">
                      Material Provenance
                    </button>
                  </div>
                </section>
                <div style={{ borderRadius: 'var(--u-radius)', overflow: 'hidden', aspectRatio: '21 / 9', border: '1px solid var(--u-border)' }}>
                  <img src={data.heroImage} alt={data.brandName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </>
            )}

            {/* ARCHETYPE D: VISUAL (Full-Bleed Atmospheric Banner with Overlay Card) */}
            {doc.layoutId === 'visual' && (
              <>
                <section
                  style={{
                    position: 'relative',
                    borderRadius: 20,
                    overflow: 'hidden',
                    minHeight: 420,
                    display: 'flex',
                    alignItems: 'flex-end',
                    border: '1px solid var(--u-border)',
                  }}
                >
                  <img
                    src={data.heroImage}
                    alt={data.brandName}
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      width: '100%',
                      padding: 36,
                      background: 'linear-gradient(180deg, rgba(18,16,22,0.15) 0%, rgba(18,16,22,0.92) 70%)',
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.16em', color: 'var(--u-accent)' }}>
                      {data.certBadge}
                    </span>
                    <h1 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.3rem)', fontWeight: 800, margin: '8px 0', color: '#FFFFFF' }}>
                      {data.heroHeadline}
                    </h1>
                    <p style={{ color: '#D1D5DB', maxWidth: 640, margin: '0 0 18px' }}>{data.heroSubheadline}</p>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                      <button type="button" onClick={() => setPage('catalog')} className="th-u-btn-primary">
                        Explore Systems
                      </button>
                      <button type="button" onClick={() => setPage('rfq')} className="th-u-btn-outline" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.35)' }}>
                        {data.interactiveToolTitle}
                      </button>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* ARCHETYPE E: APP-STYLE (Instant Search + Pill Filter + Quick-Order App) */}
            {doc.layoutId === 'app-style' && (
              <section className="th-u-card" style={{ padding: 26, background: 'linear-gradient(135deg, color-mix(in srgb, var(--u-accent) 10%, var(--u-surface)), var(--u-surface))' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 18 }}>
                  <div>
                    <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)' }}>{data.certBadge}</span>
                    <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '4px 0' }}>{data.heroHeadline}</h1>
                  </div>
                  <button type="button" onClick={() => setPage('rfq')} className="th-u-btn-primary">
                    {data.interactiveToolTitle} →
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => { setCatFilter(c); setPage('catalog'); }}
                      className="th-u-nav-btn"
                      style={{ border: '1px solid var(--u-border)', background: 'var(--u-surface)' }}
                    >
                      {c}
                    </button>
                  ))}
                  <input
                    className="th-u-input"
                    style={{ maxWidth: 260, marginLeft: 'auto' }}
                    placeholder="Quick search SKU or grade..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') setPage('catalog'); }}
                  />
                </div>
              </section>
            )}

            {/* Shared Featured Production SKUs on Home */}
            <section>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--u-accent)' }}>
                    {data.brandName} · Production Lineup
                  </span>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '4px 0 0' }}>Featured Industrial SKUs</h2>
                </div>
                <button type="button" onClick={() => setPage('catalog')} className="th-u-btn-outline">
                  View Full Catalog →
                </button>
              </div>
              <div className="th-u-grid-2">
                {data.items.map(renderProductCard)}
              </div>
            </section>
          </div>
        )}

        {/* PAGE 2: CATALOG */}
        {page === 'catalog' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 18 }}>
              {data.brandName} — Industrial Catalog
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24, alignItems: 'center' }}>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`th-u-nav-btn ${catFilter === c ? 'is-active' : ''}`}
                  style={{ border: '1px solid var(--u-border)' }}
                >
                  {c}
                </button>
              ))}
              <input
                className="th-u-input"
                style={{ maxWidth: 280, marginLeft: 'auto' }}
                placeholder="Search SKU, material, or spec..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="th-u-grid-2">
              {filteredItems.map(renderProductCard)}
            </div>
          </div>
        )}

        {/* PAGE 3: SPEC MATRIX */}
        {page === 'specs' && (
          <div className="th-u-container">
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
              Engineering &amp; Compliance
            </span>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, margin: '6px 0 22px' }}>Technical Specification Matrix</h1>
            <div className="th-u-card" style={{ overflowX: 'auto', padding: 20 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--u-border)' }}>
                    {data.specColumns.map((col) => (
                      <th key={col} style={{ padding: '12px 14px', fontWeight: 800 }}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.specRows.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--u-border)' }}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{ padding: '12px 14px', color: cIdx === 0 ? 'var(--u-text)' : 'var(--u-muted)', fontWeight: cIdx === 0 ? 700 : 400 }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PAGE 4: INTERACTIVE RFQ / SAMPLE / DEMO / CALCULATOR */}
        {page === 'rfq' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 22 }}>{data.interactiveToolTitle}</h1>
            <div className="th-u-grid-2" style={{ alignItems: 'start' }}>
              {data.interactiveToolType === 'calculator' && (
                <div className="th-u-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Packaging Run Volume Estimator</h2>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 6 }}>
                      <span>Order Quantity</span>
                      <span>{estQty.toLocaleString()} units</span>
                    </div>
                    <input type="range" min={250} max={50000} step={250} value={estQty} onChange={(e) => setEstQty(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginBottom: 6 }}>
                      <span>Supply Contract Term</span>
                      <span>{estMonths} months</span>
                    </div>
                    <input type="range" min={3} max={24} step={3} value={estMonths} onChange={(e) => setEstMonths(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--u-accent)' }} />
                  </div>
                  <div className="th-u-card" style={{ padding: 18, background: 'color-mix(in srgb, var(--u-accent) 10%, var(--u-surface))' }}>
                    <div style={{ fontSize: '0.82rem', color: 'var(--u-muted)' }}>Estimated Tiered Unit Price</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--u-accent)' }}>
                      ${(estQty >= 20000 ? 0.89 : estQty >= 5000 ? 1.15 : 1.45).toFixed(2)} / unit
                    </div>
                    <div style={{ fontSize: '0.84rem', marginTop: 4 }}>
                      Est. Run Total: ${Math.round(estQty * (estQty >= 20000 ? 0.89 : estQty >= 5000 ? 1.15 : 1.45)).toLocaleString()}
                    </div>
                  </div>
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const id = `RFQ-${Math.floor(10000 + Math.random() * 89999)}`;
                  setRfqLedger((prev) => [{ id, company: rfqCompany || 'Industrial Buyer', email: rfqEmail, type: rfqType, status: 'Quoted' }, ...prev]);
                  setRfqSubmitted(`Ticket #${id} logged for ${rfqCompany} (${rfqType}). Engineering reply within 24h (Demo).`);
                }}
                className="th-u-card"
                style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 12, gridColumn: data.interactiveToolType !== 'calculator' ? '1 / -1' : undefined }}
              >
                <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Submit Industrial Request</h2>
                <select className="th-u-input" value={rfqType} onChange={(e) => setRfqType(e.target.value)}>
                  {data.rfqOptions.map((o) => <option key={o}>{o}</option>)}
                </select>
                <input required className="th-u-input" placeholder="Company / Plant Name (Demo)" value={rfqCompany} onChange={(e) => setRfqCompany(e.target.value)} />
                <input required type="email" className="th-u-input" placeholder="Engineering / Procurement Email" value={rfqEmail} onChange={(e) => setRfqEmail(e.target.value)} />
                <textarea required rows={4} className="th-u-input" placeholder="Target annual volume, drawing tolerances, or delivery port..." value={rfqNotes} onChange={(e) => setRfqNotes(e.target.value)} />
                <button type="submit" className="th-u-btn-primary">Submit Industrial Request (Demo)</button>
                {rfqSubmitted && <div style={{ color: 'var(--u-accent)', fontWeight: 700 }}>✓ {rfqSubmitted}</div>}
              </form>
            </div>
          </div>
        )}

        {/* PAGE 5: ITEM DATASHEET DETAIL */}
        {page === 'detail' && (
          <div className="th-u-container">
            <button type="button" onClick={() => setPage('catalog')} className="th-u-btn-outline" style={{ marginBottom: 24 }}>
              ← Back to Catalog
            </button>
            <div className="th-u-grid-2" style={{ alignItems: 'start' }}>
              <div className="th-u-hero-media">
                <img src={activeItem.image} alt={activeItem.name} />
              </div>
              <div className="th-u-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--u-accent)' }}>
                  SKU: {activeItem.sku} · {activeItem.specBadge}
                </span>
                <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: 0 }}>{activeItem.name}</h1>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--u-accent)' }}>{activeItem.unitPrice}</div>
                <p style={{ color: 'var(--u-muted)', lineHeight: 1.65 }}>{activeItem.description}</p>
                <div style={{ fontSize: '0.86rem', padding: 12, border: '1px solid var(--u-border)', borderRadius: 'var(--u-radius)' }}>
                  <div><strong>Specification:</strong> {activeItem.toleranceOrGrade}</div>
                  <div><strong>MOQ:</strong> {activeItem.moq} · <strong>Lead Time:</strong> {activeItem.leadTime}</div>
                </div>
                <div style={{ display: 'flex', gap: 10, paddingTop: 8 }}>
                  <button type="button" onClick={() => addToQuoteBag(activeItem)} className="th-u-btn-primary" style={{ flex: 1 }}>
                    Add to RFQ Quote List
                  </button>
                  <button type="button" onClick={() => toggleSave(activeItem.sku)} className="th-u-btn-outline">
                    {savedSkus.includes(activeItem.sku) ? '♥ Saved' : '♡ Save'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 6: QA & CERTIFICATIONS + B2B ROLE PORTAL */}
        {page === 'quality' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 10 }}>Quality Assurance &amp; B2B Ops Portal</h1>
            <p style={{ color: 'var(--u-muted)', marginBottom: 28 }}>{data.certBadge}</p>
            <div className="th-u-grid-2" style={{ marginBottom: 28 }}>
              {data.qaNotes.map((q) => (
                <div key={q.title} className="th-u-card" style={{ padding: 24 }}>
                  <h3 style={{ margin: '0 0 8px' }}>{q.title}</h3>
                  <p style={{ color: 'var(--u-muted)', margin: 0 }}>{q.detail}</p>
                </div>
              ))}
            </div>
            <div className="th-u-card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>Live B2B Operations</span>
                  <h2 style={{ fontSize: '1.45rem', margin: '4px 0 0' }}>RFQ &amp; QA Release Ledger</h2>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {([
                    ['buyer', 'Buyer RFQs'],
                    ['qa', 'QA Lab & PPAP'],
                    ['plant', 'Plant Ops Admin'],
                  ] as const).map(([r, label]) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setMfgRole(r)}
                      className={`th-u-nav-btn ${mfgRole === r ? 'is-active' : ''}`}
                      style={{ border: '1px solid var(--u-border)' }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {rfqLedger.map((entry) => (
                  <div key={entry.id} style={{ padding: 14, borderRadius: 'var(--u-radius)', border: '1px solid var(--u-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <strong>{entry.id} · {entry.company}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--u-muted)' }}>{entry.email} · {entry.type}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ padding: '4px 10px', borderRadius: 999, fontSize: '0.74rem', fontWeight: 700, background: 'color-mix(in srgb, var(--u-accent) 16%, transparent)', color: 'var(--u-accent)' }}>
                        {entry.status}
                      </span>
                      {mfgRole === 'qa' && entry.status === 'Quoted' && (
                        <button type="button" className="th-u-btn-primary" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => setRfqLedger((prev) => prev.map((x) => x.id === entry.id ? { ...x, status: 'QA Approved' } : x))}>
                          Approve PPAP/COA
                        </button>
                      )}
                      {mfgRole === 'plant' && entry.status !== 'In Production' && (
                        <button type="button" className="th-u-btn-primary" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => setRfqLedger((prev) => prev.map((x) => x.id === entry.id ? { ...x, status: 'In Production' } : x))}>
                          Release to Floor
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 7: SAVED */}
        {page === 'saved' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>Saved Spec Sheets ({savedSkus.length})</h1>
            {savedSkus.length === 0 ? (
              <div className="th-u-card" style={{ padding: 40, textAlign: 'center' }}>
                <p style={{ color: 'var(--u-muted)', marginBottom: 16 }}>No saved SKUs yet.</p>
                <button type="button" onClick={() => setPage('catalog')} className="th-u-btn-primary">Browse Catalog</button>
              </div>
            ) : (
              <div className="th-u-grid-2">
                {data.items.filter((i) => savedSkus.includes(i.sku)).map(renderProductCard)}
              </div>
            )}
          </div>
        )}

        {/* PAGE 8: RFQ QUOTE BAG */}
        {page === 'quote-bag' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>RFQ Quote List ({bagCount})</h1>
            {bag.length === 0 ? (
              <div className="th-u-card" style={{ padding: 40, textAlign: 'center' }}>
                <p style={{ color: 'var(--u-muted)', marginBottom: 16 }}>Your RFQ list is empty.</p>
                <button type="button" onClick={() => setPage('catalog')} className="th-u-btn-primary">Add Industrial SKUs</button>
              </div>
            ) : (
              <div className="th-u-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {bag.map((b) => (
                    <div key={b.sku} className="th-u-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong>{b.sku} · {b.name}</strong>
                        <div style={{ fontSize: '0.82rem', color: 'var(--u-muted)' }}>{b.unitPrice} · Lots: {b.qty}</div>
                      </div>
                      <button type="button" onClick={() => setBag((prev) => prev.filter((x) => x.sku !== b.sku))} className="th-u-btn-outline" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setRfqSubmitted(`Formal RFQ #${Math.floor(10000 + Math.random() * 89999)} dispatched to ${data.brandName} engineering!`);
                    setBag([]);
                  }}
                  className="th-u-card"
                  style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Dispatch Consolidated RFQ</h2>
                  <input required className="th-u-input" placeholder="Company Name (Demo)" />
                  <input required type="email" className="th-u-input" placeholder="Procurement Email" />
                  <button type="submit" className="th-u-btn-primary">Send RFQ (Demo)</button>
                  {rfqSubmitted && <div style={{ color: 'var(--u-accent)', fontWeight: 700 }}>✓ {rfqSubmitted}</div>}
                </form>
              </div>
            )}
          </div>
        )}

        {/* PAGE 9: PLANT OVERVIEW & ABOUT */}
        {page === 'about' && (
          <div className="th-u-container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="th-u-grid-2" style={{ alignItems: 'center' }}>
              <div className="th-u-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>{data.certBadge}</span>
                <h1 style={{ fontSize: '2rem', margin: 0 }}>Inside {data.brandName}</h1>
                <p style={{ color: 'var(--u-muted)', lineHeight: 1.65 }}>{data.heroSubheadline}</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="button" onClick={() => setPage('capabilities')} className="th-u-btn-primary">Production Lines</button>
                  <button type="button" onClick={() => setPage('rfq')} className="th-u-btn-outline">Request Plant Audit</button>
                </div>
              </div>
              <div className="th-u-hero-media">
                <img src={data.heroImage} alt={data.brandName} />
              </div>
            </div>
            <div className="th-u-grid-4">
              {data.stats.map((st) => (
                <div key={st.label} className="th-u-card" style={{ padding: 20 }}>
                  <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--u-accent)' }}>{st.value}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--u-muted)' }}>{st.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 10: MACHINERY & ENGINEERING CAPABILITIES */}
        {page === 'capabilities' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 18 }}>Production Capabilities &amp; Tooling Lines</h1>
            <div className="th-u-grid-2">
              {data.items.map((it) => (
                <div key={it.sku} className="th-u-card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                  <img src={it.image} alt={it.name} style={{ width: 128, height: 112, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                  <div>
                    <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)' }}>{it.specBadge} · {it.toleranceOrGrade}</span>
                    <h3 style={{ margin: '4px 0', fontSize: '1.08rem' }}>{it.name}</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--u-muted)', margin: '0 0 10px' }}>{it.description}</p>
                    <button type="button" onClick={() => { setActiveItem(it); setPage('detail'); }} className="th-u-btn-outline" style={{ padding: '6px 12px', fontSize: '0.78rem' }}>
                      Open Datasheet →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 11: DEDICATED B2B OPS PORTAL */}
        {page === 'portal' && (
          <div className="th-u-container">
            <div className="th-u-card" style={{ padding: 26 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>Live B2B Control Plane</span>
                  <h1 style={{ fontSize: '1.8rem', margin: '4px 0 0' }}>{data.brandName} Role Operations Portal</h1>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {([
                    ['buyer', 'Buyer RFQs'],
                    ['qa', 'QA Lab & PPAP'],
                    ['plant', 'Plant Ops Admin'],
                  ] as const).map(([r, label]) => (
                    <button key={r} type="button" onClick={() => setMfgRole(r)} className={`th-u-nav-btn ${mfgRole === r ? 'is-active' : ''}`} style={{ border: '1px solid var(--u-border)' }}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {rfqLedger.map((entry) => (
                  <div key={entry.id} style={{ padding: 14, borderRadius: 'var(--u-radius)', border: '1px solid var(--u-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <strong>{entry.id} · {entry.company}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--u-muted)' }}>{entry.email} · {entry.type}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ padding: '4px 10px', borderRadius: 999, fontSize: '0.74rem', fontWeight: 700, background: 'color-mix(in srgb, var(--u-accent) 16%, transparent)', color: 'var(--u-accent)' }}>
                        {entry.status}
                      </span>
                      {mfgRole === 'qa' && entry.status === 'Quoted' && (
                        <button type="button" className="th-u-btn-primary" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => setRfqLedger((prev) => prev.map((x) => x.id === entry.id ? { ...x, status: 'QA Approved' } : x))}>
                          Approve PPAP/COA
                        </button>
                      )}
                      {mfgRole === 'plant' && entry.status !== 'In Production' && (
                        <button type="button" className="th-u-btn-primary" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => setRfqLedger((prev) => prev.map((x) => x.id === entry.id ? { ...x, status: 'In Production' } : x))}>
                          Release to Floor
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PAGE 12: EXPORT DESK, CONTACT & TECHNICAL FAQS */}
        {page === 'contact' && (
          <div className="th-u-container">
            <div className="th-u-grid-2">
              <div className="th-u-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>Export &amp; Technical FAQs</span>
                <h2 style={{ fontSize: '1.6rem', margin: 0 }}>{data.brandName} Global Desk</h2>
                {[
                  { q: 'Are PPAP Level 3, Mill Test Certificates, or SDS/COA included?', a: 'Yes, every production batch ships with lot-traceable inspection & compliance packs.' },
                  { q: 'What Incoterms and export ports are supported?', a: 'FOB, CIF, and DDP air/sea freight schedules are available for OEM partners.' },
                  { q: 'Can we order pilot/first-article samples before full MOQ?', a: 'Yes, submit a Sample / Pilot Request in the RFQ Desk for 7-day dispatch.' },
                ].map((f, idx) => (
                  <div key={idx} style={{ border: '1px solid var(--u-border)', borderRadius: 10, padding: 12 }}>
                    <button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', color: 'inherit', fontWeight: 700, cursor: 'pointer' }}>
                      {f.q}
                    </button>
                    {openFaq === idx && <p style={{ fontSize: '0.84rem', color: 'var(--u-muted)', margin: '8px 0 0' }}>{f.a}</p>}
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); setContactSent(`Export engineering inquiry sent to ${data.brandName} (Demo).`); }}
                className="th-u-card"
                style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Contact Export Engineering</h3>
                <input required className="th-u-input" placeholder="Company Name" />
                <input required type="email" className="th-u-input" placeholder="Procurement Email" />
                <textarea required rows={4} className="th-u-input" placeholder="Shipping destination, annual volume, or compliance requirements..." />
                <button type="submit" className="th-u-btn-primary">Send Technical Inquiry</button>
                {contactSent && <div style={{ color: 'var(--u-accent)', fontWeight: 700 }}>✓ {contactSent}</div>}
              </form>
            </div>
          </div>
        )}

        <footer style={{ background: 'var(--u-surface)', borderTop: '1px solid var(--u-border)', padding: '44px 24px', marginTop: 40 }}>
          <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <strong style={{ fontFamily: 'var(--u-heading)', fontSize: '1.15rem' }}>{data.brandName}</strong>
              <p style={{ color: 'var(--u-muted)', fontSize: '0.84rem', marginTop: 6 }}>{data.certBadge}</p>
            </div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.86rem' }}>
              {(['home', 'about', 'catalog', 'capabilities', 'specs', 'rfq', 'quality', 'portal', 'contact'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  style={{ background: 'none', border: 'none', color: 'var(--u-text)', cursor: 'pointer', textTransform: 'capitalize', fontWeight: 600 }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
    </div>
  );
};
