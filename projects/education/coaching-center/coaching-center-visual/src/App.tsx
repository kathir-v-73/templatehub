import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Heart,
  Layers,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { TEMPLATE_DATA } from './data';

type PageId =
  | 'home'
  | 'about'
  | 'catalog'
  | 'detail'
  | 'directory'
  | 'estimator'
  | 'packages'
  | 'book'
  | 'portal'
  | 'gallery'
  | 'faq'
  | 'contact'
  | 'saved';

type PortalRole = 'client' | 'specialist' | 'admin';

interface LedgerRecord {
  ref: string;
  name: string;
  email: string;
  offering: string;
  date: string;
  total: number;
  status: 'Confirmed' | 'In Progress' | 'Completed';
}

const PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'catalog', label: 'Offerings' },
  { id: 'detail', label: 'Detail' },
  { id: 'directory', label: 'Specialists' },
  { id: 'estimator', label: 'Estimator' },
  { id: 'packages', label: 'Packages' },
  { id: 'book', label: 'Book / Request' },
  { id: 'portal', label: 'Portal' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function App() {
  const [page, setPage] = useState<PageId>(() => {
    const hash = window.location.hash.replace('#p=', '') as PageId;
    return PAGES.some((p) => p.id === hash) || hash === 'saved' ? hash : 'home';
  });
  const [navMode, setNavMode] = useState<'top' | 'sidebar'>(
    TEMPLATE_DATA.layoutId === 'dashboard' ? 'sidebar' : 'top'
  );
  const [primary, setPrimary] = useState(TEMPLATE_DATA.primaryColor);
  const [bg, setBg] = useState(TEMPLATE_DATA.palette.bg);
  const [surface, setSurface] = useState(TEMPLATE_DATA.palette.surface);
  const [text, setText] = useState(TEMPLATE_DATA.palette.text);
  const [radius, setRadius] = useState(TEMPLATE_DATA.palette.radius);
  const [showCustomizer, setShowCustomizer] = useState(false);

  const [selectedItem, setSelectedItem] = useState(TEMPLATE_DATA.items[0]);
  const [searchQ, setSearchQ] = useState('');
  const [tagFilter, setTagFilter] = useState('All');
  const [units, setUnits] = useState(4);
  const [addPremium, setAddPremium] = useState(true);
  const [annualBilling, setAnnualBilling] = useState(true);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [reqDate, setReqDate] = useState('2027-02-15');
  const [reqNotes, setReqNotes] = useState('');
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [role, setRole] = useState<PortalRole>('client');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(`proj_saved_${TEMPLATE_DATA.id}`) || '[]');
    } catch {
      return [];
    }
  });

  const [ledger, setLedger] = useState<LedgerRecord[]>(() => {
    try {
      const raw = localStorage.getItem(`proj_ledger_${TEMPLATE_DATA.id}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      {
        ref: 'REQ-4012',
        name: 'Aarav Nair',
        email: 'aarav@example.com',
        offering: TEMPLATE_DATA.items[0]?.title || 'Signature Plan',
        date: '2027-02-15',
        total: TEMPLATE_DATA.baseRate * 4,
        status: 'Confirmed',
      },
      {
        ref: 'REQ-4028',
        name: 'Elena Rostova',
        email: 'elena@example.com',
        offering: TEMPLATE_DATA.items[1]?.title || 'Pro Package',
        date: '2027-02-18',
        total: TEMPLATE_DATA.baseRate * 6,
        status: 'In Progress',
      },
    ];
  });

  useEffect(() => {
    window.location.hash = `p=${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const navigate = (next: PageId) => {
    setPage(next);
    setConfirmed(null);
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem(`proj_saved_${TEMPLATE_DATA.id}`, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const persistLedger = (next: LedgerRecord[]) => {
    setLedger(next);
    try { localStorage.setItem(`proj_ledger_${TEMPLATE_DATA.id}`, JSON.stringify(next)); } catch {}
  };

  const estTotal = Math.round(units * TEMPLATE_DATA.baseRate * (addPremium ? 1.25 : 1));

  const tags = useMemo(
    () => ['All', ...Array.from(new Set(TEMPLATE_DATA.items.map((i) => i.tag)))],
    []
  );

  const filteredItems = useMemo(() => {
    return TEMPLATE_DATA.items.filter((it) => {
      if (tagFilter !== 'All' && it.tag !== tagFilter) return false;
      if (searchQ.trim()) {
        const q = searchQ.toLowerCase();
        return it.title.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q);
      }
      return true;
    });
  }, [tagFilter, searchQ]);

  const themeVars = {
    '--bg': bg,
    '--surface': surface,
    '--text': text,
    '--muted': TEMPLATE_DATA.palette.muted,
    '--primary': primary,
    '--accent': TEMPLATE_DATA.accentColor,
    '--border': TEMPLATE_DATA.palette.border,
    '--radius': `${radius}px`,
    '--font-h': TEMPLATE_DATA.palette.fontH,
    '--font-b': TEMPLATE_DATA.palette.fontB,
  } as React.CSSProperties;

  const primaryNavIds: PageId[] = ['home', 'about', 'catalog', 'estimator', 'packages', 'portal', 'contact'];

  const NavLinks = (
    <nav className="nav-links">
      {primaryNavIds.map((id) => {
        const meta = PAGES.find((p) => p.id === id)!;
        return (
          <button
            key={id}
            type="button"
            className={`nav-btn ${page === id ? 'is-active' : ''}`}
            onClick={() => navigate(id)}
          >
            {meta.label}
          </button>
        );
      })}
      <button
        type="button"
        className={`nav-btn ${page === 'saved' ? 'is-active' : ''}`}
        onClick={() => navigate('saved')}
      >
        Saved ({savedIds.length})
      </button>
    </nav>
  );

  return (
    <div className={`app-shell ${navMode === 'sidebar' ? 'with-sidebar' : ''}`} style={themeVars}>
      {navMode === 'sidebar' ? (
        <aside className="sidebar">
          <div className="brand" onClick={() => navigate('home')}>
            <span className="brand-dot" /> {TEMPLATE_DATA.brandName}
          </div>
          {NavLinks}
          <button type="button" className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => navigate('book')}>
            {TEMPLATE_DATA.ctaLabel}
          </button>
        </aside>
      ) : (
        <header className="topbar">
          <div className="brand" onClick={() => navigate('home')}>
            <span className="brand-dot" /> {TEMPLATE_DATA.brandName}
          </div>
          {NavLinks}
          <button type="button" className="btn btn-primary" onClick={() => navigate('book')}>
            {TEMPLATE_DATA.ctaLabel}
          </button>
        </header>
      )}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div className="subnav-strip">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`nav-btn ${page === p.id ? 'is-active' : ''}`}
                style={{ fontSize: '0.76rem', padding: '5px 10px' }}
                onClick={() => navigate(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          {page !== 'home' && (
            <button type="button" className="btn btn-outline" style={{ minHeight: 32, padding: '4px 10px', fontSize: '0.76rem' }} onClick={() => navigate('home')}>
              <ArrowLeft size={13} /> Back to Home
            </button>
          )}
        </div>

        <main className="container">
          {page === 'home' && (
            <>
              <section className="hero" data-layout={TEMPLATE_DATA.layoutId}>
                <div>
                  <span className="badge"><Sparkles size={13} /> {TEMPLATE_DATA.categoryName} · {TEMPLATE_DATA.domainName}</span>
                  <h1 style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)', marginBottom: 12 }}>{TEMPLATE_DATA.headline}</h1>
                  <p style={{ color: 'var(--muted)', marginBottom: 20 }}>{TEMPLATE_DATA.tagline}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-primary" onClick={() => navigate('book')}>{TEMPLATE_DATA.ctaLabel}</button>
                    <button type="button" className="btn btn-outline" onClick={() => navigate('estimator')}>Open Estimator</button>
                    <button type="button" className="btn btn-outline" onClick={() => navigate('portal')}>Role Portal</button>
                  </div>
                </div>
                <div className="hero-img">
                  <img src={TEMPLATE_DATA.images[0]} alt={TEMPLATE_DATA.brandName} />
                </div>
              </section>

              <div className="stats-grid">
                {TEMPLATE_DATA.stats.map((s) => (
                  <div key={s.label} className="card" style={{ padding: 18 }}>
                    <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--primary)' }}>{s.value}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid-2" style={{ marginBottom: 24 }}>
                {TEMPLATE_DATA.items.map((item) => {
                  const isSaved = savedIds.includes(item.id);
                  return (
                    <div key={item.id} className="card">
                      <img src={item.image} alt={item.title} style={{ width: '100%', height: 190, objectFit: 'cover', cursor: 'pointer' }} onClick={() => { setSelectedItem(item); navigate('detail'); }} />
                      <div style={{ padding: 18 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                          <span className="badge" style={{ marginBottom: 0 }}>{item.tag}</span>
                          <strong style={{ color: 'var(--primary)' }}>{item.priceLabel}</strong>
                        </div>
                        <h3 style={{ fontSize: '1.12rem', marginBottom: 6, cursor: 'pointer' }} onClick={() => { setSelectedItem(item); navigate('detail'); }}>{item.title}</h3>
                        <p style={{ fontSize: '0.88rem', color: 'var(--muted)', margin: '0 0 12px' }}>{item.desc}</p>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <button type="button" className="btn btn-outline" onClick={() => toggleSave(item.id)}>
                            <Heart size={14} /> {isSaved ? 'Saved' : 'Save'}
                          </button>
                          <button type="button" className="btn btn-outline" onClick={() => { setSelectedItem(item); navigate('detail'); }}>Inspect</button>
                          <button type="button" className="btn btn-primary" onClick={() => { setSelectedItem(item); navigate('book'); }}>Select</button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {page === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="grid-2" style={{ alignItems: 'center' }}>
                <div className="card" style={{ padding: 26 }}>
                  <span className="badge"><BookOpen size={13} /> About {TEMPLATE_DATA.brandName}</span>
                  <h2 style={{ fontSize: '1.8rem', marginBottom: 10 }}>{TEMPLATE_DATA.headline}</h2>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.65 }}>{TEMPLATE_DATA.tagline}</p>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.65 }}>
                    Built for {TEMPLATE_DATA.categoryName} ({TEMPLATE_DATA.domainName}) workflows: {TEMPLATE_DATA.interactiveModule}. Every service tier is transparent, measurable, and supported by verified specialists.
                  </p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                    <button type="button" className="btn btn-primary" onClick={() => navigate('directory')}>Meet Specialists</button>
                    <button type="button" className="btn btn-outline" onClick={() => navigate('gallery')}>View Gallery</button>
                  </div>
                </div>
                <div className="card">
                  <img src={TEMPLATE_DATA.images[1] || TEMPLATE_DATA.images[0]} alt={TEMPLATE_DATA.brandName} style={{ width: '100%', height: 320, objectFit: 'cover' }} />
                </div>
              </div>
              <div className="stats-grid">
                {TEMPLATE_DATA.stats.map((s) => (
                  <div key={s.label} className="card" style={{ padding: 18 }}>
                    <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--primary)' }}>{s.value}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'catalog' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <h2 style={{ fontSize: '1.75rem' }}>{TEMPLATE_DATA.brandName} — Offerings</h2>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <div style={{ position: 'relative' }}>
                    <Search size={14} style={{ position: 'absolute', left: 10, top: 14, color: 'var(--muted)' }} />
                    <input className="input" style={{ paddingLeft: 32, width: 210 }} placeholder="Search offerings..." value={searchQ} onChange={(e) => setSearchQ(e.target.value)} />
                  </div>
                  {tags.map((t) => (
                    <button key={t} type="button" className={`nav-btn ${tagFilter === t ? 'is-active' : ''}`} onClick={() => setTagFilter(t)}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="grid-2">
                {filteredItems.map((item) => (
                  <div key={item.id} className="card" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
                    <img src={item.image} alt={item.title} style={{ width: 124, height: 104, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <span className="badge" style={{ marginBottom: 4 }}>{item.tag}</span>
                      <h3 style={{ fontSize: '1.08rem' }}>{item.title}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: '4px 0 8px' }}>{item.desc}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ color: 'var(--primary)' }}>{item.priceLabel}</strong>
                        <button type="button" className="btn btn-outline" style={{ minHeight: 32, padding: '4px 10px', fontSize: '0.78rem' }} onClick={() => { setSelectedItem(item); navigate('detail'); }}>
                          View Detail →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'detail' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="card">
                <img src={selectedItem.image} alt={selectedItem.title} style={{ width: '100%', height: 340, objectFit: 'cover' }} />
              </div>
              <div className="card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="badge">{selectedItem.tag} · {TEMPLATE_DATA.domainName}</span>
                <h2 style={{ fontSize: '1.75rem' }}>{selectedItem.title}</h2>
                <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--primary)' }}>{selectedItem.priceLabel}</div>
                <p style={{ color: 'var(--muted)', lineHeight: 1.65 }}>{selectedItem.desc}</p>
                <div style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--bg)', fontSize: '0.86rem' }}>
                  <strong>Includes:</strong> {TEMPLATE_DATA.interactiveModule} · Dedicated onboarding &amp; SLA guarantee.
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                  <button type="button" className="btn btn-primary" onClick={() => navigate('book')}>{TEMPLATE_DATA.ctaLabel}</button>
                  <button type="button" className="btn btn-outline" onClick={() => toggleSave(selectedItem.id)}>
                    <Heart size={14} /> {savedIds.includes(selectedItem.id) ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {page === 'directory' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h2 style={{ fontSize: '1.75rem' }}>{TEMPLATE_DATA.domainName} Specialists &amp; Locations</h2>
              <div className="grid-3">
                {[
                  { name: 'Meera Krishnan', role: `Senior ${TEMPLATE_DATA.domainName} Director`, exp: '16+ yrs experience', img: TEMPLATE_DATA.images[2] || TEMPLATE_DATA.images[0] },
                  { name: 'Arjun Deshmukh', role: 'Operations & Client Experience Lead', exp: '12+ yrs experience', img: TEMPLATE_DATA.images[3] || TEMPLATE_DATA.images[1] },
                  { name: 'Claire Vance', role: 'Quality & Advisory Specialist', exp: '10+ yrs experience', img: TEMPLATE_DATA.images[4] || TEMPLATE_DATA.images[0] },
                ].map((sp) => (
                  <div key={sp.name} className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <img src={sp.img} alt={sp.name} style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 10 }} />
                    <span className="badge" style={{ marginBottom: 0 }}>{sp.exp}</span>
                    <h3 style={{ fontSize: '1.08rem' }}>{sp.name}</h3>
                    <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>{sp.role}</div>
                    <button type="button" className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => navigate('book')}>Schedule Consultation</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'estimator' && (
            <div className="grid-2">
              <div className="card" style={{ padding: 24 }}>
                <span className="badge">{TEMPLATE_DATA.interactiveModule}</span>
                <h2 style={{ fontSize: '1.55rem', marginBottom: 12 }}>Interactive Plan &amp; Cost Estimator</h2>
                <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: 6 }}>
                  Units / Seats / Scope: {units}
                </label>
                <input type="range" min={1} max={24} value={units} onChange={(e) => setUnits(Number(e.target.value))} style={{ width: '100%' }} />
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={addPremium} onChange={(e) => setAddPremium(e.target.checked)} />
                  Include Priority Concierge / Premium Tier (+25%)
                </label>
                <div style={{ marginTop: 18, padding: 14, borderRadius: 12, background: 'color-mix(in srgb, var(--primary) 12%, transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Estimated Total</span>
                  <strong style={{ fontSize: '1.4rem', color: 'var(--primary)' }}>${estTotal.toLocaleString()}</strong>
                </div>
                <button type="button" className="btn btn-primary" style={{ marginTop: 14, width: '100%' }} onClick={() => navigate('book')}>
                  Proceed With This Estimate →
                </button>
              </div>
              <div className="card">
                <img src={TEMPLATE_DATA.images[1] || TEMPLATE_DATA.images[0]} alt={TEMPLATE_DATA.brandName} style={{ width: '100%', height: '100%', minHeight: 280, objectFit: 'cover' }} />
              </div>
            </div>
          )}

          {page === 'packages' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h2 style={{ fontSize: '1.75rem' }}>Transparent Packages &amp; Plans</h2>
                <button type="button" className="nav-btn is-active" onClick={() => setAnnualBilling((a) => !a)}>
                  {annualBilling ? 'Annual Plan (20% Off)' : 'Standard Monthly'}
                </button>
              </div>
              <div className="grid-3">
                {TEMPLATE_DATA.items.slice(0, 3).map((it, idx) => (
                  <div key={it.id} className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10, borderColor: idx === 1 ? 'var(--primary)' : 'var(--border)' }}>
                    <span className="badge" style={{ marginBottom: 0 }}>{it.tag}</span>
                    <h3 style={{ fontSize: '1.15rem' }}>{it.title}</h3>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{it.priceLabel}</div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--muted)', margin: 0 }}>{it.desc}</p>
                    <button type="button" className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => { setSelectedItem(it); navigate('book'); }}>
                      Choose {it.tag}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'book' && (
            <div className="card" style={{ padding: 26, maxWidth: 680, margin: '0 auto' }}>
              <span className="badge"><Calendar size={13} /> Direct Request · {selectedItem.title}</span>
              <h2 style={{ fontSize: '1.6rem', marginBottom: 14 }}>{TEMPLATE_DATA.ctaLabel} — {TEMPLATE_DATA.brandName}</h2>
              {confirmed ? (
                <div style={{ padding: 16, borderRadius: 12, border: '1px solid #10b981', color: '#10b981' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
                    <CheckCircle2 size={18} /> Confirmed &amp; Saved to Portal
                  </div>
                  <p style={{ margin: '0 0 12px', color: 'var(--text)' }}>{confirmed}</p>
                  <button type="button" className="btn btn-primary" onClick={() => navigate('portal')}>Open Portal Ledger</button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const ref = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;
                    persistLedger([{ ref, name: guestName, email: guestEmail, offering: selectedItem.title, date: reqDate, total: estTotal, status: 'Confirmed' }, ...ledger]);
                    setConfirmed(`${ref} logged for ${guestName} (${guestEmail}) on ${reqDate} — Est. $${estTotal.toLocaleString()}`);
                  }}
                  style={{ display: 'grid', gap: 12 }}
                >
                  <select className="input" value={selectedItem.id} onChange={(e) => setSelectedItem(TEMPLATE_DATA.items.find((x) => x.id === e.target.value) || TEMPLATE_DATA.items[0])}>
                    {TEMPLATE_DATA.items.map((x) => <option key={x.id} value={x.id}>{x.title} ({x.priceLabel})</option>)}
                  </select>
                  <input className="input" placeholder="Full Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
                  <input type="email" className="input" placeholder="Email Address" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} required />
                  <input type="date" className="input" value={reqDate} onChange={(e) => setReqDate(e.target.value)} required />
                  <input className="input" placeholder="Notes or specific requirements..." value={reqNotes} onChange={(e) => setReqNotes(e.target.value)} />
                  <button type="submit" className="btn btn-primary">{TEMPLATE_DATA.ctaLabel} (${estTotal.toLocaleString()})</button>
                </form>
              )}
            </div>
          )}

          {page === 'portal' && (
            <div className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
                <div>
                  <span className="badge"><ShieldCheck size={13} /> Role Operations Portal</span>
                  <h2 style={{ fontSize: '1.55rem' }}>{TEMPLATE_DATA.brandName} Live Ledger</h2>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {([
                    ['client', 'Client View'],
                    ['specialist', 'Specialist Desk'],
                    ['admin', 'Admin Ops'],
                  ] as [PortalRole, string][]).map(([r, lbl]) => (
                    <button key={r} type="button" className={`nav-btn ${role === r ? 'is-active' : ''}`} onClick={() => setRole(r)}>
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {ledger.map((rec) => (
                  <div key={rec.ref} style={{ padding: 14, borderRadius: 10, border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <strong>{rec.ref} · {rec.name}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{rec.offering} · {rec.date} · {rec.email}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="badge" style={{ marginBottom: 0 }}>{rec.status} · ${rec.total.toLocaleString()}</span>
                      {role !== 'client' && rec.status === 'Confirmed' && (
                        <button type="button" className="btn btn-primary" style={{ minHeight: 32, padding: '4px 10px', fontSize: '0.76rem' }} onClick={() => persistLedger(ledger.map((x) => x.ref === rec.ref ? { ...x, status: 'In Progress' } : x))}>
                          Start
                        </button>
                      )}
                      {role === 'admin' && rec.status !== 'Completed' && (
                        <button type="button" className="btn btn-outline" style={{ minHeight: 32, padding: '4px 10px', fontSize: '0.76rem' }} onClick={() => persistLedger(ledger.map((x) => x.ref === rec.ref ? { ...x, status: 'Completed' } : x))}>
                          Complete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'gallery' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 style={{ fontSize: '1.75rem' }}>Photo Showcase &amp; Verified Reviews</h2>
              <div className="grid-3">
                {TEMPLATE_DATA.images.map((im, idx) => (
                  <div key={idx} className="card" style={{ cursor: 'pointer' }} onClick={() => setLightboxImg(im)}>
                    <img src={im} alt={`${TEMPLATE_DATA.brandName} ${idx + 1}`} style={{ width: '100%', height: 190, objectFit: 'cover', display: 'block' }} />
                  </div>
                ))}
              </div>
              <div className="grid-3">
                {[
                  { who: 'Priya Sharma', text: `Seamless experience across ${TEMPLATE_DATA.brandName}. Clear pricing and fast confirmation.` },
                  { who: 'Daniel Brooks', text: 'Every detail from discovery to booking worked cleanly across mobile and desktop.' },
                  { who: 'Ananya Rao', text: 'Transparent estimator and responsive specialist portal saved our team hours.' },
                ].map((rev) => (
                  <div key={rev.who} className="card" style={{ padding: 18 }}>
                    <div style={{ color: 'var(--primary)', marginBottom: 6 }}><Star size={15} /> 5.0 / 5.0</div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--muted)', margin: '0 0 8px' }}>&ldquo;{rev.text}&rdquo;</p>
                    <strong style={{ fontSize: '0.86rem' }}>{rev.who}</strong>
                  </div>
                ))}
              </div>
              {lightboxImg && (
                <div onClick={() => setLightboxImg(null)} style={{ position: 'fixed', inset: 0, zIndex: 60, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
                  <img src={lightboxImg} alt="Preview" style={{ maxWidth: '90%', maxHeight: '85vh', borderRadius: 14 }} />
                </div>
              )}
            </div>
          )}

          {page === 'faq' && (
            <div className="card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="badge"><Layers size={13} /> Frequently Asked Questions &amp; Policies</span>
              <h2 style={{ fontSize: '1.65rem' }}>{TEMPLATE_DATA.brandName} Help Center</h2>
              {[
                { q: `How does ${TEMPLATE_DATA.brandName} pricing work?`, a: 'All packages and custom estimates show transparent base rates and optional priority tiers upfront.' },
                { q: 'Are bookings saved across refreshes?', a: 'Yes, bookings, saved offerings, and portal updates persist locally in your browser via localStorage.' },
                { q: 'Can I switch layouts or customize colors?', a: 'Yes, click Customize Theme at the bottom right to adjust palette, radius, and Top Bar / Sidebar navigation.' },
                { q: 'What privacy & demo standards apply?', a: 'All sample profiles, figures, and transactions are demo data designed for safe local evaluation.' },
              ].map((item, idx) => (
                <div key={idx} style={{ border: '1px solid var(--border)', borderRadius: 10, padding: 12 }}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === idx ? null : idx)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', color: 'inherit', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                    {item.q}
                  </button>
                  {openFaq === idx && <p style={{ fontSize: '0.86rem', color: 'var(--muted)', margin: '8px 0 0' }}>{item.a}</p>}
                </div>
              ))}
            </div>
          )}

          {page === 'contact' && (
            <div className="grid-2">
              <div className="card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="badge"><MapPin size={13} /> Campus &amp; Office Locator</span>
                <h2 style={{ fontSize: '1.6rem' }}>Contact {TEMPLATE_DATA.brandName}</h2>
                <p style={{ color: 'var(--muted)', margin: 0 }}>Koramangala 8th Block, Bengaluru 560095 · Open Mon–Sat 08:00 AM – 08:00 PM</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem' }}>
                  <Phone size={15} color="var(--primary)" /> +91 80 4123 8900 (Demo Helpline)
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem' }}>
                  <Users size={15} color="var(--primary)" /> Dedicated {TEMPLATE_DATA.domainName} Desk
                </div>
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); setContactSent(`Inquiry sent to ${TEMPLATE_DATA.brandName} support desk (Demo).`); }}
                className="card"
                style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <h3 style={{ fontSize: '1.25rem' }}>Send Direct Inquiry</h3>
                <input required className="input" placeholder="Your Name" />
                <input required type="email" className="input" placeholder="Email Address" />
                <textarea required rows={3} className="input" placeholder="How can our team assist you?" />
                <button type="submit" className="btn btn-primary">Send Message</button>
                {contactSent && <div style={{ color: '#10b981', fontWeight: 700 }}>{contactSent}</div>}
              </form>
            </div>
          )}

          {page === 'saved' && (
            <div className="card" style={{ padding: 24 }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 10 }}>Saved Offerings ({savedIds.length})</h2>
              {savedIds.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>No saved items yet. Bookmark any offering from Home or Offerings.</p>
              ) : (
                TEMPLATE_DATA.items.filter((i) => savedIds.includes(i.id)).map((i) => (
                  <div key={i.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>{i.title}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{i.priceLabel}</div>
                    </div>
                    <button type="button" className="btn btn-outline" onClick={() => toggleSave(i.id)}>Remove</button>
                  </div>
                ))
              )}
            </div>
          )}
        </main>

        <footer className="footer">
          <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 18 }}>
            <div>
              <strong>{TEMPLATE_DATA.brandName}</strong>
              <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>{TEMPLATE_DATA.categoryName} · {TEMPLATE_DATA.domainName} ({TEMPLATE_DATA.layoutName})</div>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {PAGES.map((p) => (
                <button key={p.id} type="button" onClick={() => navigate(p.id)} style={{ background: 'none', border: 'none', color: 'var(--text)', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer' }}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </footer>
      </div>

      <button
        type="button"
        className="btn btn-primary"
        onClick={() => setShowCustomizer((s) => !s)}
        style={{ position: 'fixed', right: 18, bottom: 18, zIndex: 45, borderRadius: 999 }}
      >
        <Sliders size={15} /> Customize Theme
      </button>

      {showCustomizer && (
        <div className="customizer-drawer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <strong>Live Theme Studio</strong>
            <button type="button" className="nav-btn" onClick={() => setShowCustomizer(false)}>✕</button>
          </div>
          <div style={{ display: 'grid', gap: 10, fontSize: '0.84rem' }}>
            <label style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Primary Color</span>
              <input type="color" value={primary} onChange={(e) => setPrimary(e.target.value)} />
            </label>
            <label style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Background</span>
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} />
            </label>
            <label style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Surface</span>
              <input type="color" value={surface} onChange={(e) => setSurface(e.target.value)} />
            </label>
            <label style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Text Color</span>
              <input type="color" value={text} onChange={(e) => setText(e.target.value)} />
            </label>
            <label>
              <span>Radius ({radius}px)</span>
              <input type="range" min={0} max={28} value={radius} onChange={(e) => setRadius(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setNavMode((m) => (m === 'top' ? 'sidebar' : 'top'))}
            >
              Switch Nav: {navMode === 'top' ? 'Sidebar' : 'Top Bar'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
