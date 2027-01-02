import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, Key, Layers, Shield, ShieldCheck, Sparkles, Terminal, Users } from 'lucide-react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { EditionCatalogCard, EditionCatalogGrid, EditionHeroStage, EditionLiveTicker } from '../shared/BespokeEditionFrame';
import { TECH25_CONFIGS } from './techData';
import '../shared/bespokeSuite.css';

type TechPage =
  | 'home'
  | 'about'
  | 'solutions'
  | 'plans'
  | 'plan-detail'
  | 'sandbox'
  | 'architecture'
  | 'docs'
  | 'customers'
  | 'security'
  | 'demo'
  | 'portal'
  | 'contact';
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
  const [contactSent, setContactSent] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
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
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'solutions', label: 'Solutions', href: '#solutions', icon: 'layers' },
    { id: 'sandbox', label: 'Sandbox', href: '#sandbox', icon: 'cpu' },
    { id: 'plans', label: 'Pricing', href: '#plans', icon: 'chart' },
    { id: 'docs', label: 'API Docs', href: '#docs', icon: 'book' },
    { id: 'demo', label: 'Book Demo', href: '#demo', icon: 'calendar' },
    { id: 'portal', label: 'Dev Portal', href: '#portal', icon: 'lock' },
  ];

  const handleNav = (id: string) => {
    if (['home', 'about', 'solutions', 'plans', 'plan-detail', 'sandbox', 'architecture', 'docs', 'customers', 'security', 'demo', 'portal', 'contact'].includes(id)) {
      setPage(id as TechPage);
    } else if (id === 'features') setPage('architecture');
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

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
            {([
              ['home', 'Home'],
              ['about', 'About & Roadmap'],
              ['solutions', 'Solutions'],
              ['sandbox', 'Live Sandbox'],
              ['plans', 'Pricing'],
              ['plan-detail', 'Plan Detail'],
              ['architecture', 'SLA & Regions'],
              ['docs', 'API & Integrations'],
              ['customers', 'Case Studies'],
              ['security', 'Security & Trust'],
              ['demo', 'Book Demo'],
              ['portal', 'Dev Portal'],
              ['contact', 'Support & FAQ'],
            ] as [TechPage, string][]).map(([pid, lbl]) => (
              <button key={pid} type="button" className={`th-bs-pill ${page === pid ? 'is-active' : ''}`} onClick={() => setPage(pid)}>
                {lbl}
              </button>
            ))}
          </div>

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
                actionLabel="Inspect Plan"
                onSelect={(card) => {
                  setSelectedPlan(card.title);
                  setPage('plan-detail');
                }}
              />
            </>
          )}

          {page === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="th-bs-grid-2">
                <div className="th-bs-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span className="th-bs-badge">{cfg.badge}</span>
                  <h2 style={{ fontSize: '1.8rem' }}>Engineering Mission at {activeBrand}</h2>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>{cfg.subheadline}</p>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>Built for engineering velocity, strict data residency, and predictable usage economics across global edge regions.</p>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('sandbox')}>Open Live Sandbox</button>
                    <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setPage('security')}>Trust Center</button>
                  </div>
                </div>
                <div className="th-bs-card">
                  <img src={cfg.showcaseImage} alt={activeBrand} style={{ width: '100%', height: '100%', minHeight: 300, objectFit: 'cover' }} />
                </div>
              </div>
              <div className="th-bs-stats">
                {cfg.stats.map((st) => (
                  <div key={st.label} className="th-bs-card" style={{ padding: 18 }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--bs-primary)' }}>{st.value}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--bs-muted)' }}>{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'solutions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h2 style={{ fontSize: '1.75rem' }}>Industry Solutions &amp; Core Capabilities</h2>
              <div className="th-bs-grid-2">
                {cfg.plans.map((p) => (
                  <div key={p.id} className="th-bs-card" style={{ padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
                    <img src={p.image} alt={p.name} style={{ width: 120, height: 100, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                    <div>
                      <span className="th-bs-badge" style={{ marginBottom: 4 }}>{p.tierBadge}</span>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{p.name}</h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '0 0 8px' }}>{p.summary}</p>
                      <button type="button" className="th-bs-pill is-active" onClick={() => { setSelectedPlan(p.name); setPage('plan-detail'); }}>Inspect Specs →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'plan-detail' && (() => {
            const p = cfg.plans.find((x) => x.name === selectedPlan) || cfg.plans[0];
            return (
              <div className="th-bs-grid-2">
                <div className="th-bs-card">
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', minHeight: 320, objectFit: 'cover' }} />
                </div>
                <div className="th-bs-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <span className="th-bs-badge">{p.tierBadge}</span>
                  <h2 style={{ fontSize: '1.8rem' }}>{p.name}</h2>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--bs-primary)' }}>{p.monthlyPrice === 0 ? 'Free Tier' : `$${p.monthlyPrice} / mo`}</div>
                  <p style={{ color: 'var(--bs-muted)' }}>{p.summary}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {p.specs.map((s) => <span key={s} className="th-bs-pill">{s}</span>)}
                  </div>
                  <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                    <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('demo')}>Provision {p.name}</button>
                    <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setPage('plans')}>Compare All Plans</button>
                  </div>
                </div>
              </div>
            );
          })()}

          {page === 'docs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h2 style={{ fontSize: '1.75rem' }}>REST &amp; SDK API Reference</h2>
              <div className="th-bs-grid-2">
                {[
                  { method: 'POST', path: '/v2/execute', desc: 'Execute real-time telemetry, inference, or workflow pipeline with idempotency key.' },
                  { method: 'GET', path: '/v2/workspaces/{id}/metrics', desc: 'Retrieve p50/p95 latency histograms and token/event quotas.' },
                  { method: 'POST', path: '/v2/webhooks/verify', desc: 'Verify HMAC-SHA256 webhook payload signatures from edge nodes.' },
                  { method: 'PUT', path: '/v2/policies/rbac', desc: 'Sync SAML 2.0 / SCIM team roles and rotation rules programmatically.' },
                ].map((ep) => (
                  <div key={ep.path} className="th-bs-card" style={{ padding: 20 }}>
                    <span className="th-bs-badge">{ep.method}</span>
                    <div style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.95rem', marginBottom: 6 }}>{ep.path}</div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: 0 }}>{ep.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'customers' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h2 style={{ fontSize: '1.75rem' }}>Customer Case Studies &amp; Benchmarks</h2>
              <div className="th-bs-grid-3">
                {[
                  { org: 'Northstar FinTech', metric: '42% Faster Releases', quote: `${activeBrand} unified our telemetry and security policies in one weekend.` },
                  { org: 'Veloce Robotics', metric: '99.99% Global SLA', quote: 'Zero cold starts across US, EU, and Singapore edge regions.' },
                  { org: 'KitePay Commerce', metric: '$48K/yr Saved', quote: 'Replaced 4 legacy vendors while improving p95 API latency.' },
                ].map((cs) => (
                  <div key={cs.org} className="th-bs-card" style={{ padding: 22 }}>
                    <span className="th-bs-badge">{cs.metric}</span>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{cs.org}</h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--bs-muted)', margin: 0 }}>&ldquo;{cs.quote}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'security' && (
            <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <span className="th-bs-badge"><ShieldCheck size={14} /> Trust &amp; Compliance Center</span>
              <h2 style={{ fontSize: '1.7rem' }}>Zero-Trust Architecture &amp; Audits</h2>
              <div className="th-bs-grid-3">
                {[
                  { title: 'SOC 2 Type II', desc: 'Continuous automated control monitoring and annual independent CPA audit.' },
                  { title: 'ISO 27001 & GDPR', desc: 'Strict EU/US/APAC data residency pinning with automatic PII redaction.' },
                  { title: 'TLS 1.3 & AES-256', desc: 'Customer-managed KMS encryption keys and hardware-backed secret rotation.' },
                ].map((sec) => (
                  <div key={sec.title} style={{ padding: 16, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)' }}>
                    <strong>{sec.title}</strong>
                    <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '6px 0 0' }}>{sec.desc}</p>
                  </div>
                ))}
              </div>
            </div>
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

          {page === 'contact' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="th-bs-badge">Support &amp; Technical FAQs</span>
                <h2 style={{ fontSize: '1.6rem' }}>Engineering Help &amp; SLAs</h2>
                {[
                  { q: 'How fast can we rotate API keys without downtime?', a: 'Dual-key grace periods let you roll keys in Dev Portal with zero dropped traffic.' },
                  { q: 'Do you support SAML 2.0 SSO and SCIM?', a: 'Yes, Enterprise plans include Okta, Azure AD, and Google Workspace SCIM sync.' },
                  { q: 'Can we self-host or pin EU data residency?', a: 'Yes, choose us-east-1, eu-central-1, or ap-southeast-1 at workspace creation.' },
                ].map((f, idx) => (
                  <div key={idx} style={{ border: '1px solid var(--bs-border)', borderRadius: 10, padding: 12 }}>
                    <button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', color: 'inherit', fontWeight: 700, cursor: 'pointer' }}>
                      {f.q}
                    </button>
                    {openFaq === idx && <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '8px 0 0' }}>{f.a}</p>}
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); setContactSent(`Support ticket opened for ${activeBrand}. Solutions architect assigned (Demo).`); }}
                className="th-bs-card"
                style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <h3 style={{ fontSize: '1.3rem' }}>Contact Solutions Engineering</h3>
                <input required className="th-bs-input" placeholder="Name" />
                <input required type="email" className="th-bs-input" placeholder="Work Email" />
                <textarea required rows={4} className="th-bs-input" placeholder="Architecture question, volume estimate, or security questionnaire..." />
                <button type="submit" className="th-bs-btn th-bs-btn-primary">Submit Ticket (Demo)</button>
                {contactSent && <div style={{ color: '#10b981', fontWeight: 700 }}>✓ {contactSent}</div>}
              </form>
            </div>
          )}
        </div>
      </NavigationShell>
    </div>
  );
};
