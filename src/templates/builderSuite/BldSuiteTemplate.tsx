import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { BldAuthScreen, BldRolePanels } from './BldAuthAndPanels';
import { BldUniqueFeatures } from './BldUniqueFeatures';
import { BldSession, canAccessBldPanel, readBldSession, writeBldSession } from './bldAuthService';
import { createInitialBldState, loadBldSharedSync, saveBldShared } from './bldStore';
import { BldPageId, BldProject, BldSharedState, BldTemplateConfig } from './bldTypes';
import './bldUI.css';

const VALID_BLD_PAGES = new Set<BldPageId>([
  'home', 'about', 'projects', 'project-detail', 'floor-plans', 'gallery',
  'progress', 'services', 'visit', 'brochure', 'careers', 'contact',
  'login', 'customer', 'staff', 'admin', 'unique', 'not-found',
]);

function readBldHash(): BldPageId {
  if (window.location.hash === '#sec-cta') return 'brochure';
  const m = window.location.hash.match(/p=([a-z0-9-]+)/i);
  if (!m) return 'home';
  const cand = m[1] as BldPageId;
  return VALID_BLD_PAGES.has(cand) ? cand : 'not-found';
}

export const BldSuiteTemplate: React.FC<{ doc: TemplateDocument; config: BldTemplateConfig }> = ({ doc, config }) => {
  const [page, setPage] = useState<BldPageId>(readBldHash);
  const [session, setSession] = useState<BldSession | null>(() => readBldSession(config.id));
  const [shared, setShared] = useState<BldSharedState | null>(() => loadBldSharedSync(config));
  const [selectedProjId, setSelectedProjId] = useState<string>(config.projects[0].id);

  // Project Filters (preserved on Back)
  const [phaseFilter, setPhaseFilter] = useState<'All' | 'Ongoing' | 'Completed' | 'Upcoming'>('All');
  const [locSearch, setLocSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(100000000);

  // Forms & EMI
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadErr, setLeadErr] = useState<string | null>(null);
  const [visitDate, setVisitDate] = useState('2027-01-18');
  const [visitSlot, setVisitSlot] = useState('11:00 AM');
  const [visitName, setVisitName] = useState('');
  const [visitEmail, setVisitEmail] = useState('');
  const [visitErr, setVisitErr] = useState<string | null>(null);
  const [emiAmt, setEmiAmt] = useState(25000000);
  const [emiRate, setEmiRate] = useState(8.5);
  const [emiYrs, setEmiYrs] = useState(20);
  const [toast, setToast] = useState<string | null>(null);

  const scrollRef = useRef<Record<string, number>>({});
  const isPopRef = useRef(false);

  useEffect(() => {
    ensureGoogleFontsLoaded([config.theme.headingFont, config.theme.bodyFont]);
  }, [config.theme.headingFont, config.theme.bodyFont]);

  useEffect(() => {
    if (!shared) {
      createInitialBldState(config).then((init) => {
        setShared(init);
        saveBldShared(config.id, init);
      });
    }
  }, [config, shared]);

  useEffect(() => {
    const onHash = () => {
      isPopRef.current = true;
      setSession(readBldSession(config.id));
      const next = readBldHash();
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

  const navigateTo = (next: BldPageId, projId?: string) => {
    scrollRef.current[page] = window.scrollY;
    if (projId) setSelectedProjId(projId);
    setPage(next);
    if (window.location.hash !== `#p=${next}`) {
      window.location.hash = `p=${next}`;
    }
    if (!isPopRef.current) window.scrollTo(0, 0);
  };

  const updateShared = (next: BldSharedState) => {
    setShared(next);
    saveBldShared(config.id, next);
  };

  const projects = shared?.projects || config.projects;
  const activeProject = projects.find((p) => p.id === selectedProjId) || projects[0];

  const filteredProjects = useMemo(() => {
    const q = locSearch.trim().toLowerCase();
    return projects.filter((p) => {
      if (phaseFilter !== 'All' && p.phaseStatus !== phaseFilter) return false;
      if (q && !p.location.toLowerCase().includes(q) && !p.name.toLowerCase().includes(q)) return false;
      if (p.priceFrom > maxPrice) return false;
      return true;
    });
  }, [projects, phaseFilter, locSearch, maxPrice]);

  const accountTarget: BldPageId = session ? (session.role === 'admin' ? 'admin' : session.role === 'staff' ? 'staff' : 'customer') : 'login';
  const accessCheck = canAccessBldPanel(session, page);

  const navItems = [
    { id: 'home', label: 'Home', href: '#p=home', icon: 'home' },
    { id: 'projects', label: 'Projects', href: '#p=projects', icon: 'building' },
    { id: 'unique', label: config.uniqueFeature.navLabel, href: '#p=unique', icon: 'sparkles' },
    { id: 'progress', label: 'Progress', href: '#p=progress', icon: 'clock' },
    { id: 'contact', label: 'Contact', href: '#p=contact', icon: 'phone' },
    { id: accountTarget, label: session ? session.role.toUpperCase() : 'Sign In', href: `#p=${accountTarget}`, icon: 'user' },
  ];

  const emiMonthly = (() => {
    const n = Math.max(1, emiYrs * 12);
    if (emiRate <= 0) return emiAmt / n;
    const r = emiRate / 1200;
    return (emiAmt * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  })();

  const renderProjectCard = (p: BldProject) => (
    <article key={p.id} style={{ background: config.theme.surface, border: `1px solid ${config.theme.border}`, borderRadius: config.theme.radius, padding: 14, display: 'grid', gap: 10 }}>
      <div style={{ position: 'relative' }}>
        <img src={p.elevationImg} alt={`${p.name} — Artist's impression`} loading="lazy" style={{ width: '100%', height: 185, objectFit: 'cover', borderRadius: Math.max(6, config.theme.radius - 2) }} />
        <span style={{ position: 'absolute', top: 8, left: 8, padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 800, background: config.theme.primary, color: '#FFFFFF' }}>{p.phaseStatus}</span>
        <span style={{ position: 'absolute', bottom: 8, right: 8, padding: '2px 7px', borderRadius: 6, fontSize: 10, fontWeight: 700, background: 'rgba(0,0,0,0.65)', color: '#FFFFFF' }}>Artist's impression</span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 700, color: config.theme.primary }}>{p.location} · {p.completionPct}% Complete</div>
      <h3 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 18 }}>{p.name}</h3>
      <div style={{ fontSize: 13, color: config.theme.muted }}>{p.reraApprovalNo} · {p.unitsAvailable} units open</div>
      <strong>{p.priceLabel}</strong>
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" className="bld-btn" onClick={() => navigateTo('project-detail', p.id)} style={{ flex: 1, background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Details</button>
        <button type="button" className="bld-btn" onClick={() => navigateTo('visit', p.id)} style={{ background: config.theme.surfaceAlt, color: config.theme.text, borderRadius: 8 }}>Visit</button>
      </div>
    </article>
  );

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={config.brandName}
      logoIcon="factory"
      navItems={navItems}
      activeNavId={page}
      onNavigate={(id: string) => {
        if (id === 'cta' || id === 'sec-cta' || id === 'interactive') return navigateTo('brochure');
        navigateTo(id as BldPageId);
      }}
      ctaLabel="Brochure"
    >
      <div className="bld-root" style={{ background: config.theme.bg, color: config.theme.text, fontFamily: config.theme.bodyFont }}>
        {/* Secondary Pages Bar */}
        <div style={{ background: config.theme.surfaceAlt, borderBottom: `1px solid ${config.theme.border}`, padding: '8px 16px', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span>Sample Projects, RERA IDs &amp; Artist's Impressions · Simulated Demo</span>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {([['about', 'About'], ['floor-plans', 'Floor Plans'], ['gallery', 'Gallery'], ['services', 'Services'], ['visit', 'Book Visit'], ['careers', 'Careers']] as const).map(([id, lbl]) => (
              <button key={id} type="button" onClick={() => navigateTo(id)} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>{lbl}</button>
            ))}
          </div>
        </div>

        <main className="bld-container">
          {toast && <div role="status" style={{ position: 'fixed', bottom: 72, right: 16, zIndex: 70, padding: '10px 16px', borderRadius: 10, background: '#0F172A', color: '#FFFFFF', fontSize: 14, fontWeight: 700 }}>{toast}</div>}

          {!accessCheck.ok && (
            <div role="alert" style={{ padding: 24, borderRadius: config.theme.radius, background: '#FEE2E2', color: '#991B1B', border: '1px solid #FCA5A5', display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Access Restricted (403)</h1>
              <p style={{ margin: 0, fontWeight: 600 }}>{accessCheck.reason}</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="bld-btn" onClick={() => navigateTo('login')} style={{ background: '#991B1B', color: '#FFFFFF', borderRadius: 8 }}>Sign In</button>
                <button type="button" className="bld-btn" onClick={() => navigateTo('home')} style={{ background: '#FFFFFF', color: '#991B1B', borderRadius: 8 }}>Home</button>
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
                    <button type="button" className="bld-btn" onClick={() => navigateTo('projects')} style={{ background: config.theme.accent, color: '#111827', borderRadius: 8 }}>{config.heroCta}</button>
                    <button type="button" className="bld-btn" onClick={() => navigateTo('unique')} style={{ background: 'rgba(255,255,255,0.16)', color: config.theme.heroText, borderRadius: 8 }}>Open {config.uniqueFeature.navLabel}</button>
                  </div>
                </div>
                <div style={{ position: 'relative' }}>
                  <img src={config.heroImage} alt={`${config.brandName} — Artist's impression`} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: config.theme.radius }} />
                  <span style={{ position: 'absolute', bottom: 8, right: 8, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(0,0,0,0.65)', color: '#FFFFFF' }}>Artist's impression</span>
                </div>
              </section>

              <section>
                <h2 style={{ margin: '0 0 14px', fontFamily: config.theme.headingFont }}>Featured Developments ({projects.length})</h2>
                <div className="bld-grid">{projects.map(renderProjectCard)}</div>
              </section>

              <section style={{ padding: 20, borderRadius: config.theme.radius, background: config.theme.surfaceAlt, border: `1px solid ${config.theme.border}` }}>
                <h3 style={{ margin: '0 0 8px', fontFamily: config.theme.headingFont }}>Homebuyer Testimonials (Sample)</h3>
                {config.testimonials.map((t, i) => (
                  <p key={i} style={{ margin: 0 }}>"{t.quote}" — <strong>{t.name}</strong> ({t.role})</p>
                ))}
              </section>
            </div>
          )}

          {accessCheck.ok && page === 'about' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>About {config.brandName}</h1>
              <p>{config.tagline}</p>
              <img src={config.teamImage} alt="Architectural & Engineering Team (Sample)" style={{ width: '100%', maxHeight: 320, objectFit: 'cover', borderRadius: config.theme.radius }} />
              <div style={{ fontSize: 12, color: config.theme.muted }}>Leadership &amp; Engineering Studio Portrait (Sample)</div>
            </div>
          )}

          {accessCheck.ok && page === 'projects' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Projects Directory ({filteredProjects.length})</h1>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {(['All', 'Ongoing', 'Completed', 'Upcoming'] as const).map((ph) => (
                  <button key={ph} type="button" className="bld-btn" onClick={() => setPhaseFilter(ph)} style={{ background: phaseFilter === ph ? config.theme.primary : config.theme.surface, color: phaseFilter === ph ? '#FFFFFF' : config.theme.text, border: `1px solid ${config.theme.border}`, borderRadius: 8 }}>{ph}</button>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                <input type="search" className="bld-input" aria-label="Search location" placeholder="Search city or project..." value={locSearch} onChange={(e) => setLocSearch(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }} />
                <input type="number" className="bld-input" aria-label="Max Price" placeholder="Max Price (₹)" value={maxPrice} onChange={(e) => setMaxPrice(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }} />
              </div>
              <div className="bld-grid">{filteredProjects.map(renderProjectCard)}</div>
            </div>
          )}

          {accessCheck.ok && page === 'project-detail' && (
            <div style={{ display: 'grid', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20, background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                <img src={activeProject.elevationImg} alt={`${activeProject.name} — Artist's impression`} style={{ width: '100%', height: 300, objectFit: 'cover', borderRadius: config.theme.radius }} />
                <div style={{ display: 'grid', gap: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: config.theme.primary }}>{activeProject.phaseStatus} · {activeProject.reraApprovalNo}</div>
                  <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>{activeProject.name}</h1>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>{activeProject.priceLabel}</div>
                  <p style={{ margin: 0, color: config.theme.muted }}>{activeProject.description}</p>
                  <div><strong>Amenities:</strong> {activeProject.amenities.join(' · ')}</div>
                  <div><strong>Specifications:</strong> {activeProject.specs.join(' · ')}</div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="bld-btn" onClick={() => navigateTo('visit', activeProject.id)} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Site Visit</button>
                    <button type="button" className="bld-btn" onClick={() => navigateTo('brochure')} style={{ background: config.theme.surfaceAlt, color: config.theme.text, borderRadius: 8 }}>Download Brochure</button>
                  </div>
                </div>
              </div>

              {/* EMI Calculator on Project Detail */}
              <div style={{ background: config.theme.surface, padding: 20, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 10 }}>
                <h2 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Home Loan EMI Estimator (Sample)</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
                  <input type="number" className="bld-input" value={emiAmt} onChange={(e) => setEmiAmt(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="number" step="0.1" className="bld-input" value={emiRate} onChange={(e) => setEmiRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="number" className="bld-input" value={emiYrs} onChange={(e) => setEmiYrs(Math.max(1, Number(e.target.value) || 1))} style={{ border: `1px solid ${config.theme.border}` }} />
                </div>
                <strong>Sample Monthly EMI: ₹{emiMonthly.toLocaleString('en-IN', { maximumFractionDigits: 2 })}/mo</strong>
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'floor-plans' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Architectural Floor Plans (Sample)</h1>
              <div className="bld-grid">
                {projects.map((p) => (
                  <div key={p.id} style={{ background: config.theme.surface, padding: 14, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                    <img src={p.floorPlanImg} alt={`${p.name} Floor Plan`} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8 }} />
                    <h3 style={{ margin: '8px 0 4px' }}>{p.name}</h3>
                    <div style={{ fontSize: 13, color: config.theme.muted }}>{p.reraApprovalNo}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'gallery' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Elevations &amp; Interiors Gallery (Artist's Impressions)</h1>
              <div className="bld-grid">
                {projects.map((p) => (
                  <div key={p.id} style={{ background: config.theme.surface, padding: 12, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                    <img src={p.interiorImg} alt={`${p.name} Interior — Artist's impression`} style={{ width: '100%', height: 190, objectFit: 'cover', borderRadius: 8 }} />
                    <div style={{ fontWeight: 700, marginTop: 8 }}>{p.name} · Artist's impression</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'progress' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Construction Progress Tracker</h1>
              {(shared?.progressLogs || []).map((l) => (
                <div key={l.id} style={{ background: config.theme.surface, padding: 16, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><strong>{l.projectName}</strong><strong>{l.pct}%</strong></div>
                  <div>{l.milestone} · {l.photoLabel} · {l.updatedAt}</div>
                </div>
              ))}
            </div>
          )}

          {accessCheck.ok && page === 'services' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Developer &amp; Engineering Services</h1>
              {config.services.map((s, i) => (
                <div key={i} style={{ background: config.theme.surface, padding: 18, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                  <h3 style={{ margin: '0 0 6px' }}>{s.title}</h3>
                  <p style={{ margin: 0, color: config.theme.muted }}>{s.desc}</p>
                </div>
              ))}
            </div>
          )}

          {accessCheck.ok && page === 'visit' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Book Experience Center Site Visit (Demo)</h1>
              {visitErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{visitErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (visitName.trim().length < 2) return setVisitErr('Enter visitor name.');
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitEmail.trim())) return setVisitErr('Enter valid email.');
                  if (!visitDate || visitDate < '2026-12-29') return setVisitErr('Select today or a future date.');
                  setVisitErr(null);
                  updateShared({
                    ...shared,
                    visits: [{ id: `BV-${Math.floor(100 + Math.random() * 899)}`, projectId: activeProject.id, projectName: activeProject.name, customerEmail: visitEmail.trim().toLowerCase(), customerName: visitName.trim(), date: visitDate, slot: visitSlot, status: 'Scheduled' }, ...shared.visits],
                  });
                  showToast(`Site visit scheduled for ${activeProject.name} on ${visitDate}!`);
                }}
                style={{ display: 'grid', gap: 10 }}
              >
                <select className="bld-select" value={selectedProjId} onChange={(e) => setSelectedProjId(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}>
                  {projects.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.location})</option>)}
                </select>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
                  <input type="date" className="bld-input" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <select className="bld-select" value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}><option>10:00 AM</option><option>11:00 AM</option><option>04:00 PM</option></select>
                </div>
                <input type="text" className="bld-input" placeholder="Visitor Name *" value={visitName} onChange={(e) => setVisitName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="email" className="bld-input" placeholder="Visitor Email *" value={visitEmail} onChange={(e) => setVisitEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <button type="submit" className="bld-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Confirm Site Visit</button>
              </form>
            </div>
          )}

          {accessCheck.ok && page === 'brochure' && (
            <div style={{ background: config.theme.surface, padding: 24, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Download Sample Project Brochure</h1>
              <p>Includes sample floor plans, RERA approval reference IDs, and specification sheets for {activeProject.name}.</p>
              <button
                type="button"
                className="bld-btn"
                onClick={() => {
                  const txt = `${config.brandName} — ${activeProject.name}\nRERA: ${activeProject.reraApprovalNo}\nPrice: ${activeProject.priceLabel}\nAmenities: ${activeProject.amenities.join(', ')}\n`;
                  const blob = new Blob([txt], { type: 'text/plain' });
                  const u = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = u;
                  a.download = `${activeProject.id}-brochure-sample.txt`;
                  a.click();
                  URL.revokeObjectURL(u);
                  showToast('Sample brochure downloaded.');
                }}
                style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
              >
                Download Sample Brochure (.txt)
              </button>
            </div>
          )}

          {accessCheck.ok && page === 'careers' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Careers at {config.brandName} (Sample)</h1>
              {config.careers.map((c, i) => (
                <div key={i} style={{ background: config.theme.surface, padding: 16, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div><strong>{c.role}</strong> · {c.loc} · {c.exp}</div>
                  <button type="button" className="bld-btn" onClick={() => showToast(`Demo application logged for ${c.role}.`)} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Apply (Demo)</button>
                </div>
              ))}
            </div>
          )}

          {accessCheck.ok && page === 'contact' && (
            <div style={{ display: 'grid', gap: 18 }}>
              <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 10 }}>
                <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Enquiry &amp; Callback Form</h1>
                <p style={{ margin: 0 }}>Helpline: {config.helpline} · {config.email} · {config.address}</p>
                {leadErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{leadErr}</div>}
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!shared) return;
                    if (leadName.trim().length < 2) return setLeadErr('Enter your name.');
                    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail.trim())) return setLeadErr('Enter a valid email.');
                    setLeadErr(null);
                    updateShared({
                      ...shared,
                      leads: [{ id: `LD-${Math.floor(100 + Math.random() * 899)}`, name: leadName.trim(), email: leadEmail.trim().toLowerCase(), projectInterest: activeProject.name, type: 'Callback', status: 'New', createdAt: new Date().toISOString().slice(0, 10) }, ...shared.leads],
                    });
                    setLeadName('');
                    setLeadEmail('');
                    showToast('Callback request sent to Sales Staff.');
                  }}
                  style={{ display: 'grid', gap: 10 }}
                >
                  <input type="text" className="bld-input" placeholder="Your Name *" value={leadName} onChange={(e) => setLeadName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <input type="email" className="bld-input" placeholder="Email Address *" value={leadEmail} onChange={(e) => setLeadEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  <button type="submit" className="bld-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Request Callback</button>
                </form>
              </div>
              <div style={{ background: config.theme.surface, padding: 20, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                <h2 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>FAQs</h2>
                {config.faqs.map((f, i) => <div key={i}><strong>{f.q}</strong><p style={{ color: config.theme.muted }}>{f.a}</p></div>)}
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'unique' && (
            <BldUniqueFeatures cfg={config} onBookVisit={() => navigateTo('visit')} onToast={showToast} />
          )}

          {accessCheck.ok && page === 'login' && shared && (
            <BldAuthScreen
              cfg={config}
              state={shared}
              onUpdateState={updateShared}
              onLoginSuccess={(sess) => {
                setSession(sess);
                writeBldSession(config.id, sess);
                navigateTo(sess.role === 'admin' ? 'admin' : sess.role === 'staff' ? 'staff' : 'customer');
              }}
              onNavigate={(p) => navigateTo(p)}
            />
          )}

          {accessCheck.ok && (page === 'customer' || page === 'staff' || page === 'admin') && session && shared && (
            <BldRolePanels
              cfg={config}
              session={session}
              state={shared}
              panelRole={page}
              onUpdateState={updateShared}
              onSignOut={() => {
                setSession(null);
                writeBldSession(config.id, null);
                navigateTo('login');
                showToast('Signed out cleanly.');
              }}
              onToast={showToast}
            />
          )}

          {accessCheck.ok && page === 'not-found' && (
            <div style={{ padding: 36, textAlign: 'center', background: config.theme.surface, borderRadius: config.theme.radius }}>
              <div style={{ fontSize: 40, fontWeight: 900, color: config.theme.primary }}>404</div>
              <h1 style={{ fontFamily: config.theme.headingFont }}>Page Not Found</h1>
              <button type="button" className="bld-btn" onClick={() => navigateTo('home')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Back to Home</button>
            </div>
          )}
        </main>

        <nav className="bld-mobile-bottom" aria-label="Builder Mobile Navigation" style={{ background: config.theme.surface, color: config.theme.text }}>
          <button type="button" className="bld-bottom-item" onClick={() => navigateTo('home')} style={{ color: page === 'home' ? config.theme.primary : config.theme.muted }}><span>⌂</span><span>Home</span></button>
          <button type="button" className="bld-bottom-item" onClick={() => navigateTo('projects')} style={{ color: page === 'projects' ? config.theme.primary : config.theme.muted }}><span>▦</span><span>Projects</span></button>
          <button type="button" className="bld-bottom-item" onClick={() => navigateTo('unique')} style={{ color: page === 'unique' ? config.theme.primary : config.theme.muted }}><span>✦</span><span>{config.uniqueFeature.navLabel}</span></button>
          <button type="button" className="bld-bottom-item" onClick={() => navigateTo('visit')} style={{ color: page === 'visit' ? config.theme.primary : config.theme.muted }}><span>◷</span><span>Visit</span></button>
          <button type="button" className="bld-bottom-item" onClick={() => navigateTo(accountTarget)} style={{ color: page === 'login' || page === 'customer' || page === 'staff' || page === 'admin' ? config.theme.primary : config.theme.muted }}><span>◎</span><span>Account</span></button>
        </nav>
      </div>
    </NavigationShell>
  );
};
