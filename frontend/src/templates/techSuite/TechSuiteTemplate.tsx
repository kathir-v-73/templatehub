import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Key, Layers, Shield, ShieldCheck, Sparkles, Terminal, Users } from 'lucide-react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { EditionCatalogCard, EditionCatalogGrid, EditionHeroStage, EditionLiveTicker } from '../shared/BespokeEditionFrame';
import { TECH25_CONFIGS } from './techData';
import '../shared/bespokeSuite.css';

type TechPage = 'home' | 'plans' | 'sandbox' | 'architecture' | 'demo' | 'portal';
type TechRole = 'workspace' | 'developer' | 'admin';

interface TechTicket {
  id: string;
  company: string;
  email: string;
  plan: string;
  status: 'Provisioned' | 'In Review' | 'Active';
}

const REGIONS = [
  { name: 'us-east-1 (N. Virginia)', latency: '11ms', uptime: '99.998%', status: 'Operational' },
  { name: 'eu-central-1 (Frankfurt)', latency: '16ms', uptime: '99.995%', status: 'Operational' },
  { name: 'ap-southeast-1 (Singapore)', latency: '19ms', uptime: '99.992%', status: 'Operational' },
];

export const TechSuiteTemplate: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = TECH25_CONFIGS[doc.id] || TECH25_CONFIGS['saas-corporate'];

  const [page, setPage] = useState<TechPage>('home');
  const [role, setRole] = useState<TechRole>('workspace');
  const [annual, setAnnual] = useState(true);
  const [sliderVal, setSliderVal] = useState(12);
  const [sandboxInput, setSandboxInput] = useState(cfg.sandboxPromptDefault);
  const [sandboxIdx, setSandboxIdx] = useState(0);
  const [sdkLang, setSdkLang] = useState<'ts' | 'py' | 'curl'>('ts');
  const [copiedSdk, setCopiedSdk] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(cfg.plans[1]?.name || cfg.plans[0].name);
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [demoDone, setDemoDone] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState(() => `sk_live_${cfg.domainId.replace(/-/g, '')}_9f42a8c1e`);

  const [tickets, setTickets] = useState<TechTicket[]>(() => {
    try {
      const raw = localStorage.getItem(`th_tech_tickets_${cfg.id}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      { id: 'WS-4401', company: 'Northstar FinTech', email: 'devops@northstar.io', plan: cfg.plans[1]?.name || 'Growth', status: 'Active' },
      { id: 'WS-4409', company: 'Veloce Robotics', email: 'eng@veloce.ai', plan: cfg.plans[2]?.name || 'Scale', status: 'Provisioned' },
    ];
  });

  useEffect(() => {
    ensureGoogleFontsLoaded([cfg.fontHeading, cfg.fontBody]);
  }, [cfg.fontHeading, cfg.fontBody]);

  useEffect(() => {
    setSandboxInput(cfg.sandboxPromptDefault);
    setPage('home');
    setDemoDone(null);
  }, [cfg.id]);

  const persistTickets = (next: TechTicket[]) => {
    setTickets(next);
    try { localStorage.setItem(`th_tech_tickets_${cfg.id}`, JSON.stringify(next)); } catch {}
  };

  const estMonthly = Math.round(sliderVal * cfg.unitPricePerSlider * (annual ? 0.8 : 1));

  const navItems = [
    { id: 'home', label: 'Overview', href: '#home', icon: 'home' },
    { id: 'sandbox', label: 'Live Sandbox', href: '#sandbox', icon: 'cpu' },
    { id: 'plans', label: 'Pricing', href: '#plans', icon: 'layers' },
    { id: 'architecture', label: 'SLA & Status', href: '#architecture', icon: 'shield' },
    { id: 'demo', label: 'Book Demo', href: '#demo', icon: 'calendar' },
    { id: 'portal', label: 'Dev Portal', href: '#portal', icon: 'lock' },
  ];

  const handleNav = (id: string) => {
    if (['home', 'plans', 'sandbox', 'architecture', 'demo', 'portal'].includes(id)) setPage(id as TechPage);
    else if (id === 'features') setPage('architecture');
    else if (id === 'interactive') setPage('sandbox');
    else setPage('plans');
  };

  const sdkSnippets: Record<'ts' | 'py' | 'curl', string> = {
    ts: `import { Client } from '@${cfg.domainId}/sdk';\nconst client = new Client({ apiKey: '${apiKey}' });\nconst res = await client.run({ query: ${JSON.stringify(sandboxInput)} });`,
    py: `from ${cfg.domainId.replace(/-/g, '_')} import Client\nclient = Client(api_key="${apiKey}")\nres = client.run(query=${JSON.stringify(sandboxInput)})`,
    curl: `curl -X POST https://api.${cfg.domainId}.io/v2/execute \\\n  -H "Authorization: Bearer ${apiKey}" \\\n  -d '{"query": ${JSON.stringify(sandboxInput)}}'`,
  };

  const heroContent = doc.sections.find((s) => s.type === 'hero')?.content;
  const activeBrand = doc.themeCustomized ? (doc.brandName || cfg.brandName) : cfg.brandName;
  const activeCta = doc.themeCustomized ? (doc.ctaLabel || cfg.ctaLabel) : cfg.ctaLabel;
  const activeHeadline = doc.themeCustomized && heroContent?.headline ? heroContent.headline : cfg.headline;
  const activeSubheadline = doc.themeCustomized && heroContent?.subheadline ? heroContent.subheadline : cfg.subheadline;
  const activeHeroImage = doc.themeCustomized && heroContent?.image ? heroContent.image : cfg.heroImage;

  const cssVars = (
    doc.themeCustomized
      ? {
          '--bs-bg': doc.theme.background,
          '--bs-surface': doc.theme.surface,
          '--bs-text': doc.theme.text,
          '--bs-muted': doc.theme.muted,
          '--bs-primary': doc.theme.primary,
          '--bs-accent': doc.theme.accent,
          '--bs-border': doc.theme.border,
          '--bs-heading': doc.theme.fontHeading,
          '--bs-body': doc.theme.fontBody,
          '--bs-radius': `${doc.theme.radius}px`,
        }
      : {
          '--bs-bg': cfg.palette.bg,
          '--bs-surface': cfg.palette.surface,
          '--bs-text': cfg.palette.text,
          '--bs-muted': cfg.palette.muted,
          '--bs-primary': cfg.palette.primary,
          '--bs-accent': cfg.palette.accent,
          '--bs-border': cfg.palette.border,
          '--bs-heading': cfg.fontHeading,
          '--bs-body': cfg.fontBody,
          '--bs-radius': '12px',
        }
  ) as React.CSSProperties;

  return (
    <div className="th-bs" data-edition={cfg.layoutId} style={cssVars}>
      <NavigationShell
        navMode={doc.navMode}
        brandName={activeBrand}
        logoIcon={doc.logoIcon || 'cpu'}
        navItems={navItems}
        ctaLabel={activeCta}
        activeNavId={page}
        onNavigate={handleNav}
      >
        <div className="th-bs-wrap">
          <EditionLiveTicker
            edition={cfg.layoutId}
            brandName={activeBrand}
            events={[...tickets.slice(0, 2).map((t) => `${t.id} (${t.status}): ${t.company}`), ...cfg.liveEvents]}
            quickActionLabel="Dev Portal"
            onQuickAction={() => setPage('portal')}
          />

          {page === 'home' && (
            <>
              <EditionHeroStage
                edition={cfg.layoutId}
                badge={cfg.badge}
                brandName={activeBrand}
                headline={activeHeadline}
                subheadline={activeSubheadline}
                ctaLabel={activeCta}
                secondaryLabel="View Pricing"
                heroImage={activeHeroImage}
                showcaseImage={cfg.showcaseImage}
                stats={cfg.stats}
                liveFeed={[...tickets.slice(0, 2).map((t) => `${t.company} · ${t.plan} (${t.status})`), ...cfg.liveEvents]}
                spotlightItems={cfg.plans.map((p) => ({ title: p.name, meta: p.monthlyPrice === 0 ? 'Free' : `$${p.monthlyPrice}/mo`, image: p.image }))}
                onPrimaryCta={() => setPage('sandbox')}
                onSecondaryCta={() => setPage('plans')}
                onQuickJump={(t) => {
                  if (t === 'portal') setPage('portal');
                  else if (t === 'interactive') setPage('sandbox');
                  else setPage('plans');
                }}
              />

              <EditionCatalogGrid
                edition={cfg.layoutId}
                items={cfg.plans.map((plan): EditionCatalogCard => ({
                  id: plan.id,
                  title: plan.name,
                  subtitle: plan.summary,
                  category: plan.tierBadge,
                  priceLabel: plan.monthlyPrice === 0 ? 'Free' : `$${plan.monthlyPrice}/mo`,
                  meta: plan.specs[0] || 'SLA Ready',
                  highlights: plan.specs,
                  image: plan.image,
                }))}
                actionLabel="Select Plan"
                onSelect={(card) => {
                  setSelectedPlan(card.title);
                  setPage('demo');
                }}
              />
            </>
          )}

          {page === 'sandbox' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="th-bs-badge"><Terminal size={13} /> Interactive Sandbox</span>
                <h2 style={{ fontSize: '1.55rem' }}>{cfg.sandboxTitle}</h2>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="th-bs-input" value={sandboxInput} onChange={(e) => setSandboxInput(e.target.value)} />
                  <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setSandboxIdx((i) => (i + 1) % cfg.sandboxOutputs.length)}>
                    Execute
                  </button>
                </div>
                <div style={{ padding: 16, borderRadius: 12, background: '#090D16', color: '#38BDF8', fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.55 }}>
                  <div>&gt; query: {sandboxInput}</div>
                  <div style={{ color: '#34D399', marginTop: 6 }}>✓ {cfg.sandboxOutputs[sandboxIdx]}</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {([['ts', 'TypeScript'], ['py', 'Python'], ['curl', 'cURL']] as const).map(([id, label]) => (
                      <button key={id} type="button" className={`th-bs-pill ${sdkLang === id ? 'is-active' : ''}`} onClick={() => setSdkLang(id)}>{label}</button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="th-bs-pill"
                    onClick={() => { try { navigator.clipboard.writeText(sdkSnippets[sdkLang]); } catch {} setCopiedSdk(true); setTimeout(() => setCopiedSdk(false), 1400); }}
                  >
                    <Copy size={12} style={{ display: 'inline', marginRight: 4 }} />{copiedSdk ? 'Copied' : 'Copy SDK'}
                  </button>
                </div>
                <pre style={{ margin: 0, padding: 14, borderRadius: 10, background: '#090D16', color: '#E2E8F0', fontSize: '0.78rem', overflowX: 'auto', lineHeight: 1.5 }}>
                  {sdkSnippets[sdkLang]}
                </pre>
              </div>
              <div className="th-bs-card">
                <img src={cfg.showcaseImage} alt={cfg.brandName} style={{ width: '100%', height: '100%', minHeight: 280, objectFit: 'cover' }} />
              </div>
            </div>
          )}

          {page === 'plans' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="th-bs-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <h2 style={{ fontSize: '1.6rem' }}>Usage &amp; Seat Scale Calculator</h2>
                    <p style={{ color: 'var(--bs-muted)', margin: '4px 0 0' }}>{cfg.sliderLabel}: <strong>{sliderVal}</strong></p>
                  </div>
                  <button type="button" className="th-bs-pill is-active" onClick={() => setAnnual(!annual)}>
                    {annual ? 'Annual Billing (20% Off)' : 'Monthly Billing'}
                  </button>
                </div>
                <input type="range" min={1} max={100} value={sliderVal} onChange={(e) => setSliderVal(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--bs-primary)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 12, background: 'color-mix(in srgb, var(--bs-primary) 12%, transparent)' }}>
                  <span style={{ fontWeight: 600 }}>Estimated Monthly Investment</span>
                  <strong style={{ fontSize: '1.45rem', color: 'var(--bs-primary)' }}>${estMonthly.toLocaleString()}/mo</strong>
                </div>
              </div>

              <div className="th-bs-grid-2">
                {cfg.plans.map((p) => (
                  <div key={p.id} className="th-bs-card" style={{ padding: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{p.name}</strong>
                      <strong style={{ color: 'var(--bs-primary)' }}>
                        {p.monthlyPrice === 0 ? 'Free' : `$${annual ? Math.round(p.monthlyPrice * 0.8) : p.monthlyPrice}/mo`}
                      </strong>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--bs-muted)', margin: '8px 0 12px' }}>{p.summary}</p>
                    <button type="button" className="th-bs-pill is-active" onClick={() => { setSelectedPlan(p.name); setPage('demo'); }}>
                      Start With {p.name}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'architecture' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="th-bs-card" style={{ padding: 24 }}>
                <span className="th-bs-badge"><Shield size={13} /> Enterprise Specifications &amp; SLA</span>
                <h2 style={{ fontSize: '1.65rem', marginBottom: 14 }}>Platform Architecture Matrix</h2>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid var(--bs-border)' }}>
                        <th style={{ padding: '10px 12px' }}>Capability</th>
                        <th style={{ padding: '10px 12px' }}>Target SLA</th>
                        <th style={{ padding: '10px 12px' }}>Scale</th>
                        <th style={{ padding: '10px 12px' }}>Security / Compliance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cfg.matrixRows.map((row, idx) => (
                        <tr key={idx} style={{ borderBottom: '1px solid var(--bs-border)' }}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} style={{ padding: '12px', fontWeight: cIdx === 0 ? 700 : 400 }}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="th-bs-grid-3">
                {REGIONS.map((reg) => (
                  <div key={reg.name} className="th-bs-card" style={{ padding: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <strong style={{ fontSize: '0.92rem' }}>{reg.name}</strong>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#10b981' }}>● {reg.status}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--bs-muted)' }}>Latency: {reg.latency} · 90d Uptime: {reg.uptime}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'demo' && (
            <div className="th-bs-card" style={{ padding: 28, maxWidth: 700, margin: '0 auto' }}>
              <span className="th-bs-badge"><Sparkles size={13} /> Architecture Walkthrough</span>
              <h2 style={{ fontSize: '1.7rem', marginBottom: 8 }}>Request Trial / Demo for {selectedPlan}</h2>
              <p style={{ color: 'var(--bs-muted)', marginBottom: 18 }}>Talk directly with a solutions engineer at {activeBrand}.</p>
              {demoDone ? (
                <div style={{ padding: 18, borderRadius: 12, border: '1px solid #10b981', background: 'rgba(16,185,129,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#10b981' }}>
                    <CheckCircle2 size={18} /> Sandbox Provisioned &amp; Added to Dev Portal
                  </div>
                  <p style={{ margin: '6px 0 12px' }}>{demoDone}</p>
                  <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('portal')}>
                    Open Dev &amp; Admin Portal
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const id = `WS-${Math.floor(1000 + Math.random() * 9000)}`;
                    persistTickets([{ id, company: companyName || 'Team', email: workEmail, plan: selectedPlan, status: 'Provisioned' }, ...tickets]);
                    setDemoDone(`Provisioned ${selectedPlan} trial workspace (${id}) for ${companyName || 'Team'} (${workEmail}).`);
                  }}
                  style={{ display: 'grid', gap: 14 }}
                >
                  <input className="th-bs-input" placeholder="Company / Team Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
                  <input type="email" className="th-bs-input" placeholder="Work Email" value={workEmail} onChange={(e) => setWorkEmail(e.target.value)} required />
                  <button type="submit" className="th-bs-btn th-bs-btn-primary">Launch Workspace &amp; Book Demo</button>
                </form>
              )}
            </div>
          )}

          {page === 'portal' && (
            <div className="th-bs-card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <div>
                  <span className="th-bs-badge"><Users size={13} /> Workspace &amp; API Control Plane</span>
                  <h2 style={{ fontSize: '1.6rem' }}>{activeBrand} Role Portal</h2>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {([
                    ['workspace', 'Customer Workspace'],
                    ['developer', 'API Keys & Webhooks'],
                    ['admin', 'Solutions Admin'],
                  ] as [TechRole, string][]).map(([r, label]) => (
                    <button key={r} type="button" className={`th-bs-pill ${role === r ? 'is-active' : ''}`} onClick={() => setRole(r)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {role === 'developer' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-muted)' }}>PRODUCTION SECRET KEY</div>
                      <code style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--bs-primary)' }}>{apiKey}</code>
                    </div>
                    <button
                      type="button"
                      className="th-bs-btn th-bs-btn-outline"
                      onClick={() => setApiKey(`sk_live_${cfg.domainId.replace(/-/g, '')}_${Math.random().toString(36).slice(2, 10)}`)}
                    >
                      <Key size={15} /> Rotate API Key
                    </button>
                  </div>
                  <div style={{ padding: 16, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)' }}>
                    <strong>Active Webhook Endpoint:</strong> <code>https://hooks.{cfg.domainId}.io/events</code> · Status: <span style={{ color: '#10b981', fontWeight: 700 }}>200 OK (Last delivery 4s ago)</span>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {tickets.map((t) => (
                    <div key={t.id} style={{ padding: 16, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{t.id} · {t.company}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--bs-muted)', marginTop: 4 }}>{t.email} · Plan: {t.plan}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="th-bs-badge" style={{ marginBottom: 0 }}>{t.status}</span>
                        {role === 'admin' && t.status !== 'Active' && (
                          <button
                            type="button"
                            className="th-bs-pill is-active"
                            onClick={() => persistTickets(tickets.map((x) => x.id === t.id ? { ...x, status: 'Active' } : x))}
                          >
                            <ShieldCheck size={12} style={{ display: 'inline', marginRight: 4 }} /> Activate Tenant
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </NavigationShell>
    </div>
  );
};
