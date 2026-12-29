import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2, Clock, Coffee, Heart, MapPin, Minus, Plus, Search,
  ShieldAlert, ShoppingBag, Star, Trash2,
} from 'lucide-react';
import { NavItem, TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { CafeAuthScreen, CafeRolePanels } from './CafeAuthAndPanels';
import { CafeUniqueFeatures } from './CafeUniqueFeatures';
import { CafeSession, canAccessCafePanel, readCafeSession, writeCafeSession } from './cafeAuthService';
import { createInitialCafeState, loadCafeSharedSync, saveCafeShared } from './cafeStore';
import { CafeCartItem, CafeMenuItem, CafePageId, CafeSharedState, CafeTemplateConfig } from './cafeTypes';
import './cafeUI.css';

const VALID_PAGES: CafePageId[] = [
  'home', 'menu', 'item', 'cart', 'checkout', 'tracking', 'reserve',
  'offers', 'story', 'gallery', 'contact', 'login', 'customer',
  'staff', 'admin', 'unique', 'not-found',
];

const ADDON_PRICES: Record<string, number> = {
  'Oat Milk': 45,
  'Extra Shot': 40,
  'Whipped Cream': 30,
};

export const CafeSuiteTemplate: React.FC<{ doc: TemplateDocument; cfg: CafeTemplateConfig }> = ({ doc, cfg }) => {
  const hashPrefix = `cafe5-${cfg.id}-`;

  const readHash = (): { p: CafePageId; mid?: string } => {
    try {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (h.startsWith(hashPrefix)) {
        const rest = h.slice(hashPrefix.length);
        const [rawPage, mid] = rest.split(':');
        if (rawPage === 'cta' || rawPage === 'sec-cta' || rawPage === 'interactive') return { p: 'unique' };
        if (VALID_PAGES.includes(rawPage as CafePageId)) return { p: rawPage as CafePageId, mid };
        return { p: 'not-found' };
      }
    } catch {}
    return { p: 'home' };
  };

  const initRoute = useMemo(readHash, [cfg.id]);
  const [page, setPage] = useState<CafePageId>(initRoute.p);
  const [selectedItemId, setSelectedItemId] = useState<string>(initRoute.mid || cfg.menu[0].id);

  const [shared, setShared] = useState<CafeSharedState | null>(() => loadCafeSharedSync(cfg));
  const [session, setSession] = useState<CafeSession | null>(() => readCafeSession(cfg.id));

  // Cart & Favourites
  const [cart, setCart] = useState<CafeCartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(`th_cafe_cart_${cfg.id}`) || '[]'); } catch { return []; }
  });
  const [favIds, setFavIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(`th_cafe_favs_${cfg.id}`) || '[]'); } catch { return []; }
  });

  // Menu Filters
  const [q, setQ] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);

  // Item Detail selections
  const [detailSize, setDetailSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [detailAddOns, setDetailAddOns] = useState<string[]>([]);
  const [detailMsg, setDetailMsg] = useState('');

  // Cart & Checkout
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string>('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [orderMode, setOrderMode] = useState<'Dine-In' | 'Takeaway'>('Dine-In');
  const [pickupDate, setPickupDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [pickupTime, setPickupTime] = useState('23:45');
  const [chkName, setChkName] = useState('');
  const [chkEmail, setChkEmail] = useState('');
  const [chkMsg, setChkMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [trackId, setTrackId] = useState('ORD-301');

  // Reserve a seat
  const [resDate, setResDate] = useState('2027-01-22');
  const [resSlot, setResSlot] = useState('12:00 PM – 03:00 PM');
  const [resGuests, setResGuests] = useState('2');
  const [resName, setResName] = useState('');
  const [resMsg, setResMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Review & Contact
  const [revName, setRevName] = useState('');
  const [revText, setRevText] = useState('');
  const [contactText, setContactText] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const scrollPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    if (!shared) {
      createInitialCafeState(cfg).then((init) => {
        if (active) {
          saveCafeShared(cfg.id, init);
          setShared(init);
        }
      });
    }
    return () => { active = false; };
  }, [cfg, shared]);

  useEffect(() => {
    try { localStorage.setItem(`th_cafe_cart_${cfg.id}`, JSON.stringify(cart)); } catch {}
  }, [cfg.id, cart]);

  useEffect(() => {
    try { localStorage.setItem(`th_cafe_favs_${cfg.id}`, JSON.stringify(favIds)); } catch {}
  }, [cfg.id, favIds]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readHash();
      setPage(next.p);
      if (next.mid) setSelectedItemId(next.mid);
      const y = scrollPositions.current[next.p] ?? 0;
      setTimeout(() => window.scrollTo({ top: y, behavior: 'auto' }), 10);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  });

  const navigate = (nextPage: CafePageId, mid?: string) => {
    scrollPositions.current[page] = window.scrollY;
    const target = (nextPage as string) === 'cta' || (nextPage as string) === 'sec-cta' || (nextPage as string) === 'interactive'
      ? 'unique'
      : nextPage;
    if (mid) {
      setSelectedItemId(mid);
      setDetailMsg('');
    }
    setPage(target);
    try {
      window.location.hash = `#${hashPrefix}${target}${mid ? `:${mid}` : ''}`;
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateShared = (next: CafeSharedState) => {
    saveCafeShared(cfg.id, next);
    setShared(next);
  };

  const menu = shared?.menu ?? cfg.menu;
  const activeItem = menu.find((m) => m.id === selectedItemId) ?? menu[0];
  const todayIso = new Date().toISOString().slice(0, 10);

  const filteredMenu = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return menu.filter((m) => {
      if (catFilter !== 'All' && m.category !== catFilter) return false;
      if (vegOnly && !m.veg) return false;
      if (needle && !`${m.name} ${m.description} ${m.allergens.join(' ')}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [menu, q, catFilter, vegOnly]);

  const addCartLine = (line: CafeCartItem) => {
    setCart((prev) => [...prev, line]);
  };

  const addItemToCart = (item: CafeMenuItem, size: 'Small' | 'Medium' | 'Large', addOns: string[]) => {
    if (item.soldOut) {
      setDetailMsg(`Sorry, ${item.name} is currently Sold Out.`);
      return;
    }
    const sizeDelta = size === 'Medium' ? 40 : size === 'Large' ? 80 : 0;
    const addOnDelta = addOns.reduce((acc, a) => acc + (ADDON_PRICES[a] ?? 0), 0);
    const unitPrice = item.basePrice + sizeDelta + addOnDelta;
    addCartLine({
      lineId: `${item.id}-${Date.now()}`,
      itemId: item.id,
      name: item.name,
      size,
      addOns,
      unitPrice,
      qty: 1,
      image: item.image,
    });
    setDetailMsg(`Added ${item.name} (${size}) · ₹${unitPrice} to cart!`);
  };

  const cartSubtotal = cart.reduce((acc, c) => acc + c.unitPrice * c.qty, 0);
  const activeOffer = shared?.offers.find((o) => o.active && o.code === appliedCoupon);
  const discountAmt = activeOffer && cartSubtotal >= activeOffer.minSubtotal
    ? activeOffer.discountType === 'percent'
      ? Math.round((cartSubtotal * activeOffer.value) / 100)
      : activeOffer.value
    : 0;
  const cartTotal = Math.max(0, cartSubtotal - discountAmt);
  const totalCartQty = cart.reduce((acc, c) => acc + c.qty, 0);

  const applyCoupon = (codeRaw: string) => {
    const code = codeRaw.trim().toUpperCase();
    const offer = shared?.offers.find((o) => o.active && o.code === code);
    if (!offer) {
      setAppliedCoupon('');
      setCouponMsg({ ok: false, text: 'Invalid or expired coupon code.' });
      return;
    }
    if (cartSubtotal < offer.minSubtotal) {
      setAppliedCoupon('');
      setCouponMsg({ ok: false, text: `Minimum subtotal of ₹${offer.minSubtotal} required for ${offer.code}.` });
      return;
    }
    setAppliedCoupon(offer.code);
    setCouponMsg({ ok: true, text: `Applied ${offer.code}: ${offer.title}` });
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shared || cart.length === 0) return;
    if (chkName.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(chkEmail.trim())) {
      setChkMsg({ ok: false, text: 'Enter valid customer name and email.' });
      return;
    }
    if (orderMode === 'Takeaway') {
      const chosen = new Date(`${pickupDate}T${pickupTime}:00`);
      if (Number.isNaN(chosen.getTime()) || chosen.getTime() < Date.now()) {
        setChkMsg({ ok: false, text: 'Past takeaway pickup time is not allowed. Choose a future time.' });
        return;
      }
    }
    const soldOutInCart = cart.find((c) => menu.find((m) => m.id === c.itemId)?.soldOut);
    if (soldOutInCart) {
      setChkMsg({ ok: false, text: `${soldOutInCart.name} was marked Sold Out. Please remove it from Cart.` });
      return;
    }
    const newId = `ORD-${Date.now().toString().slice(-4)}`;
    const normEmail = chkEmail.trim().toLowerCase();
    updateShared({
      ...shared,
      orders: [
        {
          id: newId,
          customerEmail: normEmail,
          customerName: chkName.trim(),
          mode: orderMode,
          pickupTime: orderMode === 'Takeaway' ? `${pickupDate} ${pickupTime}` : undefined,
          items: cart.map((c) => ({ name: c.name, size: c.size, addOns: c.addOns, qty: c.qty, lineTotal: c.unitPrice * c.qty })),
          subtotal: cartSubtotal,
          discount: discountAmt,
          couponCode: appliedCoupon || undefined,
          total: cartTotal,
          status: 'Placed',
          createdAt: todayIso,
        },
        ...shared.orders,
      ],
      accounts: shared.accounts.map((a) => (a.email === normEmail ? { ...a, stamps: Math.min(8, a.stamps + 1) } : a)),
    });
    setCart([]);
    setAppliedCoupon('');
    setTrackId(newId);
    setChkMsg({ ok: true, text: `Demo Payment Confirmed! Order ${newId} sent to Staff Queue.` });
  };

  const submitReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shared) return;
    if (!resDate || resDate < todayIso) {
      setResMsg({ ok: false, text: 'Past dates are not allowed.' });
      return;
    }
    if (resName.trim().length < 2) {
      setResMsg({ ok: false, text: 'Enter reservation name (min 2 chars).' });
      return;
    }
    const seatLabel = `${cfg.shortName} Main Table`;
    const clash = shared.seatBookings.some((b) => b.seatLabel === seatLabel && b.date === resDate && b.slot === resSlot && b.status === 'Confirmed');
    if (clash) {
      setResMsg({ ok: false, text: `Double-booking blocked: ${seatLabel} is already reserved on ${resDate} (${resSlot}).` });
      return;
    }
    updateShared({
      ...shared,
      seatBookings: [
        ...shared.seatBookings,
        {
          id: `SB-${Date.now().toString().slice(-4)}`,
          seatLabel,
          plugInfo: 'Standard Wall Outlets',
          wifiInfo: 'Guest Cafe Wi-Fi',
          customerEmail: session?.email ?? 'customer@demo.cafe',
          customerName: resName.trim(),
          date: resDate,
          slot: resSlot,
          guests: Math.max(1, Number(resGuests) || 2),
          status: 'Confirmed',
        },
      ],
    });
    setResMsg({ ok: true, text: `Table reserved for ${resGuests} on ${resDate} (${resSlot}).` });
  };

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', href: `#${hashPrefix}home`, icon: 'home' },
    { id: 'menu', label: 'Menu', href: `#${hashPrefix}menu`, icon: 'coffee' },
    { id: 'unique', label: cfg.uniqueFeature.navLabel, href: `#${hashPrefix}unique`, icon: 'sparkles' },
    { id: 'reserve', label: 'Reserve Seat', href: `#${hashPrefix}reserve`, icon: 'calendar' },
    { id: 'offers', label: 'Offers', href: `#${hashPrefix}offers`, icon: 'tag' },
    { id: 'story', label: 'Our Story', href: `#${hashPrefix}story`, icon: 'book' },
    { id: 'gallery', label: 'Gallery & Events', href: `#${hashPrefix}gallery`, icon: 'image' },
    { id: 'cart', label: `Cart (${totalCartQty})`, href: `#${hashPrefix}cart`, icon: 'cart' },
    { id: 'tracking', label: 'Track Order', href: `#${hashPrefix}tracking`, icon: 'clock' },
    { id: 'contact', label: 'Contact & FAQ', href: `#${hashPrefix}contact`, icon: 'phone' },
    { id: session ? session.role : 'login', label: session ? `${session.role.toUpperCase()} Panel` : 'Sign In', href: `#${hashPrefix}${session ? session.role : 'login'}`, icon: 'shield' },
  ];

  const accessCheck = canAccessCafePanel(session, page);

  const renderMenuCard = (m: CafeMenuItem) => (
    <article key={m.id} className="cf-card" style={{ display: 'grid', gridTemplateRows: '190px 1fr' }}>
      <div style={{ position: 'relative', overflow: 'hidden', background: cfg.theme.surfaceAlt }}>
        <img src={m.image} alt={m.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        {m.soldOut && (
          <span className="cf-badge" style={{ position: 'absolute', top: 10, left: 10, background: '#991B1B', color: '#fff' }}>
            SOLD OUT
          </span>
        )}
        <span className="cf-badge" style={{ position: 'absolute', top: 10, right: 10 }}>
          <Star size={12} fill="currentColor" /> {m.rating}
        </span>
      </div>
      <div style={{ padding: 16, display: 'grid', gap: 10, alignContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: cfg.theme.muted }}>
              <span className={m.veg ? 'cf-veg-dot' : 'cf-nonveg-dot'} title={m.veg ? 'Veg' : 'Non-Veg'} />
              {m.category}
            </span>
            <strong style={{ color: cfg.theme.primary, fontSize: '1.05rem' }}>₹{m.basePrice}</strong>
          </div>
          <h3 style={{ margin: '6px 0', fontFamily: cfg.theme.headingFont, fontSize: '1.06rem' }}>{m.name}</h3>
          <p style={{ margin: 0, fontSize: '0.86rem', color: cfg.theme.muted }}>{m.description}</p>
          <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, marginTop: 6 }}>
            Allergens: {m.allergens.join(', ')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="cf-btn cf-btn-outline" style={{ flex: 1 }} onClick={() => navigate('item', m.id)}>
            Customize
          </button>
          <button
            type="button"
            disabled={m.soldOut}
            className="cf-btn cf-btn-primary"
            style={{ flex: 1, opacity: m.soldOut ? 0.5 : 1 }}
            onClick={() => addItemToCart(m, 'Medium', [])}
          >
            {m.soldOut ? 'Sold Out' : '+ Add'}
          </button>
        </div>
      </div>
    </article>
  );

  const cssVars = {
    '--cf-bg': cfg.theme.bg,
    '--cf-surface': cfg.theme.surface,
    '--cf-surface-alt': cfg.theme.surfaceAlt,
    '--cf-text': cfg.theme.text,
    '--cf-muted': cfg.theme.muted,
    '--cf-primary': cfg.theme.primary,
    '--cf-accent': cfg.theme.accent,
    '--cf-border': cfg.theme.border,
    '--cf-radius': `${cfg.theme.radius}px`,
    '--cf-font': cfg.theme.bodyFont,
  } as React.CSSProperties;

  return (
    <div className="cf-root" style={cssVars}>
      <NavigationShell
        navMode={doc.navMode}
        brandName={cfg.shortName}
        logoIcon={doc.logoIcon}
        navItems={navItems}
        ctaLabel={cfg.heroCta}
        activeNavId={page}
        onNavigate={(id) => navigate(id as CafePageId)}
      >
        <div className="cf-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 14, fontSize: '0.82rem', color: cfg.theme.muted }}>
            <span><Clock size={13} style={{ verticalAlign: 'middle' }} /> {cfg.openingHours} · Sample Menu &amp; Simulated Checkout</span>
            <span>Try coupons: <strong>CAFE10</strong> · <strong>BREW50</strong></span>
          </div>

          {!accessCheck.ok ? (
            <div className="cf-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 14, justifyItems: 'center' }}>
              <ShieldAlert size={36} color="#B91C1C" />
              <h2 style={{ margin: 0 }}>{accessCheck.reason}</h2>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="cf-btn cf-btn-primary" onClick={() => navigate('login')}>Sign In</button>
                <button type="button" className="cf-btn cf-btn-outline" onClick={() => navigate('home')}>Home</button>
              </div>
            </div>
          ) : page === 'home' ? (
            <div style={{ display: 'grid', gap: 24 }}>
              <section
                className="cf-card"
                style={{
                  background: `linear-gradient(135deg, ${cfg.theme.heroBg}, ${cfg.theme.primary})`,
                  color: cfg.theme.heroText,
                  padding: 'clamp(22px, 4vw, 44px)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: 24,
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'grid', gap: 14 }}>
                  <span className="cf-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', width: 'fit-content' }}>
                    {cfg.heroBadge}
                  </span>
                  <h1 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', lineHeight: 1.15, color: '#fff' }}>
                    {cfg.heroTitle}
                  </h1>
                  <p style={{ margin: 0, opacity: 0.92, lineHeight: 1.6, color: '#fff' }}>{cfg.heroSubtitle}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="cf-btn" style={{ background: '#fff', color: cfg.theme.heroBg }} onClick={() => navigate('unique')}>
                      {cfg.heroCta}
                    </button>
                    <button type="button" className="cf-btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }} onClick={() => navigate('menu')}>
                      Browse Menu
                    </button>
                  </div>
                </div>
                <img src={cfg.heroImage} alt={cfg.brandName} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
              </section>

              <section style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Signature Menu</h2>
                  <button type="button" className="cf-btn cf-btn-outline" onClick={() => navigate('menu')}>Full Menu &amp; Filters →</button>
                </div>
                <div className="cf-grid-3">{menu.map(renderMenuCard)}</div>
              </section>

              {shared && (
                <CafeUniqueFeatures cfg={cfg} shared={shared} onUpdateShared={updateShared} onAddToCart={addCartLine} />
              )}
            </div>
          ) : page === 'menu' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="cf-card" style={{ padding: 14, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 8, flex: '1 1 220px', alignItems: 'center' }}>
                  <Search size={18} color={cfg.theme.muted} />
                  <input className="cf-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search drinks, pastries, or allergens..." />
                </div>
                <select className="cf-select" style={{ maxWidth: 190 }} value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
                  <option value="All">All Categories</option>
                  <option value="Coffee">Coffee</option>
                  <option value="Tea & Matcha">Tea &amp; Matcha</option>
                  <option value="Bakery">Bakery</option>
                  <option value="All-Day Food">All-Day Food</option>
                </select>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, minHeight: 44, cursor: 'pointer' }}>
                  <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} /> Veg Only
                </label>
              </div>
              <div className="cf-grid-3">{filteredMenu.map(renderMenuCard)}</div>
            </div>
          ) : page === 'item' ? (
            <div style={{ display: 'grid', gap: 18 }}>
              <button type="button" className="cf-btn cf-btn-outline" style={{ width: 'fit-content' }} onClick={() => navigate('menu')}>← Back to Menu</button>
              <div className="cf-card" style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
                <img src={activeItem.image} alt={activeItem.name} style={{ width: '100%', height: 280, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
                <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className={activeItem.veg ? 'cf-veg-dot' : 'cf-nonveg-dot'} />
                    <span className="cf-badge">{activeItem.category}</span>
                    {activeItem.soldOut && <span className="cf-badge" style={{ background: '#991B1B', color: '#fff' }}>Sold Out</span>}
                  </div>
                  <h1 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>{activeItem.name}</h1>
                  <p style={{ margin: 0, color: cfg.theme.muted }}>{activeItem.description}</p>
                  <div style={{ fontSize: '0.86rem' }}><strong>Allergens:</strong> {activeItem.allergens.join(', ')}</div>
                  <div>
                    <label className="cf-label">Select Size</label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {(['Small', 'Medium', 'Large'] as const).map((sz) => (
                        <button key={sz} type="button" className={`cf-btn ${detailSize === sz ? 'cf-btn-primary' : 'cf-btn-outline'}`} onClick={() => setDetailSize(sz)}>
                          {sz} {sz === 'Medium' ? '(+₹40)' : sz === 'Large' ? '(+₹80)' : '(+₹0)'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="cf-label">Add-Ons</label>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {Object.entries(ADDON_PRICES).map(([name, price]) => {
                        const on = detailAddOns.includes(name);
                        return (
                          <button
                            key={name}
                            type="button"
                            className={`cf-btn ${on ? 'cf-btn-primary' : 'cf-btn-outline'}`}
                            onClick={() => setDetailAddOns((prev) => (on ? prev.filter((x) => x !== name) : [...prev, name]))}
                          >
                            {name} (+₹{price})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {detailMsg && <div className={`cf-alert ${activeItem.soldOut ? 'cf-alert-err' : 'cf-alert-ok'}`}>{detailMsg}</div>}
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      disabled={activeItem.soldOut}
                      className="cf-btn cf-btn-primary"
                      onClick={() => addItemToCart(activeItem, detailSize, detailAddOns)}
                    >
                      <Coffee size={16} /> {activeItem.soldOut ? 'Currently Sold Out' : 'Add to Cart'}
                    </button>
                    <button
                      type="button"
                      className="cf-btn cf-btn-outline"
                      onClick={() => setFavIds((prev) => (prev.includes(activeItem.id) ? prev.filter((x) => x !== activeItem.id) : [...prev, activeItem.id]))}
                    >
                      <Heart size={16} /> {favIds.includes(activeItem.id) ? 'Favourited' : 'Save'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : page === 'cart' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <h2 style={{ margin: 0 }}>Your Cafe Cart ({totalCartQty})</h2>
              {cart.length === 0 ? (
                <div className="cf-card" style={{ padding: 24 }}>
                  Cart is empty. <button type="button" className="cf-btn cf-btn-primary" onClick={() => navigate('menu')}>Browse Menu</button>
                </div>
              ) : (
                <div className="cf-card" style={{ padding: 18, display: 'grid', gap: 14 }}>
                  {cart.map((c) => (
                    <div key={c.lineId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, borderBottom: `1px solid ${cfg.theme.border}`, paddingBottom: 10 }}>
                      <div>
                        <strong>{c.name}</strong> ({c.size})
                        <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>
                          {c.addOns.length ? `Add-ons: ${c.addOns.join(', ')}` : 'Standard prep'} · ₹{c.unitPrice} each
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button type="button" className="cf-btn cf-btn-outline" aria-label="Decrease qty" onClick={() => setCart((p) => p.map((x) => (x.lineId === c.lineId ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))}><Minus size={14} /></button>
                        <strong>{c.qty}</strong>
                        <button type="button" className="cf-btn cf-btn-outline" aria-label="Increase qty" onClick={() => setCart((p) => p.map((x) => (x.lineId === c.lineId ? { ...x, qty: x.qty + 1 } : x)))}><Plus size={14} /></button>
                        <button type="button" className="cf-btn cf-btn-outline" aria-label="Remove item" onClick={() => setCart((p) => p.filter((x) => x.lineId !== c.lineId))}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <input className="cf-input" style={{ maxWidth: 220 }} value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="Coupon (CAFE10 / BREW50)" />
                    <button type="button" className="cf-btn cf-btn-outline" onClick={() => applyCoupon(couponInput)}>Apply Coupon</button>
                  </div>
                  {couponMsg && <div className={`cf-alert ${couponMsg.ok ? 'cf-alert-ok' : 'cf-alert-err'}`}>{couponMsg.text}</div>}
                  <div style={{ display: 'grid', gap: 4, fontSize: '0.95rem' }}>
                    <div>Subtotal: <strong>₹{cartSubtotal}</strong></div>
                    <div>Discount: <strong>-₹{discountAmt}</strong></div>
                    <div style={{ fontSize: '1.2rem' }}>Total: <strong style={{ color: cfg.theme.primary }}>₹{cartTotal}</strong></div>
                  </div>
                  <button type="button" className="cf-btn cf-btn-primary" style={{ width: 'fit-content' }} onClick={() => navigate('checkout')}>
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </div>
          ) : page === 'checkout' ? (
            <div className="cf-card" style={{ padding: 22, maxWidth: 660, display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Checkout (Simulated Payment · Total ₹{cartTotal})</h2>
              <form onSubmit={placeOrder} style={{ display: 'grid', gap: 12 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['Dine-In', 'Takeaway'] as const).map((m) => (
                    <button key={m} type="button" className={`cf-btn ${orderMode === m ? 'cf-btn-primary' : 'cf-btn-outline'}`} onClick={() => setOrderMode(m)}>
                      {m}
                    </button>
                  ))}
                </div>
                {orderMode === 'Takeaway' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div><label className="cf-label" htmlFor="cf-chk-pdate">Pickup Date</label><input id="cf-chk-pdate" type="date" className="cf-input" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} required /></div>
                    <div><label className="cf-label" htmlFor="cf-chk-ptime">Pickup Time</label><input id="cf-chk-ptime" type="time" className="cf-input" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} required /></div>
                  </div>
                )}
                <div><label className="cf-label" htmlFor="cf-chk-name">Guest Name</label><input id="cf-chk-name" className="cf-input" value={chkName} onChange={(e) => setChkName(e.target.value)} required /></div>
                <div><label className="cf-label" htmlFor="cf-chk-email">Email</label><input id="cf-chk-email" type="email" className="cf-input" value={chkEmail} onChange={(e) => setChkEmail(e.target.value)} required /></div>
                {chkMsg && <div className={`cf-alert ${chkMsg.ok ? 'cf-alert-ok' : 'cf-alert-err'}`}>{chkMsg.text}</div>}
                <button type="submit" disabled={cart.length === 0} className="cf-btn cf-btn-primary">Simulate Payment &amp; Place Order</button>
              </form>
            </div>
          ) : page === 'tracking' ? (
            <div className="cf-card" style={{ padding: 22, display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Live Order Tracking</h2>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input className="cf-input" style={{ maxWidth: 220 }} value={trackId} onChange={(e) => setTrackId(e.target.value)} placeholder="Order ID e.g. ORD-301" />
              </div>
              {(() => {
                const found = shared?.orders.find((o) => o.id.toUpperCase() === trackId.trim().toUpperCase());
                if (!found) return <div className="cf-alert cf-alert-err">No order found for {trackId}.</div>;
                return (
                  <div className="cf-card" style={{ padding: 16, background: cfg.theme.surfaceAlt }}>
                    <strong>{found.id} — Status: {found.status}</strong>
                    <div>{found.mode} · ₹{found.total} · {found.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}</div>
                  </div>
                );
              })()}
            </div>
          ) : page === 'reserve' ? (
            <div className="cf-card" style={{ padding: 22, maxWidth: 640, display: 'grid', gap: 12 }}>
              <h2 style={{ margin: 0 }}>Reserve a Cafe Seat</h2>
              <form onSubmit={submitReserve} style={{ display: 'grid', gap: 12 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div><label className="cf-label" htmlFor="cf-r-date">Date</label><input id="cf-r-date" type="date" className="cf-input" value={resDate} onChange={(e) => setResDate(e.target.value)} required /></div>
                  <div>
                    <label className="cf-label" htmlFor="cf-r-slot">Time Slot</label>
                    <select id="cf-r-slot" className="cf-select" value={resSlot} onChange={(e) => setResSlot(e.target.value)}>
                      <option>09:00 AM – 12:00 PM</option><option>12:00 PM – 03:00 PM</option><option>03:00 PM – 06:00 PM</option>
                    </select>
                  </div>
                </div>
                <div><label className="cf-label" htmlFor="cf-r-guests">Guests</label><input id="cf-r-guests" type="number" min={1} max={10} className="cf-input" value={resGuests} onChange={(e) => setResGuests(e.target.value)} /></div>
                <div><label className="cf-label" htmlFor="cf-r-name">Your Name</label><input id="cf-r-name" className="cf-input" value={resName} onChange={(e) => setResName(e.target.value)} required /></div>
                {resMsg && <div className={`cf-alert ${resMsg.ok ? 'cf-alert-ok' : 'cf-alert-err'}`}>{resMsg.text}</div>}
                <button type="submit" className="cf-btn cf-btn-primary">Confirm Seat Reservation</button>
              </form>
            </div>
          ) : page === 'offers' ? (
            <div style={{ display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Active Cafe Offers &amp; Coupons</h2>
              <div className="cf-grid-3">
                {shared?.offers.filter((o) => o.active).map((of) => (
                  <div key={of.code} className="cf-card" style={{ padding: 18, display: 'grid', gap: 8 }}>
                    <span className="cf-badge" style={{ width: 'fit-content' }}>{of.code}</span>
                    <strong>{of.title}</strong>
                    <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Min subtotal: ₹{of.minSubtotal}</div>
                    <button type="button" className="cf-btn cf-btn-primary" onClick={() => { setCouponInput(of.code); applyCoupon(of.code); navigate('cart'); }}>
                      Apply to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : page === 'story' ? (
            <div style={{ display: 'grid', gap: 18 }}>
              <div className="cf-card" style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, alignItems: 'center' }}>
                <img src={cfg.baristaImage} alt="Barista Craft" style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
                <div>
                  <h2 style={{ marginTop: 0 }}>Our Story — {cfg.brandName}</h2>
                  <p style={{ lineHeight: 1.65 }}>{cfg.storyText}</p>
                  <div style={{ fontSize: '0.9rem', color: cfg.theme.muted }}><Clock size={14} /> {cfg.openingHours}</div>
                </div>
              </div>
              <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 12 }}>
                <h3 style={{ margin: 0 }}>Guest Reviews (Sample)</h3>
                {shared?.reviews.map((r) => (
                  <div key={r.id} style={{ borderTop: `1px solid ${cfg.theme.border}`, paddingTop: 8 }}>
                    <strong>{r.author}</strong> · {r.rating}/5 ★ — {r.comment}
                  </div>
                ))}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!shared || revName.trim().length < 2 || revText.trim().length < 4) return;
                    updateShared({ ...shared, reviews: [...shared.reviews, { id: `REV-${Date.now()}`, author: revName.trim(), rating: 5, comment: revText.trim() }] });
                    setRevName(''); setRevText('');
                  }}
                  style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}
                >
                  <input className="cf-input" style={{ maxWidth: 180 }} value={revName} onChange={(e) => setRevName(e.target.value)} placeholder="Your Name" required />
                  <input className="cf-input" style={{ flex: 1, minWidth: 200 }} value={revText} onChange={(e) => setRevText(e.target.value)} placeholder="Share a review..." required />
                  <button type="submit" className="cf-btn cf-btn-primary">Post Review</button>
                </form>
              </div>
            </div>
          ) : page === 'gallery' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <h2 style={{ margin: 0 }}>Interior Gallery &amp; Cafe Events</h2>
              <div className="cf-grid-3">
                {[cfg.heroImage, cfg.baristaImage, cfg.eventImage].map((img, i) => (
                  <div key={i} className="cf-card">
                    <img src={img} alt={`${cfg.shortName} Gallery ${i + 1}`} style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }} />
                  </div>
                ))}
              </div>
              <button type="button" className="cf-btn cf-btn-primary" style={{ width: 'fit-content' }} onClick={() => navigate('unique')}>
                Explore {cfg.uniqueFeature.navLabel} →
              </button>
            </div>
          ) : page === 'contact' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 10 }}>
                <h2 style={{ margin: 0 }}>Contact &amp; Hours</h2>
                <div><MapPin size={15} /> {cfg.address} · {cfg.phone} · {cfg.email}</div>
                <div><Clock size={15} /> {cfg.openingHours}</div>
                <form onSubmit={(e) => { e.preventDefault(); if (contactText.trim().length >= 4) setContactSent(true); }} style={{ display: 'grid', gap: 10, maxWidth: 520 }}>
                  <textarea className="cf-input" style={{ minHeight: 84, paddingTop: 10 }} value={contactText} onChange={(e) => setContactText(e.target.value)} placeholder="Catering, allergies, or group enquiry..." required />
                  <button type="submit" className="cf-btn cf-btn-primary">Send Enquiry (Demo)</button>
                  {contactSent && <div className="cf-alert cf-alert-ok"><CheckCircle2 size={16} /> Enquiry recorded (Demo).</div>}
                </form>
              </div>
              <div className="cf-card" style={{ padding: 20, display: 'grid', gap: 8 }}>
                <h3 style={{ margin: 0 }}>FAQs</h3>
                {cfg.faqs.map((f, i) => (
                  <div key={i} style={{ borderTop: `1px solid ${cfg.theme.border}`, paddingTop: 8 }}>
                    <strong>{f.q}</strong><p style={{ margin: '4px 0 0', color: cfg.theme.muted }}>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : page === 'unique' && shared ? (
            <CafeUniqueFeatures cfg={cfg} shared={shared} onUpdateShared={updateShared} onAddToCart={addCartLine} />
          ) : page === 'login' && shared ? (
            <CafeAuthScreen
              cfg={cfg}
              shared={shared}
              onUpdateShared={updateShared}
              onLoginSuccess={(s) => { writeCafeSession(cfg.id, s); setSession(s); }}
              onNavigate={(p) => navigate(p)}
            />
          ) : (page === 'customer' || page === 'staff' || page === 'admin') && session && shared ? (
            <CafeRolePanels
              cfg={cfg}
              rolePage={page}
              session={session}
              shared={shared}
              favIds={favIds}
              onUpdateShared={updateShared}
              onLogout={() => { writeCafeSession(cfg.id, null); setSession(null); navigate('login'); }}
              onNavigate={(p, mid) => navigate(p, mid)}
            />
          ) : (
            <div className="cf-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 12, justifyItems: 'center' }}>
              <h2 style={{ margin: 0 }}>404 — Cafe Page Not Found</h2>
              <button type="button" className="cf-btn cf-btn-primary" onClick={() => navigate('home')}>Return Home</button>
            </div>
          )}
        </div>
      </NavigationShell>

      <div className="cf-sticky-cart">
        <div>
          <strong>{totalCartQty} item(s)</strong> · ₹{cartTotal}
        </div>
        <button type="button" className="cf-btn cf-btn-primary" onClick={() => navigate('cart')}>
          <ShoppingBag size={16} /> View Cart
        </button>
      </div>
    </div>
  );
};
