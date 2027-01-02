import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Heart, MapPin, Search, Sparkles, Users } from 'lucide-react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { EditionCatalogCard, EditionCatalogGrid, EditionHeroStage, EditionLiveTicker } from '../shared/BespokeEditionFrame';
import { TRAVEL25_CONFIGS, TravelCatalogItem } from './travelData';
import '../shared/bespokeSuite.css';

type TravelPage =
  | 'home'
  | 'about'
  | 'explore'
  | 'detail'
  | 'destinations'
  | 'planner'
  | 'itinerary'
  | 'deals'
  | 'book'
  | 'portal'
  | 'contact'
  | 'saved';
type TravelRole = 'traveler' | 'concierge' | 'admin';

interface TravelBooking {
  ref: string;
  title: string;
  guestName: string;
  email: string;
  departDate: string;
  travelers: number;
  nights: number;
  extraChoice: string;
  total: number;
  status: 'Confirmed' | 'Checked In' | 'Cancelled';
}

export const TravelSuiteTemplate: React.FC<{ doc: TemplateDocument }> = ({ doc }) => {
  const cfg = TRAVEL25_CONFIGS[doc.id] || TRAVEL25_CONFIGS['tour-agency-corporate'];

  const [page, setPage] = useState<TravelPage>('home');
  const [role, setRole] = useState<TravelRole>('traveler');
  const [catFilter, setCatFilter] = useState('All');
  const [searchQ, setSearchQ] = useState('');
  const [selectedItem, setSelectedItem] = useState<TravelCatalogItem>(cfg.items[0]);
  const [travelers, setTravelers] = useState(2);
  const [nightsOrDays, setNightsOrDays] = useState(5);
  const [tierUpgrade, setTierUpgrade] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState('4A (Window · Extra Legroom)');
  const [roomOrGearPref, setRoomOrGearPref] = useState('Standard Included Kit / Wing');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [departDate, setDepartDate] = useState('2027-02-14');
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [contactSent, setContactSent] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [bookings, setBookings] = useState<TravelBooking[]>(() => {
    try {
      const raw = localStorage.getItem(`th_trv_book_${cfg.id}`);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [
      {
        ref: 'TRV-70412',
        title: cfg.items[0].title,
        guestName: 'Aarav Mehta',
        email: 'aarav@example.com',
        departDate: '2027-02-14',
        travelers: 2,
        nights: 5,
        extraChoice: cfg.domainId === 'flight-booking' ? 'Seat 2A (Business)' : 'High-Floor / VIP Transfer',
        total: cfg.items[0].price * 2,
        status: 'Confirmed',
      },
      {
        ref: 'TRV-70488',
        title: cfg.items[1]?.title || cfg.items[0].title,
        guestName: 'Claire Dubois',
        email: 'claire@example.com',
        departDate: '2027-03-03',
        travelers: 4,
        nights: 6,
        extraChoice: 'Private Concierge Included',
        total: (cfg.items[1]?.price || cfg.items[0].price) * 4,
        status: 'Checked In',
      },
    ];
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(`th_trv_saved_${cfg.id}`) || '[]'); } catch { return []; }
  });

  useEffect(() => {
    ensureGoogleFontsLoaded([cfg.fontHeading, cfg.fontBody]);
  }, [cfg.fontHeading, cfg.fontBody]);

  useEffect(() => {
    setSelectedItem(cfg.items[0]);
    setPage('home');
    setCatFilter('All');
    setBookingRef(null);
  }, [cfg.id]);

  const persistBookings = (next: TravelBooking[]) => {
    setBookings(next);
    try { localStorage.setItem(`th_trv_book_${cfg.id}`, JSON.stringify(next)); } catch {}
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem(`th_trv_saved_${cfg.id}`, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const categories = ['All', ...Array.from(new Set(cfg.items.map((i) => i.category)))];
  const filtered = useMemo(() => {
    return cfg.items.filter((it) => {
      if (catFilter !== 'All' && it.category !== catFilter) return false;
      if (searchQ.trim()) {
        const q = searchQ.toLowerCase();
        return it.title.toLowerCase().includes(q) || it.subtitle.toLowerCase().includes(q);
      }
      return true;
    });
  }, [cfg.items, catFilter, searchQ]);

  const estQuote = Math.round(selectedItem.price * travelers * (cfg.domainId === 'hotel' || cfg.domainId === 'resort' ? nightsOrDays / 3 : 1) * (tierUpgrade ? 1.28 : 1));

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'explore', label: 'Explore', href: '#explore', icon: 'globe' },
    { id: 'destinations', label: 'Guides', href: '#guides', icon: 'compass' },
    { id: 'planner', label: 'Estimator', href: '#planner', icon: 'chart' },
    { id: 'deals', label: 'Deals', href: '#deals', icon: 'sparkles' },
    { id: 'book', label: 'Reserve', href: '#book', icon: 'plane' },
    { id: 'portal', label: 'Portal', href: '#portal', icon: 'shield' },
  ];

  const handleNav = (id: string) => {
    if (['home', 'about', 'explore', 'detail', 'destinations', 'planner', 'itinerary', 'deals', 'book', 'portal', 'contact', 'saved'].includes(id)) {
      setPage(id as TravelPage);
    } else if (id === 'features') setPage('explore');
    else if (id === 'interactive') setPage('planner');
    else setPage('itinerary');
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
        logoIcon={doc.logoIcon || 'plane'}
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
            events={[...bookings.slice(0, 2).map((b) => `${b.ref} (${b.status}): ${b.title}`), ...cfg.liveEvents]}
            quickActionLabel="Trips Portal"
            onQuickAction={() => setPage('portal')}
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
            {([
              ['home', 'Home'],
              ['about', 'About & Safety'],
              ['explore', 'Explore'],
              ['detail', 'Package Detail'],
              ['destinations', 'Travel Guides'],
              ['planner', 'Trip Estimator'],
              ['itinerary', 'Itinerary & Reviews'],
              ['deals', 'Seasonal Deals'],
              ['book', 'Reserve'],
              ['portal', 'Trips Portal'],
              ['contact', 'Contact & FAQ'],
              ['saved', `Saved (${savedIds.length})`],
            ] as [TravelPage, string][]).map(([pid, lbl]) => (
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
                secondaryLabel="Open Estimator"
                heroImage={activeHeroImage}
                showcaseImage={cfg.showcaseImage}
                stats={cfg.stats}
                liveFeed={[...bookings.slice(0, 2).map((b) => `${b.guestName} · ${b.title} (${b.status})`), ...cfg.liveEvents]}
                spotlightItems={cfg.items.map((it) => ({ title: it.title, meta: `$${it.price.toLocaleString()} ${it.priceUnit}`, image: it.image }))}
                searchValue={searchQ}
                onSearchChange={setSearchQ}
                onPrimaryCta={() => setPage('explore')}
                onSecondaryCta={() => setPage('planner')}
                onQuickJump={(t) => {
                  if (t === 'portal') setPage('portal');
                  else if (t === 'interactive') setPage('planner');
                  else setPage('explore');
                }}
              />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--bs-primary)', textTransform: 'uppercase' }}>Featured Selection</div>
                  <h2 style={{ fontSize: '1.65rem', marginTop: 4 }}>Curated {activeBrand} Options</h2>
                </div>
                <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setPage('explore')}>Browse All →</button>
              </div>

              <EditionCatalogGrid
                edition={cfg.layoutId}
                items={filtered.map((item): EditionCatalogCard => ({
                  id: item.id,
                  title: item.title,
                  subtitle: item.subtitle,
                  category: item.category,
                  priceLabel: `$${item.price.toLocaleString()} ${item.priceUnit}`,
                  meta: item.meta,
                  highlights: item.highlights,
                  image: item.image,
                }))}
                actionLabel="Inspect Details"
                savedIds={savedIds}
                onToggleSave={toggleSave}
                onSelect={(card) => {
                  const found = cfg.items.find((x) => x.id === card.id) || cfg.items[0];
                  setSelectedItem(found);
                  setPage('detail');
                }}
              />
            </>
          )}

          {page === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="th-bs-grid-2">
                <div className="th-bs-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span className="th-bs-badge">{cfg.badge}</span>
                  <h2 style={{ fontSize: '1.8rem' }}>Why Travelers Trust {activeBrand}</h2>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>{cfg.subheadline}</p>
                  <p style={{ color: 'var(--bs-muted)', lineHeight: 1.65 }}>24/7 multilingual concierge dispatch, verified local hosts, transparent all-in quotes, and flexible cancellation protection.</p>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('explore')}>Explore Departures</button>
                    <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setPage('contact')}>24/7 Concierge Desk</button>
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

          {page === 'detail' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card">
                <img src={selectedItem.image} alt={selectedItem.title} style={{ width: '100%', height: '100%', minHeight: 340, objectFit: 'cover' }} />
              </div>
              <div className="th-bs-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span className="th-bs-badge">{selectedItem.category} · {selectedItem.meta}</span>
                <h2 style={{ fontSize: '1.8rem' }}>{selectedItem.title}</h2>
                <p style={{ color: 'var(--bs-muted)', margin: 0 }}>{selectedItem.subtitle}</p>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--bs-primary)' }}>
                  ${selectedItem.price.toLocaleString()} <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--bs-muted)' }}>{selectedItem.priceUnit}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {selectedItem.highlights.map((h) => (
                    <span key={h} className="th-bs-pill">{h}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
                  <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('book')}>Reserve Now</button>
                  <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setPage('planner')}>Customize Quote</button>
                  <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => toggleSave(selectedItem.id)}>
                    {savedIds.includes(selectedItem.id) ? '♥ Saved' : '♡ Save'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {page === 'destinations' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h2 style={{ fontSize: '1.75rem' }}>Regional Guides, Seasonality &amp; Entry Checklist</h2>
              <div className="th-bs-grid-2">
                {cfg.items.map((item) => (
                  <div key={item.id} className="th-bs-card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center' }}>
                    <img src={item.image} alt={item.title} style={{ width: 130, height: 110, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <span className="th-bs-badge" style={{ marginBottom: 6 }}>{item.category}</span>
                      <h3 style={{ fontSize: '1.08rem', marginBottom: 4 }}>{item.title}</h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '0 0 10px' }}>Highlights: {item.highlights.join(' · ')}</p>
                      <button type="button" className="th-bs-pill is-active" onClick={() => { setSelectedItem(item); setPage('detail'); }}>Open Full Guide →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'deals' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h2 style={{ fontSize: '1.75rem' }}>Seasonal Passes &amp; Early-Bird Offers</h2>
              <div className="th-bs-grid-3">
                {[
                  { title: 'Early-Bird 60+ Day Lock', code: 'EARLY15', desc: 'Save 15% on curated routes and suite bookings confirmed 60 days ahead.' },
                  { title: 'Small Group / Family Bundle', code: 'GROUP4', desc: 'Complimentary airport VIP transfers for parties of 4 or more.' },
                  { title: 'Zero-Fee Flexible Reschedule', code: 'FLEX2027', desc: 'Unlimited date changes up to 14 days prior to departure.' },
                ].map((d) => (
                  <div key={d.code} className="th-bs-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <span className="th-bs-badge">{d.code}</span>
                    <h3 style={{ fontSize: '1.15rem' }}>{d.title}</h3>
                    <p style={{ color: 'var(--bs-muted)', fontSize: '0.86rem', margin: 0 }}>{d.desc}</p>
                    <button type="button" className="th-bs-btn th-bs-btn-outline" style={{ marginTop: 'auto' }} onClick={() => setPage('book')}>Apply on Booking →</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'explore' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <h2 style={{ fontSize: '1.8rem' }}>Explore All Options</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  <div style={{ position: 'relative' }}>
                    <Search size={15} style={{ position: 'absolute', left: 11, top: 14, color: 'var(--bs-muted)' }} />
                    <input className="th-bs-input" style={{ paddingLeft: 34, width: 220 }} placeholder="Search destination..." value={searchQ} onChange={(e) => setSearchQ(e.target.value)} />
                  </div>
                  {categories.map((c) => (
                    <button key={c} type="button" className={`th-bs-pill ${catFilter === c ? 'is-active' : ''}`} onClick={() => setCatFilter(c)}>{c}</button>
                  ))}
                </div>
              </div>
              <div className="th-bs-grid-2">
                {filtered.map((item) => (
                  <div key={item.id} className="th-bs-card" style={{ padding: 18, display: 'flex', gap: 16, alignItems: 'center' }}>
                    <img src={item.image} alt={item.title} style={{ width: 130, height: 110, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                        <span>{item.title}</span>
                        <span style={{ color: 'var(--bs-primary)' }}>${item.price.toLocaleString()}</span>
                      </div>
                      <p style={{ fontSize: '0.84rem', color: 'var(--bs-muted)', margin: '4px 0 10px' }}>{item.subtitle} · {item.meta}</p>
                      <button type="button" className="th-bs-pill is-active" onClick={() => { setSelectedItem(item); setPage('planner'); }}>Configure Quote</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'planner' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span className="th-bs-badge"><Sparkles size={13} /> Interactive Estimator</span>
                <h2 style={{ fontSize: '1.6rem' }}>{cfg.toolTitle}</h2>
                <p style={{ color: 'var(--bs-muted)', margin: 0 }}>{cfg.toolSubtitle}</p>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>Selected Package / Option</label>
                  <select className="th-bs-select" value={selectedItem.id} onChange={(e) => setSelectedItem(cfg.items.find((x) => x.id === e.target.value) || cfg.items[0])}>
                    {cfg.items.map((x) => <option key={x.id} value={x.id}>{x.title} (${x.price} {x.priceUnit})</option>)}
                  </select>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600 }}>
                    <span>Travelers / Guests</span><strong>{travelers}</strong>
                  </div>
                  <input type="range" min={1} max={12} value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--bs-primary)' }} />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 600 }}>
                    <span>Trip Duration (Days / Nights)</span><strong>{nightsOrDays} Days</strong>
                  </div>
                  <input type="range" min={2} max={21} value={nightsOrDays} onChange={(e) => setNightsOrDays(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--bs-primary)' }} />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={tierUpgrade} onChange={(e) => setTierUpgrade(e.target.checked)} />
                  Add VIP Lounge / Private Transfer &amp; Flexible Cancel (+28%)
                </label>

                {cfg.domainId === 'flight-booking' ? (
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>Interactive Cabin Seat Selector ({selectedSeat})</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
                      {['1A (Suite)', '2D (Aisle)', '4A (Window · Extra Legroom)', '6F (Quiet Zone)', '12A (Exit Row)', '14C (Standard)', '18A (Window)', '20F (Rear)'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`th-bs-pill ${selectedSeat === s ? 'is-active' : ''}`}
                          style={{ fontSize: '0.72rem', padding: '6px 8px' }}
                          onClick={() => setSelectedSeat(s)}
                        >
                          {s.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 6 }}>
                      {cfg.domainId === 'adventure-trips' ? 'Technical Rental Gear Kit' : 'Room / Wing / Guide Preference'}
                    </label>
                    <select className="th-bs-select" value={roomOrGearPref} onChange={(e) => setRoomOrGearPref(e.target.value)}>
                      <option>Standard Included Kit / Wing</option>
                      <option>{cfg.domainId === 'adventure-trips' ? 'Full Sub-Zero Expedition Pack (+Crampons & Pole)' : 'Quiet Corner / Upper Terrace View'}</option>
                      <option>{cfg.domainId === 'adventure-trips' ? 'Satellite SOS + Merino Layer Rental' : 'Private Multilingual Concierge & Transfer'}</option>
                    </select>
                  </div>
                )}

                <div style={{ padding: 16, borderRadius: 12, background: 'color-mix(in srgb, var(--bs-primary) 12%, transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 600 }}>Estimated Total</span>
                  <strong style={{ fontSize: '1.45rem', color: 'var(--bs-primary)' }}>${estQuote.toLocaleString()}</strong>
                </div>
                <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('book')}>Proceed to Reservation →</button>
              </div>
              <div className="th-bs-card">
                <img src={cfg.showcaseImage} alt={cfg.brandName} style={{ width: '100%', height: '100%', minHeight: 340, objectFit: 'cover' }} />
              </div>
            </div>
          )}

          {page === 'itinerary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <h2 style={{ fontSize: '1.75rem' }}>Sample Experience Timeline</h2>
              <div className="th-bs-grid-3">
                {cfg.itinerarySteps.map((st, idx) => (
                  <div key={idx} className="th-bs-card" style={{ padding: 22 }}>
                    <span className="th-bs-badge">{st.dayOrLeg}</span>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{st.title}</h3>
                    <p style={{ color: 'var(--bs-muted)', fontSize: '0.9rem', lineHeight: 1.55, margin: 0 }}>{st.detail}</p>
                  </div>
                ))}
              </div>
              <h3 style={{ fontSize: '1.35rem', marginTop: 6 }}>Verified Traveler Reviews</h3>
              <div className="th-bs-grid-3">
                {cfg.reviews.map((rev, i) => (
                  <div key={i} className="th-bs-card" style={{ padding: 20 }}>
                    <div style={{ color: 'var(--bs-accent)', fontWeight: 700, marginBottom: 6 }}>{'★'.repeat(rev.rating)}</div>
                    <p style={{ color: 'var(--bs-muted)', fontSize: '0.88rem', lineHeight: 1.55, margin: '0 0 10px' }}>&ldquo;{rev.quote}&rdquo;</p>
                    <strong style={{ fontSize: '0.88rem' }}>{rev.name}</strong>
                    <div style={{ fontSize: '0.76rem', color: 'var(--bs-muted)' }}>{rev.role}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {page === 'book' && (
            <div className="th-bs-card" style={{ padding: 28, maxWidth: 740, margin: '0 auto' }}>
              <span className="th-bs-badge"><Calendar size={13} /> Booking Request</span>
              <h2 style={{ fontSize: '1.7rem', marginBottom: 8 }}>Reserve: {selectedItem.title}</h2>
              <p style={{ color: 'var(--bs-muted)', marginBottom: 18 }}>{travelers} Travelers · {nightsOrDays} Days · Est. ${estQuote.toLocaleString()}</p>
              {bookingRef ? (
                <div style={{ padding: 20, borderRadius: 12, border: '1px solid #10b981', background: 'rgba(16,185,129,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#10b981', marginBottom: 6 }}>
                    <CheckCircle2 size={18} /> Itinerary Locked ({bookingRef}) &amp; Added to Trips Portal
                  </div>
                  <p style={{ margin: 0 }}>Confirmation sent for {guestName || 'Traveler'} departing {departDate} ({selectedItem.title}).</p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                    <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={() => setBookingRef(null)}>New Booking</button>
                    <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={() => setPage('portal')}>Open Trips Portal</button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const ref = `TRV-${Math.floor(10000 + Math.random() * 89999)}`;
                    const entry: TravelBooking = {
                      ref,
                      title: selectedItem.title,
                      guestName: guestName.trim() || 'Traveler',
                      email: guestEmail.trim() || 'traveler@example.com',
                      departDate,
                      travelers,
                      nights: nightsOrDays,
                      extraChoice: cfg.domainId === 'flight-booking' ? selectedSeat : roomOrGearPref,
                      total: estQuote,
                      status: 'Confirmed',
                    };
                    persistBookings([entry, ...bookings]);
                    setBookingRef(ref);
                  }}
                  style={{ display: 'grid', gap: 14 }}
                >
                  <div className="th-bs-grid-2">
                    <input className="th-bs-input" placeholder="Primary Traveler Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
                    <input type="email" className="th-bs-input" placeholder="Email for Itinerary" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} required />
                  </div>
                  <div className="th-bs-grid-2">
                    <input type="date" className="th-bs-input" value={departDate} onChange={(e) => setDepartDate(e.target.value)} required />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', border: '1px solid var(--bs-border)', borderRadius: 10 }}>
                      <MapPin size={15} color="var(--bs-primary)" /> Free 24h Hold · {cfg.domainId === 'flight-booking' ? selectedSeat.split(' ')[0] : roomOrGearPref.split(' ')[0]}
                    </div>
                  </div>
                  <button type="submit" className="th-bs-btn th-bs-btn-primary">Confirm Booking Request (${estQuote.toLocaleString()})</button>
                </form>
              )}
            </div>
          )}

          {page === 'portal' && (
            <div className="th-bs-card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
                <div>
                  <span className="th-bs-badge"><Users size={13} /> Travel Operations &amp; Guest Portal</span>
                  <h2 style={{ fontSize: '1.6rem' }}>Live Bookings &amp; Concierge Dispatch</h2>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {([
                    ['traveler', 'Traveler Trips'],
                    ['concierge', 'Concierge Desk'],
                    ['admin', 'Ops Admin'],
                  ] as [TravelRole, string][]).map(([r, label]) => (
                    <button key={r} type="button" className={`th-bs-pill ${role === r ? 'is-active' : ''}`} onClick={() => setRole(r)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {bookings.map((b) => (
                  <div key={b.ref} style={{ padding: 16, borderRadius: 12, border: '1px solid var(--bs-border)', background: 'var(--bs-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{b.ref} · {b.title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--bs-muted)', marginTop: 4 }}>
                        {b.guestName} ({b.travelers} guests · {b.nights}d) · Departs {b.departDate} · {b.extraChoice}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="th-bs-badge" style={{ marginBottom: 0 }}>{b.status} · ${b.total.toLocaleString()}</span>
                      {role !== 'traveler' && b.status === 'Confirmed' && (
                        <button
                          type="button"
                          className="th-bs-pill is-active"
                          onClick={() => persistBookings(bookings.map((x) => x.ref === b.ref ? { ...x, status: 'Checked In' } : x))}
                        >
                          Check In
                        </button>
                      )}
                      {b.status !== 'Cancelled' && (
                        <button
                          type="button"
                          className="th-bs-pill"
                          onClick={() => persistBookings(bookings.map((x) => x.ref === b.ref ? { ...x, status: 'Cancelled' } : x))}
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
              <h2 style={{ fontSize: '1.65rem' }}>Saved Trips &amp; Options ({savedIds.length})</h2>
              {savedIds.length === 0 ? (
                <div className="th-bs-card" style={{ padding: 28, textAlign: 'center', color: 'var(--bs-muted)' }}>No saved items yet.</div>
              ) : (
                <div className="th-bs-grid-2">
                  {cfg.items.filter((i) => savedIds.includes(i.id)).map((i) => (
                    <div key={i.id} className="th-bs-card" style={{ padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div><strong>{i.title}</strong><div style={{ fontSize: '0.84rem', color: 'var(--bs-muted)' }}>${i.price.toLocaleString()} {i.priceUnit}</div></div>
                      <button type="button" className="th-bs-pill" onClick={() => toggleSave(i.id)}>Remove</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {page === 'contact' && (
            <div className="th-bs-grid-2">
              <div className="th-bs-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="th-bs-badge"><MapPin size={13} /> 24/7 Travel Support &amp; FAQs</span>
                <h2 style={{ fontSize: '1.6rem' }}>{activeBrand} Concierge Desk</h2>
                {[
                  { q: 'Are airport transfers and local taxes included?', a: 'Yes, itemized quotes in Trip Estimator show transparent inclusions before confirmation.' },
                  { q: 'How does the 24-hour free hold work?', a: 'Lock your selected departure or suite rate for 24 hours without upfront payment.' },
                  { q: 'Can I modify traveler counts after booking?', a: 'Yes, use the Trips Portal or contact our concierge desk up to 14 days prior.' },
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
                onSubmit={(e) => { e.preventDefault(); setContactSent(`Travel desk ticket logged for ${activeBrand}. Concierge will respond in < 15 mins (Demo).`); }}
                className="th-bs-card"
                style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <h3 style={{ fontSize: '1.3rem' }}>Message Travel Specialist</h3>
                <input required className="th-bs-input" placeholder="Your Name" />
                <input required type="email" className="th-bs-input" placeholder="Email Address" />
                <textarea required rows={4} className="th-bs-input" placeholder="Destination dates, group size, visa or flight preferences..." />
                <button type="submit" className="th-bs-btn th-bs-btn-primary">Send Message (Demo)</button>
                {contactSent && <div style={{ color: '#10b981', fontWeight: 700 }}>✓ {contactSent}</div>}
              </form>
            </div>
          )}
        </div>
      </NavigationShell>
    </div>
  );
};
