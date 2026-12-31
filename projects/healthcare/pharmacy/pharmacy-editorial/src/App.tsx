import React, { useState } from 'react';
import { Calendar, CheckCircle2, Heart, Sliders, Sparkles } from 'lucide-react';
import { TEMPLATE_DATA } from './data';

type PageId = 'home' | 'catalog' | 'estimator' | 'book' | 'saved';

export function App() {
  const [page, setPage] = useState<PageId>('home');
  const [navMode, setNavMode] = useState<'top' | 'sidebar'>(
    TEMPLATE_DATA.layoutId === 'dashboard' ? 'sidebar' : 'top'
  );
  const [primary, setPrimary] = useState(TEMPLATE_DATA.primaryColor);
  const [bg, setBg] = useState(TEMPLATE_DATA.palette.bg);
  const [surface, setSurface] = useState(TEMPLATE_DATA.palette.surface);
  const [text, setText] = useState(TEMPLATE_DATA.palette.text);
  const [radius, setRadius] = useState(TEMPLATE_DATA.palette.radius);
  const [showCustomizer, setShowCustomizer] = useState(false);

  const [units, setUnits] = useState(4);
  const [addPremium, setAddPremium] = useState(true);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const estTotal = Math.round(units * TEMPLATE_DATA.baseRate * (addPremium ? 1.25 : 1));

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

  const NavLinks = (
    <nav className="nav-links">
      {(
        [
          ['home', 'Home'],
          ['catalog', 'Offerings'],
          ['estimator', 'Estimator'],
          ['book', 'Book / Inquiry'],
          ['saved', `Saved (${savedIds.length})`],
        ] as [PageId, string][]
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          className={`nav-btn ${page === id ? 'is-active' : ''}`}
          onClick={() => setPage(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );

  return (
    <div className={`app-shell ${navMode === 'sidebar' ? 'with-sidebar' : ''}`} style={themeVars}>
      {navMode === 'sidebar' ? (
        <aside className="sidebar">
          <div className="brand"><span className="brand-dot" /> {TEMPLATE_DATA.brandName}</div>
          {NavLinks}
          <button type="button" className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => setPage('book')}>
            {TEMPLATE_DATA.ctaLabel}
          </button>
        </aside>
      ) : (
        <header className="topbar">
          <div className="brand"><span className="brand-dot" /> {TEMPLATE_DATA.brandName}</div>
          {NavLinks}
          <button type="button" className="btn btn-primary" onClick={() => setPage('book')}>
            {TEMPLATE_DATA.ctaLabel}
          </button>
        </header>
      )}

      <main className="container">
        {page === 'home' && (
          <>
            <section className="hero" data-layout={TEMPLATE_DATA.layoutId}>
              <div>
                <span className="badge"><Sparkles size={13} /> {TEMPLATE_DATA.categoryName} ? {TEMPLATE_DATA.domainName}</span>
                <h1 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)', marginBottom: 12 }}>{TEMPLATE_DATA.headline}</h1>
                <p style={{ color: 'var(--muted)', marginBottom: 20 }}>{TEMPLATE_DATA.tagline}</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-primary" onClick={() => setPage('book')}>{TEMPLATE_DATA.ctaLabel}</button>
                  <button type="button" className="btn btn-outline" onClick={() => setPage('estimator')}>Open Estimator</button>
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

            <div className="grid-2">
              {TEMPLATE_DATA.items.map((item) => {
                const isSaved = savedIds.includes(item.id);
                return (
                  <div key={item.id} className="card">
                    <img src={item.image} alt={item.title} style={{ width: '100%', height: 185, objectFit: 'cover' }} />
                    <div style={{ padding: 18 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span className="badge" style={{ marginBottom: 0 }}>{item.tag}</span>
                        <strong style={{ color: 'var(--primary)' }}>{item.priceLabel}</strong>
                      </div>
                      <h3 style={{ fontSize: '1.12rem', marginBottom: 6 }}>{item.title}</h3>
                      <p style={{ fontSize: '0.88rem', color: 'var(--muted)', margin: '0 0 12px' }}>{item.desc}</p>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button type="button" className="btn btn-outline" onClick={() => toggleSave(item.id)}>
                          <Heart size={14} /> {isSaved ? 'Saved' : 'Save'}
                        </button>
                        <button type="button" className="btn btn-primary" onClick={() => setPage('book')}>Select</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {page === 'catalog' && (
          <div className="grid-2">
            {TEMPLATE_DATA.items.map((item) => (
              <div key={item.id} className="card" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
                <img src={item.image} alt={item.title} style={{ width: 120, height: 100, borderRadius: 10, objectFit: 'cover' }} />
                <div>
                  <h3 style={{ fontSize: '1.08rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted)', margin: '4px 0 8px' }}>{item.desc}</p>
                  <strong style={{ color: 'var(--primary)' }}>{item.priceLabel}</strong>
                </div>
              </div>
            ))}
          </div>
        )}

        {page === 'estimator' && (
          <div className="grid-2">
            <div className="card" style={{ padding: 24 }}>
              <span className="badge">{TEMPLATE_DATA.interactiveModule}</span>
              <h2 style={{ fontSize: '1.55rem', marginBottom: 12 }}>Interactive Plan &amp; Cost Estimator</h2>
              <label style={{ display: 'block', fontSize: '0.86rem', fontWeight: 600, marginBottom: 6 }}>
                Units / Seats / Duration: {units}
              </label>
              <input type="range" min={1} max={24} value={units} onChange={(e) => setUnits(Number(e.target.value))} style={{ width: '100%' }} />
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: '0.9rem' }}>
                <input type="checkbox" checked={addPremium} onChange={(e) => setAddPremium(e.target.checked)} />
                Include Priority Concierge / Premium Tier (+25%)
              </label>
              <div style={{ marginTop: 18, padding: 14, borderRadius: 12, background: 'color-mix(in srgb, var(--primary) 12%, transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Estimated Total</span>
                <strong style={{ fontSize: '1.4rem', color: 'var(--primary)' }}>${estTotal.toLocaleString()}</strong>
              </div>
            </div>
            <div className="card">
              <img src={TEMPLATE_DATA.images[1]} alt={TEMPLATE_DATA.brandName} style={{ width: '100%', height: '100%', minHeight: 280, objectFit: 'cover' }} />
            </div>
          </div>
        )}

        {page === 'book' && (
          <div className="card" style={{ padding: 26, maxWidth: 640, margin: '0 auto' }}>
            <span className="badge"><Calendar size={13} /> Direct Request</span>
            <h2 style={{ fontSize: '1.6rem', marginBottom: 14 }}>{TEMPLATE_DATA.ctaLabel} ? {TEMPLATE_DATA.brandName}</h2>
            {confirmed ? (
              <div style={{ padding: 16, borderRadius: 12, border: '1px solid #10b981', color: '#10b981' }}>
                <CheckCircle2 size={18} /> {confirmed}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConfirmed(`Confirmed request for ${guestName} (${guestEmail}) ? Est. $${estTotal.toLocaleString()}`);
                }}
                style={{ display: 'grid', gap: 12 }}
              >
                <input className="input" placeholder="Full Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
                <input type="email" className="input" placeholder="Email Address" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} required />
                <button type="submit" className="btn btn-primary">{TEMPLATE_DATA.ctaLabel}</button>
              </form>
            )}
          </div>
        )}

        {page === 'saved' && (
          <div className="card" style={{ padding: 24 }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 10 }}>Saved Offerings ({savedIds.length})</h2>
            {savedIds.length === 0 ? (
              <p style={{ color: 'var(--muted)' }}>No saved items yet. Bookmark any offering from Home.</p>
            ) : (
              TEMPLATE_DATA.items.filter((i) => savedIds.includes(i.id)).map((i) => (
                <div key={i.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{i.title}</strong>
                  <span>{i.priceLabel}</span>
                </div>
              ))
            )}
          </div>
        )}
      </main>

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
            <button type="button" className="nav-btn" onClick={() => setShowCustomizer(false)}>?</button>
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
