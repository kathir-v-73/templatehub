import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { IntAuthScreen, IntRolePanels } from './IntAuthAndPanels';
import { IntUniqueFeatures } from './IntUniqueFeatures';
import { IntSession, canAccessIntPanel, readIntSession, writeIntSession } from './intAuthService';
import { createInitialIntState, loadIntSharedSync, saveIntShared } from './intStore';
import { IntPageId, IntProject, IntSharedState, IntTemplateConfig } from './intTypes';
import './intUI.css';

const VALID_INT_PAGES = new Set<IntPageId>([
  'home', 'about', 'services', 'portfolio', 'project-detail', 'ideas',
  'packages', 'estimate', 'consult', 'tracking', 'contact',
  'login', 'client', 'designer', 'admin', 'unique', 'not-found',
]);

function readIntHash(): IntPageId {
  if (window.location.hash === '#sec-cta') return 'consult';
  const m = window.location.hash.match(/p=([a-z0-9-]+)/i);
  if (!m) return 'home';
  const cand = m[1] as IntPageId;
  return VALID_INT_PAGES.has(cand) ? cand : 'not-found';
}

export const IntSuiteTemplate: React.FC<{ doc: TemplateDocument; config: IntTemplateConfig }> = ({ doc, config }) => {
  const [page, setPage] = useState<IntPageId>(readIntHash);
  const [session, setSession] = useState<IntSession | null>(() => readIntSession(config.id));
  const [shared, setShared] = useState<IntSharedState | null>(() => loadIntSharedSync(config));
  const [selectedProjId, setSelectedProjId] = useState<string>(config.projects[0].id);

  // Saved Ideas
  const savedKey = `th_int_ideas_${config.id}`;
  const [savedIdeas, setSavedIdeas] = useState<string[]>(() => {
    try { const r = localStorage.getItem(savedKey); return r ? JSON.parse(r) : [config.ideas[0].id]; } catch { return []; }
  });

  // Portfolio Filters (preserved on Back)
  const [roomFilter, setRoomFilter] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All');
  const [maxBudget, setMaxBudget] = useState(3000000);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  // Before/After slider on Home
  const [baPct, setBaPct] = useState(50);

  // Consult + Floor Plan Upload (Simulated)
  const [conName, setConName] = useState('');
  const [conEmail, setConEmail] = useState('');
  const [conScope, setConScope] = useState('Living Room + Kitchen');
  const [planFile, setPlanFile] = useState('sample-floorplan-2bhk.pdf (Simulated)');
  const [conErr, setConErr] = useState<string | null>(null);

  // Quick Cost Estimate
  const [estSqFt, setEstSqFt] = useState(1100);
  const [estRate, setEstRate] = useState(config.packages[0].ratePerSqFt);

  const [toast, setToast] = useState<string | null>(null);
  const scrollRef = useRef<Record<string, number>>({});
  const isPopRef = useRef(false);

  useEffect(() => {
    ensureGoogleFontsLoaded([config.theme.headingFont, config.theme.bodyFont]);
  }, [config.theme.headingFont, config.theme.bodyFont]);

  useEffect(() => {
    if (!shared) {
      createInitialIntState(config).then((init) => {
        setShared(init);
        saveIntShared(config.id, init);
      });
    }
  }, [config, shared]);

  useEffect(() => {
    const onHash = () => {
      isPopRef.current = true;
      setSession(readIntSession(config.id));
      const next = readIntHash();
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

  const navigateTo = (next: IntPageId, projId?: string) => {
    scrollRef.current[page] = window.scrollY;
    if (projId) setSelectedProjId(projId);
    setPage(next);
    if (window.location.hash !== `#p=${next}`) {
      window.location.hash = `p=${next}`;
    }
    if (!isPopRef.current) window.scrollTo(0, 0);
  };

  const updateShared = (next: IntSharedState) => {
    setShared(next);
    saveIntShared(config.id, next);
  };

  const toggleSaveIdea = (id: string) => {
    const next = savedIdeas.includes(id) ? savedIdeas.filter((x) => x !== id) : [...savedIdeas, id];
    setSavedIdeas(next);
    try { localStorage.setItem(savedKey, JSON.stringify(next)); } catch {}
    showToast(savedIdeas.includes(id) ? 'Removed idea.' : 'Idea saved to Mood List.');
  };

  const projects = shared?.projects || config.projects;
  const activeProject = projects.find((p) => p.id === selectedProjId) || projects[0];
  const stylesList = useMemo(() => Array.from(new Set(projects.map((p) => p.style))), [projects]);

  const filteredPortfolio = useMemo(() => {
    return projects.filter((p) => {
      if (roomFilter !== 'All' && p.room !== roomFilter) return false;
      if (styleFilter !== 'All' && p.style !== styleFilter) return false;
      if (p.budget > maxBudget) return false;
      return true;
    });
  }, [projects, roomFilter, styleFilter, maxBudget]);

  const accountTarget: IntPageId = session ? session.role : 'login';
  const accessCheck = canAccessIntPanel(session, page);

  const navItems = [
    { id: 'home', label: 'Home', href: '#p=home', icon: 'home' },
    { id: 'portfolio', label: 'Portfolio', href: '#p=portfolio', icon: 'grid' },
    { id: 'unique', label: config.uniqueFeature.navLabel, href: '#p=unique', icon: 'sparkles' },
    { id: 'packages', label: 'Packages', href: '#p=packages', icon: 'layers' },
    { id: 'estimate', label: 'Estimate', href: '#p=estimate', icon: 'wallet' },
    { id: accountTarget, label: session ? session.role.toUpperCase() : 'Sign In', href: `#p=${accountTarget}`, icon: 'user' },
  ];

  const renderProjectCard = (p: IntProject) => (
    <article key={p.id} style={{ background: config.theme.surface, border: `1px solid ${config.theme.border}`, borderRadius: config.theme.radius, padding: 14, display: 'grid', gap: 10 }}>
      <div style={{ position: 'relative' }}>
        <img src={p.image} alt={`${p.title} — Design concept`} loading="lazy" style={{ width: '100%', height: 185, objectFit: 'cover', borderRadius: Math.max(6, config.theme.radius - 2) }} />
        <span style={{ position: 'absolute', top: 8, left: 8, padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 800, background: config.theme.primary, color: '#FFFFFF' }}>{p.room}</span>
        <span style={{ position: 'absolute', bottom: 8, right: 8, padding: '2px 7px', borderRadius: 6, fontSize: 10, fontWeight: 700, background: 'rgba(0,0,0,0.65)', color: '#FFFFFF' }}>Design concept</span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 700, color: config.theme.primary }}>{p.style} · {p.areaSqFt} sq ft</div>
      <h3 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 17 }}>{p.title}</h3>
      <strong>Sample Budget: ₹{p.budget.toLocaleString('en-IN')}</strong>
      <button type="button" className="int-btn" onClick={() => navigateTo('project-detail', p.id)} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>View Concept</button>
    </article>
  );

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={config.brandName}
      logoIcon="sparkles"
      navItems={navItems}
      activeNavId={page}
      onNavigate={(id: string) => {
        if (id === 'cta' || id === 'sec-cta' || id === 'interactive') return navigateTo('consult');
        navigateTo(id as IntPageId);
      }}
      ctaLabel="Book Consult"
    >
      <div className="int-root" style={{ background: config.theme.bg, color: config.theme.text, fontFamily: config.theme.bodyFont }}>
        <div style={{ background: config.theme.surfaceAlt, borderBottom: `1px solid ${config.theme.border}`, padding: '8px 16px', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span>Design Concepts Only (Not Completed Work) · Sample Projects &amp; Prices</span>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {([['about', 'About'], ['services', 'Services'], ['ideas', `Ideas (${savedIdeas.length})`], ['tracking', 'Tracking'], ['contact', 'Contact']] as const).map(([id, lbl]) => (
              <button key={id} type="button" onClick={() => navigateTo(id)} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>{lbl}</button>
            ))}
          </div>
        </div>

        <main className="int-container">
          {toast && <div role="status" style={{ position: 'fixed', bottom: 72, right: 16, zIndex: 70, padding: '10px 16px', borderRadius: 10, background: '#0F172A', color: '#FFFFFF', fontSize: 14, fontWeight: 700 }}>{toast}</div>}

          {!accessCheck.ok && (
            <div role="alert" style={{ padding: 24, borderRadius: config.theme.radius, background: '#FEE2E2', color: '#991B1B', border: '1px solid #FCA5A5', display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Access Restricted (403)</h1>
              <p style={{ margin: 0, fontWeight: 600 }}>{accessCheck.reason}</p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="int-btn" onClick={() => navigateTo('login')} style={{ background: '#991B1B', color: '#FFFFFF', borderRadius: 8 }}>Sign In</button>
                <button type="button" className="int-btn" onClick={() => navigateTo('home')} style={{ background: '#FFFFFF', color: '#991B1B', borderRadius: 8 }}>Home</button>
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
                    <button type="button" className="int-btn" onClick={() => navigateTo('portfolio')} style={{ background: config.theme.accent, color: '#111827', borderRadius: 8 }}>{config.heroCta}</button>
                    <button type="button" className="int-btn" onClick={() => navigateTo('unique')} style={{ background: 'rgba(255,255,255,0.16)', color: config.theme.heroText, borderRadius: 8 }}>Open {config.uniqueFeature.navLabel}</button>
                  </div>
                </div>
                <div style={{ position: 'relative' }}>
                  <img src={config.heroImage} alt={`${config.brandName} — Design concept`} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: config.theme.radius }} />
                  <span style={{ position: 'absolute', bottom: 8, right: 8, padding: '2px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: 'rgba(0,0,0,0.65)', color: '#FFFFFF' }}>Design concept</span>
                </div>
              </section>

              <section>
                <h2 style={{ margin: '0 0 14px', fontFamily: config.theme.headingFont }}>Featured Room Concepts ({projects.length})</h2>
                <div className="int-grid">{projects.map(renderProjectCard)}</div>
              </section>

              {/* Same-Layout Before/After Slider */}
              <section style={{ background: config.theme.surface, padding: 20, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
                <h2 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Same-Room Before &amp; After Transformation (Design Concept)</h2>
                <div style={{ position: 'relative', height: 250, borderRadius: config.theme.radius, overflow: 'hidden', border: `1px solid ${config.theme.border}` }}>
                  <img src="/images/open-source/interior-design/3.jpg" alt="After Concept (Same Layout)" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, width: `${baPct}%`, overflow: 'hidden', borderRight: '3px solid #FFFFFF' }}>
                    <img src="/images/open-source/interior-design/6.jpg" alt="Before Shell (Same Layout)" style={{ width: 520, maxWidth: 'none', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>
                <input type="range" aria-label="Before after slider" min={10} max={90} value={baPct} onChange={(e) => setBaPct(Number(e.target.value))} />
              </section>
            </div>
          )}

          {accessCheck.ok && page === 'about' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <h1 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>About {config.brandName}</h1>
              <p>{config.tagline}</p>
              {config.testimonials.map((t, i) => <p key={i}>"{t.quote}" — <strong>{t.name}</strong> ({t.role})</p>)}
            </div>
          )}

          {accessCheck.ok && page === 'services' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Interior Design Services</h1>
              {config.services.map((s, i) => (
                <div key={i} style={{ background: config.theme.surface, padding: 18, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                  <h3 style={{ margin: '0 0 6px' }}>{s.title}</h3><p style={{ margin: 0, color: config.theme.muted }}>{s.desc}</p>
                </div>
              ))}
            </div>
          )}

          {accessCheck.ok && page === 'portfolio' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Portfolio Concepts ({filteredPortfolio.length})</h1>
                <button type="button" className="int-btn" onClick={() => setFilterSheetOpen(true)} style={{ background: config.theme.surfaceAlt, color: config.theme.text, border: `1px solid ${config.theme.border}`, borderRadius: 8 }}>Filters</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                <select aria-label="Filter Room" className="int-select" value={roomFilter} onChange={(e) => setRoomFilter(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">All Rooms</option><option>Living Room</option><option>Bedroom</option><option>Kitchen</option><option>Bathroom</option><option>Office</option>
                </select>
                <select aria-label="Filter Style" className="int-select" value={styleFilter} onChange={(e) => setStyleFilter(e.target.value)} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">All Styles</option>{stylesList.map((s) => <option key={s}>{s}</option>)}
                </select>
                <input type="number" aria-label="Max Budget" className="int-input" value={maxBudget} onChange={(e) => setMaxBudget(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface }} />
              </div>
              {filterSheetOpen && (
                <div className="int-sheet-backdrop" onClick={() => setFilterSheetOpen(false)}>
                  <div className="int-sheet-card" style={{ background: config.theme.surface, color: config.theme.text, display: 'grid', gap: 12 }} onClick={(e) => e.stopPropagation()}>
                    <h3 style={{ margin: 0 }}>Filter Concepts</h3>
                    <button type="button" className="int-btn" onClick={() => { setRoomFilter('All'); setStyleFilter('All'); setMaxBudget(3000000); setFilterSheetOpen(false); }} style={{ background: config.theme.primary, color: '#FFFFFF' }}>Reset &amp; Apply</button>
                  </div>
                </div>
              )}
              <div className="int-grid">{filteredPortfolio.map(renderProjectCard)}</div>
            </div>
          )}

          {accessCheck.ok && page === 'project-detail' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 14 }}>
              <img src={activeProject.image} alt={`${activeProject.title} — Design concept`} style={{ width: '100%', maxHeight: 320, objectFit: 'cover', borderRadius: config.theme.radius }} />
              <div style={{ fontSize: 12, fontWeight: 800, color: config.theme.primary }}>{activeProject.room} · {activeProject.style} · Design concept (not completed work)</div>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>{activeProject.title}</h1>
              <div style={{ fontSize: 20, fontWeight: 800 }}>Sample Budget: ₹{activeProject.budget.toLocaleString('en-IN')} ({activeProject.areaSqFt} sq ft)</div>
              <p style={{ margin: 0 }}>{activeProject.description}</p>
              <div><strong>Materials Palette:</strong> {activeProject.materials.join(' · ')}</div>
              <button type="button" className="int-btn" onClick={() => navigateTo('consult')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Book Consultation for This Concept</button>
            </div>
          )}

          {accessCheck.ok && page === 'ideas' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Design Ideas &amp; Material Boards ({savedIdeas.length} Saved)</h1>
              <div className="int-grid">
                {config.ideas.map((idItem) => (
                  <div key={idItem.id} style={{ background: config.theme.surface, padding: 14, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 8 }}>
                    <img src={idItem.image} alt={`${idItem.title} — Design concept`} style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 8 }} />
                    <strong>{idItem.title}</strong>
                    <button type="button" className="int-btn" onClick={() => toggleSaveIdea(idItem.id)} style={{ background: savedIdeas.includes(idItem.id) ? config.theme.primary : config.theme.surfaceAlt, color: savedIdeas.includes(idItem.id) ? '#FFFFFF' : config.theme.text, borderRadius: 8 }}>
                      {savedIdeas.includes(idItem.id) ? '♥ Saved Idea' : '♡ Save Idea'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'packages' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Interior Design Packages (Sample)</h1>
              {(shared?.packages || config.packages).map((pk) => (
                <div key={pk.name} style={{ background: config.theme.surface, padding: 18, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                  <h3 style={{ margin: '0 0 6px' }}>{pk.name} — ₹{pk.ratePerSqFt}/sq ft</h3>
                  <p style={{ margin: 0, color: config.theme.muted }}>{pk.includes}</p>
                </div>
              ))}
            </div>
          )}

          {accessCheck.ok && page === 'estimate' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Quick Home Cost Estimate (Sample)</h1>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Carpet Area (sq ft)<input type="number" className="int-input" value={estSqFt} onChange={(e) => setEstSqFt(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} /></label>
                <label style={{ display: 'grid', gap: 4, fontSize: 14 }}>Package Rate (₹/sq ft)<input type="number" className="int-input" value={estRate} onChange={(e) => setEstRate(Math.max(0, Number(e.target.value) || 0))} style={{ border: `1px solid ${config.theme.border}` }} /></label>
              </div>
              <div style={{ padding: 14, borderRadius: 10, background: config.theme.surfaceAlt }}>
                Estimated Project Budget (Sample): <strong style={{ fontSize: 22, color: config.theme.primary }}>₹{(estSqFt * estRate).toLocaleString('en-IN')}</strong>
              </div>
            </div>
          )}

          {accessCheck.ok && page === 'consult' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Book Consultation &amp; Upload Floor Plan (Demo)</h1>
              <p style={{ margin: 0, fontSize: 13, color: config.theme.muted }}>Simulated upload only — do not attach real personal or property deed files.</p>
              {conErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{conErr}</div>}
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!shared) return;
                  if (conName.trim().length < 2) return setConErr('Enter your name.');
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(conEmail.trim())) return setConErr('Enter valid email.');
                  setConErr(null);
                  updateShared({
                    ...shared,
                    leads: [{ id: `INQ-${Math.floor(100 + Math.random() * 899)}`, name: conName.trim(), email: conEmail.trim().toLowerCase(), roomScope: conScope, floorPlanFile: planFile, status: 'New', createdAt: new Date().toISOString().slice(0, 10) }, ...shared.leads],
                  });
                  setConName('');
                  setConEmail('');
                  showToast('Consultation & simulated floor plan sent to Designer Panel.');
                }}
                style={{ display: 'grid', gap: 10 }}
              >
                <input type="text" className="int-input" placeholder="Your Name *" value={conName} onChange={(e) => setConName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="email" className="int-input" placeholder="Email Address *" value={conEmail} onChange={(e) => setConEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="text" className="int-input" placeholder="Rooms / Scope" value={conScope} onChange={(e) => setConScope(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <select aria-label="Select Sample Floor Plan" className="int-select" value={planFile} onChange={(e) => setPlanFile(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}>
                  <option>sample-floorplan-2bhk.pdf (Simulated)</option>
                  <option>sample-floorplan-3bhk.pdf (Simulated)</option>
                  <option>sample-office-shell.dwg (Simulated)</option>
                </select>
                <button type="submit" className="int-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Submit Consultation Request</button>
              </form>
            </div>
          )}

          {accessCheck.ok && page === 'tracking' && (
            <div style={{ display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Design Project Tracking</h1>
              {(shared?.updates || []).map((u) => (
                <div key={u.id} style={{ background: config.theme.surface, padding: 16, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                  <strong>{u.projectTitle}</strong> — {u.stage} ({u.pct}%) · {u.conceptNote}
                </div>
              ))}
            </div>
          )}

          {accessCheck.ok && page === 'contact' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <h1 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>Contact &amp; FAQs</h1>
              <p>Helpline: {config.helpline} · Email: {config.email}</p>
              {config.faqs.map((f, i) => <div key={i}><strong>{f.q}</strong><p style={{ color: config.theme.muted }}>{f.a}</p></div>)}
            </div>
          )}

          {accessCheck.ok && page === 'unique' && (
            <IntUniqueFeatures cfg={config} onConsult={() => navigateTo('consult')} />
          )}

          {accessCheck.ok && page === 'login' && shared && (
            <IntAuthScreen
              cfg={config}
              state={shared}
              onUpdateState={updateShared}
              onLoginSuccess={(sess) => {
                setSession(sess);
                writeIntSession(config.id, sess);
                navigateTo(sess.role);
              }}
              onNavigate={(p) => navigateTo(p)}
            />
          )}

          {accessCheck.ok && (page === 'client' || page === 'designer' || page === 'admin') && session && shared && (
            <IntRolePanels
              cfg={config}
              session={session}
              state={shared}
              panelRole={page}
              onUpdateState={updateShared}
              onSignOut={() => {
                setSession(null);
                writeIntSession(config.id, null);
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
              <button type="button" className="int-btn" onClick={() => navigateTo('home')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Back to Home</button>
            </div>
          )}
        </main>

        <nav className="int-mobile-bottom" aria-label="Interior Mobile Navigation" style={{ background: config.theme.surface, color: config.theme.text }}>
          <button type="button" className="int-bottom-item" onClick={() => navigateTo('home')} style={{ color: page === 'home' ? config.theme.primary : config.theme.muted }}><span>⌂</span><span>Home</span></button>
          <button type="button" className="int-bottom-item" onClick={() => navigateTo('portfolio')} style={{ color: page === 'portfolio' ? config.theme.primary : config.theme.muted }}><span>▦</span><span>Portfolio</span></button>
          <button type="button" className="int-bottom-item" onClick={() => navigateTo('unique')} style={{ color: page === 'unique' ? config.theme.primary : config.theme.muted }}><span>✦</span><span>{config.uniqueFeature.navLabel.split(' ')[0]}</span></button>
          <button type="button" className="int-bottom-item" onClick={() => navigateTo('ideas')} style={{ color: page === 'ideas' ? config.theme.primary : config.theme.muted }}><span>♥</span><span>Ideas ({savedIdeas.length})</span></button>
          <button type="button" className="int-bottom-item" onClick={() => navigateTo(accountTarget)} style={{ color: page === 'login' || page === 'client' || page === 'designer' || page === 'admin' ? config.theme.primary : config.theme.muted }}><span>◎</span><span>Account</span></button>
        </nav>
      </div>
    </NavigationShell>
  );
};
