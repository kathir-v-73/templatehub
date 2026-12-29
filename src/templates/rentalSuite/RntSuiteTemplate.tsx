import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { RntAuthScreen, RntRolePanels } from './RntAuthAndPanels';
import { RntUniqueFeatures } from './RntUniqueFeatures';
import { RntSession, canAccessRntPanel, readRntSession, writeRntSession } from './rntAuthService';
import { createInitialRntState, loadRntSharedSync, saveRntShared } from './rntStore';
import { RntPageId, RntProperty, RntSharedState, RntTemplateConfig } from './rntTypes';
import './rntUI.css';

const VALID_RNT_PAGES = new Set<RntPageId>([
  'home', 'listings', 'detail', 'saved', 'visit', 'booking', 'agreement',
  'payments', 'maintenance', 'list-property', 'help', 'login',
  'tenant', 'owner', 'staff', 'admin', 'unique', 'not-found',
]);

function readRntHash(): RntPageId {
  if (window.location.hash === '#sec-cta') return 'visit';
  const m = window.location.hash.match(/p=([a-z0-9-]+)/i);
  if (!m) return 'home';
  const cand = m[1] as RntPageId;
  return VALID_RNT_PAGES.has(cand) ? cand : 'not-found';
}

export const RntSuiteTemplate: React.FC<{ doc: TemplateDocument; config: RntTemplateConfig }> = ({ doc, config }) => {
  const [page, setPage] = useState<RntPageId>(readRntHash);
  const [session, setSession] = useState<RntSession | null>(() => readRntSession(config.id));
  const [shared, setShared] = useState<RntSharedState | null>(() => loadRntSharedSync(config));
  const [selectedPropId, setSelectedPropId] = useState<string>(config.properties[0].id);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const savedKey = `th_rnt_saved_${config.id}`;
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try { const r = localStorage.getItem(savedKey); return r ? JSON.parse(r) : [config.properties[0].id]; } catch { return []; }
  });

  // Search & Filters (preserved on Back)
  const [locQuery, setLocQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [furnFilter, setFurnFilter] = useState('All');
  const [availFilter, setAvailFilter] = useState('All');
  const [maxRent, setMaxRent] = useState(500000);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  // Forms
  const [visitDate, setVisitDate] = useState('2027-01-16');
  const [visitSlot, setVisitSlot] = useState('11:00 AM');
  const [visitName, setVisitName] = useState('');
  const [visitEmail, setVisitEmail] = useState('');
  const [visitErr, setVisitErr] = useState<string | null>(null);

  const [appName, setAppName] = useState('');
  const [appEmail, setAppEmail] = useState('');
  const [appMoveIn, setAppMoveIn] = useState('2027-02-01');
  const [appErr, setAppErr] = useState<string | null>(null);

  const [maintIssue, setMaintIssue] = useState('');
  const [maintErr, setMaintErr] = useState<string | null>(null);

  const [listTitle, setListTitle] = useState('');
  const [listLoc, setListLoc] = useState('');
  const [listRent, setListRent] = useState('32000');
  const [listDep, setListDep] = useState('90000');
  const [listErr, setListErr] = useState<string | null>(null);

  const [agreeSigned, setAgreeSigned] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const scrollRef = useRef<Record<string, number>>({});
  const isPopRef = useRef(false);

  useEffect(() => {
    ensureGoogleFontsLoaded([config.theme.headingFont, config.theme.bodyFont]);
  }, [config.theme.headingFont, config.theme.bodyFont]);

  useEffect(() => {
    if (!shared) {
      createInitialRntState(config).then((init) => {
        setShared(init);
        saveRntShared(config.id, init);
      });
    }
  }, [config, shared]);

  useEffect(() => {
    const onHash = () => {
      isPopRef.current = true;
      setSession(readRntSession(config.id));
      const next = readRntHash();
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

  const navigateTo = (next: RntPageId, propId?: string) => {
    scrollRef.current[page] = window.scrollY;
    if (propId) {
      setSelectedPropId(propId);
      setGalleryIdx(0);
    }
    setPage(next);
    if (window.location.hash !== `#p=${next}`) {
      window.location.hash = `p=${next}`;
    }
    if (!isPopRef.current) window.scrollTo(0, 0);
  };

  const updateShared = (next: RntSharedState) => {
    setShared(next);
    saveRntShared(config.id, next);
  };

  const toggleSave = (id: string) => {
    const next = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
    setSavedIds(next);
    try { localStorage.setItem(savedKey, JSON.stringify(next)); } catch {}
    showToast(savedIds.includes(id) ? 'Removed from Saved.' : 'Saved to Wishlist.');
  };

  const allProps = shared?.properties || config.properties;
  const approvedProps = useMemo(() => allProps.filter((p) => p.approved), [allProps]);
  const activeProp = allProps.find((p) => p.id === selectedPropId) || approvedProps[0] || allProps[0];

  const filteredProps = useMemo(() => {
    const q = locQuery.trim().toLowerCase();
    return approvedProps.filter((p) => {
      if (q && !p.location.toLowerCase().includes(q) && !p.title.toLowerCase().includes(q)) return false;
      if (typeFilter !== 'All' && p.type !== typeFilter) return false;
      if (furnFilter !== 'All' && p.furnishing !== furnFilter) return false;
      if (availFilter !== 'All' && p.availability !== availFilter) return false;
      if (p.monthlyRent > maxRent) return false;
      return true;
    });
  }, [approvedProps, locQuery, typeFilter, furnFilter, availFilter, maxRent]);

  const accountTarget: RntPageId = session ? session.role : 'login';
  const accessCheck = canAccessRntPanel(session, page);

  const navItems = [
    { id: 'home', label: 'Home', href: '#p=home', icon: 'home' },
    { id: 'listings', label: 'Listings', href: '#p=listings', icon: 'building' },
    { id: 'unique', label: config.uniqueFeature.navLabel, href: '#p=unique', icon: 'sparkles' },
    { id: 'booking', label: 'Apply', href: '#p=booking', icon: 'file' },
    { id: 'list-property', label: 'List Space', href: '#p=list-property', icon: 'plus' },
    { id: accountTarget, label: session ? session.role.toUpperCase() : 'Sign In', href: `#p=${accountTarget}`, icon: 'user' },
  ];

  const monthlyAllIn = activeProp.monthlyRent + activeProp.maintenanceFee + activeProp.utilityEstimate;
  const moveInAllIn = monthlyAllIn + activeProp.deposit;

  const renderCard = (p: RntProperty) => {
    const mTotal = p.monthlyRent + p.maintenanceFee + p.utilityEstimate;
    return (
      <article key={p.id} style={{ background: config.theme.surface, border: `1px solid ${config.theme.border}`, borderRadius: config.theme.radius, padding: 14, display: 'grid', gap: 10 }}>
        <div style={{ position: 'relative' }}>
          <img src={p.image} alt={p.title} loading="lazy" style={{ width: '100%', height: 185, objectFit: 'cover', borderRadius: Math.max(6, config.theme.radius - 2) }} />
          <span style={{ position: 'absolute', top: 8, left: 8, padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 800, background: config.theme.primary, color: '#FFFFFF' }}>{p.furnishing}</span>
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: config.theme.primary }}>{p.location} · {p.availability}</div>
        <h3 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 17 }}>{p.title}</h3>
        <div style={{ fontSize: 13, color: config.theme.muted }}>
          Rent ₹{p.monthlyRent.toLocaleString('en-IN')} + Maint/Util ₹{(p.maintenanceFee + p.utilityEstimate).toLocaleString('en-IN')} = <strong>₹{mTotal.toLocaleString('en-IN')}/mo</strong>
        </div>
        <div style={{ fontSize: 12, color: config.theme.muted }}>Security Deposit: ₹{p.deposit.toLocaleString('en-IN')} (Sample)</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="rnt-btn" onClick={() => navigateTo('detail', p.id)} style={{ flex: 1, background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Details</button>
          <button type="button" aria-label={`Save ${p.title}`} className="rnt-btn" onClick={() => toggleSave(p.id)} style={{ border: `1px solid ${config.theme.border}`, borderRadius: 8, padding: '8px 12px', background: config.theme.surface, color: savedIds.includes(p.id) ? config.theme.accent : config.theme.muted }}>
            {savedIds.includes(p.id) ? '♥' : '♡'}
          </button>
        </div>
      </article>
    );
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={config.brandName}
      logoIcon="home"
      navItems={navItems}
      activeNavId={page}
      onNavigate={(id: string) => {
        if (id === 'cta' || id === 'sec-cta' || id === 'interactive') return navigateTo('visit');
        navigateTo(id as RntPageId);
      }}
      ctaLabel="Book Visit"
    >
      <div className="rnt-root" style={{ background: config.theme.bg, color: config.theme.text, fontFamily: config.theme.bodyFont }}>
        <div style={{ background: config.theme.surfaceAlt, borderBottom: `1px solid ${config.theme.border}`, padding: '8px 16px', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span>Sample Rentals, Simulated Agreements &amp; Payments (No real IDs collected)</span>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {([['saved', `Saved (${savedIds.length})`], ['agreement', 'Agreement'], ['payments', 'Rent Pay'], ['maintenance', 'Maintenance'], ['help', 'Help']] as const).map(([id, lbl]) => (
              <button key={id} type="button" onClick={() => navigateTo(id)} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>{lbl}</button>
            ))}
          </div>
        </div>

        <main className="rnt-container">
          {toast && <div role="status" style={{ position: 'fixed', bottom: 72, right: 16, zIndex: 70, padding: '10px 16px', borderRadius: 10, background: '#0F172A', color: '#FFFFFF', fontSize: 14, fontWeight: 700 }}>{toast}</div>}

          {!accessCheck.ok && (
            <div role="alert" style={{ padding: 24, borderRadius: config.theme.radius, background: '#FEE2E2', color: '#991B1B', border: '1px solid #FCA5A5', display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Access Restricted (403)</h1>
              <p style={{ margin: 0, fontWeight: 600 }}>{accessCheck.reason}</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="rnt-btn" onClick={() => navigateTo('login')} style={{ background: '#991B1B', color: '#FFFFFF', borderRadius: 8 }}>Sign In</button>
                <button type="button" className="rnt-btn" onClick={() => navigateTo('home')} style={{ background: '#FFFFFF', color: '#991B1B', borderRadius: 8 }}>Home</button>
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'home' && (
            <div style={{ display: 'grid', gap: 26 }}>
              <section style={{ background: config.theme.heroBg, color: config.theme.heroText, borderRadius: config.theme.radius, padding: 'clamp(22px, 4vw, 42px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 22, alignItems: 'center' }}>
                <div style={{ display: 'grid', gap: 12 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.88 }}>{config.heroBadge}</span>
                  <h1 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 'clamp(1.7rem, 3.6vw, 2.6rem)', lineHeight: 1.12 }}>{config.heroTitle}</h1>
                  <p style={{ margin: 0, opacity: 0.92 }}>{config.heroSubtitle}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="rnt-btn" onClick={() => navigateTo('listings')} style={{ background: config.theme.accent, color: '#111827', borderRadius: 8 }}>{config.heroCta}</button>
                    <button type="button" className="rnt-btn" onClick={() => navigateTo('unique')} style={{ background: 'rgba(255,255,255,0.16)', color: config.theme.heroText, borderRadius: 8 }}>Open {config.uniqueFeature.navLabel}</button>
                  </div>
                </div>
                <img src={config.heroImage} alt={config.brandName} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: config.theme.radius }} />
              </section>

              <section>
                <h2 style={{ margin: '0 0 14px', fontFamily: config.theme.headingFont }}>Verified Sample Rentals ({approvedProps.length})</h2>
                <div className="rnt-grid">{approvedProps.map(renderCard)}</div>
              </section>
            </div>
          )}

          {accessCheck.ok && page === 'listings' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Rental Listings ({filteredProps.length})</h1>
                <button type="button" className="rnt-btn" onClick={() => setFilterSheetOpen(true)} style={{ background: config.theme.surfaceAlt, color: config.theme.text, border: `1px solid ${config.theme.border}`, borderRadius: 8 }}>Filters Sheet</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                <input type="search" className="rnt-input" aria-label="Search location" placeholder="City or neighborhood..." value={locQuery} onChange={(e) => setLocQuery(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }} />
                <select aria-label="Rental Type" className="rnt-select" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">All Types</option>{config.rentalTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
                <select aria-label="Furnishing" className="rnt-select" value={furnFilter} onChange={(e) => setFurnFilter(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">Any Furnishing</option><option>Furnished</option><option>Semi-Furnished</option><option>Unfurnished</option>
                </select>
                <select aria-label="Availability" className="rnt-select" value={availFilter} onChange={(e) => setAvailFilter(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">Any Availability</option><option>Immediate</option><option>Next Month</option>
                </select>
              </div>

              {filterSheetOpen && (
                <div className="rnt-sheet-backdrop" onClick={() => setFilterSheetOpen(false)}>
                  <div className="rnt-sheet-card" style={{ background: config.theme.surface, color: config.theme.text, display: 'grid', gap: 12 }} onClick={(e) => e.stopPropagation()}>
                    <h3 style={{ margin: 0 }}>Rental Filters</h3>
                    <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Max Monthly Rent (₹)
                      <input type="number" className="rnt-input" value={maxRent} onChange={(e) => setMaxRent(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} />
                    </label>
                    <button type="button" className="rnt-btn" onClick={() => setFilterSheetOpen(false)} style={{ background: config.theme.primary, color: '#FFFFFF' }}>Apply Filters</button>
                  </div>
                </div>
              )}

              <div className="rnt-grid">{filteredProps.map(renderCard)}</div>
            </div>
          )}

          {accessCheck.ok && page === 'detail' && (
            <div style={{ display: 'grid', gap: 18, background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20 }}>
                <div style={{ display: 'grid', gap: 10 }}>
                  <img src={activeProp.gallery[galleryIdx] || activeProp.image} alt={activeProp.title} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: config.theme.radius }} />
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {activeProp.gallery.map((src, i) => (
                      <button key={i} type="button" onClick={() => setGalleryIdx(i)} style={{ padding: 0, width: 68, height: 50, borderRadius: 8, overflow: 'hidden', border: galleryIdx === i ? `2px solid ${config.theme.primary}` : `1px solid ${config.theme.border}`, cursor: 'pointer' }}>
                        <img src={src} alt={`Room ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: config.theme.primary }}>{activeProp.location} · {activeProp.furnishing} · {activeProp.availability}</div>
                  <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>{activeProp.title}</h1>
                  <div style={{ padding: 12, borderRadius: 10, background: config.theme.surfaceAlt, display: 'grid', gap: 4 }}>
                    <div>Monthly Rent: ₹{activeProp.monthlyRent.toLocaleString('en-IN')}</div>
                    <div>Maintenance: ₹{activeProp.maintenanceFee.toLocaleString('en-IN')} · Est. Utilities: ₹{activeProp.utilityEstimate.toLocaleString('en-IN')}</div>
                    <div><strong>Total Monthly Outgo: ₹{monthlyAllIn.toLocaleString('en-IN')}/mo</strong></div>
                    <div>Security Deposit: ₹{activeProp.deposit.toLocaleString('en-IN')} · <strong>Move-In Total: ₹{moveInAllIn.toLocaleString('en-IN')}</strong></div>
                  </div>
                  <div><strong>Amenities:</strong> {activeProp.amenities.join(' · ')}</div>
                  <div><strong>House Rules:</strong> {activeProp.rules.join(' · ')}</div>
                  <div style={{ fontSize: 13, color: config.theme.muted }}><strong>Cancellation Policy:</strong> {activeProp.cancellationPolicy}</div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="rnt-btn" onClick={() => navigateTo('booking', activeProp.id)} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Apply / Book</button>
                    <button type="button" className="rnt-btn" onClick={() => navigateTo('visit', activeProp.id)} style={{ background: config.theme.surfaceAlt, color: config.theme.text, borderRadius: 8 }}>Book Visit</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'saved' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Saved Rentals ({savedIds.length})</h1>
              <div className="rnt-grid">{allProps.filter((p) => savedIds.includes(p.id)).map(renderCard)}</div>
            </div>
          )}

          {accessCheck.ok && page === 'visit' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Book Property Visit (Demo)</h1>
              {visitErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{visitErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (visitName.trim().length < 2) return setVisitErr('Enter visitor name.');
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitEmail.trim())) return setVisitErr('Enter valid email.');
                  if (!visitDate || visitDate < '2026-12-29') return setVisitErr('Visit date cannot be in the past.');
                  setVisitErr(null);
                  updateShared({
                    ...shared,
                    visits: [{ id: `RV-${Math.floor(100 + Math.random() * 899)}`, propertyId: activeProp.id, propertyTitle: activeProp.title, visitorEmail: visitEmail.trim().toLowerCase(), visitorName: visitName.trim(), date: visitDate, slot: visitSlot, status: 'Scheduled' }, ...shared.visits],
                  });
                  showToast(`Visit scheduled for ${activeProp.title} on ${visitDate}!`);
                }}
                style={{ display: 'grid', gap: 10 }}
              >
                <select className="rnt-select" value={selectedPropId} onChange={(e) => setSelectedPropId(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}>
                  {approvedProps.map((p) => <option key={p.id} value={p.id}>{p.title} ({p.location})</option>)}
                </select>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
                  <input type="date" className="rnt-input" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <select className="rnt-select" value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}><option>10:00 AM</option><option>11:00 AM</option><option>04:00 PM</option></select>
                </div>
                <input type="text" className="rnt-input" placeholder="Visitor Name *" value={visitName} onChange={(e) => setVisitName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="email" className="rnt-input" placeholder="Visitor Email *" value={visitEmail} onChange={(e) => setVisitEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <button type="submit" className="rnt-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Schedule Visit</button>
              </form>
            </div>
          )}

          {accessCheck.ok && page === 'booking' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Rental Application &amp; Booking (Demo)</h1>
              <div style={{ padding: 12, borderRadius: 8, background: config.theme.surfaceAlt }}>
                <strong>{activeProp.title}</strong> · Monthly Total: <strong>₹{monthlyAllIn.toLocaleString('en-IN')}/mo</strong> · Deposit: ₹{activeProp.deposit.toLocaleString('en-IN')} · <strong>Move-In Total: ₹{moveInAllIn.toLocaleString('en-IN')}</strong>
              </div>
              {appErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{appErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (appName.trim().length < 2) return setAppErr('Enter applicant name.');
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(appEmail.trim())) return setAppErr('Enter valid email.');
                  if (!appMoveIn || appMoveIn < '2026-12-29') return setAppErr('Move-in date cannot be in the past.');
                  setAppErr(null);
                  const appId = `APP-${Math.floor(100 + Math.random() * 899)}`;
                  updateShared({
                    ...shared,
                    applications: [{ id: appId, propertyId: activeProp.id, propertyTitle: activeProp.title, tenantEmail: appEmail.trim().toLowerCase(), tenantName: appName.trim(), moveInDate: appMoveIn, monthlyTotal: monthlyAllIn, initialMoveInTotal: moveInAllIn, status: 'Pending Owner', createdAt: new Date().toISOString().slice(0, 10) }, ...shared.applications],
                  });
                  showToast(`Application ${appId} submitted (Pending Owner Approval).`);
                }}
                style={{ display: 'grid', gap: 10 }}
              >
                <input type="text" className="rnt-input" placeholder="Applicant Name (No Aadhaar/PAN needed) *" value={appName} onChange={(e) => setAppName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="email" className="rnt-input" placeholder="Applicant Email *" value={appEmail} onChange={(e) => setAppEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Preferred Move-In Date<input type="date" className="rnt-input" value={appMoveIn} onChange={(e) => setAppMoveIn(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} /></label>
                <button type="submit" className="rnt-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Submit Application (Demo)</button>
              </form>
            </div>
          )}

          {accessCheck.ok && page === 'agreement' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Sample Digital Rental Agreement (Demo)</h1>
              <div style={{ padding: 10, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontWeight: 700, fontSize: 13 }}>
                Notice: This sample agreement is for UI demonstration only and is NOT legal advice. Collects no real identity documents.
              </div>
              <p>Property: <strong>{activeProp.title}</strong> · Monthly All-In: ₹{monthlyAllIn.toLocaleString('en-IN')} · Security Deposit: ₹{activeProp.deposit.toLocaleString('en-IN')}</p>
              <button type="button" className="rnt-btn" onClick={() => { setAgreeSigned(true); showToast('Simulated e-signature recorded!'); }} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
                {agreeSigned ? '✓ Sample Agreement Signed (Demo)' : 'Simulate Tenant E-Signature'}
              </button>
            </div>
          )}

          {accessCheck.ok && page === 'payments' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Rent Payments &amp; Receipts (Simulated)</h1>
              {(shared?.rentDues || []).map((d) => (
                <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${config.theme.border}`, flexWrap: 'wrap', gap: 8 }}>
                  <div><strong>{d.monthLabel}</strong> · ₹{d.amount.toLocaleString('en-IN')} · <strong>{d.status}</strong> {d.receiptId && `(${d.receiptId})`}</div>
                  {d.status === 'Due' && (
                    <button
                      type="button"
                      className="rnt-btn"
                      onClick={() => {
                        if (!shared) return;
                        const rId = `RCP-${Math.floor(100 + Math.random() * 899)}`;
                        updateShared({ ...shared, rentDues: shared.rentDues.map((x) => (x.id === d.id ? { ...x, status: 'Paid (Demo)', receiptId: rId } : x)) });
                        showToast(`Simulated payment succeeded (${rId}).`);
                      }}
                      style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
                    >
                      Simulate Pay Now
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {accessCheck.ok && page === 'maintenance' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Maintenance Requests</h1>
              {maintErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{maintErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (maintIssue.trim().length < 5) return setMaintErr('Describe the maintenance issue (min 5 chars).');
                  setMaintErr(null);
                  updateShared({
                    ...shared,
                    maintenance: [{ id: `MNT-${Math.floor(100 + Math.random() * 899)}`, tenantEmail: session?.email || 'tenant@demo.rent', propertyTitle: activeProp.title, issue: maintIssue.trim(), status: 'Open', createdAt: new Date().toISOString().slice(0, 10) }, ...shared.maintenance],
                  });
                  setMaintIssue('');
                  showToast('Maintenance ticket sent to Staff Queue.');
                }}
                style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
              >
                <input type="text" className="rnt-input" placeholder="Describe plumbing, electrical, or AC issue..." value={maintIssue} onChange={(e) => setMaintIssue(e.target.value)} style={{ flex: 1, minWidth: 220, border: `1px solid ${config.theme.border}` }} />
                <button type="submit" className="rnt-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Submit Ticket</button>
              </form>
            </div>
          )}

          {accessCheck.ok && page === 'list-property' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>List Your Property (Pending Admin Approval)</h1>
              {listErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{listErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (listTitle.trim().length < 4 || listLoc.trim().length < 2) return setListErr('Enter title and location.');
                  setListErr(null);
                  const newP: RntProperty = {
                    ...config.properties[0],
                    id: `rn-own-${Date.now()}`,
                    title: listTitle.trim(),
                    location: listLoc.trim(),
                    monthlyRent: Math.max(1000, Number(listRent) || 25000),
                    deposit: Math.max(0, Number(listDep) || 50000),
                    approved: false,
                    ownerEmail: session?.email || 'owner@demo.rent',
                    ownerName: session?.name || 'Demo Owner',
                  };
                  updateShared({ ...shared, properties: [newP, ...shared.properties] });
                  setListTitle('');
                  setListLoc('');
                  showToast('Listing submitted (Pending Admin Approval).');
                }}
                style={{ display: 'grid', gap: 10 }}
              >
                <input type="text" className="rnt-input" placeholder="Rental Title *" value={listTitle} onChange={(e) => setListTitle(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="text" className="rnt-input" placeholder="City / Neighborhood *" value={listLoc} onChange={(e) => setListLoc(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <input type="number" className="rnt-input" placeholder="Monthly Rent (₹)" value={listRent} onChange={(e) => setListRent(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="number" className="rnt-input" placeholder="Security Deposit (₹)" value={listDep} onChange={(e) => setListDep(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                </div>
                <button type="submit" className="rnt-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Submit Rental Listing</button>
              </form>
            </div>
          )}

          {accessCheck.ok && page === 'help' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <h1 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>Help &amp; Rental FAQs</h1>
              <p>Helpline: {config.helpline} · Email: {config.email}</p>
              {config.faqs.map((f, i) => <div key={i}><strong>{f.q}</strong><p style={{ color: config.theme.muted }}>{f.a}</p></div>)}
            </div>
          )}

          {accessCheck.ok && page === 'unique' && (
            <RntUniqueFeatures cfg={config} properties={approvedProps} shared={shared} onUpdateShared={updateShared} onToast={showToast} />
          )}

          {accessCheck.ok && page === 'login' && shared && (
            <RntAuthScreen
              cfg={config}
              state={shared}
              onUpdateState={updateShared}
              onLoginSuccess={(sess) => {
                setSession(sess);
                writeRntSession(config.id, sess);
                navigateTo(sess.role);
              }}
              onNavigate={(p) => navigateTo(p)}
            />
          )}

          {accessCheck.ok && (page === 'tenant' || page === 'owner' || page === 'staff' || page === 'admin') && session && shared && (
            <RntRolePanels
              cfg={config}
              session={session}
              state={shared}
              panelRole={page}
              onUpdateState={updateShared}
              onSignOut={() => {
                setSession(null);
                writeRntSession(config.id, null);
                navigateTo('login');
                showToast('Signed out cleanly.');
              }}
              onNavigate={(p) => navigateTo(p)}
              onToast={showToast}
            />
          )}

          {accessCheck.ok && page === 'not-found' && (
            <div style={{ padding: 36, textAlign: 'center', background: config.theme.surface, borderRadius: config.theme.radius }}>
              <div style={{ fontSize: 40, fontWeight: 900, color: config.theme.primary }}>404</div>
              <h1 style={{ fontFamily: config.theme.headingFont }}>Page Not Found</h1>
              <button type="button" className="rnt-btn" onClick={() => navigateTo('home')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Back to Home</button>
            </div>
          )}
        </main>

        <nav className="rnt-mobile-bottom" aria-label="Rental Mobile Navigation" style={{ background: config.theme.surface, color: config.theme.text }}>
          <button type="button" className="rnt-bottom-item" onClick={() => navigateTo('home')} style={{ color: page === 'home' ? config.theme.primary : config.theme.muted }}><span>⌂</span><span>Home</span></button>
          <button type="button" className="rnt-bottom-item" onClick={() => navigateTo('listings')} style={{ color: page === 'listings' ? config.theme.primary : config.theme.muted }}><span>▦</span><span>Listings</span></button>
          <button type="button" className="rnt-bottom-item" onClick={() => navigateTo('unique')} style={{ color: page === 'unique' ? config.theme.primary : config.theme.muted }}><span>✦</span><span>{config.uniqueFeature.navLabel}</span></button>
          <button type="button" className="rnt-bottom-item" onClick={() => navigateTo('saved')} style={{ color: page === 'saved' ? config.theme.primary : config.theme.muted }}><span>♥</span><span>Saved ({savedIds.length})</span></button>
          <button type="button" className="rnt-bottom-item" onClick={() => navigateTo(accountTarget)} style={{ color: page === 'login' || page === 'tenant' || page === 'owner' || page === 'staff' || page === 'admin' ? config.theme.primary : config.theme.muted }}><span>◎</span><span>Account</span></button>
        </nav>
      </div>
    </NavigationShell>
  );
};
