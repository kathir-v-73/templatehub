import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2, Bookmark, CheckCircle2, Compass, GitCompare,
  Home, LogIn, MapPin, Search, SlidersHorizontal,
  ShieldAlert, X,
} from 'lucide-react';
import { NavItem, TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { CommAuthScreen, CommRolePanels } from './CommAuthAndPanels';
import { CommUniqueFeatures } from './CommUniqueFeatures';
import { CommSession, canAccessCommPanel, readCommSession, writeCommSession } from './commAuthService';
import { createInitialCommState, loadCommSharedSync, saveCommShared } from './commStore';
import { CommPageId, CommSharedState, CommSpace, CommTemplateConfig } from './commTypes';
import './commUI.css';

const VALID_PAGES: CommPageId[] = [
  'home', 'spaces', 'detail', 'compare', 'saved', 'visit', 'booking',
  'calculator', 'list-space', 'contact', 'login', 'tenant', 'owner',
  'agent', 'admin', 'unique', 'not-found',
];

export const CommSuiteTemplate: React.FC<{ doc: TemplateDocument; cfg: CommTemplateConfig }> = ({ doc, cfg }) => {
  const hashPrefix = `comm5-${cfg.id}-`;

  const readHash = (): { p: CommPageId; sid?: string } => {
    try {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (h.startsWith(hashPrefix)) {
        const rest = h.slice(hashPrefix.length);
        const [rawPage, sid] = rest.split(':');
        if (rawPage === 'cta' || rawPage === 'sec-cta' || rawPage === 'interactive') return { p: 'unique' };
        if (VALID_PAGES.includes(rawPage as CommPageId)) return { p: rawPage as CommPageId, sid };
        return { p: 'not-found' };
      }
    } catch {}
    return { p: 'home' };
  };

  const initialRoute = useMemo(readHash, [cfg.id]);
  const [page, setPage] = useState<CommPageId>(initialRoute.p);
  const [selectedId, setSelectedId] = useState<string>(initialRoute.sid || cfg.spaces[0].id);

  const [shared, setShared] = useState<CommSharedState | null>(() => loadCommSharedSync(cfg));
  const [session, setSession] = useState<CommSession | null>(() => readCommSession(cfg.id));

  // Filter & view state
  const filterStoreKey = `th_comm_filters_${cfg.id}`;
  const loadSavedFilters = () => {
    try {
      const raw = sessionStorage.getItem(filterStoreKey);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  };
  const initF = loadSavedFilters();
  const [q, setQ] = useState<string>(initF?.q ?? '');
  const [dealFilter, setDealFilter] = useState<'All' | 'Rent' | 'Sale'>(initF?.dealFilter ?? 'All');
  const [availFilter, setAvailFilter] = useState<'All' | 'Immediate' | 'Next Month'>(initF?.availFilter ?? 'All');
  const [minArea, setMinArea] = useState<string>(initF?.minArea ?? '');
  const [maxPrice, setMaxPrice] = useState<string>(initF?.maxPrice ?? '');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [sheetOpen, setSheetOpen] = useState(false);

  // Saved & Compare
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(`th_comm_saved_${cfg.id}`) || '[]'); } catch { return []; }
  });
  const [compareIds, setCompareIds] = useState<string[]>(() => cfg.spaces.slice(0, 2).map((s) => s.id));

  // Forms feedback
  const [visitSpaceId, setVisitSpaceId] = useState(cfg.spaces[0].id);
  const [visitDate, setVisitDate] = useState('2027-01-18');
  const [visitSlot, setVisitSlot] = useState('11:00 AM');
  const [visitName, setVisitName] = useState('');
  const [visitEmail, setVisitEmail] = useState('');
  const [visitFeedback, setVisitFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const [bkSpaceId, setBkSpaceId] = useState(cfg.spaces[0].id);
  const [bkDate, setBkDate] = useState('2027-02-01');
  const [bkName, setBkName] = useState('');
  const [bkEmail, setBkEmail] = useState('');
  const [bkFeedback, setBkFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const [lsTitle, setLsTitle] = useState('');
  const [lsLocation, setLsLocation] = useState('');
  const [lsArea, setLsArea] = useState('3500');
  const [lsRent, setLsRent] = useState('320000');
  const [lsDeposit, setLsDeposit] = useState('1920000');
  const [lsCam, setLsCam] = useState('35000');
  const [lsFeedback, setLsFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const [calcMonths, setCalcMonths] = useState('36');
  const [calcEsc, setCalcEsc] = useState('5');
  const [contactMsg, setContactMsg] = useState('');
  const [contactDone, setContactDone] = useState(false);

  const scrollPositions = useRef<Record<string, number>>({});
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    if (!shared) {
      createInitialCommState(cfg).then((init) => {
        if (active) {
          saveCommShared(cfg.id, init);
          setShared(init);
        }
      });
    }
    return () => { active = false; };
  }, [cfg, shared]);

  useEffect(() => {
    try {
      sessionStorage.setItem(filterStoreKey, JSON.stringify({ q, dealFilter, availFilter, minArea, maxPrice }));
    } catch {}
  }, [filterStoreKey, q, dealFilter, availFilter, minArea, maxPrice]);

  useEffect(() => {
    try { localStorage.setItem(`th_comm_saved_${cfg.id}`, JSON.stringify(savedIds)); } catch {}
  }, [cfg.id, savedIds]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readHash();
      setPage(next.p);
      if (next.sid) setSelectedId(next.sid);
      const savedY = scrollPositions.current[next.p] ?? 0;
      setTimeout(() => window.scrollTo({ top: savedY, behavior: 'auto' }), 10);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  });

  const navigate = (nextPage: CommPageId, sid?: string) => {
    scrollPositions.current[page] = window.scrollY;
    const target = (nextPage as string) === 'cta' || (nextPage as string) === 'sec-cta' || (nextPage as string) === 'interactive'
      ? 'unique'
      : nextPage;
    if (sid) setSelectedId(sid);
    setPage(target);
    try {
      window.location.hash = `#${hashPrefix}${target}${sid ? `:${sid}` : ''}`;
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateShared = (next: CommSharedState) => {
    saveCommShared(cfg.id, next);
    setShared(next);
  };

  const todayIso = new Date().toISOString().slice(0, 10);
  const allSpaces = shared?.spaces ?? cfg.spaces;
  const approvedSpaces = allSpaces.filter((s) => s.approved);
  const activeSpace = allSpaces.find((s) => s.id === selectedId) ?? approvedSpaces[0] ?? cfg.spaces[0];

  const filteredSpaces = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const minA = Number(minArea) || 0;
    const maxP = Number(maxPrice) || Infinity;
    return approvedSpaces.filter((s) => {
      if (dealFilter !== 'All' && s.dealMode !== dealFilter) return false;
      if (availFilter !== 'All' && s.availability !== availFilter) return false;
      if (s.areaSqFt < minA) return false;
      if (s.price > maxP) return false;
      if (needle && !`${s.title} ${s.location} ${s.spaceType}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [approvedSpaces, q, dealFilter, availFilter, minArea, maxPrice]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return [...prev.slice(-2), id];
    });
  };

  const submitVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shared) return;
    if (!visitDate || visitDate < todayIso) {
      setVisitFeedback({ ok: false, text: 'Past dates are not allowed. Select today or a future date.' });
      return;
    }
    if (visitName.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitEmail.trim())) {
      setVisitFeedback({ ok: false, text: 'Enter valid visitor name and work email.' });
      return;
    }
    const sp = allSpaces.find((s) => s.id === visitSpaceId) ?? activeSpace;
    updateShared({
      ...shared,
      visits: [
        ...shared.visits,
        {
          id: `CV-${Date.now().toString().slice(-4)}`,
          spaceId: sp.id,
          spaceTitle: sp.title,
          visitorEmail: visitEmail.trim().toLowerCase(),
          visitorName: visitName.trim(),
          date: visitDate,
          slot: visitSlot,
          status: 'Scheduled',
        },
      ],
    });
    setVisitFeedback({ ok: true, text: `Site visit scheduled (Demo) for ${sp.title} on ${visitDate} at ${visitSlot}.` });
  };

  const submitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shared) return;
    if (!bkDate || bkDate < todayIso) {
      setBkFeedback({ ok: false, text: 'Past move-in dates are not allowed.' });
      return;
    }
    if (bkName.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bkEmail.trim())) {
      setBkFeedback({ ok: false, text: 'Enter valid company/contact name and email.' });
      return;
    }
    const sp = allSpaces.find((s) => s.id === bkSpaceId) ?? activeSpace;
    const est = sp.price + sp.maintenance;
    const id = `CBK-${Date.now().toString().slice(-4)}`;
    updateShared({
      ...shared,
      bookings: [
        ...shared.bookings,
        {
          id,
          spaceId: sp.id,
          spaceTitle: sp.title,
          tenantEmail: bkEmail.trim().toLowerCase(),
          tenantName: bkName.trim(),
          startDate: bkDate,
          totalEstimate: est,
          status: 'Pending Owner',
          createdAt: todayIso,
        },
      ],
      invoices: [
        ...shared.invoices,
        {
          id: `CINV-${Date.now().toString().slice(-4)}`,
          tenantEmail: bkEmail.trim().toLowerCase(),
          spaceTitle: sp.title,
          label: `Initial Lease + CAM Quote (${id})`,
          amount: est,
          status: 'Due',
        },
      ],
    });
    setBkFeedback({ ok: true, text: `Lease enquiry ${id} submitted (Demo) for ${sp.title}. Owner & Agent can review in their panels.` });
  };

  const submitNewSpace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shared) return;
    const areaNum = Number(lsArea);
    const rentNum = Number(lsRent);
    const depNum = Number(lsDeposit);
    const camNum = Number(lsCam);
    if (lsTitle.trim().length < 4 || lsLocation.trim().length < 3 || areaNum <= 0 || rentNum <= 0) {
      setLsFeedback({ ok: false, text: 'Provide valid space title, location, positive area, and rent.' });
      return;
    }
    const newId = `NEW-${Date.now().toString().slice(-4)}`;
    const newSpace: CommSpace = {
      ...cfg.spaces[0],
      id: newId,
      title: lsTitle.trim(),
      location: lsLocation.trim(),
      areaSqFt: areaNum,
      price: rentNum,
      deposit: Math.max(0, depNum),
      maintenance: Math.max(0, camNum),
      availability: 'Immediate',
      approved: false,
      description: 'Submitted via List Your Space (Pending Admin Approval).',
    };
    updateShared({ ...shared, spaces: [newSpace, ...shared.spaces] });
    setLsTitle('');
    setLsLocation('');
    setLsFeedback({ ok: true, text: `Submitted "${newSpace.title}" (${newId}). Pending Admin approval in Admin Panel.` });
  };

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', href: `#${hashPrefix}home`, icon: 'home' },
    { id: 'spaces', label: 'Spaces', href: `#${hashPrefix}spaces`, icon: 'building' },
    { id: 'unique', label: cfg.uniqueFeature.navLabel, href: `#${hashPrefix}unique`, icon: 'compass' },
    { id: 'compare', label: `Compare (${compareIds.length})`, href: `#${hashPrefix}compare`, icon: 'layers' },
    { id: 'calculator', label: 'Cost Calculator', href: `#${hashPrefix}calculator`, icon: 'calculator' },
    { id: 'booking', label: 'Lease Booking', href: `#${hashPrefix}booking`, icon: 'calendar' },
    { id: 'list-space', label: 'List Space', href: `#${hashPrefix}list-space`, icon: 'plus' },
    { id: 'contact', label: 'Contact & FAQ', href: `#${hashPrefix}contact`, icon: 'phone' },
    { id: session ? session.role : 'login', label: session ? `${session.role.toUpperCase()} Panel` : 'Sign In', href: `#${hashPrefix}${session ? session.role : 'login'}`, icon: 'shield' },
  ];

  const accessCheck = canAccessCommPanel(session, page);

  const renderSpaceCard = (sp: CommSpace) => (
    <article key={sp.id} className="cm-card" style={{ display: 'grid', gridTemplateRows: '190px 1fr' }}>
      <div style={{ position: 'relative', overflow: 'hidden', background: cfg.theme.surfaceAlt }}>
        <img
          src={sp.image}
          alt={sp.title}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <span className="cm-badge" style={{ position: 'absolute', top: 10, left: 10, background: cfg.theme.heroBg, color: '#fff' }}>
          {sp.dealMode} · {sp.availability}
        </span>
      </div>
      <div style={{ padding: 16, display: 'grid', gap: 10, alignContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={13} /> {sp.location} · {sp.spaceType}
          </div>
          <h3 style={{ margin: '6px 0', fontFamily: cfg.theme.headingFont, fontSize: '1.08rem' }}>{sp.title}</h3>
          <div style={{ fontSize: '0.85rem', color: cfg.theme.muted }}>
            {sp.areaSqFt.toLocaleString('en-IN')} sq ft · {sp.parkingBays} Parking · {sp.powerKva} kVA · {sp.clearHeightFt} ft Height
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${cfg.theme.border}`, paddingTop: 10, display: 'grid', gap: 4, fontSize: '0.86rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>{sp.dealMode === 'Sale' ? 'Guide Price:' : 'Base Rent / mo:'}</span>
            <strong style={{ color: cfg.theme.primary }}>₹{sp.price.toLocaleString('en-IN')}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Security Deposit:</span>
            <strong>₹{sp.deposit.toLocaleString('en-IN')}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>CAM Maintenance / mo:</span>
            <strong>₹{sp.maintenance.toLocaleString('en-IN')}</strong>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="cm-btn cm-btn-primary" style={{ flex: 1 }} onClick={() => navigate('detail', sp.id)}>
            View Space
          </button>
          <button type="button" className="cm-btn cm-btn-outline" onClick={() => toggleSave(sp.id)}>
            <Bookmark size={15} /> {savedIds.includes(sp.id) ? 'Saved' : 'Save'}
          </button>
          <button type="button" className="cm-btn cm-btn-outline" onClick={() => toggleCompare(sp.id)}>
            {compareIds.includes(sp.id) ? 'Comparing' : '+ Compare'}
          </button>
        </div>
      </div>
    </article>
  );

  const cssVars = {
    '--cm-bg': cfg.theme.bg,
    '--cm-surface': cfg.theme.surface,
    '--cm-surface-alt': cfg.theme.surfaceAlt,
    '--cm-text': cfg.theme.text,
    '--cm-muted': cfg.theme.muted,
    '--cm-primary': cfg.theme.primary,
    '--cm-accent': cfg.theme.accent,
    '--cm-border': cfg.theme.border,
    '--cm-radius': `${cfg.theme.radius}px`,
    '--cm-font': cfg.theme.bodyFont,
  } as React.CSSProperties;

  return (
    <div ref={rootRef} className="cm-root" style={cssVars}>
      <NavigationShell
        navMode={doc.navMode}
        brandName={cfg.shortName}
        logoIcon={doc.logoIcon}
        navItems={navItems}
        ctaLabel={cfg.heroCta}
        activeNavId={page}
        onNavigate={(id) => navigate(id as CommPageId)}
      >
        <div className="cm-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 14, fontSize: '0.82rem', color: cfg.theme.muted }}>
            <span>Sample Data & Simulated Maps/Payments · Demo Commercial Portal</span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="cm-btn cm-btn-outline" style={{ minHeight: 36, padding: '4px 10px' }} onClick={() => navigate('saved')}>
                Saved ({savedIds.length})
              </button>
              <button type="button" className="cm-btn cm-btn-outline" style={{ minHeight: 36, padding: '4px 10px' }} onClick={() => navigate('visit')}>
                Book Visit
              </button>
            </div>
          </div>

          {!accessCheck.ok ? (
            <div className="cm-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 14, justifyItems: 'center' }}>
              <ShieldAlert size={36} color="#B91C1C" />
              <h2 style={{ margin: 0 }}>{accessCheck.reason}</h2>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="cm-btn cm-btn-primary" onClick={() => navigate('login')}>Go to Sign In</button>
                <button type="button" className="cm-btn cm-btn-outline" onClick={() => navigate('home')}>Return Home</button>
              </div>
            </div>
          ) : page === 'home' ? (
            <div style={{ display: 'grid', gap: 24 }}>
              <section
                className="cm-card"
                style={{
                  background: `linear-gradient(135deg, ${cfg.theme.heroBg}, ${cfg.theme.primary})`,
                  color: cfg.theme.heroText,
                  padding: 'clamp(22px, 4vw, 44px)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
                  gap: 24,
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'grid', gap: 14 }}>
                  <span className="cm-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', width: 'fit-content' }}>
                    {cfg.heroBadge}
                  </span>
                  <h1 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', lineHeight: 1.15, color: '#fff' }}>
                    {cfg.heroTitle}
                  </h1>
                  <p style={{ margin: 0, opacity: 0.92, lineHeight: 1.6, color: '#fff' }}>{cfg.heroSubtitle}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="cm-btn" style={{ background: '#fff', color: cfg.theme.heroBg }} onClick={() => navigate('unique')}>
                      {cfg.heroCta}
                    </button>
                    <button type="button" className="cm-btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }} onClick={() => navigate('spaces')}>
                      Explore All Spaces
                    </button>
                  </div>
                </div>
                <img
                  src={cfg.heroImage}
                  alt={cfg.brandName}
                  style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: cfg.theme.radius, border: '1px solid rgba(255,255,255,0.2)' }}
                />
              </section>

              <section style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Featured Commercial Spaces</h2>
                  <button type="button" className="cm-btn cm-btn-outline" onClick={() => navigate('spaces')}>Browse & Filter All →</button>
                </div>
                <div className="cm-grid-3">{approvedSpaces.map(renderSpaceCard)}</div>
              </section>

              {shared && (
                <CommUniqueFeatures
                  cfg={cfg}
                  shared={shared}
                  onUpdateShared={updateShared}
                  onOpenSpace={(sp) => navigate('detail', sp.id)}
                />
              )}
            </div>
          ) : page === 'spaces' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="cm-card" style={{ padding: 14, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: 8, flex: '1 1 240px', alignItems: 'center' }}>
                  <Search size={18} color={cfg.theme.muted} />
                  <input
                    className="cm-input"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search location, building, or space type..."
                  />
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="cm-btn cm-btn-outline cm-filter-mobile-btn" onClick={() => setSheetOpen(true)}>
                    <SlidersHorizontal size={16} /> Filters
                  </button>
                  <button type="button" className={`cm-btn ${viewMode === 'list' ? 'cm-btn-primary' : 'cm-btn-outline'}`} onClick={() => setViewMode('list')}>
                    List View
                  </button>
                  <button type="button" className={`cm-btn ${viewMode === 'map' ? 'cm-btn-primary' : 'cm-btn-outline'}`} onClick={() => setViewMode('map')}>
                    Map View (Simulated)
                  </button>
                </div>
              </div>

              <div className="cm-card cm-desktop-filters" style={{ padding: 14, gap: 10, gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
                <div>
                  <label className="cm-label" htmlFor="cm-f-deal">Deal Mode</label>
                  <select id="cm-f-deal" className="cm-select" value={dealFilter} onChange={(e) => setDealFilter(e.target.value as 'All' | 'Rent' | 'Sale')}>
                    <option value="All">All Modes</option>
                    <option value="Rent">Rent</option>
                    <option value="Sale">Sale</option>
                  </select>
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-f-avail">Availability</label>
                  <select id="cm-f-avail" className="cm-select" value={availFilter} onChange={(e) => setAvailFilter(e.target.value as 'All' | 'Immediate' | 'Next Month')}>
                    <option value="All">Any</option>
                    <option value="Immediate">Immediate</option>
                    <option value="Next Month">Next Month</option>
                  </select>
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-f-area">Min Area (sq ft)</label>
                  <input id="cm-f-area" type="number" className="cm-input" value={minArea} onChange={(e) => setMinArea(e.target.value)} placeholder="e.g. 2000" />
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-f-price">Max Monthly/Price (₹)</label>
                  <input id="cm-f-price" type="number" className="cm-input" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Any" />
                </div>
              </div>

              {viewMode === 'map' && (
                <div className="cm-card" style={{ padding: 16 }}>
                  <div style={{ fontSize: '0.85rem', color: cfg.theme.muted, marginBottom: 10 }}>
                    Interactive Corridor Map (Simulated — no external map key used). Click any pin to open details.
                  </div>
                  <div className="cm-map-box">
                    {filteredSpaces.map((sp) => (
                      <button
                        key={sp.id}
                        type="button"
                        className="cm-map-pin"
                        style={{ left: `${sp.mapCoords.x}%`, top: `${sp.mapCoords.y}%` }}
                        onClick={() => navigate('detail', sp.id)}
                      >
                        {sp.id} · ₹{sp.price.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredSpaces.length === 0 ? (
                <div className="cm-card" style={{ padding: 24, textAlign: 'center' }}>
                  No spaces match your filters.{' '}
                  <button type="button" className="cm-btn cm-btn-outline" onClick={() => { setQ(''); setDealFilter('All'); setAvailFilter('All'); setMinArea(''); setMaxPrice(''); }}>
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="cm-grid-3">{filteredSpaces.map(renderSpaceCard)}</div>
              )}
            </div>
          ) : page === 'detail' ? (
            <div style={{ display: 'grid', gap: 20 }}>
              <button type="button" className="cm-btn cm-btn-outline" style={{ width: 'fit-content' }} onClick={() => navigate('spaces')}>
                ← Back to Spaces
              </button>
              <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 18 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
                  <img src={activeSpace.image} alt={activeSpace.title} style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
                  <img src={activeSpace.floorPlanImg} alt={`${activeSpace.title} Floor Plan`} style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <span className="cm-badge">{activeSpace.spaceType} · {activeSpace.availability}</span>
                    <h1 style={{ margin: '8px 0 4px', fontFamily: cfg.theme.headingFont }}>{activeSpace.title}</h1>
                    <div style={{ color: cfg.theme.muted }}><MapPin size={15} style={{ verticalAlign: 'middle' }} /> {activeSpace.location}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                    <button type="button" className="cm-btn cm-btn-primary" onClick={() => { setBkSpaceId(activeSpace.id); navigate('booking'); }}>
                      Lease Enquiry
                    </button>
                    <button type="button" className="cm-btn cm-btn-outline" onClick={() => { setVisitSpaceId(activeSpace.id); navigate('visit'); }}>
                      Book Site Visit
                    </button>
                  </div>
                </div>
                <p style={{ margin: 0, lineHeight: 1.6 }}>{activeSpace.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10 }}>
                  <div className="cm-card" style={{ padding: 12 }}><strong>Base {activeSpace.dealMode === 'Sale' ? 'Price' : 'Rent'}</strong><div>₹{activeSpace.price.toLocaleString('en-IN')}</div></div>
                  <div className="cm-card" style={{ padding: 12 }}><strong>Security Deposit</strong><div>₹{activeSpace.deposit.toLocaleString('en-IN')}</div></div>
                  <div className="cm-card" style={{ padding: 12 }}><strong>CAM Maintenance</strong><div>₹{activeSpace.maintenance.toLocaleString('en-IN')}/mo</div></div>
                  <div className="cm-card" style={{ padding: 12 }}><strong>Specs</strong><div>{activeSpace.areaSqFt} sq ft · {activeSpace.parkingBays} Bays · {activeSpace.powerKva} kVA</div></div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {activeSpace.amenities.map((am) => <span key={am} className="cm-badge">{am}</span>)}
                </div>
              </div>
            </div>
          ) : page === 'compare' ? (
            <div className="cm-card" style={{ padding: 20 }}>
              <h2 style={{ marginTop: 0 }}>Compare Commercial Spaces</h2>
              <table className="cm-table">
                <thead>
                  <tr><th>Metric</th>{compareIds.map((id) => { const s = allSpaces.find((x) => x.id === id); return <th key={id}>{s?.title ?? id}</th>; })}</tr>
                </thead>
                <tbody>
                  <tr><td data-label="Metric">Area (sq ft)</td>{compareIds.map((id) => <td key={id}>{allSpaces.find((x) => x.id === id)?.areaSqFt.toLocaleString('en-IN')}</td>)}</tr>
                  <tr><td data-label="Metric">Base Rent / Price</td>{compareIds.map((id) => <td key={id}>₹{allSpaces.find((x) => x.id === id)?.price.toLocaleString('en-IN')}</td>)}</tr>
                  <tr><td data-label="Metric">Security Deposit</td>{compareIds.map((id) => <td key={id}>₹{allSpaces.find((x) => x.id === id)?.deposit.toLocaleString('en-IN')}</td>)}</tr>
                  <tr><td data-label="Metric">CAM Maintenance</td>{compareIds.map((id) => <td key={id}>₹{allSpaces.find((x) => x.id === id)?.maintenance.toLocaleString('en-IN')}</td>)}</tr>
                  <tr><td data-label="Metric">Parking & Power</td>{compareIds.map((id) => { const s = allSpaces.find((x) => x.id === id); return <td key={id}>{s?.parkingBays} bays · {s?.powerKva} kVA</td>; })}</tr>
                </tbody>
              </table>
            </div>
          ) : page === 'saved' ? (
            <div style={{ display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Saved Commercial Spaces ({savedIds.length})</h2>
              {savedIds.length === 0 ? (
                <div className="cm-card" style={{ padding: 24 }}>No saved spaces yet. Click Save on any listing.</div>
              ) : (
                <div className="cm-grid-3">{approvedSpaces.filter((s) => savedIds.includes(s.id)).map(renderSpaceCard)}</div>
              )}
            </div>
          ) : page === 'visit' ? (
            <div className="cm-card" style={{ padding: 22, maxWidth: 640, display: 'grid', gap: 12 }}>
              <h2 style={{ margin: 0 }}>Book a Commercial Site Visit (Demo)</h2>
              <form onSubmit={submitVisit} style={{ display: 'grid', gap: 12 }}>
                <div>
                  <label className="cm-label" htmlFor="cm-v-space">Select Space</label>
                  <select id="cm-v-space" className="cm-select" value={visitSpaceId} onChange={(e) => setVisitSpaceId(e.target.value)}>
                    {approvedSpaces.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div>
                    <label className="cm-label" htmlFor="cm-v-date">Visit Date</label>
                    <input id="cm-v-date" type="date" className="cm-input" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} required />
                  </div>
                  <div>
                    <label className="cm-label" htmlFor="cm-v-slot">Slot</label>
                    <select id="cm-v-slot" className="cm-select" value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)}>
                      <option>10:00 AM</option><option>11:00 AM</option><option>03:00 PM</option><option>05:00 PM</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-v-name">Your Name</label>
                  <input id="cm-v-name" className="cm-input" value={visitName} onChange={(e) => setVisitName(e.target.value)} required />
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-v-email">Work Email</label>
                  <input id="cm-v-email" type="email" className="cm-input" value={visitEmail} onChange={(e) => setVisitEmail(e.target.value)} required />
                </div>
                {visitFeedback && <div className={`cm-alert ${visitFeedback.ok ? 'cm-alert-ok' : 'cm-alert-err'}`}>{visitFeedback.text}</div>}
                <button type="submit" className="cm-btn cm-btn-primary">Confirm Site Visit (Demo)</button>
              </form>
            </div>
          ) : page === 'booking' ? (
            <div className="cm-card" style={{ padding: 22, maxWidth: 680, display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Lease Enquiry & Booking (Demo)</h2>
              <form onSubmit={submitBooking} style={{ display: 'grid', gap: 12 }}>
                <div>
                  <label className="cm-label" htmlFor="cm-b-space">Space</label>
                  <select id="cm-b-space" className="cm-select" value={bkSpaceId} onChange={(e) => setBkSpaceId(e.target.value)}>
                    {approvedSpaces.map((s) => <option key={s.id} value={s.id}>{s.title} — ₹{s.price.toLocaleString('en-IN')}</option>)}
                  </select>
                </div>
                {(() => {
                  const chosen = allSpaces.find((s) => s.id === bkSpaceId) ?? activeSpace;
                  return (
                    <div className="cm-card" style={{ padding: 12, background: cfg.theme.surfaceAlt, fontSize: '0.88rem' }}>
                      Base Rent: <strong>₹{chosen.price.toLocaleString('en-IN')}</strong> · Deposit: <strong>₹{chosen.deposit.toLocaleString('en-IN')}</strong> · CAM: <strong>₹{chosen.maintenance.toLocaleString('en-IN')}</strong>
                    </div>
                  );
                })()}
                <div>
                  <label className="cm-label" htmlFor="cm-b-date">Target Move-In Date</label>
                  <input id="cm-b-date" type="date" className="cm-input" value={bkDate} onChange={(e) => setBkDate(e.target.value)} required />
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-b-name">Company / Tenant Name</label>
                  <input id="cm-b-name" className="cm-input" value={bkName} onChange={(e) => setBkName(e.target.value)} required />
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-b-email">Work Email</label>
                  <input id="cm-b-email" type="email" className="cm-input" value={bkEmail} onChange={(e) => setBkEmail(e.target.value)} required />
                </div>
                {bkFeedback && <div className={`cm-alert ${bkFeedback.ok ? 'cm-alert-ok' : 'cm-alert-err'}`}>{bkFeedback.text}</div>}
                <button type="submit" className="cm-btn cm-btn-primary">Submit Lease Enquiry (Demo)</button>
              </form>
            </div>
          ) : page === 'calculator' ? (
            <div className="cm-card" style={{ padding: 22, display: 'grid', gap: 16 }}>
              <h2 style={{ margin: 0 }}>Total Occupancy Cost Calculator (Sample)</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
                <div>
                  <label className="cm-label" htmlFor="cm-c-space">Select Space</label>
                  <select id="cm-c-space" className="cm-select" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                    {approvedSpaces.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-c-months">Lease Term (Months)</label>
                  <input id="cm-c-months" type="number" min={1} max={120} className="cm-input" value={calcMonths} onChange={(e) => setCalcMonths(e.target.value)} />
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-c-esc">Annual Escalation (%)</label>
                  <input id="cm-c-esc" type="number" min={0} max={25} className="cm-input" value={calcEsc} onChange={(e) => setCalcEsc(e.target.value)} />
                </div>
              </div>
              {(() => {
                const m = Math.max(1, Number(calcMonths) || 12);
                const esc = Math.max(0, Number(calcEsc) || 0) / 100;
                const monthly = activeSpace.price + activeSpace.maintenance;
                const avgFactor = 1 + esc * Math.max(0, Math.floor((m - 1) / 12)) * 0.5;
                const totalOutflow = Math.round(monthly * m * avgFactor + activeSpace.deposit);
                return (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                    <div className="cm-card" style={{ padding: 14 }}><div>Monthly Rent + CAM</div><strong>₹{monthly.toLocaleString('en-IN')}</strong></div>
                    <div className="cm-card" style={{ padding: 14 }}><div>Refundable Deposit</div><strong>₹{activeSpace.deposit.toLocaleString('en-IN')}</strong></div>
                    <div className="cm-card" style={{ padding: 14 }}><div>Estimated {m}-Mo Outflow</div><strong style={{ color: cfg.theme.primary }}>₹{totalOutflow.toLocaleString('en-IN')}</strong></div>
                  </div>
                );
              })()}
            </div>
          ) : page === 'list-space' ? (
            <div className="cm-card" style={{ padding: 22, maxWidth: 680, display: 'grid', gap: 12 }}>
              <h2 style={{ margin: 0 }}>List Your Commercial Space (Requires Admin Approval)</h2>
              <form onSubmit={submitNewSpace} style={{ display: 'grid', gap: 12 }}>
                <div>
                  <label className="cm-label" htmlFor="cm-ls-title">Property / Building Title</label>
                  <input id="cm-ls-title" className="cm-input" value={lsTitle} onChange={(e) => setLsTitle(e.target.value)} placeholder="e.g. Nariman Point Suite 4B" required />
                </div>
                <div>
                  <label className="cm-label" htmlFor="cm-ls-loc">Location / Micro-market</label>
                  <input id="cm-ls-loc" className="cm-input" value={lsLocation} onChange={(e) => setLsLocation(e.target.value)} placeholder="e.g. South Mumbai" required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
                  <div><label className="cm-label" htmlFor="cm-ls-area">Area (sq ft)</label><input id="cm-ls-area" type="number" className="cm-input" value={lsArea} onChange={(e) => setLsArea(e.target.value)} required /></div>
                  <div><label className="cm-label" htmlFor="cm-ls-rent">Monthly Rent (₹)</label><input id="cm-ls-rent" type="number" className="cm-input" value={lsRent} onChange={(e) => setLsRent(e.target.value)} required /></div>
                  <div><label className="cm-label" htmlFor="cm-ls-dep">Deposit (₹)</label><input id="cm-ls-dep" type="number" className="cm-input" value={lsDeposit} onChange={(e) => setLsDeposit(e.target.value)} required /></div>
                  <div><label className="cm-label" htmlFor="cm-ls-cam">CAM / mo (₹)</label><input id="cm-ls-cam" type="number" className="cm-input" value={lsCam} onChange={(e) => setLsCam(e.target.value)} required /></div>
                </div>
                {lsFeedback && <div className={`cm-alert ${lsFeedback.ok ? 'cm-alert-ok' : 'cm-alert-err'}`}>{lsFeedback.text}</div>}
                <button type="submit" className="cm-btn cm-btn-primary">Submit for Admin Approval</button>
              </form>
            </div>
          ) : page === 'contact' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 12 }}>
                <h2 style={{ margin: 0 }}>Contact {cfg.brandName}</h2>
                <div>Helpline (Sample): {cfg.helpline} · {cfg.email}</div>
                <form
                  onSubmit={(e) => { e.preventDefault(); if (contactMsg.trim().length >= 5) setContactDone(true); }}
                  style={{ display: 'grid', gap: 10, maxWidth: 520 }}
                >
                  <label className="cm-label" htmlFor="cm-cnt-msg">Your Commercial Requirement</label>
                  <textarea id="cm-cnt-msg" className="cm-input" style={{ minHeight: 90, paddingTop: 10 }} value={contactMsg} onChange={(e) => setContactMsg(e.target.value)} required />
                  <button type="submit" className="cm-btn cm-btn-primary">Send Demo Message</button>
                  {contactDone && <div className="cm-alert cm-alert-ok"><CheckCircle2 size={16} /> Demo message recorded.</div>}
                </form>
              </div>
              <div className="cm-card" style={{ padding: 20, display: 'grid', gap: 10 }}>
                <h3 style={{ margin: 0 }}>Frequently Asked Questions</h3>
                {cfg.faqs.map((f, idx) => (
                  <div key={idx} style={{ borderTop: `1px solid ${cfg.theme.border}`, paddingTop: 10 }}>
                    <strong>{f.q}</strong>
                    <p style={{ margin: '4px 0 0', color: cfg.theme.muted }}>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : page === 'unique' && shared ? (
            <CommUniqueFeatures cfg={cfg} shared={shared} onUpdateShared={updateShared} onOpenSpace={(sp) => navigate('detail', sp.id)} />
          ) : page === 'login' && shared ? (
            <CommAuthScreen
              cfg={cfg}
              shared={shared}
              onUpdateShared={updateShared}
              onLoginSuccess={(s) => { writeCommSession(cfg.id, s); setSession(s); }}
              onNavigate={(p) => navigate(p)}
            />
          ) : (page === 'tenant' || page === 'owner' || page === 'agent' || page === 'admin') && session && shared ? (
            <CommRolePanels
              cfg={cfg}
              rolePage={page}
              session={session}
              shared={shared}
              onUpdateShared={updateShared}
              onLogout={() => { writeCommSession(cfg.id, null); setSession(null); navigate('login'); }}
              onNavigate={(p) => navigate(p)}
            />
          ) : (
            <div className="cm-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 12, justifyItems: 'center' }}>
              <h2 style={{ margin: 0 }}>404 — Commercial Page Not Found</h2>
              <button type="button" className="cm-btn cm-btn-primary" onClick={() => navigate('home')}>Return to Home</button>
            </div>
          )}
        </div>
      </NavigationShell>

      {sheetOpen && (
        <div className="cm-sheet-backdrop" onClick={() => setSheetOpen(false)}>
          <div className="cm-sheet" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <strong>Filter Commercial Spaces</strong>
              <button type="button" className="cm-btn cm-btn-outline" onClick={() => setSheetOpen(false)}><X size={16} /></button>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              <select className="cm-select" value={dealFilter} onChange={(e) => setDealFilter(e.target.value as 'All' | 'Rent' | 'Sale')}>
                <option value="All">All Modes</option><option value="Rent">Rent</option><option value="Sale">Sale</option>
              </select>
              <select className="cm-select" value={availFilter} onChange={(e) => setAvailFilter(e.target.value as 'All' | 'Immediate' | 'Next Month')}>
                <option value="All">Any Availability</option><option value="Immediate">Immediate</option><option value="Next Month">Next Month</option>
              </select>
              <input type="number" className="cm-input" value={minArea} onChange={(e) => setMinArea(e.target.value)} placeholder="Min Area (sq ft)" />
              <input type="number" className="cm-input" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max Price (₹)" />
              <button type="button" className="cm-btn cm-btn-primary" onClick={() => setSheetOpen(false)}>Apply Filters</button>
            </div>
          </div>
        </div>
      )}

      <nav className="cm-mobile-bottom" aria-label="Mobile Navigation">
        <button type="button" className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}><Home size={16} />Home</button>
        <button type="button" className={page === 'spaces' ? 'active' : ''} onClick={() => navigate('spaces')}><Building2 size={16} />Spaces</button>
        <button type="button" className={page === 'unique' ? 'active' : ''} onClick={() => navigate('unique')}><Compass size={16} />Tools</button>
        <button type="button" className={page === 'compare' ? 'active' : ''} onClick={() => navigate('compare')}><GitCompare size={16} />Compare</button>
        <button type="button" className={page === 'login' || page === 'tenant' || page === 'owner' || page === 'agent' || page === 'admin' ? 'active' : ''} onClick={() => navigate(session ? session.role : 'login')}><LogIn size={16} />Portal</button>
      </nav>
    </div>
  );
};
