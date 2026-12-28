import React, { useEffect, useMemo, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { usePersistedTemplatePage } from '../shared/templateUtils';
import {
  cardStylesForVariant,
  EduApplyAndPayPanel,
  EduDashboardPanel,
  EduGalleryAndFaqSection,
  EduHero,
  EduProgramCard,
} from './EduSharedComponents';
import { EduUniqueFeatureModule } from './EduUniqueFeatures';
import { EduPageId, EduTemplateConfig, EduTemplateId } from './eduTypes';

const EDU_PAGES: readonly EduPageId[] = [
  'home',
  'about',
  'programs',
  'program-detail',
  'apply',
  'dashboard',
  'unique',
  'gallery',
  'contact',
];

const FALLBACK_MAP: Record<string, EduPageId> = {
  features: 'programs',
  interactive: 'apply',
  reviews: 'about',
  faq: 'contact',
};

interface EduSuiteTemplateProps {
  doc: TemplateDocument;
  config: EduTemplateConfig;
}

export const EduSuiteTemplate: React.FC<EduSuiteTemplateProps> = ({ doc, config }) => {
  const [page, setPage] = usePersistedTemplatePage<EduPageId>(doc.id, 'home', EDU_PAGES);
  const [selectedProgId, setSelectedProgId] = useState<string>(config.programs[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [openFaqHome, setOpenFaqHome] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [quickErr, setQuickErr] = useState<string | null>(null);

  const cartKey = `th_edu_cart_${config.id}`;
  const [cartIds, setCartIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(cartKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    ensureGoogleFontsLoaded([config.theme.headingFont, config.theme.bodyFont]);
  }, [config.theme.headingFont, config.theme.bodyFont]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const navigate = (next: EduPageId) => {
    setPage(next);
    window.scrollTo(0, 0);
  };

  const addToCart = (id: string) => {
    setCartIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try { localStorage.setItem(cartKey, JSON.stringify(next)); } catch {}
      return next;
    });
    navigate('apply');
  };

  const removeFromCart = (id: string) => {
    setCartIds((prev) => {
      const next = prev.filter((x) => x !== id);
      try { localStorage.setItem(cartKey, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const labels = config.domainExtras.navLabels || {};
  const navItems = [
    { id: 'home', label: labels.home || 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: labels.about || 'About', href: '#about', icon: 'book' },
    { id: 'programs', label: labels.programs || 'Programs', href: '#programs', icon: 'layers' },
    { id: 'unique', label: config.uniqueFeature.navLabel, href: '#unique', icon: 'sparkles' },
    { id: 'apply', label: labels.apply || 'Apply / Enrol', href: '#apply', icon: 'calendar' },
    { id: 'dashboard', label: labels.dashboard || 'Login Dashboard', href: '#dashboard', icon: 'lock' },
    { id: 'gallery', label: labels.gallery || 'Gallery', href: '#gallery', icon: 'grid' },
    { id: 'contact', label: labels.contact || 'Contact & FAQs', href: '#contact', icon: 'phone' },
  ];

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(config.programs.map((p) => p.category)))],
    [config.programs]
  );

  const filteredProgs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const aliasMap: Record<string, string> = {
      ai: 'artificial intelligence',
      ml: 'machine learning',
      cs: 'computer science',
      biotech: 'biotechnology',
    };
    const expanded = aliasMap[q] || '';
    return config.programs.filter((p) => {
      if (catFilter !== 'All' && p.category !== catFilter) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.category} ${p.summary} ${p.syllabus.join(' ')}`.toLowerCase();
      if (expanded && hay.includes(expanded)) return true;
      if (q.length <= 3) {
        const re = new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
        return re.test(hay);
      }
      return hay.includes(q);
    });
  }, [config.programs, catFilter, searchQuery]);

  const activeProg = config.programs.find((p) => p.id === selectedProgId) || config.programs[0];
  const cStyle = cardStylesForVariant(config.cardStyle, config.theme);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setQuickErr('Enter a course, department, exam, or age-group keyword to search.');
      return;
    }
    setQuickErr(null);
    navigate('programs');
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={config.brandName}
      logoIcon="graduation"
      navItems={navItems}
      ctaLabel={config.heroMainCtaLabel}
      activeNavId={page === 'program-detail' ? 'programs' : page}
      onNavigate={(id) => {
        const mapped = FALLBACK_MAP[id] || (EDU_PAGES.includes(id as EduPageId) ? (id as EduPageId) : 'home');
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
      <div style={{ background: config.theme.bg, color: config.theme.text, fontFamily: config.theme.bodyFont, minHeight: '100vh', overflowX: 'hidden' }} data-edu-template={config.id}>
        {/* Top Institutional Helpline & Sample Banner */}
        <div style={{ background: config.theme.primary, color: '#FFFFFF', padding: '7px 18px', fontSize: '0.76rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span><strong>{config.shortName}</strong> · Helpline: {config.helpline}</span>
          <span>Sample Demo Website · Simulated admissions, payments &amp; child-safe visuals</span>
        </div>

        {/* Breadcrumbs on Sub-pages */}
        {page !== 'home' && (
          <div style={{ background: config.theme.surfaceAlt, borderBottom: `1px solid ${config.theme.border}`, padding: '10px 18px' }}>
            <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div style={{ fontSize: '0.84rem', color: config.theme.muted }}>
                <button type="button" onClick={() => navigate('home')} style={{ background: 'none', border: 'none', padding: 0, color: config.theme.primary, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                  {config.brandName}
                </button>
                <span style={{ margin: '0 8px' }}>/</span>
                <strong style={{ color: config.theme.text }}>{page === 'program-detail' ? activeProg.title : navItems.find((n) => n.id === page)?.label || page}</strong>
              </div>
              <button type="button" onClick={() => navigate('home')} style={{ padding: '5px 12px', borderRadius: 8, border: `1px solid ${config.theme.primary}`, background: 'transparent', color: config.theme.primary, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                ← Back to Home
              </button>
            </div>
          </div>
        )}

        {/* ==================== 1. HOME (EXACT REQUESTED ORDER) ==================== */}
        {page === 'home' && (
          <div>
            {/* 1. Hero with ONE main button */}
            <EduHero cfg={config} layout={config.heroLayout} onMainCta={() => navigate(config.heroMainCtaTarget)} />

            <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
              {/* 2. Search or Quick Enquiry */}
              <form onSubmit={handleQuickSearch} style={{ ...cStyle, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 30, background: config.theme.surfaceAlt }}>
                <input
                  type="text"
                  aria-label="Quick program search"
                  placeholder={config.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); if (quickErr) setQuickErr(null); }}
                  style={{ flex: '1 1 230px', padding: '10px 14px', borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.surface, color: config.theme.text }}
                />
                <button type="submit" style={{ padding: '10px 18px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  Find Program
                </button>
                <button type="button" onClick={() => navigate('apply')} style={{ padding: '10px 16px', borderRadius: 8, border: `1.5px solid ${config.theme.primary}`, background: 'transparent', color: config.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
                  Quick Enquiry
                </button>
                {quickErr && <div role="alert" style={{ flexBasis: '100%', color: '#B91C1C', fontSize: '0.8rem', fontWeight: 600 }}>{quickErr}</div>}
              </form>

              {/* 3. Programs */}
              <section style={{ marginBottom: 34 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                  <h2 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: '1.45rem' }}>{labels.programs || 'Featured Programs'}</h2>
                  <button type="button" onClick={() => navigate('programs')} style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${config.theme.primary}`, background: 'transparent', color: config.theme.primary, fontWeight: 700, cursor: 'pointer' }}>
                    Explore All →
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
                  {config.programs.slice(0, 3).map((p) => (
                    <EduProgramCard
                      key={p.id}
                      cfg={config}
                      prog={p}
                      imgSrc={config.images[p.imageKey]}
                      onSelect={() => { setSelectedProgId(p.id); navigate('program-detail'); }}
                    />
                  ))}
                </div>
              </section>

              {/* 4. Why Us */}
              <section style={{ marginBottom: 34 }}>
                <h2 style={{ margin: '0 0 14px', fontFamily: config.theme.headingFont, fontSize: '1.45rem' }}>Why Choose {config.shortName}</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 14 }}>
                  {config.whyUs.map((w) => (
                    <div key={w.title} style={cStyle}>
                      <h3 style={{ margin: '0 0 6px', fontFamily: config.theme.headingFont, fontSize: '1.05rem', color: config.theme.primary }}>{w.title}</h3>
                      <p style={{ margin: 0, fontSize: '0.86rem', color: config.theme.muted, lineHeight: 1.5 }}>{w.desc || w.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Unique Feature Preview */}
              <section style={{ marginBottom: 34 }}>
                <EduUniqueFeatureModule cfg={config} previewMode onOpenFull={() => navigate('unique')} />
              </section>

              {/* 6. Numbers */}
              <section style={{ marginBottom: 34 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 14 }}>
                  {config.numbers.map((n) => (
                    <div key={n.label} style={{ ...cStyle, textAlign: 'center', background: config.theme.surfaceAlt }}>
                      <div style={{ fontSize: '1.65rem', fontWeight: 800, color: config.theme.primary, fontFamily: config.theme.headingFont }}>{n.value}</div>
                      <div style={{ fontSize: '0.82rem', color: config.theme.muted, fontWeight: 600 }}>{n.label}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 7. Testimonials */}
              <section style={{ marginBottom: 34 }}>
                <h2 style={{ margin: '0 0 14px', fontFamily: config.theme.headingFont, fontSize: '1.45rem' }}>Learner &amp; Parent Stories (Sample)</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 14 }}>
                  {config.testimonials.map((t) => (
                    <blockquote key={t.name} style={{ ...cStyle, margin: 0 }}>
                      <p style={{ margin: '0 0 10px', fontSize: '0.9rem', lineHeight: 1.55, color: config.theme.text }}>"{t.quote}"</p>
                      <footer style={{ fontSize: '0.8rem', fontWeight: 700, color: config.theme.primary }}>{t.name} · <span style={{ color: config.theme.muted, fontWeight: 500 }}>{t.role}</span></footer>
                    </blockquote>
                  ))}
                </div>
              </section>

              {/* 8. News & Notices */}
              <section style={{ marginBottom: 34 }}>
                <h2 style={{ margin: '0 0 14px', fontFamily: config.theme.headingFont, fontSize: '1.45rem' }}>Latest Notices, Events &amp; Highlights</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 14 }}>
                  {config.news.map((n) => (
                    <div key={n.id} style={cStyle}>
                      <div style={{ fontSize: '0.74rem', fontWeight: 800, color: config.theme.primary }}>{n.type.toUpperCase()} · {n.date}</div>
                      <h3 style={{ margin: '4px 0 6px', fontSize: '1rem', fontFamily: config.theme.headingFont }}>{n.title}</h3>
                      <p style={{ margin: 0, fontSize: '0.84rem', color: config.theme.muted }}>{n.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 9. FAQs */}
              <section style={cStyle}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
                  <h2 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: '1.35rem' }}>Frequently Asked Questions</h2>
                  <button type="button" onClick={() => navigate('contact')} style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${config.theme.primary}`, background: 'transparent', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }}>
                    Contact &amp; Map →
                  </button>
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {config.faqs.map((f, i) => (
                    <div key={f.q} style={{ border: `1px solid ${config.theme.border}`, borderRadius: 8, padding: 10 }}>
                      <button type="button" onClick={() => setOpenFaqHome(openFaqHome === i ? null : i)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: 0, fontWeight: 700, color: config.theme.text, cursor: 'pointer', display: 'flex', justifyContent: 'space-between' }}>
                        <span>{f.q}</span>
                        <span>{openFaqHome === i ? '−' : '+'}</span>
                      </button>
                      {openFaqHome === i && <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: config.theme.muted }}>{f.a}</p>}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ==================== 2. ABOUT PAGE ==================== */}
        {page === 'about' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: '0 0 18px' }}>About {config.brandName}</h2>
            <div style={{ ...cStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))', gap: 20, alignItems: 'center', marginBottom: 20 }}>
              <img src={config.images.about} alt={`${config.brandName} overview`} loading="lazy" decoding="async" style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 12 }} />
              <div>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: config.theme.primary }}>{config.establishedOrBadge}</div>
                <h3 style={{ margin: '6px 0 8px', fontFamily: config.theme.headingFont }}>{config.tagline}</h3>
                <p style={{ margin: '0 0 10px', lineHeight: 1.6, color: config.theme.muted }}>{config.aboutStory}</p>
                <div style={{ padding: 10, borderRadius: 8, background: config.theme.surfaceAlt, fontSize: '0.86rem' }}>
                  <strong>Director / Principal Note:</strong> {config.leadershipNote}
                </div>
              </div>
            </div>
            <h3 style={{ fontFamily: config.theme.headingFont, margin: '0 0 12px' }}>{config.domainExtras.highlightsLabel}</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 14 }}>
              {config.domainExtras.highlights.map((h) => (
                <div key={h.title} style={{ ...cStyle, background: config.theme.surfaceAlt }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: config.theme.primary }}>{h.meta}</div>
                  <div style={{ fontWeight: 700, marginTop: 4 }}>{h.title}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 3. PROGRAMS CATALOG + FILTERS ==================== */}
        {page === 'programs' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
              <h2 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: '1.8rem' }}>{labels.programs || 'All Programs & Batches'}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <input type="text" aria-label="Filter programs" placeholder="Search keyword..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${config.theme.border}`, background: config.theme.surface, color: config.theme.text }} />
                {categories.map((cat) => (
                  <button key={cat} type="button" onClick={() => setCatFilter(cat)} style={{ padding: '7px 12px', borderRadius: 999, border: `1px solid ${catFilter === cat ? config.theme.primary : config.theme.border}`, background: catFilter === cat ? config.theme.primary : config.theme.surface, color: catFilter === cat ? '#FFFFFF' : config.theme.text, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            {filteredProgs.length === 0 ? (
              <div style={cStyle}>
                <p style={{ margin: '0 0 10px', color: config.theme.muted }}>No programs matched "{searchQuery}".</p>
                <button type="button" onClick={() => { setSearchQuery(''); setCatFilter('All'); }} style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16 }}>
                {filteredProgs.map((p) => (
                  <EduProgramCard
                    key={p.id}
                    cfg={config}
                    prog={p}
                    imgSrc={config.images[p.imageKey]}
                    onSelect={() => { setSelectedProgId(p.id); navigate('program-detail'); }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== 4. PROGRAM DETAIL ==================== */}
        {page === 'program-detail' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <div style={{ ...cStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 22 }}>
              <img src={config.images[activeProg.imageKey]} alt={activeProg.title} style={{ width: '100%', height: 260, objectFit: 'cover', borderRadius: 12 }} />
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: config.theme.primary }}>{activeProg.category} · {activeProg.seatsOrMetric} · ★ {activeProg.rating}</div>
                <h2 style={{ margin: '4px 0 8px', fontFamily: config.theme.headingFont }}>{activeProg.title}</h2>
                <p style={{ margin: '0 0 12px', color: config.theme.muted, lineHeight: 1.55 }}>{activeProg.summary}</p>
                <div style={{ padding: 12, borderRadius: 10, background: config.theme.surfaceAlt, fontSize: '0.84rem', marginBottom: 14, display: 'grid', gap: 4 }}>
                  <div><strong>Eligibility / Level:</strong> {activeProg.eligibilityOrLevel}</div>
                  <div><strong>Schedule / Duration:</strong> {activeProg.durationOrTiming}</div>
                  <div><strong>Lead / Faculty:</strong> {activeProg.instructorOrLead}</div>
                  <div><strong>Sample Fee:</strong> ₹{activeProg.feeInr.toLocaleString('en-IN')}</div>
                </div>
                <h4 style={{ margin: '0 0 6px' }}>Curriculum &amp; Modules</h4>
                <ul style={{ margin: '0 0 16px', paddingLeft: 18, fontSize: '0.85rem', display: 'grid', gap: 4 }}>
                  {activeProg.syllabus.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" onClick={() => addToCart(activeProg.id)} style={{ padding: '10px 18px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                    Add &amp; Proceed to Apply / Pay (Demo)
                  </button>
                  <button type="button" onClick={() => navigate('programs')} style={{ padding: '10px 16px', borderRadius: 8, border: `1px solid ${config.theme.border}`, background: 'transparent', color: config.theme.text, fontWeight: 700, cursor: 'pointer' }}>
                    ← Back to Programs
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 5. APPLY / ENROL & PAYMENT ==================== */}
        {page === 'apply' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: '0 0 18px' }}>{labels.apply || 'Apply, Enrol & Demo Payment'}</h2>
            <EduApplyAndPayPanel cfg={config} selectedProg={activeProg} cartIds={cartIds} onRemoveCart={removeFromCart} />
          </div>
        )}

        {/* ==================== 6. ROLE-ISOLATED DEMO DASHBOARD ==================== */}
        {page === 'dashboard' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: '0 0 18px' }}>{labels.dashboard || 'Login & Personal Dashboard'}</h2>
            <EduDashboardPanel cfg={config} />
          </div>
        )}

        {/* ==================== 7. UNIQUE SIGNATURE FEATURE PAGE ==================== */}
        {page === 'unique' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <EduUniqueFeatureModule cfg={config} />
          </div>
        )}

        {/* ==================== 8. GALLERY PAGE ==================== */}
        {page === 'gallery' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: '0 0 18px' }}>{config.shortName} Showcase &amp; Gallery</h2>
            <EduGalleryAndFaqSection cfg={config} page="gallery" onInspect={(src, title) => setLightbox({ src, title })} />
          </div>
        )}

        {/* ==================== 9. CONTACT & FAQs PAGE ==================== */}
        {page === 'contact' && (
          <div style={{ maxWidth: 1160, margin: '0 auto', padding: '26px 18px' }}>
            <h2 style={{ fontFamily: config.theme.headingFont, fontSize: '1.8rem', margin: '0 0 18px' }}>Contact, Location Map &amp; FAQs</h2>
            <EduGalleryAndFaqSection cfg={config} page="contact" onInspect={(src, title) => setLightbox({ src, title })} />
          </div>
        )}

        {/* Gallery Lightbox */}
        {lightbox && (
          <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(15,23,42,0.84)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
            <div style={{ maxWidth: 660, width: '100%', background: config.theme.surface, color: config.theme.text, borderRadius: 14, padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <strong>{lightbox.title}</strong>
                <button type="button" onClick={() => setLightbox(null)} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: config.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Close</button>
              </div>
              <img src={lightbox.src} alt={lightbox.title} style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 8 }} />
            </div>
          </div>
        )}

        {/* Shared Footer */}
        <footer style={{ marginTop: 42, background: '#0F172A', color: '#E2E8F0', padding: '26px 18px', fontSize: '0.82rem' }}>
          <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <strong style={{ color: '#FFFFFF', fontSize: '1rem' }}>{config.brandName}</strong><br />
              <span>{config.address} · {config.helpline}</span>
            </div>
            <div>
              Sample Website Template ({config.id}) · All data, payments &amp; dashboards are local simulations.
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
