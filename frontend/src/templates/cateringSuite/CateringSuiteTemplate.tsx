import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, Calendar, CheckCircle2, ChefHat, Download, FileText,
  Home, LogIn, ShieldAlert, Sparkles, Utensils,
} from 'lucide-react';
import { NavItem, TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { CateringAuthScreen, CateringRolePanels } from './CateringAuthAndPanels';
import { CateringSpecialFeatures } from './CateringSpecialFeatures';
import {
  CateringSession, canAccessCateringPanel, readCateringSession, writeCateringSession,
} from './cateringAuthService';
import { calculateCateringServerBill, canAcceptQuotation, validateEventDateCapacity } from './cateringServerEngine';
import { createInitialCateringDb, getCateringDbKey, loadCateringDbSync, saveCateringDb } from './cateringStore';
import { CateringDatabase, CateringEventRecord, CateringPageId, CateringThemeConfig } from './cateringTypes';
import './cateringUI.css';

const VALID_PAGES: CateringPageId[] = [
  'home', 'planner', 'menu', 'quote', 'booking', 'special',
  'login', 'customer', 'admin', 'kitchen', 'service', 'not-found',
];

export const CateringSuiteTemplate: React.FC<{ doc: TemplateDocument; cfg: CateringThemeConfig }> = ({ doc, cfg }) => {
  const hashPrefix = `ct5-${cfg.id}-`;

  const readHash = (): { p: CateringPageId; eid?: string } => {
    try {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (h.startsWith(hashPrefix)) {
        const [rawPage, eid] = h.slice(hashPrefix.length).split(':');
        if (rawPage === 'cta' || rawPage === 'sec-cta' || rawPage === 'interactive') return { p: 'planner' };
        if (VALID_PAGES.includes(rawPage as CateringPageId)) return { p: rawPage as CateringPageId, eid };
        return { p: 'not-found' };
      }
    } catch {}
    return { p: 'home' };
  };

  const initRoute = useMemo(readHash, [cfg.id]);
  const [page, setPage] = useState<CateringPageId>(initRoute.p);
  const [activeEventId, setActiveEventId] = useState<string>(initRoute.eid || 'EVT-EXP-99');

  const [db, setDb] = useState<CateringDatabase | null>(() => loadCateringDbSync(cfg));
  const [session, setSession] = useState<CateringSession | null>(() => readCateringSession(cfg.id));

  // Planner + Menu Builder state
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [evType, setEvType] = useState('Wedding');
  const [evDate, setEvDate] = useState('2027-02-25');
  const [evTime, setEvTime] = useState('07:30 PM');
  const [venue, setVenue] = useState('Royal Heritage Lawn');
  const [guests, setGuests] = useState('200');
  const [dietMode, setDietMode] = useState<'Pure Veg' | 'Veg + Non-Veg'>('Pure Veg');
  const [pkgId, setPkgId] = useState('pkg-royal');
  const [selectedDishIds, setSelectedDishIds] = useState<string[]>(['d-wd1', 'd-st1', 'd-mn2', 'd-ds1']);
  const [hasCounter, setHasCounter] = useState(true);
  const [hasStaff, setHasStaff] = useState(true);
  const [discountPct, setDiscountPct] = useState('5');
  const [transportFee, setTransportFee] = useState('1500');
  const [plannerErr, setPlannerErr] = useState('');
  const [quoteMsg, setQuoteMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [payBusy, setPayBusy] = useState(false);
  const payLockRef = useRef(false);

  const scrollPos = useRef<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    if (!db) {
      createInitialCateringDb(cfg).then((init) => {
        if (active) { saveCateringDb(cfg.id, init); setDb(init); }
      });
    }
    return () => { active = false; };
  }, [cfg, db]);

  useEffect(() => {
    const reload = () => {
      const latest = loadCateringDbSync(cfg);
      if (latest) setDb(latest);
    };
    const key = getCateringDbKey(cfg.id);
    const onSt = (e: StorageEvent) => { if (e.key === key) reload(); };
    window.addEventListener('storage', onSt);
    let ch: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      ch = new BroadcastChannel('catering_live_db');
      ch.onmessage = () => reload();
    }
    return () => { window.removeEventListener('storage', onSt); ch?.close(); };
  }, [cfg]);

  useEffect(() => {
    const onHash = () => {
      const next = readHash();
      setPage(next.p);
      if (next.eid) setActiveEventId(next.eid);
      const y = scrollPos.current[next.p] ?? 0;
      setTimeout(() => window.scrollTo({ top: y, behavior: 'auto' }), 10);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  });

  const navigate = (nextPage: CateringPageId, eid?: string) => {
    scrollPos.current[page] = window.scrollY;
    const target = (nextPage as string) === 'cta' || (nextPage as string) === 'sec-cta' || (nextPage as string) === 'interactive' ? 'planner' : nextPage;
    if (eid) setActiveEventId(eid);
    setPage(target);
    try { window.location.hash = `#${hashPrefix}${target}${eid ? `:${eid}` : ''}`; } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateDb = (next: CateringDatabase) => {
    saveCateringDb(cfg.id, next);
    setDb(next);
  };

  const todayIso = new Date().toISOString().slice(0, 10);
  const packages = db?.packages ?? [];
  const dishes = db?.dishes ?? [];
  const activePkg = packages.find((p) => p.id === pkgId) ?? packages[0];

  const liveBill = useMemo(() => {
    return calculateCateringServerBill({
      guests: Number(guests) || 0,
      ratePerGuest: activePkg?.pricePerGuest ?? 350,
      counterFee: hasCounter ? 8000 : 0,
      staffFee: hasStaff ? 6000 : 0,
      discountPct: Number(discountPct) || 0,
      transportFee: Number(transportFee) || 0,
    });
  }, [guests, activePkg, hasCounter, hasStaff, discountPct, transportFee]);

  const activeEvent = db?.events.find((e) => e.id === activeEventId) ?? db?.events[0];

  const generateQuotation = () => {
    if (!db) return;
    setPlannerErr('');
    const dateChk = validateEventDateCapacity(db, evDate, todayIso);
    if (!dateChk.ok) { setPlannerErr(dateChk.error); return; }
    if (!liveBill.ok) { setPlannerErr(liveBill.error); return; }

    const newId = `QT-${Date.now().toString().slice(-4)}`;
    const validUntil = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    const dishNames = dishes.filter((d) => selectedDishIds.includes(d.id)).map((d) => d.name);

    const newEv: CateringEventRecord = {
      id: newId,
      customerEmail: session?.email ?? 'customer@demo.cater',
      customerName: session?.name ?? 'Meera & Karthik (Host)',
      eventType: evType,
      eventDate: evDate,
      eventTime: evTime,
      venue: venue.trim() || 'Banquet Venue',
      dietMode,
      guests: liveBill.calc.guests,
      packageName: activePkg.name,
      selectedDishes: dishNames,
      hasCounter,
      hasStaff,
      calc: liveBill.calc,
      validUntil,
      receivedAmount: 0,
      balanceAmount: liveBill.calc.grandTotal,
      status: 'Quoted',
      kitchenChecklist: dishNames.map((n) => ({ item: `${liveBill.calc.guests}x ${n}`, done: false })),
      assignedServiceStaff: 'Suresh Menon (Banquet Captain)',
      messages: [],
      createdAt: todayIso,
    };

    updateDb({ ...db, events: [newEv, ...db.events] });
    setActiveEventId(newId);
    setQuoteMsg({ ok: true, text: `Quotation ${newId} generated (₹0 received). Valid until ${validUntil}.` });
    navigate('quote', newId);
  };

  const acceptAndPayAdvance = (ev: CateringEventRecord) => {
    if (!db || payLockRef.current || payBusy) return;
    const validChk = canAcceptQuotation(ev, todayIso);
    if (!validChk.ok) { setQuoteMsg({ ok: false, text: validChk.error }); return; }
    const capChk = validateEventDateCapacity(db, ev.eventDate, todayIso);
    if (!capChk.ok) { setQuoteMsg({ ok: false, text: capChk.error }); return; }

    payLockRef.current = true;
    setPayBusy(true);

    updateDb({
      ...db,
      events: db.events.map((x) =>
        x.id === ev.id
          ? { ...x, status: 'Confirmed', receivedAmount: ev.calc.advance30, balanceAmount: ev.calc.balance70 }
          : x,
      ),
    });

    setQuoteMsg({ ok: true, text: `30% Advance ₹${ev.calc.advance30.toLocaleString('en-IN')} paid (Demo). Booking ${ev.id} Confirmed!` });
    setPayBusy(false);
    payLockRef.current = false;
    navigate('booking', ev.id);
  };

  const downloadQuoteTxt = (ev: CateringEventRecord) => {
    const txt = [
      `${cfg.brandName} — ITEMISED QUOTATION (${ev.id})`,
      `Status: ${ev.status} | Valid Until: ${ev.validUntil}`,
      `Event: ${ev.eventType} | Date: ${ev.eventDate} ${ev.eventTime} | Venue: ${ev.venue}`,
      `Guests: ${ev.calc.guests} x Rs.${ev.calc.ratePerGuest} = Rs.${ev.calc.plateTotal}`,
      `Live Counter: Rs.${ev.calc.counterFee} | Service Staff: Rs.${ev.calc.staffFee}`,
      `Discount: -Rs.${ev.calc.discountAmt} | Sample Tax (5%): Rs.${ev.calc.taxAmt} | Transport (Untaxed): Rs.${ev.calc.transportFee}`,
      `Grand Total: Rs.${ev.calc.grandTotal} | Received: Rs.${ev.receivedAmount} | Balance: Rs.${ev.balanceAmount}`,
    ].join('\n');
    const blob = new Blob([txt], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${ev.id}-quotation.txt`;
    a.click();
  };

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', href: `#${hashPrefix}home`, icon: 'home' },
    { id: 'planner', label: 'Plan My Event', href: `#${hashPrefix}planner`, icon: 'calendar' },
    { id: 'menu', label: 'Menu Builder', href: `#${hashPrefix}menu`, icon: 'utensils' },
    { id: 'quote', label: 'Quotation', href: `#${hashPrefix}quote`, icon: 'file' },
    { id: 'booking', label: 'Booking', href: `#${hashPrefix}booking`, icon: 'check' },
    { id: 'special', label: cfg.specialNavLabel, href: `#${hashPrefix}special`, icon: 'sparkles' },
    { id: session ? session.role : 'login', label: session ? `${session.role.toUpperCase()}` : 'Sign In', href: `#${hashPrefix}${session ? session.role : 'login'}`, icon: 'shield' },
  ];

  const accessCheck = canAccessCateringPanel(session, page);

  const cssVars = {
    '--ct-bg': cfg.theme.bg,
    '--ct-surface': cfg.theme.surface,
    '--ct-surface-alt': cfg.theme.surfaceAlt,
    '--ct-text': cfg.theme.text,
    '--ct-muted': cfg.theme.muted,
    '--ct-primary': cfg.theme.primary,
    '--ct-accent': cfg.theme.accent,
    '--ct-border': cfg.theme.border,
    '--ct-head-font': cfg.theme.headingFont,
    '--ct-body-font': cfg.theme.bodyFont,
  } as React.CSSProperties;

  return (
    <div className="ct-root" style={cssVars}>
      <NavigationShell
        navMode={doc.navMode}
        brandName={cfg.shortName}
        logoIcon={doc.logoIcon}
        navItems={navItems}
        ctaLabel="Plan My Event"
        activeNavId={page}
        onNavigate={(id) => navigate(id as CateringPageId)}
      >
        <div className="ct-wrap">
          {!accessCheck.ok ? (
            <div className="ct-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 14, justifyItems: 'center' }}>
              <ShieldAlert size={36} color="#B91C1C" />
              <h2 style={{ margin: 0 }}>{accessCheck.reason}</h2>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="ct-btn ct-btn-primary" onClick={() => navigate('login')}>Sign In</button>
                <button type="button" className="ct-btn ct-btn-outline" onClick={() => navigate('home')}>Home</button>
              </div>
            </div>
          ) : page === 'home' ? (
            <div style={{ display: 'grid', gap: 24 }}>
              <section className="ct-card" style={{ background: `linear-gradient(135deg, ${cfg.theme.heroBg}, ${cfg.theme.primary})`, color: '#fff', padding: 'clamp(22px, 4vw, 44px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, alignItems: 'center' }}>
                <div style={{ display: 'grid', gap: 14 }}>
                  <span className="ct-badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', width: 'fit-content' }}>HERITAGE CATERING · SAMPLE DATA</span>
                  <h1 style={{ margin: 0, fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', lineHeight: 1.15, color: '#fff' }}>{cfg.brandName}</h1>
                  <p style={{ margin: 0, opacity: 0.92, lineHeight: 1.6, color: '#fff' }}>{cfg.tagline}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="ct-btn" style={{ background: '#fff', color: cfg.theme.heroBg }} onClick={() => navigate('planner')}><Sparkles size={16} /> Plan My Event</button>
                    <button type="button" className="ct-btn" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }} onClick={() => navigate('special')}>{cfg.specialNavLabel}</button>
                  </div>
                </div>
                <img src={cfg.images[0]} alt={cfg.brandName} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: 12 }} />
              </section>

              <section style={{ display: 'grid', gap: 12 }}>
                <h2 style={{ margin: 0 }}>Event Categories &amp; Packages</h2>
                <div className="ct-grid-3">
                  {packages.map((p, idx) => (
                    <div key={p.id} className="ct-card" style={{ padding: 18, display: 'grid', gap: 10 }}>
                      <img src={cfg.images[idx + 2]} alt={p.name} loading="lazy" style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 10 }} />
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong>{p.name}</strong>
                        <strong style={{ color: cfg.theme.primary }}>₹{p.pricePerGuest}/plate</strong>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.86rem', color: cfg.theme.muted }}>{p.description}</p>
                      <button type="button" className="ct-btn ct-btn-primary" onClick={() => { setPkgId(p.id); navigate('planner'); }}>Customize Package</button>
                    </div>
                  ))}
                </div>
              </section>

              {db && <CateringSpecialFeatures cfg={cfg} db={db} onUpdateDb={updateDb} />}

              <section style={{ display: 'grid', gap: 12 }}>
                <h2 style={{ margin: 0 }}>Culinary &amp; Banquet Gallery</h2>
                <div className="ct-grid-3">
                  {cfg.images.slice(0, 6).map((img, i) => (
                    <div key={i} className="ct-card"><img src={img} alt={`${cfg.shortName} Showcase ${i + 1}`} loading="lazy" style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} /></div>
                  ))}
                </div>
              </section>
            </div>
          ) : (page === 'planner' || page === 'menu') ? (
            <div style={{ display: 'grid', gap: 18 }}>
              <div className="ct-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <strong>Step {page === 'menu' ? 2 : step} of 3 — {step === 1 && page === 'planner' ? 'Event Details' : step === 2 || page === 'menu' ? 'Course Menu Builder' : 'Review & Quotation'}</strong>
                <div style={{ display: 'flex', gap: 8 }}>
                  {[1, 2, 3].map((n) => (
                    <button key={n} type="button" className={`ct-btn ${step === n ? 'ct-btn-primary' : 'ct-btn-outline'}`} style={{ minHeight: 36, padding: '4px 12px' }} onClick={() => { setStep(n as 1 | 2 | 3); if (page === 'menu') navigate('planner'); }}>Step {n}</button>
                  ))}
                </div>
              </div>

              {plannerErr && <div className="ct-alert ct-alert-err"><AlertTriangle size={16} /> {plannerErr}</div>}

              <div className="ct-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                  <div><label className="ct-label" htmlFor="ct-p-type">Event Type</label><select id="ct-p-type" className="ct-select" value={evType} onChange={(e) => setEvType(e.target.value)}><option>Wedding</option><option>Birthday</option><option>Corporate</option><option>House Function</option></select></div>
                  <div><label className="ct-label" htmlFor="ct-p-date">Event Date</label><input id="ct-p-date" type="date" className="ct-input" value={evDate} onChange={(e) => setEvDate(e.target.value)} /></div>
                  <div><label className="ct-label" htmlFor="ct-p-time">Time</label><input id="ct-p-time" className="ct-input" value={evTime} onChange={(e) => setEvTime(e.target.value)} /></div>
                  <div><label className="ct-label" htmlFor="ct-p-venue">Venue</label><input id="ct-p-venue" className="ct-input" value={venue} onChange={(e) => setVenue(e.target.value)} /></div>
                  <div><label className="ct-label" htmlFor="ct-p-guests">Guest Count</label><input id="ct-p-guests" type="number" className="ct-input" value={guests} onChange={(e) => setGuests(e.target.value)} /></div>
                  <div><label className="ct-label" htmlFor="ct-p-diet">Diet Preference</label><select id="ct-p-diet" className="ct-select" value={dietMode} onChange={(e) => setDietMode(e.target.value as 'Pure Veg' | 'Veg + Non-Veg')}><option value="Pure Veg">Pure Veg</option><option value="Veg + Non-Veg">Veg + Non-Veg</option></select></div>
                </div>

                <hr style={{ border: 'none', borderTop: `1px solid ${cfg.theme.border}` }} />

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                  <div>
                    <label className="ct-label" htmlFor="ct-p-pkg">Package</label>
                    <select id="ct-p-pkg" className="ct-select" value={pkgId} onChange={(e) => setPkgId(e.target.value)}>
                      {packages.map((p) => <option key={p.id} value={p.id}>{p.name} (₹{p.pricePerGuest})</option>)}
                    </select>
                  </div>
                  <div><label className="ct-label" htmlFor="ct-p-disc">Discount (%)</label><input id="ct-p-disc" type="number" className="ct-input" value={discountPct} onChange={(e) => setDiscountPct(e.target.value)} /></div>
                  <div><label className="ct-label" htmlFor="ct-p-trans">Transport Fee (Untaxed ₹)</label><input id="ct-p-trans" type="number" className="ct-input" value={transportFee} onChange={(e) => setTransportFee(e.target.value)} /></div>
                </div>

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}><input type="checkbox" checked={hasCounter} onChange={(e) => setHasCounter(e.target.checked)} /> Live Chaat / Counter (+₹8,000)</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}><input type="checkbox" checked={hasStaff} onChange={(e) => setHasStaff(e.target.checked)} /> Service Staff (+₹6,000)</label>
                </div>

                <div>
                  <strong>Swap Dishes by Course (Max {activePkg?.maxSwaps ?? 3} swaps):</strong>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                    {dishes.filter((d) => dietMode === 'Veg + Non-Veg' || d.veg).map((d) => {
                      const on = selectedDishIds.includes(d.id);
                      return (
                        <button key={d.id} type="button" className={`ct-btn ${on ? 'ct-btn-primary' : 'ct-btn-outline'}`} onClick={() => setSelectedDishIds((p) => (on ? p.filter((x) => x !== d.id) : [...p, d.id]))}>
                          <Utensils size={14} /> {d.course}: {d.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {liveBill.ok ? (
                  <div className="ct-card" style={{ padding: 16, background: cfg.theme.surfaceAlt, display: 'grid', gap: 6 }}>
                    <strong>Server Price Summary</strong>
                    <div>Plates: ₹{liveBill.calc.plateTotal.toLocaleString('en-IN')} · Counter: ₹{liveBill.calc.counterFee.toLocaleString('en-IN')} · Staff: ₹{liveBill.calc.staffFee.toLocaleString('en-IN')}</div>
                    <div>Discount ({discountPct}%): -₹{liveBill.calc.discountAmt.toLocaleString('en-IN')} · Discounted: ₹{liveBill.calc.discountedSubtotal.toLocaleString('en-IN')} · Sample Tax (5%): ₹{liveBill.calc.taxAmt.toLocaleString('en-IN')} · Transport (Untaxed): ₹{liveBill.calc.transportFee.toLocaleString('en-IN')}</div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: cfg.theme.primary }}>
                      Total: ₹{liveBill.calc.grandTotal.toLocaleString('en-IN')} · 30% Advance: ₹{liveBill.calc.advance30.toLocaleString('en-IN')} · Balance: ₹{liveBill.calc.balance70.toLocaleString('en-IN')}
                    </div>
                  </div>
                ) : (
                  <div className="ct-alert ct-alert-err">{liveBill.error}</div>
                )}

                <button type="button" className="ct-btn ct-btn-primary" style={{ width: 'fit-content' }} onClick={generateQuotation}>
                  <FileText size={16} /> Generate Itemised Quotation (₹0 Received)
                </button>
              </div>
            </div>
          ) : page === 'quote' && activeEvent ? (
            <div className="ct-card" style={{ padding: 22, display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <span className="ct-badge">QUOTATION {activeEvent.id} · {activeEvent.status}</span>
                  <h2 style={{ margin: '8px 0 0' }}>{activeEvent.eventType} — {activeEvent.eventDate}</h2>
                  <div style={{ color: cfg.theme.muted }}>Valid Until: {activeEvent.validUntil} · Venue: {activeEvent.venue}</div>
                </div>
                <button type="button" className="ct-btn ct-btn-outline" onClick={() => downloadQuoteTxt(activeEvent)}><Download size={16} /> Download Quote</button>
              </div>
              <div className="ct-card" style={{ padding: 14, background: cfg.theme.surfaceAlt, display: 'grid', gap: 4 }}>
                <div>Plates ({activeEvent.calc.guests} × ₹{activeEvent.calc.ratePerGuest}): <strong>₹{activeEvent.calc.plateTotal.toLocaleString('en-IN')}</strong></div>
                <div>Live Counter: ₹{activeEvent.calc.counterFee.toLocaleString('en-IN')} · Service Staff: ₹{activeEvent.calc.staffFee.toLocaleString('en-IN')}</div>
                <div>Discount: -₹{activeEvent.calc.discountAmt.toLocaleString('en-IN')} · Discounted Subtotal: ₹{activeEvent.calc.discountedSubtotal.toLocaleString('en-IN')} · Sample Tax (5%): ₹{activeEvent.calc.taxAmt.toLocaleString('en-IN')} · Transport: ₹{activeEvent.calc.transportFee.toLocaleString('en-IN')}</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800 }}>Total: ₹{activeEvent.calc.grandTotal.toLocaleString('en-IN')} · Received: ₹{activeEvent.receivedAmount.toLocaleString('en-IN')} · 30% Advance Due: ₹{activeEvent.calc.advance30.toLocaleString('en-IN')}</div>
              </div>
              {quoteMsg && <div className={`ct-alert ${quoteMsg.ok ? 'ct-alert-ok' : 'ct-alert-err'}`}>{quoteMsg.text}</div>}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" disabled={payBusy} className="ct-btn ct-btn-primary" onClick={() => acceptAndPayAdvance(activeEvent)}>
                  {payBusy ? 'Processing...' : `Accept & Pay 30% Advance (₹${activeEvent.calc.advance30.toLocaleString('en-IN')} Demo)`}
                </button>
                {db && db.events.map((ev) => (
                  <button key={ev.id} type="button" className="ct-btn ct-btn-outline" onClick={() => { setQuoteMsg(null); navigate('quote', ev.id); }}>{ev.id} ({ev.validUntil < todayIso ? 'Expired' : ev.status})</button>
                ))}
              </div>
            </div>
          ) : page === 'booking' && activeEvent ? (
            <div className="ct-card" style={{ padding: 22, display: 'grid', gap: 14 }}>
              <span className="ct-badge" style={{ width: 'fit-content' }}>BOOKING {activeEvent.id} · STATUS: {activeEvent.status}</span>
              <h2 style={{ margin: 0 }}>{activeEvent.eventType} on {activeEvent.eventDate} ({activeEvent.guests} Guests)</h2>
              <div>Total: <strong>₹{activeEvent.calc.grandTotal.toLocaleString('en-IN')}</strong> · Advance Paid (Demo): <strong>₹{activeEvent.receivedAmount.toLocaleString('en-IN')}</strong> · Balance Due: <strong>₹{activeEvent.balanceAmount.toLocaleString('en-IN')}</strong></div>
              {quoteMsg && <div className="ct-alert ct-alert-ok"><CheckCircle2 size={16} /> {quoteMsg.text}</div>}
              <button type="button" className="ct-btn ct-btn-outline" style={{ width: 'fit-content' }} onClick={() => downloadQuoteTxt(activeEvent)}><Download size={16} /> Download Invoice (.txt)</button>
            </div>
          ) : page === 'special' && db ? (
            <CateringSpecialFeatures cfg={cfg} db={db} onUpdateDb={updateDb} />
          ) : page === 'login' && db ? (
            <CateringAuthScreen cfg={cfg} db={db} onUpdateDb={updateDb} onLoginSuccess={(s) => { writeCateringSession(cfg.id, s); setSession(s); }} onNavigate={navigate} />
          ) : (page === 'customer' || page === 'admin' || page === 'kitchen' || page === 'service') && session && db ? (
            <CateringRolePanels cfg={cfg} rolePage={page} session={session} db={db} onUpdateDb={updateDb} onLogout={() => { writeCateringSession(cfg.id, null); setSession(null); navigate('login'); }} onNavigate={navigate} />
          ) : (
            <div className="ct-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 12, justifyItems: 'center' }}>
              <h2 style={{ margin: 0 }}>404 — Catering Page Not Found</h2>
              <button type="button" className="ct-btn ct-btn-primary" onClick={() => navigate('home')}>Return Home</button>
            </div>
          )}
        </div>
      </NavigationShell>

      <div className="ct-sticky-price">
        <div>
          <strong>{liveBill.ok ? `₹${liveBill.calc.grandTotal.toLocaleString('en-IN')}` : 'Check Guests'}</strong>
          <div style={{ fontSize: '0.75rem', color: cfg.theme.muted }}>30% Adv: ₹{liveBill.ok ? liveBill.calc.advance30.toLocaleString('en-IN') : 0}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="ct-btn ct-btn-outline" style={{ minHeight: 38, padding: '4px 10px' }} onClick={() => navigate('home')}><Home size={14} /></button>
          <button type="button" className="ct-btn ct-btn-primary" style={{ minHeight: 38, padding: '4px 12px' }} onClick={() => navigate('planner')}><Calendar size={14} /> Plan</button>
          <button type="button" className="ct-btn ct-btn-outline" style={{ minHeight: 38, padding: '4px 10px' }} onClick={() => navigate(session ? session.role : 'login')}><LogIn size={14} /></button>
        </div>
      </div>
    </div>
  );
};
