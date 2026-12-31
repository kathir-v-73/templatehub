import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Flame, Heart, QrCode, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { EditionCatalogCard, EditionCatalogGrid, EditionHeroStage, EditionLiveTicker } from '../shared/BespokeEditionFrame';
import { FITNESS25_CONFIGS } from './fitnessData';
import '../shared/bespokeSuite.css';

type FitPage = 'home' | 'programs' | 'schedule' | 'calculator' | 'join' | 'portal' | 'saved';
type FitRole = 'member' | 'coach' | 'manager';

interface FitMembershipRecord {
  passId: string;
  memberName: string;
  email: string;
  plan: string;
  bookedClasses: string[];
  status: 'Active' | 'Paused';
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const FitnessSuiteTemplate: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = FITNESS25_CONFIGS[doc.id] || FITNESS25_CONFIGS['gym-corporate'];

  const [page, setPage] = useState<FitPage>('home');
  const [role, setRole] = useState<FitRole>('member');
  const [activeDay, setActiveDay] = useState('Mon');
  const [weightKg, setWeightKg] = useState(72);
  const [daysPerWeek, setDaysPerWeek] = useState(4);
  const [goal, setGoal] = useState<'cut' | 'maintain' | 'build'>('build');
  const [selectedPlan, setSelectedPlan] = useState(cfg.offerings[1]?.title || cfg.offerings[0].title);
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);
  const [joinedMsg, setJoinedMsg] = useState<string | null>(null);

  const [members, setMembers] = useState<FitMembershipRecord[]>(() => {
    try {
      const raw = localStorage.getItem(`th_fit_members_${cfg.id}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      {
        passId: 'FIT-8821',
        memberName: 'Rohan Kulkarni',
        email: 'rohan@example.com',
        plan: cfg.offerings[1]?.title || cfg.offerings[0].title,
        bookedClasses: [`${cfg.schedule[0].session} (Mon · ${cfg.schedule[0].time})`],
        status: 'Active',
      },
      {
        passId: 'FIT-8840',
        memberName: 'Hannah Brooks',
        email: 'hannah@example.com',
        plan: cfg.offerings[0].title,
        bookedClasses: [`${cfg.schedule[1]?.session || cfg.schedule[0].session} (Wed)`],
        status: 'Active',
      },
    ];
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(`th_fit_saved_${cfg.id}`) || '[]'); } catch { return []; }
  });

  useEffect(() => {
    ensureGoogleFontsLoaded([cfg.fontHeading, cfg.fontBody]);
  }, [cfg.fontHeading, cfg.fontBody]);

  useEffect(() => {
    setSelectedPlan(cfg.offerings[1]?.title || cfg.offerings[0].title);
    setPage('home');
    setJoinedMsg(null);
    setBookedSlot(null);
  }, [cfg.id]);

  const persistMembers = (next: FitMembershipRecord[]) => {
    setMembers(next);
    try { localStorage.setItem(`th_fit_members_${cfg.id}`, JSON.stringify(next)); } catch {}
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem(`th_fit_saved_${cfg.id}`, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const maintenance = Math.round(weightKg * (26 + daysPerWeek * 1.8));
  const targetCalories = goal === 'cut' ? maintenance - 380 : goal === 'build' ? maintenance + 280 : maintenance;
  const targetProtein = Math.round(weightKg * (goal === 'build' ? 2.1 : 1.9));

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'programs', label: 'Programs', href: '#programs', icon: 'dumbbell' },
    { id: 'schedule', label: 'Schedule', href: '#schedule', icon: 'calendar' },
    { id: 'calculator', label: 'Estimator', href: '#calculator', icon: 'chart' },
    { id: 'join', label: 'Book / Join', href: '#join', icon: 'sparkles' },
    { id: 'portal', label: 'Member Pass', href: '#portal', icon: 'shield' },
  ];

  const handleNav = (id: string) => {
    if (['home', 'programs', 'schedule', 'calculator', 'join', 'portal', 'saved'].includes(id)) setPage(id as FitPage);
    else if (id === 'features') setPage('programs');
    else if (id === 'interactive') setPage('calculator');
    else setPage('schedule');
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
        logoIcon={doc.logoIcon || 'dumbbell'}
        navItems={navItems}
        ctaLabel={activeCta}
        activeNavId={page}
        onNavigate={handleNav}
        extraActions={
          <button type="button" className="th-bs-pill" onClick={() => setPage('saved')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Heart size={14} /> Saved ({savedIds.length})
          </button>
        }
      >
        <div className="th-bs-wrap">
          <EditionLiveTicker
            edition={cfg.layoutId}
            brandName={activeBrand}
            events={[...members.slice(0, 2).map((m) => `${m.passId} (${m.status}): ${m.plan}`), ...cfg.liveEvents]}
            quickActionLabel="Member Pass"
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
                secondaryLabel="Today’s Schedule"
                heroImage={activeHeroImage}
                showcaseImage={cfg.showcaseImage}
                stats={cfg.stats}
                liveFeed={[...members.slice(0, 2).map((m) => `${m.memberName} · ${m.plan} (${m.status})`), ...cfg.liveEvents]}
                spotlightItems={cfg.offerings.map((o) => ({ title: o.title, meta: `$${o.price} ${o.priceUnit}`, image: o.image }))}
                onPrimaryCta={() => setPage('join')}
                onSecondaryCta={() => setPage('schedule')}
                onQuickJump={(t) => {
                  if (t === 'portal') setPage('portal');
                  else if (t === 'interactive') setPage('calculator');
                  else setPage('programs');
                }}
              />

              <EditionCatalogGrid
                edition={cfg.layoutId}
                items={cfg.offerings.map((item): EditionCatalogCard => ({
                  id: item.id,
                  title: item.title,
                  subtitle: item.description,
                  category: item.category,
                  priceLabel: `$${item.price} ${item.priceUnit}`,
                  meta: item.meta,
                  highlights: [item.meta],
                  image: item.image,
                }))}
                actionLabel="Select Plan"
                savedIds={savedIds}
                onToggleSave={toggleSave}
                onSelect={(card) => {
                  setSelectedPlan(card.title);
                  setPage('join');
                }}
              />
            </>
          )}

          {page === 'programs' && (
            <div className="th-bs-grid-2">
              {cfg.offerings.map((item) => (
                <div key={item.id} className="th-bs-card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                  <img src={item.image} alt={item.title} style={{ width: 124, height: 110, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                      <span>{item.title}</span>
                      <span style={{ color: 'var(--bs-primary)' }}>${item.price} {item.priceUnit}</span>
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '6px 0 10px' }}>{item.description}</p>
                    <button type="button" className="th-bs-pill is-active" onClick={() => { setSelectedPlan(item.title); setPage('join'); }}>
                      Reserve Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {page === 'schedule' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h2 style={{ fontSize: '1.75rem' }}>Weekly Live Sessions &amp; Slots</h2>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {WEEK_DAYS.map((d) => (
                    <button key={d} type="button" className={`th-bs-pill ${activeDay === d ? 'is-active' : ''}`} onClick={() => setActiveDay(d)}>{d}</button>
                  ))}
                </div>
              </div>
              {bookedSlot && (
                <div style={{ padding: 14, borderRadius: 12, border: '1px solid #10b981', background: 'rgba(16,185,129,0.08)', color: '#10b981', fontWeight: 600 }}>
                  ✓ Reserved spot in {bookedSlot} — Added to your Member Pass!
                </div>
              )}
              <div className="th-bs-grid-3">
                {cfg.schedule.map((s, idx) => (
                  <div key={idx} className="th-bs-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className="th-bs-badge" style={{ marginBottom: 0 }}>{activeDay} · {s.time}</span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--bs-accent)' }}>{s.spots}</span>
                    </div>
                    <h3 style={{ fontSize: '1.12rem' }}>{s.session}</h3>
                    <div style={{ fontSize: '0.86rem', color: 'var(--bs-muted)' }}>{s.coach}</div>
                    <button
                      type="button"
                      className="th-bs-btn th-bs-btn-outline"
                      style={{ marginTop: 'auto' }}
                      onClick={() => {
                        const label = `${s.session} (${activeDay} · ${s.time})`;
                        setBookedSlot(label);
                        if (members[0]) {
                          persistMembers([{ ...members[0], bookedClasses: [label, ...members[0].bookedClasses.filter((x) => x !== label)] }, ...members.slice(1)]);
                        }
                      }}
                    >
                      Reserve Spot
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'calculator' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="th-bs-badge"><Sparkles size={13} /> Interactive Estimator</span>
                <h2 style={{ fontSize: '1.6rem' }}>{cfg.calcTitle}</h2>
                <p style={{ color: 'var(--bs-muted)', margin: 0 }}>{cfg.calcSubtitle}</p>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600 }}>
                    <span>Body Weight</span><strong>{weightKg} kg</strong>
                  </div>
                  <input type="range" min={45} max={130} value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--bs-primary)' }} />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600 }}>
                    <span>Training Days / Week</span><strong>{daysPerWeek} Days</strong>
                  </div>
                  <input type="range" min={1} max={7} value={daysPerWeek} onChange={(e) => setDaysPerWeek(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--bs-primary)' }} />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['cut', 'maintain', 'build'] as const).map((g) => (
                    <button key={g} type="button" className={`th-bs-pill ${goal === g ? 'is-active' : ''}`} onClick={() => setGoal(g)}>
                      {g === 'cut' ? 'Lean Cut' : g === 'maintain' ? 'Maintain' : 'Build Strength'}
                    </button>
                  ))}
                </div>
                <div style={{ padding: 16, borderRadius: 12, background: 'color-mix(in srgb, var(--bs-primary) 12%, transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--bs-muted)' }}>Daily Target</div>
                    <strong style={{ fontSize: '1.45rem', color: 'var(--bs-primary)' }}>{targetCalories} kcal</strong>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--bs-muted)' }}>Daily Protein</div>
                    <strong style={{ fontSize: '1.35rem', color: 'var(--bs-accent)' }}>{targetProtein}g / day</strong>
                  </div>
                </div>
              </div>
              <div className="th-bs-card">
                <img src={cfg.showcaseImage} alt={cfg.brandName} style={{ width: '100%', height: '100%', minHeight: 320, objectFit: 'cover' }} />
              </div>
            </div>
          )}

          {page === 'join' && (
            <div className="th-bs-card" style={{ padding: 28, maxWidth: 700, margin: '0 auto' }}>
              <span className="th-bs-badge"><Calendar size={13} /> Membership &amp; Booking</span>
              <h2 style={{ fontSize: '1.7rem', marginBottom: 8 }}>Activate: {selectedPlan}</h2>
              <p style={{ color: 'var(--bs-muted)', marginBottom: 18 }}>Zero hidden fees · Instant pass confirmation at {activeBrand}.</p>
              {joinedMsg ? (
                <div style={{ padding: 18, borderRadius: 12, border: '1px solid #10b981', background: 'rgba(16,185,129,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#10b981' }}>
                    <CheckCircle2 size={18} /> Pass Confirmed &amp; Added to Member Portal
                  </div>
                  <p style={{ margin: '6px 0 12px' }}>{joinedMsg}</p>
                  <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('portal')}>Open Member QR Pass</button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const passId = `FIT-${Math.floor(1000 + Math.random() * 9000)}`;
                    persistMembers([{ passId, memberName: memberName || 'Athlete', email: memberEmail, plan: selectedPlan, bookedClasses: [], status: 'Active' }, ...members]);
                    setJoinedMsg(`Welcome ${memberName || 'Athlete'}! Pass ${passId} (${selectedPlan}) is active for ${memberEmail}.`);
                  }}
                  style={{ display: 'grid', gap: 14 }}
                >
                  <select className="th-bs-select" value={selectedPlan} onChange={(e) => setSelectedPlan(e.target.value)}>
                    {cfg.offerings.map((o) => <option key={o.id} value={o.title}>{o.title} (${o.price} {o.priceUnit})</option>)}
                  </select>
                  <input className="th-bs-input" placeholder="Full Name" value={memberName} onChange={(e) => setMemberName(e.target.value)} required />
                  <input type="email" className="th-bs-input" placeholder="Email Address" value={memberEmail} onChange={(e) => setMemberEmail(e.target.value)} required />
                  <button type="submit" className="th-bs-btn th-bs-btn-primary">Confirm Membership / Pass</button>
                </form>
              )}
            </div>
          )}

          {page === 'portal' && (
            <div className="th-bs-card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <div>
                  <span className="th-bs-badge"><Users size={13} /> Club Access &amp; Coaching Portal</span>
                  <h2 style={{ fontSize: '1.6rem' }}>{activeBrand} Member &amp; Ops Console</h2>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {([
                    ['member', 'Member QR Pass'],
                    ['coach', 'Coach Roster'],
                    ['manager', 'Club Manager'],
                  ] as [FitRole, string][]).map(([r, label]) => (
                    <button key={r} type="button" className={`th-bs-pill ${role === r ? 'is-active' : ''}`} onClick={() => setRole(r)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {role === 'member' && members[0] && (
                <div style={{ padding: 18, borderRadius: 12, border: '1px solid var(--bs-primary)', background: 'color-mix(in srgb, var(--bs-primary) 10%, transparent)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ padding: 12, borderRadius: 12, background: 'var(--bs-surface)', border: '1px solid var(--bs-border)' }}>
                      <QrCode size={42} color="var(--bs-primary)" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{members[0].memberName} · {members[0].passId}</div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--bs-muted)' }}>Plan: {members[0].plan} · Status: {members[0].status}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--bs-primary)', marginTop: 4 }}>Booked Slots: {members[0].bookedClasses.length ? members[0].bookedClasses.join(', ') : 'None yet'}</div>
                    </div>
                  </div>
                  <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('schedule')}>Book Next Class</button>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {members.map((m) => (
                  <div key={m.passId} style={{ padding: 14, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <strong>{m.passId} · {m.memberName}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--bs-muted)' }}>{m.email} · {m.plan}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="th-bs-badge" style={{ marginBottom: 0 }}>{m.status}</span>
                      {role === 'manager' && (
                        <button
                          type="button"
                          className="th-bs-pill"
                          onClick={() => persistMembers(members.map((x) => x.passId === m.passId ? { ...x, status: x.status === 'Active' ? 'Paused' : 'Active' } : x))}
                        >
                          <ShieldCheck size={12} style={{ display: 'inline', marginRight: 4 }} /> Toggle Active
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'saved' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h2 style={{ fontSize: '1.65rem' }}>Saved Programs ({savedIds.length})</h2>
              {savedIds.length === 0 ? (
                <div className="th-bs-card" style={{ padding: 28, textAlign: 'center', color: 'var(--bs-muted)' }}>No saved items yet.</div>
              ) : (
                <div className="th-bs-grid-2">
                  {cfg.offerings.filter((o) => savedIds.includes(o.id)).map((o) => (
                    <div key={o.id} className="th-bs-card" style={{ padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div><strong>{o.title}</strong><div style={{ fontSize: '0.84rem', color: 'var(--bs-muted)' }}>${o.price} {o.priceUnit}</div></div>
                      <button type="button" className="th-bs-pill" onClick={() => toggleSave(o.id)}>Remove</button>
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
