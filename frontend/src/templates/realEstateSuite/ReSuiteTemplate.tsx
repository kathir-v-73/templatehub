import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ReAuthScreen, ReRolePanels } from './ReAuthAndPanels';
import { ReUniqueFeatures } from './ReUniqueFeatures';
import { ReSession, canAccessRePanel, readReSession, writeReSession } from './reAuthService';
import { createInitialReState, loadReSharedSync, saveReShared } from './reStore';
import { RePageId, ReProperty, ReSharedState, ReTemplateConfig } from './reTypes';
import './reUI.css';

const VALID_RE_PAGES = new Set<RePageId>([
  'home', 'listings', 'detail', 'compare', 'saved', 'post', 'visit', 'emi',
  'about', 'contact', 'login', 'user', 'agent', 'admin', 'unique', 'not-found',
]);

function readReHash(): RePageId {
  if (window.location.hash === '#sec-cta') return 'visit';
  const m = window.location.hash.match(/p=([a-z0-9-]+)/i);
  if (!m) return 'home';
  const cand = m[1] as RePageId;
  return VALID_RE_PAGES.has(cand) ? cand : 'not-found';
}

export const ReSuiteTemplate: React.FC<{ doc: TemplateDocument; config: ReTemplateConfig }> = ({ doc, config }) => {
  const [page, setPage] = useState<RePageId>(readReHash);
  const [session, setSession] = useState<ReSession | null>(() => readReSession(config.id));
  const [shared, setShared] = useState<ReSharedState | null>(() => loadReSharedSync(config));
  const [selectedPropId, setSelectedPropId] = useState<string>(config.properties[0].id);
  const [galleryIdx, setGalleryIdx] = useState(0);

  // Saved / Wishlist & Compare
  const savedKey = `th_re_saved_${config.id}`;
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try { const r = localStorage.getItem(savedKey); return r ? JSON.parse(r) : [config.properties[0].id]; } catch { return []; }
  });
  const [compareIds, setCompareIds] = useState<string[]>([config.properties[0].id, config.properties[1]?.id || config.properties[0].id]);

  // Search / Filter / Sort / Map View
  const [searchLoc, setSearchLoc] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState<'All' | 'Buy' | 'Rent'>('All');
  const [minBeds, setMinBeds] = useState(0);
  const [minSize, setMinSize] = useState(0);
  const [maxPrice, setMaxPrice] = useState(120000000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'size-desc'>('featured');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  // Forms
  const [enqName, setEnqName] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqMsg, setEnqMsg] = useState('');
  const [enqErr, setEnqErr] = useState<string | null>(null);

  const [visitPropId, setVisitPropId] = useState(config.properties[0].id);
  const [visitDate, setVisitDate] = useState('2027-01-15');
  const [visitSlot, setVisitSlot] = useState('11:00 AM');
  const [visitName, setVisitName] = useState('');
  const [visitEmail, setVisitEmail] = useState('');
  const [visitErr, setVisitErr] = useState<string | null>(null);

  const [postTitle, setPostTitle] = useState('');
  const [postLoc, setPostLoc] = useState('');
  const [postType, setPostType] = useState(config.propertyTypes[0]);
  const [postMode, setPostMode] = useState<'Buy' | 'Rent'>('Buy');
  const [postPrice, setPostPrice] = useState('15000000');
  const [postSize, setPostSize] = useState('2200');
  const [postBeds, setPostBeds] = useState('3');
  const [postErr, setPostErr] = useState<string | null>(null);

  // EMI Calc
  const [emiPrincipal, setEmiPrincipal] = useState(10000000);
  const [emiRate, setEmiRate] = useState(8.5);
  const [emiYears, setEmiYears] = useState(20);

  const [toast, setToast] = useState<string | null>(null);
  const scrollRef = useRef<Record<string, number>>({});
  const isPopRef = useRef(false);

  useEffect(() => {
    ensureGoogleFontsLoaded([config.theme.headingFont, config.theme.bodyFont]);
  }, [config.theme.headingFont, config.theme.bodyFont]);

  useEffect(() => {
    if (!shared) {
      createInitialReState(config).then((init) => {
        setShared(init);
        saveReShared(config.id, init);
      });
    }
  }, [config, shared]);

  useEffect(() => {
    const onHash = () => {
      isPopRef.current = true;
      setSession(readReSession(config.id));
      const next = readReHash();
      setPage(next);
      requestAnimationFrame(() => {
        window.scrollTo(0, scrollRef.current[next] ?? 0);
        isPopRef.current = false;
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [config.id]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200);
  };

  const navigateTo = (next: RePageId, propId?: string) => {
    scrollRef.current[page] = window.scrollY;
    if (propId) {
      setSelectedPropId(propId);
      setVisitPropId(propId);
      setGalleryIdx(0);
    }
    setPage(next);
    if (window.location.hash !== `#p=${next}`) {
      window.location.hash = `p=${next}`;
    }
    if (!isPopRef.current) window.scrollTo(0, 0);
  };

  const updateShared = (next: ReSharedState) => {
    setShared(next);
    saveReShared(config.id, next);
  };

  const toggleSave = (id: string) => {
    const next = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
    setSavedIds(next);
    try { localStorage.setItem(savedKey, JSON.stringify(next)); } catch {}
    showToast(savedIds.includes(id) ? 'Removed from Saved Properties.' : 'Saved to Wishlist.');
  };

  const allProps = shared?.properties || config.properties;
  const approvedProps = useMemo(() => allProps.filter((p) => p.approved), [allProps]);
  const activeProp = allProps.find((p) => p.id === selectedPropId) || approvedProps[0] || allProps[0];

  const filteredProps = useMemo(() => {
    const q = searchLoc.trim().toLowerCase();
    let list = approvedProps.filter((p) => {
      if (q && !p.location.toLowerCase().includes(q) && !p.title.toLowerCase().includes(q)) return false;
      if (typeFilter !== 'All' && p.type !== typeFilter) return false;
      if (modeFilter !== 'All' && p.listingMode !== modeFilter) return false;
      if (p.bedrooms < minBeds) return false;
      if (p.sizeSqFt < minSize) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'size-desc') list = [...list].sort((a, b) => b.sizeSqFt - a.sizeSqFt);
    return list;
  }, [approvedProps, searchLoc, typeFilter, modeFilter, minBeds, minSize, maxPrice, sortBy]);

  const accountTarget: RePageId = session ? (session.role === 'admin' ? 'admin' : session.role === 'agent' ? 'agent' : 'user') : 'login';
  const accessCheck = canAccessRePanel(session, page);

  const navItems = [
    { id: 'home', label: 'Home', href: '#p=home', icon: 'home' },
    { id: 'listings', label: 'Listings', href: '#p=listings', icon: 'building' },
    { id: 'unique', label: config.uniqueFeature.navLabel, href: '#p=unique', icon: 'sparkles' },
    { id: 'emi', label: 'EMI Calc', href: '#p=emi', icon: 'wallet' },
    { id: 'post', label: 'Post Property', href: '#p=post', icon: 'plus' },
    { id: accountTarget, label: session ? session.role.toUpperCase() : 'Sign In', href: `#p=${accountTarget}`, icon: 'user' },
  ];

  const renderPropCard = (p: ReProperty) => (
    <article key={p.id} style={{ background: config.theme.surface, border: `1px solid ${config.theme.border}`, borderRadius: config.theme.radius, padding: 14, display: 'grid', gap: 10 }}>
      <div style={{ position: 'relative' }}>
        <img src={p.image} alt={p.title} loading="lazy" style={{ width: '100%', height: 185, objectFit: 'cover', borderRadius: Math.max(6, config.theme.radius - 2) }} />
        <span style={{ position: 'absolute', top: 8, left: 8, padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 800, background: config.theme.primary, color: '#FFFFFF' }}>
          {p.listingMode} · {p.type}
        </span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 700, color: config.theme.primary }}>{p.location}</div>
      <h3 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 17 }}>{p.title}</h3>
      <div style={{ fontSize: 13, color: config.theme.muted }}>
        {p.sizeSqFt.toLocaleString('en-IN')} sq ft {p.bedrooms > 0 ? `· ${p.bedrooms} Beds` : ''} · {p.status}
      </div>
      <strong style={{ fontSize: 18 }}>
        ₹{p.price.toLocaleString('en-IN')}{p.listingMode === 'Rent' ? '/mo' : ''} <span style={{ fontSize: 11, fontWeight: 500 }}>(Sample)</span>
      </strong>
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" className="re-btn" onClick={() => navigateTo('detail', p.id)} style={{ flex: 1, background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Details</button>
        <button type="button" className="re-btn" onClick={() => { setCompareIds((prev) => [...new Set([...prev, p.id])].slice(-3)); showToast(`Added ${p.title} to Compare.`); }} style={{ background: config.theme.surfaceAlt, color: config.theme.text, borderRadius: 8 }}>Compare</button>
        <button type="button" aria-label={`Save ${p.title}`} className="re-btn" onClick={() => toggleSave(p.id)} style={{ border: `1px solid ${config.theme.border}`, borderRadius: 8, padding: '8px 12px', background: config.theme.surface, color: savedIds.includes(p.id) ? config.theme.accent : config.theme.muted }}>
          {savedIds.includes(p.id) ? '♥' : '♡'}
        </button>
      </div>
    </article>
  );

  const emiMonthly = (() => {
    const p = Math.max(0, emiPrincipal);
    const n = Math.max(1, emiYears * 12);
    if (emiRate <= 0) return p / n;
    const r = emiRate / 1200;
    return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  })();

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={config.brandName}
      logoIcon="home"
      navItems={navItems}
      activeNavId={page}
      onNavigate={(id: string) => {
        if (id === 'cta' || id === 'sec-cta' || id === 'interactive') return navigateTo('visit');
        navigateTo(id as RePageId);
      }}
      ctaLabel="Book Visit"
    >
      <div className="re-root" style={{ background: config.theme.bg, color: config.theme.text, fontFamily: config.theme.bodyFont }}>
        <div style={{ background: config.theme.surfaceAlt, borderBottom: `1px solid ${config.theme.border}`, padding: '8px 16px', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span>Sample Properties, Prices &amp; Agents · Demo Real Estate Portal</span>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => navigateTo('compare')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>Compare ({compareIds.length})</button>
            <button type="button" onClick={() => navigateTo('saved')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>Saved ({savedIds.length})</button>
            <button type="button" onClick={() => navigateTo('about')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>About</button>
            <button type="button" onClick={() => navigateTo('contact')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>Contact</button>
          </div>
        </div>

        <main className="re-container">
          {toast && (
            <div role="status" style={{ position: 'fixed', bottom: 72, right: 16, zIndex: 70, padding: '10px 16px', borderRadius: 10, background: '#0F172A', color: '#FFFFFF', fontSize: 14, fontWeight: 700 }}>
              {toast}
            </div>
          )}

          {!accessCheck.ok && (
            <div role="alert" style={{ padding: 24, borderRadius: config.theme.radius, background: '#FEE2E2', color: '#991B1B', border: '1px solid #FCA5A5', display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Access Restricted (403)</h1>
              <p style={{ margin: 0, fontWeight: 600 }}>{accessCheck.reason}</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="re-btn" onClick={() => navigateTo('login')} style={{ background: '#991B1B', color: '#FFFFFF', borderRadius: 8 }}>Sign In</button>
                <button type="button" className="re-btn" onClick={() => navigateTo('home')} style={{ background: '#FFFFFF', color: '#991B1B', borderRadius: 8 }}>Back Home</button>
              </div>
            </div>
          )}

          {/* HOME */}
          {accessCheck.ok && page === 'home' && (
            <div style={{ display: 'grid', gap: 26 }}>
              <section style={{ background: config.theme.heroBg, color: config.theme.heroText, borderRadius: config.theme.radius, padding: 'clamp(22px, 4vw, 42px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 22, alignItems: 'center' }}>
                <div style={{ display: 'grid', gap: 12 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.88 }}>{config.heroBadge}</span>
                  <h1 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 'clamp(1.7rem, 3.6vw, 2.6rem)', lineHeight: 1.12 }}>{config.heroTitle}</h1>
                  <p style={{ margin: 0, opacity: 0.92 }}>{config.heroSubtitle}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="re-btn" onClick={() => navigateTo('listings')} style={{ background: config.theme.accent, color: '#111827', borderRadius: 8 }}>{config.heroCta}</button>
                    <button type="button" className="re-btn" onClick={() => navigateTo('unique')} style={{ background: 'rgba(255,255,255,0.16)', color: config.theme.heroText, borderRadius: 8 }}>Open {config.uniqueFeature.navLabel}</button>
                  </div>
                </div>
                <img src={config.heroImage} alt={config.brandName} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: config.theme.radius }} />
              </section>

              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <h2 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Approved Sample Properties ({approvedProps.length})</h2>
                  <button type="button" onClick={() => navigateTo('listings')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 44 }}>All Listings →</button>
                </div>
                <div className="re-grid">{approvedProps.map(renderPropCard)}</div>
              </section>
            </div>
          )}

          {/* LISTINGS (SEARCH / FILTER / SORT / MAP & LIST VIEWS / MOBILE BOTTOM SHEET) */}
          {accessCheck.ok && page === 'listings' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Property Listings ({filteredProps.length})</h1>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="re-btn" onClick={() => setViewMode(viewMode === 'list' ? 'map' : 'list')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
                    {viewMode === 'list' ? 'Map View (Sim)' : 'List View'}
                  </button>
                  <button type="button" className="re-btn" onClick={() => setFilterSheetOpen(true)} style={{ background: config.theme.surfaceAlt, color: config.theme.text, border: `1px solid ${config.theme.border}`, borderRadius: 8 }}>
                    Filters
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                <input type="search" className="re-input" aria-label="Search location" placeholder="Location or property..." value={searchLoc} onChange={(e) => setSearchLoc(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }} />
                <select aria-label="Property Type" className="re-select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">All Types</option>
                  {config.propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <select aria-label="Buy or Rent" className="re-select" value={modeFilter} onChange={(e) => setModeFilter(e.target.value as any)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">Buy &amp; Rent</option>
                  <option value="Buy">Buy</option>
                  <option value="Rent">Rent</option>
                </select>
                <select aria-label="Sort Listings" className="re-select" value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="size-desc">Largest Size</option>
                </select>
              </div>

              {filterSheetOpen && (
                <div className="re-sheet-backdrop" onClick={() => setFilterSheetOpen(false)}>
                  <div className="re-sheet-card" style={{ background: config.theme.surface, color: config.theme.text, display: 'grid', gap: 12 }} onClick={(e) => e.stopPropagation()}>
                    <h3 style={{ margin: 0 }}>Advanced Property Filters</h3>
                    <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Min Bedrooms
                      <select className="re-select" value={minBeds} onChange={(e) => setMinBeds(Number(e.target.value))} style={{ border: `1px solid ${config.theme.border}` }}>
                        <option value={0}>Any</option><option value={2}>2+ Beds</option><option value={3}>3+ Beds</option><option value={4}>4+ Beds</option>
                      </select>
                    </label>
                    <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Min Size (sq ft)
                      <input type="number" className="re-input" value={minSize} onChange={(e) => setMinSize(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} />
                    </label>
                    <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Max Price (₹)
                      <input type="number" className="re-input" value={maxPrice} onChange={(e) => setMaxPrice(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} />
                    </label>
                    <button type="button" className="re-btn" onClick={() => setFilterSheetOpen(false)} style={{ background: config.theme.primary, color: '#FFFFFF' }}>Apply Filters</button>
                  </div>
                </div>
              )}

              {viewMode === 'map' ? (
                <div style={{ display: 'grid', gap: 12 }}>
                  <div style={{ padding: 10, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: 13, fontWeight: 700 }}>
                    Simulated Interactive Map (No external map API key required — click any pin to open property details).
                  </div>
                  <div style={{ position: 'relative', height: 320, borderRadius: config.theme.radius, background: config.theme.surfaceAlt, border: `1px solid ${config.theme.border}` }}>
                    {filteredProps.map((p) => (
                      <button key={p.id} type="button" onClick={() => navigateTo('detail', p.id)} style={{ position: 'absolute', left: `${p.mapCoords.x}%`, top: `${p.mapCoords.y}%`, transform: 'translate(-50%, -50%)', padding: '6px 10px', borderRadius: 99, background: config.theme.primary, color: '#FFFFFF', border: '2px solid #fff', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                        {p.location.split(',')[0]} · ₹{(p.price / 100000).toFixed(1)}L
                      </button>
                    ))}
                  </div>
                </div>
              ) : filteredProps.length === 0 ? (
                <div style={{ padding: 28, textAlign: 'center', background: config.theme.surface, borderRadius: config.theme.radius }}>
                  No properties match these filters. <button type="button" className="re-btn" onClick={() => { setSearchLoc(''); setTypeFilter('All'); setModeFilter('All'); setMinBeds(0); setMinSize(0); }}>Reset</button>
                </div>
              ) : (
                <div className="re-grid">{filteredProps.map(renderPropCard)}</div>
              )}
            </div>
          )}

          {/* PROPERTY DETAIL + GALLERY + AMENITIES + AGENT PROFILE + ENQUIRY */}
          {accessCheck.ok && page === 'detail' && (
            <div style={{ display: 'grid', gap: 20 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 22, background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                <div style={{ display: 'grid', gap: 10 }}>
                  <img src={activeProp.gallery[galleryIdx] || activeProp.image} alt={activeProp.title} style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: config.theme.radius }} />
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {activeProp.gallery.map((src, i) => (
                      <button key={i} type="button" aria-label={`Gallery ${i + 1}`} onClick={() => setGalleryIdx(i)} style={{ padding: 0, width: 70, height: 52, borderRadius: 8, overflow: 'hidden', border: galleryIdx === i ? `2px solid ${config.theme.primary}` : `1px solid ${config.theme.border}`, cursor: 'pointer' }}>
                        <img src={src} alt={`View ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: config.theme.primary }}>{activeProp.location} · {activeProp.listingMode} · {activeProp.status}</div>
                  <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>{activeProp.title}</h1>
                  <div style={{ fontSize: 24, fontWeight: 800 }}>₹{activeProp.price.toLocaleString('en-IN')}{activeProp.listingMode === 'Rent' ? '/mo' : ''} <span style={{ fontSize: 12, fontWeight: 500 }}>(Sample Price)</span></div>
                  <p style={{ margin: 0, color: config.theme.muted }}>{activeProp.description}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {activeProp.amenities.map((am) => <span key={am} style={{ padding: '4px 10px', borderRadius: 99, background: config.theme.surfaceAlt, fontSize: 13, fontWeight: 600 }}>{am}</span>)}
                  </div>
                  <div style={{ padding: 12, borderRadius: 10, background: config.theme.surfaceAlt }}>
                    <strong>Listing Agent (Sample):</strong> {activeProp.agentName} · {activeProp.agentPhone}
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="re-btn" onClick={() => navigateTo('visit', activeProp.id)} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Site Visit</button>
                    <button type="button" className="re-btn" onClick={() => toggleSave(activeProp.id)} style={{ border: `1px solid ${config.theme.border}`, borderRadius: 8 }}>{savedIds.includes(activeProp.id) ? '♥ Saved' : '♡ Save'}</button>
                  </div>
                </div>
              </div>

              {/* Enquiry Form */}
              <div style={{ background: config.theme.surface, padding: 20, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 10 }}>
                <h2 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Send Property Enquiry</h2>
                {enqErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{enqErr}</div>}
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!shared) return;
                    if (enqName.trim().length < 2) return setEnqErr('Enter your name.');
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enqEmail.trim())) return setEnqErr('Enter a valid email.');
                    if (enqMsg.trim().length < 5) return setEnqErr('Enter an enquiry message.');
                    setEnqErr(null);
                    updateShared({
                      ...shared,
                      enquiries: [
                        { id: `ENQ-${Math.floor(100 + Math.random() * 899)}`, propertyId: activeProp.id, propertyTitle: activeProp.title, customerEmail: enqEmail.trim().toLowerCase(), customerName: enqName.trim(), message: enqMsg.trim(), status: 'New', createdAt: new Date().toISOString().slice(0, 10) },
                        ...shared.enquiries,
                      ],
                    });
                    setEnqMsg('');
                    showToast('Enquiry sent to Agent Leads Desk.');
                  }}
                  style={{ display: 'grid', gap: 10 }}
                >
                  <input type="text" className="re-input" placeholder="Your Name *" value={enqName} onChange={(e) => setEnqName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="email" className="re-input" placeholder="Email Address *" value={enqEmail} onChange={(e) => setEnqEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="text" className="re-input" placeholder="Your Question *" value={enqMsg} onChange={(e) => setEnqMsg(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <button type="submit" className="re-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Send Enquiry</button>
                </form>
              </div>
            </div>
          )}

          {/* COMPARE */}
          {accessCheck.ok && page === 'compare' && (
            <div style={{ background: config.theme.surface, padding: 20, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <h1 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>Compare Properties</h1>
              <table className="re-table">
                <thead><tr><th style={{ padding: 8 }}>Property</th><th style={{ padding: 8 }}>Location</th><th style={{ padding: 8 }}>Price</th><th style={{ padding: 8 }}>Area</th><th style={{ padding: 8 }}>Beds</th></tr></thead>
                <tbody>
                  {allProps.filter((p) => compareIds.includes(p.id)).map((p) => (
                    <tr key={p.id}>
                      <td data-label="Property" style={{ padding: 8, fontWeight: 700 }}>{p.title}</td>
                      <td data-label="Location" style={{ padding: 8 }}>{p.location}</td>
                      <td data-label="Price" style={{ padding: 8 }}>₹{p.price.toLocaleString('en-IN')}</td>
                      <td data-label="Area" style={{ padding: 8 }}>{p.sizeSqFt.toLocaleString('en-IN')} sq ft</td>
                      <td data-label="Beds" style={{ padding: 8 }}>{p.bedrooms}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* SAVED */}
          {accessCheck.ok && page === 'saved' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Saved Properties ({savedIds.length})</h1>
              <div className="re-grid">{allProps.filter((p) => savedIds.includes(p.id)).map(renderPropCard)}</div>
            </div>
          )}

          {/* POST PROPERTY (SUBMITS PENDING ADMIN APPROVAL) */}
          {accessCheck.ok && page === 'post' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Post a Property (Demo Submission)</h1>
              <p style={{ margin: 0, color: config.theme.muted }}>Submitted listings enter Pending Admin Approval until approved in the Admin Panel.</p>
              {postErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{postErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (postTitle.trim().length < 4 || postLoc.trim().length < 2) return setPostErr('Enter valid property title and location.');
                  setPostErr(null);
                  const newProp: ReProperty = {
                    ...config.properties[0],
                    id: `re-post-${Date.now()}`,
                    title: postTitle.trim(),
                    location: postLoc.trim(),
                    type: postType,
                    listingMode: postMode,
                    price: Math.max(1000, Number(postPrice) || 10000000),
                    sizeSqFt: Math.max(100, Number(postSize) || 1500),
                    bedrooms: Math.max(0, Number(postBeds) || 0),
                    approved: false,
                    status: 'Available',
                    agentName: session?.name || 'Guest Lister (Demo)',
                    agentEmail: session?.email || 'agent@demo.realty',
                  };
                  updateShared({ ...shared, properties: [newProp, ...shared.properties] });
                  setPostTitle('');
                  setPostLoc('');
                  showToast('Property submitted! Admin approval required before it appears publicly.');
                }}
                style={{ display: 'grid', gap: 10 }}
              >
                <input type="text" className="re-input" placeholder="Property Title *" value={postTitle} onChange={(e) => setPostTitle(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="text" className="re-input" placeholder="City / Neighborhood *" value={postLoc} onChange={(e) => setPostLoc(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 8 }}>
                  <select className="re-select" value={postType} onChange={(e) => setPostType(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}>{config.propertyTypes.map((t) => <option key={t}>{t}</option>)}</select>
                  <select className="re-select" value={postMode} onChange={(e) => setPostMode(e.target.value as any)} style={{ border: `1px solid ${config.theme.border}` }}><option value="Buy">Buy</option><option value="Rent">Rent</option></select>
                  <input type="number" className="re-input" placeholder="Price" value={postPrice} onChange={(e) => setPostPrice(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="number" className="re-input" placeholder="Sq Ft" value={postSize} onChange={(e) => setPostSize(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="number" className="re-input" placeholder="Bedrooms" value={postBeds} onChange={(e) => setPostBeds(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                </div>
                <button type="submit" className="re-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Submit Listing for Approval</button>
              </form>
            </div>
          )}

          {/* BOOK SITE VISIT */}
          {accessCheck.ok && page === 'visit' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Book a Property Site Visit (Demo)</h1>
              {visitErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{visitErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (visitName.trim().length < 2) return setVisitErr('Enter visitor name.');
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitEmail.trim())) return setVisitErr('Enter valid email.');
                  if (!visitDate || visitDate < '2026-12-29') return setVisitErr('Select today or a future visit date.');
                  setVisitErr(null);
                  const prop = allProps.find((p) => p.id === visitPropId) || allProps[0];
                  updateShared({
                    ...shared,
                    visits: [
                      { id: `VST-${Math.floor(100 + Math.random() * 899)}`, propertyId: prop.id, propertyTitle: prop.title, customerEmail: visitEmail.trim().toLowerCase(), customerName: visitName.trim(), date: visitDate, slot: visitSlot, status: 'Scheduled' },
                      ...shared.visits,
                    ],
                  });
                  showToast(`Site visit booked for ${prop.title} on ${visitDate}!`);
                }}
                style={{ display: 'grid', gap: 10 }}
              >
                <select className="re-select" value={visitPropId} onChange={(e) => setVisitPropId(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}>
                  {approvedProps.map((p) => <option key={p.id} value={p.id}>{p.title} ({p.location})</option>)}
                </select>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
                  <input type="date" className="re-input" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <select className="re-select" value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}>
                    <option>10:00 AM</option><option>11:00 AM</option><option>03:00 PM</option><option>05:00 PM</option>
                  </select>
                </div>
                <input type="text" className="re-input" placeholder="Visitor Name *" value={visitName} onChange={(e) => setVisitName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="email" className="re-input" placeholder="Visitor Email *" value={visitEmail} onChange={(e) => setVisitEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <button type="submit" className="re-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Confirm Site Visit</button>
              </form>
            </div>
          )}

          {/* EMI CALCULATOR */}
          {accessCheck.ok && page === 'emi' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Property Loan EMI Calculator (Sample)</h1>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Loan Amount (₹)<input type="number" className="re-input" value={emiPrincipal} onChange={(e) => setEmiPrincipal(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} /></label>
                <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Interest Rate (% p.a.)<input type="number" step="0.1" className="re-input" value={emiRate} onChange={(e) => setEmiRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} /></label>
                <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Tenure (Years)<input type="number" className="re-input" value={emiYears} onChange={(e) => setEmiYears(Math.max(1, Number(e.target.value) || 1))} style={{ border: `1px solid ${config.theme.border}` }} /></label>
              </div>
              <div style={{ padding: 16, borderRadius: 10, background: config.theme.surfaceAlt }}>
                Estimated Sample Monthly EMI: <strong style={{ fontSize: 22, color: config.theme.primary }}>₹{emiMonthly.toLocaleString('en-IN', { maximumFractionDigits: 2 })}/mo</strong>
              </div>
            </div>
          )}

          {/* ABOUT & CONTACT */}
          {accessCheck.ok && page === 'about' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <h1 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>About {config.brandName}</h1>
              <p>{config.aboutStory}</p>
              <p style={{ color: config.theme.muted }}>All properties, prices, agent profiles, and maps are sample data for demonstration.</p>
            </div>
          )}

          {accessCheck.ok && page === 'contact' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <h1 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>Contact {config.brandName}</h1>
              <p>Helpline: {config.helpline}</p>
              <p>Email: {config.email}</p>
              <p>Office: {config.address}</p>
            </div>
          )}

          {/* UNIQUE FEATURE */}
          {accessCheck.ok && page === 'unique' && (
            <ReUniqueFeatures
              cfg={config}
              properties={approvedProps}
              onSelectProperty={(id) => navigateTo('detail', id)}
              onBookVisit={(p) => navigateTo('visit', p.id)}
              onToast={showToast}
            />
          )}

          {/* LOGIN & 3 PANELS */}
          {accessCheck.ok && page === 'login' && shared && (
            <ReAuthScreen
              cfg={config}
              state={shared}
              onUpdateState={updateShared}
              onLoginSuccess={(sess) => {
                setSession(sess);
                writeReSession(config.id, sess);
                navigateTo(sess.role === 'admin' ? 'admin' : sess.role === 'agent' ? 'agent' : 'user');
              }}
              onNavigate={(p) => navigateTo(p)}
            />
          )}

          {accessCheck.ok && (page === 'user' || page === 'agent' || page === 'admin') && session && shared && (
            <ReRolePanels
              cfg={config}
              session={session}
              state={shared}
              savedIds={savedIds}
              panelRole={page === 'user' ? 'customer' : page}
              onUpdateState={updateShared}
              onSignOut={() => {
                setSession(null);
                writeReSession(config.id, null);
                navigateTo('login');
                showToast('Signed out cleanly.');
              }}
              onNavigate={navigateTo}
              onToast={showToast}
            />
          )}

          {accessCheck.ok && page === 'not-found' && (
            <div style={{ padding: 36, textAlign: 'center', background: config.theme.surface, borderRadius: config.theme.radius }}>
              <div style={{ fontSize: 40, fontWeight: 900, color: config.theme.primary }}>404</div>
              <h1 style={{ fontFamily: config.theme.headingFont }}>Page Not Found</h1>
              <button type="button" className="re-btn" onClick={() => navigateTo('home')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Back to Home</button>
            </div>
          )}
        </main>

        {/* Mobile Bottom Bar */}
        <nav className="re-mobile-bottom" aria-label="Real Estate Mobile Navigation" style={{ background: config.theme.surface, color: config.theme.text }}>
          <button type="button" className="re-bottom-item" onClick={() => navigateTo('home')} style={{ color: page === 'home' ? config.theme.primary : config.theme.muted }}><span>⌂</span><span>Home</span></button>
          <button type="button" className="re-bottom-item" onClick={() => navigateTo('listings')} style={{ color: page === 'listings' ? config.theme.primary : config.theme.muted }}><span>▦</span><span>Listings</span></button>
          <button type="button" className="re-bottom-item" onClick={() => navigateTo('unique')} style={{ color: page === 'unique' ? config.theme.primary : config.theme.muted }}><span>✦</span><span>{config.uniqueFeature.navLabel}</span></button>
          <button type="button" className="re-bottom-item" onClick={() => navigateTo('saved')} style={{ color: page === 'saved' ? config.theme.primary : config.theme.muted }}><span>♥</span><span>Saved ({savedIds.length})</span></button>
          <button type="button" className="re-bottom-item" onClick={() => navigateTo(accountTarget)} style={{ color: page === 'login' || page === 'user' || page === 'agent' || page === 'admin' ? config.theme.primary : config.theme.muted }}><span>◎</span><span>Account</span></button>
        </nav>
      </div>
    </NavigationShell>
  );
};
