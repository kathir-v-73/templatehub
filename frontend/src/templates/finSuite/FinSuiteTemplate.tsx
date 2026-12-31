import React, { useEffect, useMemo, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { clampText, isValidEmail, isValidPhone, usePersistedTemplatePage } from '../shared/templateUtils';
import {
  FinApplyPanel,
  FinCalculatorPanel,
  finCardStyle,
  FinDashboardPanel,
  FinHero,
} from './FinSharedComponents';
import { FinUniqueFeatureModule } from './FinUniqueFeatures';
import { FinPageId, FinTemplateConfig } from './finTypes';

const FIN_PAGES: readonly FinPageId[] = [
  'home',
  'about',
  'products',
  'product-detail',
  'calculator',
  'apply',
  'dashboard',
  'unique',
  'contact',
  'legal',
];

const NAV_FALLBACK: Record<string, FinPageId> = {
  features: 'products',
  interactive: 'calculator',
  reviews: 'about',
  faq: 'contact',
};

export const FinSuiteTemplate: React.FC<{
  doc: TemplateDocument;
  config: FinTemplateConfig;
}> = ({ doc, config }) => {
  const [page, setPage] = usePersistedTemplatePage<FinPageId>(doc.id, 'home', FIN_PAGES);
  const [selectedProdId, setSelectedProdId] = useState(config.products[0].id);
  const [searchQ, setSearchQ] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);

  // T5 Bank Senior Accessible Controls
  const [seniorLang, setSeniorLang] = useState<'en' | 'ta' | 'hi'>('en');
  const [seniorLargeText, setSeniorLargeText] = useState(false);

  // Contact & Locator states
  const [branchSearch, setBranchSearch] = useState('');
  const [cName, setCName] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cErr, setCErr] = useState<string | null>(null);
  const [cDone, setCDone] = useState<string | null>(null);

  useEffect(() => {
    ensureGoogleFontsLoaded([config.theme.headingFont, config.theme.bodyFont]);
  }, [config.theme.headingFont, config.theme.bodyFont]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const navigate = (next: FinPageId) => {
    setPage(next);
    window.scrollTo(0, 0);
  };

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'products', label: 'Products', href: '#products', icon: 'layers' },
    { id: 'calculator', label: 'Calculator', href: '#calculator', icon: 'chart' },
    { id: 'unique', label: config.uniqueFeature.navLabel, href: '#unique', icon: 'sparkles' },
    { id: 'apply', label: 'Apply / Sign Up', href: '#apply', icon: 'calendar' },
    { id: 'dashboard', label: 'Dashboard', href: '#dashboard', icon: 'lock' },
    { id: 'contact', label: 'Help & Contact', href: '#contact', icon: 'phone' },
    { id: 'legal', label: 'Privacy & Terms', href: '#legal', icon: 'shield' },
  ];

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(config.products.map((p) => p.category)))],
    [config.products]
  );

  const filteredProds = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    return config.products.filter((p) => {
      if (catFilter !== 'All' && p.category !== catFilter) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.summary.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [config.products, catFilter, searchQ]);

  const filteredBranches = useMemo(() => {
    const q = branchSearch.trim().toLowerCase();
    if (!q) return config.branchOrLocator;
    return config.branchOrLocator.filter((b) => b.city.toLowerCase().includes(q) || b.name.toLowerCase().includes(q));
  }, [config.branchOrLocator, branchSearch]);

  const activeProd = config.products.find((p) => p.id === selectedProdId) || config.products[0];
  const cStyle = finCardStyle(config.cardStyle, config.theme);

  const sendContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (cName.trim().length < 2) return setCErr('Enter your name (min 2 chars).');
    if (!isValidPhone(cPhone)) return setCErr('Enter valid 8–15 digit phone.');
    if (!cEmail.trim() || !isValidEmail(cEmail)) return setCErr('Enter a valid email address.');
    if (cMsg.trim().length < 8) return setCErr('Enter your message (min 8 chars).');
    setCErr(null);
    setCDone(`Support Ticket #FIN-${Math.floor(100 + Math.random() * 899)} created (Demo) for ${clampText(cName, 40)}.`);
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={config.brandName}
      logoIcon="wallet"
      navItems={navItems}
      ctaLabel={config.heroCtaLabel}
      activeNavId={page === 'product-detail' ? 'products' : page}
      onNavigate={(id) => {
        const mapped = NAV_FALLBACK[id] || (FIN_PAGES.includes(id as FinPageId) ? (id as FinPageId) : 'home');
        navigate(mapped);
      }}
      extraActions={
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          style={{
            padding: '6px 11px',
            borderRadius: 999,
            border: `1px solid ${config.theme.border}`,
            background: config.theme.surfaceAlt,
            color: config.theme.text,
            fontSize: '0.76rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Dashboard
        </button>
      }
    >
      <div
        style={{
          background: config.theme.bg,
          color: config.theme.text,
          fontFamily: config.theme.bodyFont,
          fontSize: seniorLargeText ? '18px' : '16px',
          minHeight: '100vh',
          overflowX: 'hidden',
        }}
        data-fin-template={config.id}
      >
        {/* Top Demo Disclaimer Strip */}
        <div style={{ background: config.theme.primary, color: '#FFFFFF', padding: '7px 18px', fontSize: '0.76rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span><strong>{config.shortName}</strong> · Helpline: {config.helpline}</span>
          <span>Demo Finance Website · Sample rates &amp; estimates only (Not financial advice)</span>
        </div>

        {/* Subpage Breadcrumb */}
        {page !== 'home' && (
          <div style={{ background: config.theme.surfaceAlt, borderBottom: `1px solid ${config.theme.border}`, padding: '10px 18px' }}>
            <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div style={{ fontSize: '0.84rem', color: config.theme.muted }}>
                <button type="button" onClick={() => navigate('home')} style={{ background: 'none', border: 'none', padding: 0, color: config.theme.primary, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                  {config.brandName}
                </button>
                <span style={{ margin: '0 8px' }}>/</span>
                <strong style={{ color: config.theme.text }}>{page === 'product-detail' ? activeProd.title : navItems.find((n) => n.id === page)?.label || page}</strong>
              </div>
              <button type="button" onClick={() => navigate('home')} style={{ padding: '5px 12px', borderRadius: 8, border: `1px solid ${config.theme.primary}`, background: 'transparent', color: config.theme.primary, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                ← Back to Home
              </button>
            </div>
          </div>
        )}

        {toast && (
          <div role="status" style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 70, background: '#0F172A', color: '#FFFFFF', padding: '11px 16px', borderRadius: 10, fontSize: '0.82rem', fontWeight: 600, maxWidth: 340 }}>
            {toast}
          </div>
        )}

        {/* ==================== 1. HOME (EXACT ORDER) ==================== */}
        {page === 'home' && (
          <div>
            {/* Header -> Hero */}
            <FinHero
              cfg={config}
              largeText={seniorLargeText}
              onCta={() => navigate('apply')}
            />

            <div style={{ maxWidth: 1160, margin: '0 auto', padding: '24px 18px' }}>
              {/* Quick Actions */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: 12, marginBottom: 28 }}>
                {config.quickActions.map((qa) => (
                  <button
                    key={qa.label}
                    type="button"
                    onClick={() => navigate(qa.target)}
                    style={{ ...cStyle, textAlign: 'left', fontWeight: 800, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <span>{qa.label}</span>
                    <span style={{ color: config.theme.primary }}>→</span>
                  </button>
                ))}
              </div>

              {/* Products */}
              <section style={{ marginBottom: 32 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                  <h2 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: '1.45rem' }}>Featured Offerings (Sample Rates)</h2>
                  <button type="button" onClick={() => navigate('products')} style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${config.theme.primary}`, background: 'transparent', color: config.theme.primary, fontWeight: 700, cursor: 'pointer' }}>All Products →</button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
                  {config.products.map((p) => (
                    <div key={p.id} style={{ ...cStyle, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                      <div>
                        <img src={config.images[p.imageKey]} alt={p.title} loading="lazy" decoding="async" style={{ width: '100%', height: 155, objectFit: 'cover', borderRadius: 8, marginBottom: 10 }} />
                        <div style={{ fontSize: '0.74rem', fontWeight: 800, color: config.theme.primary }}>{p.category} · {p.rateOrFeeLabel}</div>
                        <h3 style={{ margin: '4px 0 6px', fontFamily: config.theme.headingFont, fontSize: '1.08rem' }}>{p.title}</h3>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: config.theme.muted }}>{p.summary}</p>
                      </div>
                      <button type="button" onClick={() => { setSelectedProdId(p.id); navigate('product-detail'); }} style={{ width: '100%', padding: '9px 12px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                        Inspect Details
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Calculator Preview */}
              <section style={{ marginBottom: 32 }}>
                <FinCalculatorPanel cfg={config} compact onOpenFull={() => navigate('calculator')} />
              </section>

              {/* Unique Feature Preview */}
              <section style={{ marginBottom: 32 }}>
                <FinUniqueFeatureModule
                  cfg={config}
                  previewMode
                  onOpenFull={() => navigate('unique')}
                  seniorLang={seniorLang}
                  onSetSeniorLang={setSeniorLang}
                  seniorLargeText={seniorLargeText}
                  onToggleSeniorLarge={() => setSeniorLargeText((v) => !v)}
                />
              </section>

              {/* Security and Trust */}
              <section style={{ ...cStyle, marginBottom: 32, background: config.theme.surfaceAlt }}>
                <h2 style={{ margin: '0 0 12px', fontFamily: config.theme.headingFont, fontSize: '1.35rem' }}>Security, Privacy &amp; Trust Charter</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 12 }}>
                  {config.securityPillars.map((sec) => (
                    <div key={sec} style={{ padding: 12, borderRadius: 8, background: config.theme.surface, border: `1px solid ${config.theme.border}`, fontSize: '0.84rem' }}>
                      ✓ {sec}
                    </div>
                  ))}
                </div>
              </section>

              {/* How It Works */}
              <section style={{ marginBottom: 32 }}>
                <h2 style={{ margin: '0 0 12px', fontFamily: config.theme.headingFont, fontSize: '1.35rem' }}>How It Works (Demo Flow)</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 14 }}>
                  {config.howItWorks.map((hw, idx) => (
                    <div key={hw.step} style={cStyle}>
                      <div style={{ fontSize: '0.74rem', fontWeight: 800, color: config.theme.primary }}>STEP {idx + 1}</div>
                      <h3 style={{ margin: '4px 0 6px', fontSize: '1rem', fontFamily: config.theme.headingFont }}>{hw.step}</h3>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: config.theme.muted }}>{hw.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Testimonials */}
              <section style={{ marginBottom: 32 }}>
                <h2 style={{ margin: '0 0 12px', fontFamily: config.theme.headingFont, fontSize: '1.35rem' }}>Customer Voices (Sample)</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 14 }}>
                  {config.testimonials.map((t) => (
                    <blockquote key={t.name} style={{ ...cStyle, margin: 0 }}>
                      <p style={{ margin: '0 0 8px', fontSize: '0.88rem' }}>"{t.quote}"</p>
                      <footer style={{ fontSize: '0.8rem', fontWeight: 700, color: config.theme.primary }}>{t.name} · <span style={{ color: config.theme.muted, fontWeight: 500 }}>{t.role}</span></footer>
                    </blockquote>
                  ))}
                </div>
              </section>

              {/* FAQs */}
              <section style={cStyle}>
                <h2 style={{ margin: '0 0 12px', fontFamily: config.theme.headingFont, fontSize: '1.35rem' }}>Frequently Asked Questions</h2>
                <div style={{ display: 'grid', gap: 8 }}>
                  {config.faqs.map((f, i) => (
                    <div key={f.q} style={{ border: `1px solid ${config.theme.border}`, borderRadius: 8, padding: 10 }}>
                      <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: 0, fontWeight: 700, color: config.theme.text, cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{f.q}</span>
                        <span>{openFaq === i ? '−' : '+'}</span>
                      </button>
                      {openFaq === i && <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: config.theme.muted }}>{f.a}</p>}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ==================== 2. ABOUT ==================== */}
        {page === 'about' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: '0 0 16px' }}>About {config.brandName}</h2>
            <div style={{ ...cStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: 20, alignItems: 'center' }}>
              <img src={config.images.about} alt={`${config.brandName} governance`} style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 12 }} />
              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: config.theme.primary }}>{config.trustBadge}</div>
                <h3 style={{ margin: '6px 0 8px', fontFamily: config.theme.headingFont }}>{config.tagline}</h3>
                <p style={{ margin: '0 0 12px', color: config.theme.muted, lineHeight: 1.6 }}>{config.aboutStory}</p>
                <button type="button" onClick={() => navigate('legal')} style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${config.theme.primary}`, background: 'transparent', color: config.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
                  Read Privacy, Terms &amp; Sample Rules →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 3. PRODUCTS ==================== */}
        {page === 'products' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
              <h2 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: '1.8rem' }}>Products &amp; Services (Sample)</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input type="text" placeholder="Search plans..." value={searchQ} onChange={(e) => setSearchQ(e.target.value)} style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.surface, color: config.theme.text }} />
                {categories.map((c) => (
                  <button key={c} type="button" onClick={() => setCatFilter(c)} style={{ padding: '6px 12px', borderRadius: 999, border: `1px solid ${config.theme.primary}`, background: catFilter === c ? config.theme.primary : config.theme.surface, color: catFilter === c ? '#FFFFFF' : config.theme.text, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            {filteredProds.length === 0 ? (
              <div style={cStyle}>
                <p style={{ margin: '0 0 8px', color: config.theme.muted }}>No offerings matched "{searchQ}".</p>
                <button type="button" onClick={() => { setSearchQ(''); setCatFilter('All'); }} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Reset Filters</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
                {filteredProds.map((p) => (
                  <div key={p.id} style={cStyle}>
                    <img src={config.images[p.imageKey]} alt={p.title} loading="lazy" decoding="async" style={{ width: '100%', height: 155, objectFit: 'cover', borderRadius: 8, marginBottom: 10 }} />
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: config.theme.primary }}>{p.category} · {p.rateOrFeeLabel}</div>
                    <h3 style={{ margin: '4px 0 6px', fontFamily: config.theme.headingFont }}>{p.title}</h3>
                    <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: config.theme.muted }}>{p.summary}</p>
                    <button type="button" onClick={() => { setSelectedProdId(p.id); navigate('product-detail'); }} style={{ width: '100%', padding: '8px 12px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>View Full Terms</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. PRODUCT DETAIL ==================== */}
        {page === 'product-detail' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <div style={{ ...cStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 22 }}>
              <img src={config.images[activeProd.imageKey]} alt={activeProd.title} style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 10 }} />
              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: config.theme.primary }}>{activeProd.category} · {activeProd.rateOrFeeLabel}</div>
                <h2 style={{ margin: '4px 0 8px', fontFamily: config.theme.headingFont }}>{activeProd.title}</h2>
                <p style={{ margin: '0 0 10px', color: config.theme.muted }}>{activeProd.summary}</p>
                <div style={{ padding: 10, borderRadius: 8, background: config.theme.surfaceAlt, fontSize: '0.84rem', marginBottom: 12 }}>
                  <strong>Eligibility / Terms (Sample):</strong> {activeProd.eligibilityOrTerms}
                </div>
                <ul style={{ margin: '0 0 14px', paddingLeft: 18, fontSize: '0.84rem', display: 'grid', gap: 4 }}>
                  {activeProd.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" onClick={() => navigate('apply')} style={{ padding: '10px 18px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Apply Now (Demo)</button>
                  <button type="button" onClick={() => navigate('calculator')} style={{ padding: '10px 16px', borderRadius: 8, border: `1px solid ${config.theme.border}`, background: 'transparent', color: config.theme.text, fontWeight: 700, cursor: 'pointer' }}>Estimate Returns / EMI</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 5. CALCULATOR ==================== */}
        {page === 'calculator' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <FinCalculatorPanel cfg={config} />
          </div>
        )}

        {/* ==================== 6. APPLY / SIGN UP ==================== */}
        {page === 'apply' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <FinApplyPanel cfg={config} defaultProduct={activeProd} />
          </div>
        )}

        {/* ==================== 7. DASHBOARD ==================== */}
        {page === 'dashboard' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: '0 0 16px' }}>Customer Demo Dashboard</h2>
            <FinDashboardPanel cfg={config} onToast={(m) => setToast(m)} />
          </div>
        )}

        {/* ==================== 8. UNIQUE FEATURE PAGE ==================== */}
        {page === 'unique' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <FinUniqueFeatureModule
              cfg={config}
              seniorLang={seniorLang}
              onSetSeniorLang={setSeniorLang}
              seniorLargeText={seniorLargeText}
              onToggleSeniorLarge={() => setSeniorLargeText((v) => !v)}
            />
          </div>
        )}

        {/* ==================== 9. HELP & CONTACT + BRANCH / CENTRE LOCATOR ==================== */}
        {page === 'contact' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px', display: 'grid', gap: 18 }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: 0 }}>Help, Branch / Network Locator &amp; Support</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 18 }}>
              <form noValidate onSubmit={sendContact} style={cStyle}>
                <h3 style={{ margin: '0 0 10px', fontFamily: config.theme.headingFont }}>Send Support Request (Demo)</h3>
                <div style={{ display: 'grid', gap: 9 }}>
                  <input type="text" placeholder="Your Name *" value={cName} onChange={(e) => setCName(e.target.value)} style={{ padding: 9, borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.bg, color: config.theme.text }} />
                  <input type="tel" placeholder="Phone (8–15 digits) *" value={cPhone} onChange={(e) => setCPhone(e.target.value)} style={{ padding: 9, borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.bg, color: config.theme.text }} />
                  <input type="email" placeholder="Email *" value={cEmail} onChange={(e) => setCEmail(e.target.value)} style={{ padding: 9, borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.bg, color: config.theme.text }} />
                  <textarea rows={3} placeholder="Query (never share card/PIN/Aadhaar/PAN) *" value={cMsg} onChange={(e) => setCMsg(e.target.value)} style={{ padding: 9, borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.bg, color: config.theme.text, fontFamily: 'inherit' }} />
                  {cErr && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', fontWeight: 700 }}>{cErr}</div>}
                  {cDone && <div role="status" style={{ color: '#065F46', fontSize: '0.82rem', fontWeight: 700 }}>{cDone}</div>}
                  <button type="submit" style={{ padding: 10, borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Submit Demo Ticket</button>
                </div>
              </form>

              <div style={cStyle}>
                <h3 style={{ margin: '0 0 8px', fontFamily: config.theme.headingFont }}>Branch / Network Locator</h3>
                <input type="text" placeholder="Filter by city or branch..." value={branchSearch} onChange={(e) => setBranchSearch(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.bg, color: config.theme.text, marginBottom: 10 }} />
                <div style={{ display: 'grid', gap: 8 }}>
                  {filteredBranches.map((b) => (
                    <div key={b.code} style={{ padding: 9, borderRadius: 8, background: config.theme.surfaceAlt, fontSize: '0.82rem' }}>
                      <strong>{b.name}</strong> ({b.city})<br />{b.hours} · Code: <code>{b.code}</code>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 10. PRIVACY & TERMS ==================== */}
        {page === 'legal' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <div style={cStyle}>
              <h2 style={{ fontFamily: config.theme.headingFont, margin: '0 0 10px' }}>Privacy Policy, Terms &amp; Regulatory Demo Notice</h2>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, lineHeight: 1.6, fontSize: '0.9rem' }}>
                <li><strong>Strict Demo Simulation:</strong> {config.brandName} is an illustrative UI/UX template. No real banking, lending, underwriting, GST filing, or brokerage execution occurs.</li>
                <li><strong>Zero Real KYC / Credentials Collected:</strong> Never submit real Aadhaar, PAN, passport, debit/credit card numbers, CVVs, OTPs, or real passwords anywhere on this template.</li>
                <li><strong>Sample Estimates Only:</strong> All displayed interest rates, mutual fund returns, insurance premiums, and tax figures are fictional samples and do not constitute financial, tax, or investment advice.</li>
              </ul>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{ marginTop: 40, background: '#0F172A', color: '#E2E8F0', padding: '26px 18px', fontSize: '0.82rem' }}>
          <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <strong style={{ color: '#FFFFFF', fontSize: '1rem' }}>{config.brandName}</strong><br />
              <span>{config.address} · Helpline: {config.helpline}</span>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="button" onClick={() => navigate('legal')} style={{ background: 'none', border: 'none', color: '#93C5FD', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}>Privacy &amp; Terms</button>
              <span>· Sample Demo Financial Template ({config.id})</span>
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
