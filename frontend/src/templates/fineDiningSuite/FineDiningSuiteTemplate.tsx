import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Gift, Heart, MapPin, ShieldCheck, Star, Users, Wine } from 'lucide-react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { EditionCatalogCard, EditionCatalogGrid, EditionHeroStage, EditionLiveTicker } from '../shared/BespokeEditionFrame';
import { FINE_DINING_CONFIGS, FineDiningTemplateId } from './fineDiningData';
import '../shared/bespokeSuite.css';

type DiningPage =
  | 'home'
  | 'about'
  | 'menu'
  | 'course-detail'
  | 'pairing'
  | 'private-dining'
  | 'reserve'
  | 'gallery'
  | 'story'
  | 'portal'
  | 'contact'
  | 'saved';
type DiningRole = 'guest' | 'sommelier' | 'maitre';

interface DiningReservation {
  ref: string;
  guestName: string;
  partySize: number;
  date: string;
  time: string;
  zone: string;
  pairing: boolean;
  notes: string;
  total: number;
  status: 'Confirmed' | 'Seated' | 'Cancelled';
}

export const FineDiningSuiteTemplate: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = FINE_DINING_CONFIGS[doc.id as FineDiningTemplateId] || FINE_DINING_CONFIGS['fine-dining-corporate'];

  const [page, setPage] = useState<DiningPage>('home');
  const [role, setRole] = useState<DiningRole>('guest');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [dietFilter, setDietFilter] = useState<string>('All');
  const [activeCourse, setActiveCourse] = useState(cfg.courses[0]);
  const [privateGuests, setPrivateGuests] = useState<number>(18);
  const [privateEventType, setPrivateEventType] = useState('Chef’s Table Tasting');
  const [privateSent, setPrivateSent] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [guests, setGuests] = useState<number>(2);
  const [includePairing, setIncludePairing] = useState<boolean>(true);
  const [resDate, setResDate] = useState('2027-01-24');
  const [resTime, setResTime] = useState('07:30 PM');
  const [resArea, setResArea] = useState(cfg.seatingAreas[0]);
  const [resName, setResName] = useState('');
  const [resNotes, setResNotes] = useState('');
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [voucherAmt, setVoucherAmt] = useState<number>(250);
  const [voucherRecipient, setVoucherRecipient] = useState('');
  const [voucherIssued, setVoucherIssued] = useState<string | null>(null);
  const [cellarFilter, setCellarFilter] = useState<'All' | 'Wine' | 'Zero-Proof'>('All');

  const [reservations, setReservations] = useState<DiningReservation[]>(() => {
    try {
      const raw = localStorage.getItem(`th_fd_res_${cfg.id}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      {
        ref: 'RES-8412',
        guestName: 'Elena Rostova',
        partySize: 4,
        date: '2027-01-24',
        time: '07:30 PM',
        zone: cfg.seatingAreas[0],
        pairing: true,
        notes: '1 pescatarian guest, celebrating promotion',
        total: 1180,
        status: 'Confirmed',
      },
      {
        ref: 'RES-8419',
        guestName: 'Marcus Vance',
        partySize: 2,
        date: '2027-01-25',
        time: '08:30 PM',
        zone: cfg.seatingAreas[1] || cfg.seatingAreas[0],
        pairing: false,
        notes: 'Window corner requested',
        total: 420,
        status: 'Seated',
      },
    ];
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(`th_fd_saved_${cfg.id}`) || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    ensureGoogleFontsLoaded([cfg.fontHeading, cfg.fontBody]);
  }, [cfg.fontHeading, cfg.fontBody]);

  useEffect(() => {
    setResArea(cfg.seatingAreas[0]);
    setActiveCourse(cfg.courses[0]);
    setPage('home');
    setConfirmed(null);
  }, [cfg.id]);

  const persistReservations = (next: DiningReservation[]) => {
    setReservations(next);
    try { localStorage.setItem(`th_fd_res_${cfg.id}`, JSON.stringify(next)); } catch {}
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem(`th_fd_saved_${cfg.id}`, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const filteredCourses = useMemo(() => {
    return cfg.courses.filter((c) => {
      if (catFilter !== 'All' && c.category !== catFilter) return false;
      if (dietFilter !== 'All' && !c.dietary.includes(dietFilter)) return false;
      return true;
    });
  }, [cfg.courses, catFilter, dietFilter]);

  const basePerGuest = cfg.courses[cfg.courses.length - 1]?.price || 180;
  const estTotal = guests * (basePerGuest + (includePairing ? 95 : 0));

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'menu', label: 'Tasting Menu', href: '#menu', icon: 'utensils' },
    { id: 'pairing', label: 'Cellar', href: '#pairing', icon: 'sparkles' },
    { id: 'private-dining', label: 'Private Dining', href: '#private', icon: 'users' },
    { id: 'reserve', label: 'Reserve', href: '#reserve', icon: 'calendar' },
    { id: 'portal', label: 'Portal', href: '#portal', icon: 'shield' },
    { id: 'contact', label: 'Contact & FAQ', href: '#contact', icon: 'phone' },
  ];

  const handleNav = (id: string) => {
    if (['home', 'about', 'menu', 'course-detail', 'pairing', 'private-dining', 'reserve', 'gallery', 'story', 'portal', 'contact', 'saved'].includes(id)) {
      setPage(id as DiningPage);
    } else if (id === 'features') setPage('menu');
    else if (id === 'interactive') setPage('reserve');
    else setPage('story');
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

  const filteredBottles = cfg.cellarBottles.filter((b) => {
    if (cellarFilter === 'Zero-Proof') return b.region.includes('Zero-Proof');
    if (cellarFilter === 'Wine') return !b.region.includes('Zero-Proof');
    return true;
  });

  return (
    <div className="th-bs" data-edition={cfg.layoutId} style={cssVars}>
      <NavigationShell
        navMode={doc.navMode}
        brandName={activeBrand}
        logoIcon={doc.logoIcon || 'utensils'}
        navItems={navItems}
        ctaLabel={activeCta}
        activeNavId={page}
        onNavigate={handleNav}
        extraActions={
          <button
            type="button"
            onClick={() => setPage('saved')}
            className="th-bs-pill"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <Heart size={14} /> Saved ({savedIds.length})
          </button>
        }
      >
        <div className="th-bs-wrap">
          <EditionLiveTicker
            edition={cfg.layoutId}
            brandName={activeBrand}
            events={[...reservations.slice(0, 2).map((r) => `${r.ref} (${r.status}): ${r.zone}`), ...cfg.liveEvents]}
            quickActionLabel="Maître d’ Portal"
            onQuickAction={() => setPage('portal')}
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
            {([
              ['home', 'Home'],
              ['about', 'About & Chef'],
              ['menu', 'Tasting Menu'],
              ['course-detail', 'Course Detail'],
              ['pairing', 'Cellar & Vouchers'],
              ['private-dining', 'Private Events'],
              ['reserve', 'Reserve Table'],
              ['gallery', 'Gallery'],
              ['story', 'Press & Reviews'],
              ['portal', 'Guest Portal'],
              ['contact', 'Contact & FAQ'],
              ['saved', `Saved (${savedIds.length})`],
            ] as [DiningPage, string][]).map(([pid, lbl]) => (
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
                secondaryLabel="Explore Tasting Menu"
                heroImage={activeHeroImage}
                showcaseImage={cfg.showcaseImage}
                stats={cfg.stats}
                liveFeed={[...reservations.slice(0, 2).map((r) => `${r.guestName} · ${r.partySize} guests (${r.status})`), ...cfg.liveEvents]}
                spotlightItems={cfg.courses.map((c) => ({ title: c.name, meta: `$${c.price} · ${c.category}`, image: c.image }))}
                onPrimaryCta={() => setPage('reserve')}
                onSecondaryCta={() => setPage('menu')}
                onQuickJump={(t) => {
                  if (t === 'portal') setPage('portal');
                  else if (t === 'interactive') setPage('menu');
                  else setPage('pairing');
                }}
              />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-primary)', textTransform: 'uppercase' }}>Evening Highlights</div>
                  <h2 style={{ fontSize: '1.65rem', marginTop: 4 }}>Signature Courses at {activeBrand}</h2>
                </div>
                <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setPage('menu')}>
                  View All Courses →
                </button>
              </div>

              <EditionCatalogGrid
                edition={cfg.layoutId}
                items={cfg.courses.map((course): EditionCatalogCard => ({
                  id: course.id,
                  title: course.name,
                  subtitle: course.description,
                  category: course.category,
                  priceLabel: `$${course.price}`,
                  meta: `Pairing: ${course.pairing}`,
                  highlights: course.dietary,
                  image: course.image,
                }))}
                actionLabel="Inspect & Reserve"
                savedIds={savedIds}
                onToggleSave={toggleSave}
                onSelect={(card) => {
                  const found = cfg.courses.find((c) => c.id === card.id);
                  if (found) {
                    setActiveCourse(found);
                    setPage('course-detail');
                  } else {
                    setPage('reserve');
                  }
                }}
              />
            </>
          )}

          {page === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="th-bs-grid-2">
                <div className="th-bs-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span className="th-bs-badge">Heritage &amp; Culinary Craft</span>
                  <h2 style={{ fontSize: '1.8rem' }}>Inside {activeBrand}</h2>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>{cfg.subheadline}</p>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>{cfg.sommelierNotes}</p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                    <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('menu')}>View Tasting Menu</button>
                    <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setPage('gallery')}>View Gallery</button>
                  </div>
                </div>
                <div className="th-bs-card">
                  <img src={cfg.showcaseImage} alt={activeBrand} style={{ width: '100%', height: '100%', minHeight: 320, objectFit: 'cover' }} />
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

          {page === 'course-detail' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card">
                <img src={activeCourse.image} alt={activeCourse.name} style={{ width: '100%', height: '100%', minHeight: 340, objectFit: 'cover' }} />
              </div>
              <div className="th-bs-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="th-bs-badge">{activeCourse.category} · ${activeCourse.price}</span>
                <h2 style={{ fontSize: '1.85rem' }}>{activeCourse.name}</h2>
                <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>{activeCourse.description}</p>
                <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)' }}>
                  <div><strong>Sommelier Pairing:</strong> {activeCourse.pairing}</div>
                  <div style={{ marginTop: 4 }}><strong>Dietary Notes:</strong> {activeCourse.dietary.join(', ') || 'Chef Signature'}</div>
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                  <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('reserve')}>Reserve Tasting Table</button>
                  <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => toggleSave(activeCourse.id)}>
                    {savedIds.includes(activeCourse.id) ? '♥ Saved' : '♡ Save Course'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {page === 'menu' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h2 style={{ fontSize: '1.85rem' }}>Seasonal Tasting &amp; À La Carte</h2>
                  <p style={{ color: 'var(--bs-muted)', margin: '6px 0 0' }}>{cfg.tagline}</p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['All', 'Tasting', 'Seafood', 'Hearth', 'Botanical', 'Dessert'].map((c) => (
                    <button key={c} type="button" className={`th-bs-pill ${catFilter === c ? 'is-active' : ''}`} onClick={() => setCatFilter(c)}>{c}</button>
                  ))}
                  {['All', 'GF', 'Veg'].map((d) => (
                    <button key={d} type="button" className={`th-bs-pill ${dietFilter === d ? 'is-active' : ''}`} onClick={() => setDietFilter(d)}>
                      {d === 'All' ? 'All Diets' : d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="th-bs-grid-2">
                {filteredCourses.map((course) => (
                  <div key={course.id} className="th-bs-card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                    <img src={course.image} alt={course.name} style={{ width: 120, height: 120, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                        <span>{course.name}</span>
                        <span style={{ color: 'var(--bs-primary)' }}>${course.price}</span>
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--bs-muted)', margin: '6px 0' }}>{course.description}</p>
                      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--bs-accent)' }}>Sommelier Pairing: {course.pairing}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'pairing' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="th-bs-grid-2">
                <div className="th-bs-card" style={{ padding: 24 }}>
                  <span className="th-bs-badge"><Wine size={14} /> Sommelier Vault</span>
                  <h2 style={{ fontSize: '1.65rem', marginBottom: 10 }}>Curated Cellar &amp; Zero-Proof Pairings</h2>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.6 }}>{cfg.sommelierNotes}</p>
                  <div style={{ marginTop: 18, padding: 16, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)' }}>
                    <div style={{ fontWeight: 700, marginBottom: 10 }}>Interactive Evening Tasting Estimator</div>
                    <label style={{ display: 'block', fontSize: '0.84rem', marginBottom: 6 }}>Party Size: <strong>{guests} Guests</strong></label>
                    <input type="range" min={1} max={12} value={guests} onChange={(e) => setGuests(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--bs-primary)' }} />
                    <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, fontSize: '0.88rem', cursor: 'pointer' }}>
                      <input type="checkbox" checked={includePairing} onChange={(e) => setIncludePairing(e.target.checked)} />
                      Include Sommelier Wine / Botanical Pairing (+$95/guest)
                    </label>
                    <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Estimated Tasting Total</span>
                      <strong style={{ fontSize: '1.35rem', color: 'var(--bs-primary)' }}>${estTotal}</strong>
                    </div>
                  </div>
                </div>
                <div className="th-bs-card">
                  <img src={cfg.cellarImage} alt="Cellar Vault" style={{ width: '100%', height: '100%', minHeight: 320, objectFit: 'cover' }} />
                </div>
              </div>

              <div className="th-bs-card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                  <h3 style={{ fontSize: '1.3rem' }}>Reserve Cellar List</h3>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {(['All', 'Wine', 'Zero-Proof'] as const).map((f) => (
                      <button key={f} type="button" className={`th-bs-pill ${cellarFilter === f ? 'is-active' : ''}`} onClick={() => setCellarFilter(f)}>{f}</button>
                    ))}
                  </div>
                </div>
                <div className="th-bs-grid-2">
                  {filteredBottles.map((b) => (
                    <div key={b.id} style={{ padding: 14, borderRadius: 10, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                        <span>{b.name} ({b.vintage})</span>
                        <span style={{ color: 'var(--bs-primary)' }}>${b.glassPrice}/gl · ${b.bottlePrice}/btl</span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--bs-accent)', marginTop: 4 }}>{b.region}</div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '6px 0 0' }}>{b.notes}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="th-bs-card" style={{ padding: 24 }}>
                <span className="th-bs-badge"><Gift size={14} /> Digital Tasting Gift Voucher</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, alignItems: 'end', marginTop: 8 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: 6 }}>Voucher Amount</label>
                    <select className="th-bs-select" value={voucherAmt} onChange={(e) => setVoucherAmt(Number(e.target.value))}>
                      {[150, 250, 450, 750].map((v) => <option key={v} value={v}>${v} — {v >= 450 ? 'Two-Guest Tasting + Pairing' : 'Dining Credit'}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: 6 }}>Recipient Name</label>
                    <input className="th-bs-input" placeholder="e.g. Maya & Liam" value={voucherRecipient} onChange={(e) => setVoucherRecipient(e.target.value)} />
                  </div>
                  <button
                    type="button"
                    className="th-bs-btn th-bs-btn-primary"
                    onClick={() => setVoucherIssued(`GIFT-${Math.floor(10000 + Math.random() * 89999)} ($${voucherAmt} for ${voucherRecipient.trim() || 'Honored Guest'})`)}
                  >
                    Issue Instant Voucher
                  </button>
                </div>
                {voucherIssued && (
                  <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: 'color-mix(in srgb, var(--bs-primary) 12%, transparent)', fontWeight: 700 }}>
                    ✓ Voucher Code Generated: {voucherIssued}
                  </div>
                )}
              </div>
            </div>
          )}

          {page === 'reserve' && (
            <div className="th-bs-card" style={{ padding: 28, maxWidth: 760, margin: '0 auto' }}>
              <span className="th-bs-badge"><Calendar size={14} /> Live Table Reservations</span>
              <h2 style={{ fontSize: '1.75rem', marginBottom: 8 }}>Reserve Your Experience at {activeBrand}</h2>
              <p style={{ color: 'var(--bs-muted)', marginBottom: 20 }}>{cfg.hours} · {cfg.address}</p>

              {confirmed ? (
                <div style={{ padding: 20, borderRadius: 12, border: '1px solid #10b981', background: 'rgba(16,185,129,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#10b981', marginBottom: 6 }}>
                    <CheckCircle2 size={18} /> Reservation Confirmed &amp; Saved to Portal
                  </div>
                  <p style={{ margin: 0, fontSize: '0.92rem' }}>{confirmed}</p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                    <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setConfirmed(null)}>
                      Book Another Table
                    </button>
                    <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('portal')}>
                      View in Guest Portal
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const ref = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
                    const entry: DiningReservation = {
                      ref,
                      guestName: resName.trim() || 'Guest',
                      partySize: guests,
                      date: resDate,
                      time: resTime,
                      zone: resArea,
                      pairing: includePairing,
                      notes: resNotes.trim() || 'Standard tasting seating',
                      total: estTotal,
                      status: 'Confirmed',
                    };
                    persistReservations([entry, ...reservations]);
                    setConfirmed(`${ref} · Table for ${guests} booked in ${resArea} on ${resDate} at ${resTime} under ${entry.guestName} ($${estTotal}).`);
                  }}
                  style={{ display: 'grid', gap: 14 }}
                >
                  <div className="th-bs-grid-2">
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>Date</label>
                      <input type="date" className="th-bs-input" value={resDate} onChange={(e) => setResDate(e.target.value)} required />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>Seating Time</label>
                      <select className="th-bs-select" value={resTime} onChange={(e) => setResTime(e.target.value)}>
                        {['05:45 PM', '06:30 PM', '07:30 PM', '08:45 PM', '09:30 PM'].map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="th-bs-grid-2">
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>Seating Area</label>
                      <select className="th-bs-select" value={resArea} onChange={(e) => setResArea(e.target.value)}>
                        {cfg.seatingAreas.map((a) => <option key={a}>{a}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>Guest Name</label>
                      <input className="th-bs-input" placeholder="Full Name" value={resName} onChange={(e) => setResName(e.target.value)} required />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>Dietary / Celebration Notes</label>
                    <input className="th-bs-input" placeholder="Allergies, anniversary, zero-proof pairing..." value={resNotes} onChange={(e) => setResNotes(e.target.value)} />
                  </div>
                  <button type="submit" className="th-bs-btn th-bs-btn-primary">Confirm Table Reservation (${estTotal})</button>
                </form>
              )}
            </div>
          )}

          {page === 'story' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="th-bs-grid-2">
                <div className="th-bs-card">
                  <img src={cfg.showcaseImage} alt={activeBrand} style={{ width: '100%', height: '100%', minHeight: 300, objectFit: 'cover' }} />
                </div>
                <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span className="th-bs-badge"><Star size={13} /> Chef &amp; Philosophy</span>
                  <h2 style={{ fontSize: '1.65rem' }}>{activeBrand}</h2>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>{cfg.subheadline}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem' }}>
                    <MapPin size={16} color="var(--bs-primary)" /> {cfg.address}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--bs-muted)' }}>{cfg.hours}</div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--bs-accent)', fontWeight: 600 }}>{cfg.sommelierNotes}</div>
                </div>
              </div>

              <div className="th-bs-grid-3">
                {cfg.reviews.map((rev, i) => (
                  <div key={i} className="th-bs-card" style={{ padding: 20 }}>
                    <div style={{ color: 'var(--bs-accent)', fontWeight: 700, marginBottom: 8 }}>{'★'.repeat(rev.rating)}</div>
                    <p style={{ color: 'var(--bs-muted)', fontSize: '0.9rem', lineHeight: 1.55, margin: '0 0 12px' }}>&ldquo;{rev.quote}&rdquo;</p>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{rev.name}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--bs-muted)' }}>{rev.role}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'portal' && (
            <div className="th-bs-card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <div>
                  <span className="th-bs-badge"><Users size={13} /> Role Operations Console</span>
                  <h2 style={{ fontSize: '1.6rem' }}>Live Dining Room &amp; Cellar Portal</h2>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {([
                    ['guest', 'Guest Ledger'],
                    ['sommelier', 'Sommelier & Pass'],
                    ['maitre', 'Maître d’ Admin'],
                  ] as [DiningRole, string][]).map(([r, label]) => (
                    <button key={r} type="button" className={`th-bs-pill ${role === r ? 'is-active' : ''}`} onClick={() => setRole(r)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {reservations.map((r) => (
                  <div key={r.ref} style={{ padding: 16, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{r.ref} · {r.guestName} ({r.partySize} Guests)</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--bs-muted)', marginTop: 4 }}>
                        {r.date} at {r.time} · {r.zone} · {r.pairing ? 'With Wine Pairing' : 'Dining Only'} · <em>{r.notes}</em>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="th-bs-badge" style={{ marginBottom: 0 }}>{r.status} · ${r.total}</span>
                      {role !== 'guest' && r.status === 'Confirmed' && (
                        <button
                          type="button"
                          className="th-bs-pill is-active"
                          onClick={() => persistReservations(reservations.map((x) => x.ref === r.ref ? { ...x, status: 'Seated' } : x))}
                        >
                          Mark Seated
                        </button>
                      )}
                      {r.status !== 'Cancelled' && (
                        <button
                          type="button"
                          className="th-bs-pill"
                          onClick={() => persistReservations(reservations.map((x) => x.ref === r.ref ? { ...x, status: 'Cancelled' } : x))}
                        >
                          Cancel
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
              <h2 style={{ fontSize: '1.65rem' }}>Saved Tasting Courses ({savedIds.length})</h2>
              {savedIds.length === 0 ? (
                <div className="th-bs-card" style={{ padding: 28, textAlign: 'center', color: 'var(--bs-muted)' }}>
                  No saved courses yet. Browse the tasting menu to bookmark favorites.
                </div>
              ) : (
                <div className="th-bs-grid-2">
                  {cfg.courses.filter((c) => savedIds.includes(c.id)).map((c) => (
                    <div key={c.id} className="th-bs-card" style={{ padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong>{c.name}</strong>
                        <div style={{ fontSize: '0.84rem', color: 'var(--bs-muted)' }}>{c.pairing} · ${c.price}</div>
                      </div>
                      <button type="button" className="th-bs-pill" onClick={() => toggleSave(c.id)}>Remove</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {page === 'private-dining' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="th-bs-badge">Private Salons &amp; Chef’s Table</span>
                <h2 style={{ fontSize: '1.65rem' }}>Host an Exclusive Evening at {activeBrand}</h2>
                <p style={{ color: 'var(--bs-muted)', margin: 0 }}>Custom printed tasting menus, dedicated sommelier service, and private dining salons for 8 to 48 guests.</p>
                <select className="th-bs-select" value={privateEventType} onChange={(e) => setPrivateEventType(e.target.value)}>
                  <option>Chef’s Table Tasting (8–14 Guests)</option>
                  <option>Private Cellar Salon (14–28 Guests)</option>
                  <option>Full Dining Room Buyout (28–48 Guests)</option>
                </select>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700 }}>
                    <span>Guest Count</span><strong>{privateGuests} Guests</strong>
                  </div>
                  <input type="range" min={8} max={48} value={privateGuests} onChange={(e) => setPrivateGuests(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--bs-primary)' }} />
                </div>
                <div style={{ padding: 14, borderRadius: 10, background: 'color-mix(in srgb, var(--bs-primary) 12%, transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Estimated Private Event Minimum</span>
                  <strong style={{ fontSize: '1.35rem', color: 'var(--bs-primary)' }}>${(privateGuests * (basePerGuest + 65)).toLocaleString()}</strong>
                </div>
                <button
                  type="button"
                  className="th-bs-btn th-bs-btn-primary"
                  onClick={() => setPrivateSent(`Private Dining Proposal #PD-${Math.floor(1000 + Math.random() * 8999)} generated for ${privateGuests} guests (${privateEventType}).`)}
                >
                  Request Private Salon Proposal (Demo)
                </button>
                {privateSent && <div style={{ color: '#10b981', fontWeight: 700 }}>✓ {privateSent}</div>}
              </div>
              <div className="th-bs-card">
                <img src={cfg.cellarImage} alt="Private Salon" style={{ width: '100%', height: '100%', minHeight: 320, objectFit: 'cover' }} />
              </div>
            </div>
          )}

          {page === 'gallery' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h2 style={{ fontSize: '1.75rem' }}>Culinary &amp; Dining Room Gallery</h2>
              <div className="th-bs-grid-3">
                {[
                  { title: 'Signature Dining Stage', img: activeHeroImage },
                  { title: 'Chef Showcase & Plating', img: cfg.showcaseImage },
                  { title: 'Sommelier Cellar Vault', img: cfg.cellarImage },
                  ...cfg.courses.map((c) => ({ title: c.name, img: c.image })),
                ].map((g, i) => (
                  <div key={i} className="th-bs-card">
                    <img src={g.img} alt={g.title} style={{ width: '100%', height: 210, objectFit: 'cover' }} />
                    <div style={{ padding: 12, fontWeight: 700, fontSize: '0.9rem' }}>{g.title}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'contact' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="th-bs-badge"><MapPin size={13} /> Concierge &amp; FAQs</span>
                <h2 style={{ fontSize: '1.6rem' }}>Visit {activeBrand}</h2>
                <p style={{ color: 'var(--bs-muted)', margin: 0 }}>{cfg.address} · {cfg.hours}</p>
                {[
                  { q: 'What is the dress code?', a: 'Smart elegant attire is requested across the main dining room and Chef’s Counter.' },
                  { q: 'Can you accommodate allergies or vegan tasting menus?', a: 'Yes, please note dietary preferences at least 24 hours prior to your seating.' },
                  { q: 'Is valet parking available?', a: 'Complimentary evening valet is provided at the main courtyard entrance.' },
                ].map((faq, idx) => (
                  <div key={idx} style={{ border: '1px solid var(--bs-border)', borderRadius: 10, padding: 12 }}>
                    <button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', color: 'inherit', fontWeight: 700, cursor: 'pointer' }}>
                      {faq.q}
                    </button>
                    {openFaq === idx && <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '8px 0 0' }}>{faq.a}</p>}
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); setContactSent(`Concierge inquiry received for ${activeBrand}. Reply sent shortly (Demo).`); }}
                className="th-bs-card"
                style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <h3 style={{ fontSize: '1.3rem' }}>Message the Maitre d’</h3>
                <input required className="th-bs-input" placeholder="Your Name" />
                <input required type="email" className="th-bs-input" placeholder="Email Address" />
                <textarea required rows={4} className="th-bs-input" placeholder="Dietary request, seating inquiry, or wine pairing question..." />
                <button type="submit" className="th-bs-btn th-bs-btn-primary">Send Concierge Message</button>
                {contactSent && <div style={{ color: '#10b981', fontWeight: 700 }}>✓ {contactSent}</div>}
              </form>
            </div>
          )}
        </div>
      </NavigationShell>
    </div>
  );
};
