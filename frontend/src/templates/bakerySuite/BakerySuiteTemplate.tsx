import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, CheckCircle2, Clock, MapPin, Minus, Plus, Search,
  ShieldAlert, ShoppingBag, Star, Trash2,
} from 'lucide-react';
import { NavItem, TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { BakeryAuthScreen, BakeryRolePanels } from './BakeryAuthAndPanels';
import { BakeryUniqueFeatures } from './BakeryUniqueFeatures';
import { BakerySession, canAccessBakeryPanel, readBakerySession, writeBakerySession } from './bakeryAuthService';
import { createInitialBakeryState, loadBakerySharedSync, saveBakeryShared } from './bakeryStore';
import { BakeryCartItem, BakeryPageId, BakeryProduct, BakerySharedState, BakeryTemplateConfig } from './bakeryTypes';
import './bakeryUI.css';

const VALID_PAGES: BakeryPageId[] = [
  'home', 'products', 'detail', 'custom', 'cart', 'checkout', 'tracking',
  'offers', 'story', 'gallery', 'stores', 'contact', 'login', 'customer',
  'staff', 'admin', 'unique', 'not-found',
];

export const BakerySuiteTemplate: React.FC<{ doc: TemplateDocument; cfg: BakeryTemplateConfig }> = ({ doc, cfg }) => {
  const hashPrefix = `bk5-${cfg.id}-`;

  const readHash = (): { p: BakeryPageId; pid?: string } => {
    try {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (h.startsWith(hashPrefix)) {
        const rest = h.slice(hashPrefix.length);
        const [rawPage, pid] = rest.split(':');
        if (rawPage === 'cta' || rawPage === 'sec-cta' || rawPage === 'interactive') return { p: 'unique' };
        if (VALID_PAGES.includes(rawPage as BakeryPageId)) return { p: rawPage as BakeryPageId, pid };
        return { p: 'not-found' };
      }
    } catch {}
    return { p: 'home' };
  };

  const initRoute = useMemo(readHash, [cfg.id]);
  const [page, setPage] = useState<BakeryPageId>(initRoute.p);
  const [selectedId, setSelectedId] = useState<string>(initRoute.pid || cfg.products[0].id);

  const [shared, setShared] = useState<BakerySharedState | null>(() => loadBakerySharedSync(cfg));
  const [session, setSession] = useState<BakerySession | null>(() => readBakerySession(cfg.id));

  const [cart, setCart] = useState<BakeryCartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(`th_bk_cart_${cfg.id}`) || '[]'); } catch { return []; }
  });

  // Filters
  const [q, setQ] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [egglessOnly, setEgglessOnly] = useState(false);

  // Detail options
  const [wt, setWt] = useState<'500g' | '1kg' | '2kg'>('1kg');
  const [flav, setFlav] = useState('Belgian Chocolate');
  const [eggless, setEggless] = useState(true);
  const [cakeNote, setCakeNote] = useState('');
  const [detailMsg, setDetailMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Custom Order form
  const [custSummary, setCustSummary] = useState('');
  const [custDate, setCustDate] = useState('2027-02-14');
  const [custName, setCustName] = useState('');
  const [custMsg, setCustMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // Cart & Checkout
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [mode, setMode] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [schedDate, setSchedDate] = useState('2027-02-01');
  const [schedSlot, setSchedSlot] = useState('11:00 AM – 01:00 PM');
  const [chkName, setChkName] = useState('');
  const [chkEmail, setChkEmail] = useState('');
  const [chkMsg, setChkMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [trackId, setTrackId] = useState('BKO-401');

  // Reviews & Contact
  const [revName, setRevName] = useState('');
  const [revText, setRevText] = useState('');
  const [cntText, setCntText] = useState('');
  const [cntDone, setCntDone] = useState(false);

  const scrollPos = useRef<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    if (!shared) {
      createInitialBakeryState(cfg).then((init) => {
        if (active) { saveBakeryShared(cfg.id, init); setShared(init); }
      });
    }
    return () => { active = false; };
  }, [cfg, shared]);

  useEffect(() => {
    try { localStorage.setItem(`th_bk_cart_${cfg.id}`, JSON.stringify(cart)); } catch {}
  }, [cfg.id, cart]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readHash();
      setPage(next.p);
      if (next.pid) setSelectedId(next.pid);
      const y = scrollPos.current[next.p] ?? 0;
      setTimeout(() => window.scrollTo({ top: y, behavior: 'auto' }), 10);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  });

  const navigate = (nextPage: BakeryPageId, pid?: string) => {
    scrollPos.current[page] = window.scrollY;
    const target = (nextPage as string) === 'cta' || (nextPage as string) === 'sec-cta' || (nextPage as string) === 'interactive' ? 'unique' : nextPage;
    if (pid) {
      if (target === 'tracking') setTrackId(pid);
      else setSelectedId(pid);
      setDetailMsg(null);
    }
    setPage(target);
    try { window.location.hash = `#${hashPrefix}${target}${pid ? `:${pid}` : ''}`; } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateShared = (next: BakerySharedState) => {
    saveBakeryShared(cfg.id, next);
    setShared(next);
  };

  const products = shared?.products ?? cfg.products;
  const activeProd = products.find((p) => p.id === selectedId) ?? products[0];
  const todayIso = new Date().toISOString().slice(0, 10);

  const filteredProducts = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== 'All' && p.category !== catFilter) return false;
      if (egglessOnly && !p.egglessAvailable) return false;
      if (needle && !`${p.name} ${p.description} ${p.allergens.join(' ')} ${p.ingredients}`.toLowerCase().includes(needle)) return false;
      return true;
    });
  }, [products, q, catFilter, egglessOnly]);

  const addProductToCart = (p: BakeryProduct, weight: '500g' | '1kg' | '2kg', flavour: string, isEggless: boolean, note?: string) => {
    if (!p.inStock) {
      setDetailMsg({ ok: false, text: `Sorry, ${p.name} is currently Sold Out.` });
      return;
    }
    const wtDelta = weight === '1kg' ? 400 : weight === '2kg' ? 950 : 0;
    const unitPrice = p.basePrice + wtDelta;
    setCart((prev) => [
      ...prev,
      {
        lineId: `${p.id}-${Date.now()}`,
        productId: p.id,
        name: p.name,
        weight,
        flavour,
        eggless: isEggless,
        messageOnCake: note,
        unitPrice,
        qty: 1,
        image: p.image,
      },
    ]);
    setDetailMsg({ ok: true, text: `Added ${p.name} (${weight}) · ₹${unitPrice} to cart!` });
  };

  const cartSubtotal = cart.reduce((acc, c) => acc + c.unitPrice * c.qty, 0);
  const activeOffer = shared?.offers.find((o) => o.active && o.code === appliedCoupon);
  const discountAmt = activeOffer && cartSubtotal >= activeOffer.minSubtotal
    ? activeOffer.discountType === 'percent' ? Math.round((cartSubtotal * activeOffer.value) / 100) : activeOffer.value
    : 0;
  const cartTotal = Math.max(0, cartSubtotal - discountAmt);
  const cartQty = cart.reduce((acc, c) => acc + c.qty, 0);

  const applyCoupon = (raw: string) => {
    const code = raw.trim().toUpperCase();
    const offer = shared?.offers.find((o) => o.active && o.code === code);
    if (!offer) { setAppliedCoupon(''); setCouponMsg({ ok: false, text: 'Invalid coupon code.' }); return; }
    if (cartSubtotal < offer.minSubtotal) { setAppliedCoupon(''); setCouponMsg({ ok: false, text: `Min subtotal ₹${offer.minSubtotal} required.` }); return; }
    setAppliedCoupon(offer.code);
    setCouponMsg({ ok: true, text: `Applied ${offer.code}: ${offer.title}` });
  };

  const maxNoticeInCart = cart.reduce((mx, c) => {
    const p = products.find((x) => x.id === c.productId);
    return Math.max(mx, p?.minNoticeDays ?? 0);
  }, 0);
  const minCheckoutDate = new Date(Date.now() + maxNoticeInCart * 86400000).toISOString().slice(0, 10);

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shared || cart.length === 0) return;
    if (!schedDate || schedDate < todayIso) {
      setChkMsg({ ok: false, text: 'Past delivery/pickup dates are not allowed.' });
      return;
    }
    if (schedDate < minCheckoutDate) {
      setChkMsg({ ok: false, text: `Minimum ${maxNoticeInCart}-day bakery notice required for items in cart. Earliest date: ${minCheckoutDate}.` });
      return;
    }
    if (chkName.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(chkEmail.trim())) {
      setChkMsg({ ok: false, text: 'Enter valid customer name and email.' });
      return;
    }
    const soldOutItem = cart.find((c) => {
      const p = products.find((x) => x.id === c.productId);
      return p && !p.inStock;
    });
    if (soldOutItem) {
      setChkMsg({ ok: false, text: `${soldOutItem.name} is Sold Out. Remove it from Cart.` });
      return;
    }
    const newId = `BKO-${Date.now().toString().slice(-4)}`;
    updateShared({
      ...shared,
      orders: [
        {
          id: newId,
          customerEmail: chkEmail.trim().toLowerCase(),
          customerName: chkName.trim(),
          mode,
          scheduledDate: schedDate,
          scheduledSlot: schedSlot,
          items: cart.map((c) => ({ name: c.name, weight: c.weight, eggless: c.eggless, qty: c.qty, lineTotal: c.unitPrice * c.qty })),
          subtotal: cartSubtotal,
          discount: discountAmt,
          couponCode: appliedCoupon || undefined,
          total: cartTotal,
          status: 'Queued',
          createdAt: todayIso,
        },
        ...shared.orders,
      ],
    });
    setCart([]);
    setAppliedCoupon('');
    setTrackId(newId);
    setChkMsg({ ok: true, text: `Demo Payment Confirmed! Order ${newId} queued for baking.` });
  };

  const submitCustomReq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shared) return;
    const min2d = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);
    if (!custDate || custDate < min2d) {
      setCustMsg({ ok: false, text: `Custom requests require 48h notice (earliest ${min2d}).` });
      return;
    }
    if (custSummary.trim().length < 5 || custName.trim().length < 2) {
      setCustMsg({ ok: false, text: 'Enter name and celebration details.' });
      return;
    }
    updateShared({
      ...shared,
      customRequests: [
        {
          id: `REQ-${Date.now().toString().slice(-4)}`,
          customerEmail: session?.email ?? 'customer@demo.bakery',
          customerName: custName.trim(),
          summary: custSummary.trim(),
          pickupDate: custDate,
          estimatedPrice: 2200,
          status: 'Pending Review',
        },
        ...shared.customRequests,
      ],
    });
    setCustSummary('');
    setCustMsg({ ok: true, text: `Custom request submitted for ${custDate} (Demo).` });
  };

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', href: `#${hashPrefix}home`, icon: 'home' },
    { id: 'products', label: 'Products', href: `#${hashPrefix}products`, icon: 'package' },
    { id: 'unique', label: cfg.uniqueFeature.navLabel, href: `#${hashPrefix}unique`, icon: 'sparkles' },
    { id: 'custom', label: 'Custom Order', href: `#${hashPrefix}custom`, icon: 'edit' },
    { id: 'offers', label: 'Offers', href: `#${hashPrefix}offers`, icon: 'tag' },
    { id: 'story', label: 'Our Story', href: `#${hashPrefix}story`, icon: 'book' },
    { id: 'gallery', label: 'Gallery', href: `#${hashPrefix}gallery`, icon: 'image' },
    { id: 'stores', label: 'Stores', href: `#${hashPrefix}stores`, icon: 'map' },
    { id: 'cart', label: `Cart (${cartQty})`, href: `#${hashPrefix}cart`, icon: 'cart' },
    { id: 'tracking', label: 'Track', href: `#${hashPrefix}tracking`, icon: 'clock' },
    { id: 'contact', label: 'Contact', href: `#${hashPrefix}contact`, icon: 'phone' },
    { id: session ? session.role : 'login', label: session ? `${session.role.toUpperCase()}` : 'Sign In', href: `#${hashPrefix}${session ? session.role : 'login'}`, icon: 'shield' },
  ];

  const accessCheck = canAccessBakeryPanel(session, page);

  const renderProductCard = (p: BakeryProduct) => (
    <article key={p.id} className="bk-card" style={{ display: 'grid', gridTemplateRows: '190px 1fr' }}>
      <div style={{ position: 'relative', overflow: 'hidden', background: cfg.theme.surfaceAlt }}>
        <img src={p.image} alt={p.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        {!p.inStock && <span className="bk-badge" style={{ position: 'absolute', top: 10, left: 10, background: '#991B1B', color: '#fff' }}>SOLD OUT</span>}
        <span className="bk-badge" style={{ position: 'absolute', top: 10, right: 10 }}><Star size={12} fill="currentColor" /> {p.rating}</span>
      </div>
      <div style={{ padding: 16, display: 'grid', gap: 10, alignContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: cfg.theme.muted }}>
            <span>{p.category} · {p.minNoticeDays > 0 ? `${p.minNoticeDays}d notice` : 'Same-day'}</span>
            <strong style={{ color: cfg.theme.primary, fontSize: '1.05rem' }}>₹{p.basePrice}</strong>
          </div>
          <h3 style={{ margin: '6px 0', fontFamily: cfg.theme.headingFont, fontSize: '1.05rem' }}>{p.name}</h3>
          <p style={{ margin: 0, fontSize: '0.85rem', color: cfg.theme.muted }}>{p.description}</p>
          <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, marginTop: 6 }}>
            Allergens: {p.allergens.join(', ')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="bk-btn bk-btn-outline" style={{ flex: 1 }} onClick={() => navigate('detail', p.id)}>Details</button>
          <button type="button" disabled={!p.inStock} className="bk-btn bk-btn-primary" style={{ flex: 1, opacity: p.inStock ? 1 : 0.5 }} onClick={() => addProductToCart(p, '500g', 'House Signature', p.egglessAvailable)}>
            {p.inStock ? '+ Add' : 'Sold Out'}
          </button>
        </div>
      </div>
    </article>
  );

  const cssVars = {
    '--bk-bg': cfg.theme.bg,
    '--bk-surface': cfg.theme.surface,
    '--bk-surface-alt': cfg.theme.surfaceAlt,
    '--bk-text': cfg.theme.text,
    '--bk-muted': cfg.theme.muted,
    '--bk-primary': cfg.theme.primary,
    '--bk-accent': cfg.theme.accent,
    '--bk-border': cfg.theme.border,
    '--bk-radius': `${cfg.theme.radius}px`,
    '--bk-font': cfg.theme.bodyFont,
  } as React.CSSProperties;

  return (
    <div className="bk-root" style={cssVars}>
      <NavigationShell
        navMode={doc.navMode}
        brandName={cfg.shortName}
        logoIcon={doc.logoIcon}
        navItems={navItems}
        ctaLabel={cfg.heroCta}
        activeNavId={page}
        onNavigate={(id) => navigate(id as BakeryPageId)}
      >
        <div className="bk-wrap">
          <div className="bk-alert bk-alert-err" style={{ marginBottom: 14, background: cfg.theme.surfaceAlt, color: cfg.theme.text, borderColor: cfg.theme.border }}>
            <AlertTriangle size={16} color={cfg.theme.primary} />
            <span>Previews are illustrative · Sample prices &amp; simulated payments. Guests with allergies must confirm directly with the bakery.</span>
          </div>

          {!accessCheck.ok ? (
            <div className="bk-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 14, justifyItems: 'center' }}>
              <ShieldAlert size={36} color="#B91C1C" />
              <h2 style={{ margin: 0 }}>{accessCheck.reason}</h2>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="bk-btn bk-btn-primary" onClick={() => navigate('login')}>Sign In</button>
                <button type="button" className="bk-btn bk-btn-outline" onClick={() => navigate('home')}>Home</button>
              </div>
            </div>
          ) : page === 'home' ? (
            <div style={{ display: 'grid', gap: 24 }}>
              <section
                className="bk-card"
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
                  <span className="bk-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', width: 'fit-content' }}>{cfg.heroBadge}</span>
                  <h1 style={{ margin: 0, fontFamily: cfg.theme.headingFont, fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', lineHeight: 1.15, color: '#fff' }}>{cfg.heroTitle}</h1>
                  <p style={{ margin: 0, opacity: 0.92, lineHeight: 1.6, color: '#fff' }}>{cfg.heroSubtitle}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" className="bk-btn" style={{ background: '#fff', color: cfg.theme.heroBg }} onClick={() => navigate('unique')}>{cfg.heroCta}</button>
                    <button type="button" className="bk-btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }} onClick={() => navigate('products')}>Browse Products</button>
                  </div>
                </div>
                <img src={cfg.heroImage} alt={cfg.brandName} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
              </section>

              <section style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <h2 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>Featured Bakes</h2>
                  <button type="button" className="bk-btn bk-btn-outline" onClick={() => navigate('products')}>All Products →</button>
                </div>
                <div className="bk-grid-3">{products.map(renderProductCard)}</div>
              </section>

              {shared && (
                <BakeryUniqueFeatures cfg={cfg} shared={shared} onUpdateShared={updateShared} onAddToCart={(it) => setCart((p) => [...p, it])} />
              )}
            </div>
          ) : page === 'products' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="bk-card" style={{ padding: 14, display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 8, flex: '1 1 220px', alignItems: 'center' }}>
                  <Search size={18} color={cfg.theme.muted} />
                  <input className="bk-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cakes, breads, allergens..." />
                </div>
                <select className="bk-select" style={{ maxWidth: 190 }} value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
                  <option value="All">All Categories</option><option value="Cakes">Cakes</option><option value="Artisan Breads">Artisan Breads</option><option value="Sweets & Pastries">Sweets &amp; Pastries</option><option value="Gift Boxes">Gift Boxes</option>
                </select>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, minHeight: 44 }}><input type="checkbox" checked={egglessOnly} onChange={(e) => setEgglessOnly(e.target.checked)} /> Eggless Option</label>
              </div>
              <div className="bk-grid-3">{filteredProducts.map(renderProductCard)}</div>
            </div>
          ) : page === 'detail' ? (
            <div style={{ display: 'grid', gap: 18 }}>
              <button type="button" className="bk-btn bk-btn-outline" style={{ width: 'fit-content' }} onClick={() => navigate('products')}>← Back to Products</button>
              <div className="bk-card" style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
                <img src={activeProd.image} alt={activeProd.name} style={{ width: '100%', height: 280, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
                <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span className="bk-badge">{activeProd.category}</span>
                    {!activeProd.inStock && <span className="bk-badge" style={{ background: '#991B1B', color: '#fff' }}>Sold Out</span>}
                  </div>
                  <h1 style={{ margin: 0, fontFamily: cfg.theme.headingFont }}>{activeProd.name}</h1>
                  <p style={{ margin: 0, color: cfg.theme.muted }}>{activeProd.description}</p>
                  <div style={{ fontSize: '0.86rem' }}><strong>Ingredients:</strong> {activeProd.ingredients}</div>
                  <div style={{ fontSize: '0.86rem' }}><strong>Allergens:</strong> {activeProd.allergens.join(', ')} (Confirm with bakery)</div>
                  <div style={{ fontSize: '0.86rem' }}><strong>Storage Advice:</strong> {activeProd.storageAdvice}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div><label className="bk-label" htmlFor="bk-d-wt">Weight</label><select id="bk-d-wt" className="bk-select" value={wt} onChange={(e) => setWt(e.target.value as '500g' | '1kg' | '2kg')}><option value="500g">500g (+₹0)</option><option value="1kg">1kg (+₹400)</option><option value="2kg">2kg (+₹950)</option></select></div>
                    <div><label className="bk-label" htmlFor="bk-d-fl">Flavour</label><select id="bk-d-fl" className="bk-select" value={flav} onChange={(e) => setFlav(e.target.value)}><option>Belgian Chocolate</option><option>Madagascar Vanilla</option><option>Seasonal Berry</option></select></div>
                  </div>
                  <input className="bk-input" value={cakeNote} onChange={(e) => setCakeNote(e.target.value)} placeholder="Message on cake (optional)" />
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}><input type="checkbox" checked={eggless} onChange={(e) => setEggless(e.target.checked)} /> Eggless Preparation</label>
                  {detailMsg && <div className={`bk-alert ${detailMsg.ok ? 'bk-alert-ok' : 'bk-alert-err'}`}>{detailMsg.text}</div>}
                  <button type="button" disabled={!activeProd.inStock} className="bk-btn bk-btn-primary" onClick={() => addProductToCart(activeProd, wt, flav, eggless, cakeNote)}>
                    {activeProd.inStock ? 'Add to Cart' : 'Currently Sold Out'}
                  </button>
                </div>
              </div>
            </div>
          ) : page === 'custom' ? (
            <div className="bk-card" style={{ padding: 22, maxWidth: 660, display: 'grid', gap: 12 }}>
              <h2 style={{ margin: 0 }}>Request a Custom Bakery Order (48h Min Notice)</h2>
              <form onSubmit={submitCustomReq} style={{ display: 'grid', gap: 12 }}>
                <div><label className="bk-label" htmlFor="bk-cr-name">Your Name</label><input id="bk-cr-name" className="bk-input" value={custName} onChange={(e) => setCustName(e.target.value)} required /></div>
                <div><label className="bk-label" htmlFor="bk-cr-date">Target Pickup / Delivery Date</label><input id="bk-cr-date" type="date" className="bk-input" value={custDate} onChange={(e) => setCustDate(e.target.value)} required /></div>
                <div><label className="bk-label" htmlFor="bk-cr-sum">Design, Flavour, Allergies &amp; Message</label><textarea id="bk-cr-sum" className="bk-input" style={{ minHeight: 90, paddingTop: 10 }} value={custSummary} onChange={(e) => setCustSummary(e.target.value)} required /></div>
                {custMsg && <div className={`bk-alert ${custMsg.ok ? 'bk-alert-ok' : 'bk-alert-err'}`}>{custMsg.text}</div>}
                <button type="submit" className="bk-btn bk-btn-primary">Submit Custom Request</button>
              </form>
            </div>
          ) : page === 'cart' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <h2 style={{ margin: 0 }}>Your Bakery Cart ({cartQty})</h2>
              {cart.length === 0 ? (
                <div className="bk-card" style={{ padding: 24 }}>Cart is empty. <button type="button" className="bk-btn bk-btn-primary" onClick={() => navigate('products')}>Browse Products</button></div>
              ) : (
                <div className="bk-card" style={{ padding: 18, display: 'grid', gap: 14 }}>
                  {cart.map((c) => (
                    <div key={c.lineId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, borderBottom: `1px solid ${cfg.theme.border}`, paddingBottom: 10 }}>
                      <div>
                        <strong>{c.name}</strong> ({c.weight} · {c.eggless ? 'Eggless' : 'Classic'})
                        <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>₹{c.unitPrice} each {c.messageOnCake ? `· Note: "${c.messageOnCake}"` : ''}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button type="button" className="bk-btn bk-btn-outline" onClick={() => setCart((p) => p.map((x) => (x.lineId === c.lineId ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))}><Minus size={14} /></button>
                        <strong>{c.qty}</strong>
                        <button type="button" className="bk-btn bk-btn-outline" onClick={() => setCart((p) => p.map((x) => (x.lineId === c.lineId ? { ...x, qty: x.qty + 1 } : x)))}><Plus size={14} /></button>
                        <button type="button" className="bk-btn bk-btn-outline" onClick={() => setCart((p) => p.filter((x) => x.lineId !== c.lineId))}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <input className="bk-input" style={{ maxWidth: 220 }} value={couponCode} onChange={(e) => setCouponCode(e.target.value)} placeholder="Coupon (SWEET10 / CAKE100)" />
                    <button type="button" className="bk-btn bk-btn-outline" onClick={() => applyCoupon(couponCode)}>Apply</button>
                  </div>
                  {couponMsg && <div className={`bk-alert ${couponMsg.ok ? 'bk-alert-ok' : 'bk-alert-err'}`}>{couponMsg.text}</div>}
                  <div style={{ fontSize: '0.96rem' }}>Subtotal: <strong>₹{cartSubtotal}</strong> · Discount: <strong>-₹{discountAmt}</strong> · Total: <strong style={{ color: cfg.theme.primary }}>₹{cartTotal}</strong></div>
                  <button type="button" className="bk-btn bk-btn-primary" style={{ width: 'fit-content' }} onClick={() => navigate('checkout')}>Proceed to Checkout</button>
                </div>
              )}
            </div>
          ) : page === 'checkout' ? (
            <div className="bk-card" style={{ padding: 22, maxWidth: 660, display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Bakery Checkout (Simulated Payment · ₹{cartTotal})</h2>
              <form onSubmit={placeOrder} style={{ display: 'grid', gap: 12 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(['Delivery', 'Pickup'] as const).map((m) => (
                    <button key={m} type="button" className={`bk-btn ${mode === m ? 'bk-btn-primary' : 'bk-btn-outline'}`} onClick={() => setMode(m)}>{m}</button>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div><label className="bk-label" htmlFor="bk-c-date">Date (min {minCheckoutDate})</label><input id="bk-c-date" type="date" className="bk-input" value={schedDate} onChange={(e) => setSchedDate(e.target.value)} required /></div>
                  <div>
                    <label className="bk-label" htmlFor="bk-c-slot">Time Slot</label>
                    <select id="bk-c-slot" className="bk-select" value={schedSlot} onChange={(e) => setSchedSlot(e.target.value)}>
                      {(shared?.deliverySlots ?? ['11:00 AM – 01:00 PM']).map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <div><label className="bk-label" htmlFor="bk-c-name">Customer Name</label><input id="bk-c-name" className="bk-input" value={chkName} onChange={(e) => setChkName(e.target.value)} required /></div>
                <div><label className="bk-label" htmlFor="bk-c-email">Email</label><input id="bk-c-email" type="email" className="bk-input" value={chkEmail} onChange={(e) => setChkEmail(e.target.value)} required /></div>
                {chkMsg && <div className={`bk-alert ${chkMsg.ok ? 'bk-alert-ok' : 'bk-alert-err'}`}>{chkMsg.text}</div>}
                <button type="submit" disabled={cart.length === 0} className="bk-btn bk-btn-primary">Simulate Payment &amp; Place Order</button>
              </form>
            </div>
          ) : page === 'tracking' ? (
            <div className="bk-card" style={{ padding: 22, display: 'grid', gap: 14 }}>
              <h2 style={{ margin: 0 }}>Track Bakery Order</h2>
              <input className="bk-input" style={{ maxWidth: 240 }} value={trackId} onChange={(e) => setTrackId(e.target.value)} placeholder="Order ID e.g. BKO-401" />
              {(() => {
                const f = shared?.orders.find((o) => o.id.toUpperCase() === trackId.trim().toUpperCase());
                if (!f) return <div className="bk-alert bk-alert-err">No order found for {trackId}.</div>;
                return <div className="bk-card" style={{ padding: 14, background: cfg.theme.surfaceAlt }}><strong>{f.id} — {f.status}</strong><div>{f.mode} on {f.scheduledDate} ({f.scheduledSlot}) · ₹{f.total}</div></div>;
              })()}
            </div>
          ) : page === 'offers' ? (
            <div className="bk-grid-3">
              {shared?.offers.filter((o) => o.active).map((o) => (
                <div key={o.code} className="bk-card" style={{ padding: 18, display: 'grid', gap: 8 }}>
                  <span className="bk-badge" style={{ width: 'fit-content' }}>{o.code}</span>
                  <strong>{o.title}</strong>
                  <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Min order: ₹{o.minSubtotal}</div>
                  <button type="button" className="bk-btn bk-btn-primary" onClick={() => { setCouponCode(o.code); applyCoupon(o.code); navigate('cart'); }}>Apply Coupon</button>
                </div>
              ))}
            </div>
          ) : page === 'story' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="bk-card" style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, alignItems: 'center' }}>
                <img src={cfg.bakerImage} alt="Master Baker" style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: cfg.theme.radius }} />
                <div><h2 style={{ marginTop: 0 }}>Our Story — {cfg.brandName}</h2><p style={{ lineHeight: 1.6 }}>{cfg.storyText}</p><div><Clock size={14} /> {cfg.openingHours}</div></div>
              </div>
              <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 10 }}>
                <h3 style={{ margin: 0 }}>Customer Reviews</h3>
                {shared?.reviews.map((r) => <div key={r.id}><strong>{r.author}</strong> · {r.rating}/5 ★ — {r.comment}</div>)}
                <form onSubmit={(e) => { e.preventDefault(); if (!shared || revName.trim().length < 2 || revText.trim().length < 4) return; updateShared({ ...shared, reviews: [...shared.reviews, { id: `BR-${Date.now()}`, author: revName.trim(), rating: 5, comment: revText.trim() }] }); setRevName(''); setRevText(''); }} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input className="bk-input" style={{ maxWidth: 180 }} value={revName} onChange={(e) => setRevName(e.target.value)} placeholder="Name" required />
                  <input className="bk-input" style={{ flex: 1, minWidth: 200 }} value={revText} onChange={(e) => setRevText(e.target.value)} placeholder="Write a review..." required />
                  <button type="submit" className="bk-btn bk-btn-primary">Post</button>
                </form>
              </div>
            </div>
          ) : page === 'gallery' ? (
            <div className="bk-grid-3">
              {[cfg.heroImage, cfg.bakerImage, cfg.showcaseImage].map((img, i) => (
                <div key={i} className="bk-card"><img src={img} alt={`${cfg.shortName} Gallery ${i + 1}`} style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }} /></div>
              ))}
            </div>
          ) : page === 'stores' ? (
            <div className="bk-grid-3">
              {cfg.stores.map((st) => (
                <div key={st.name} className="bk-card" style={{ padding: 18, display: 'grid', gap: 6 }}>
                  <strong>{st.name}</strong>
                  <div style={{ fontSize: '0.88rem', color: cfg.theme.muted }}><MapPin size={14} /> {st.address}</div>
                  <div style={{ fontSize: '0.85rem' }}>{st.hours} · {st.phone}</div>
                </div>
              ))}
            </div>
          ) : page === 'contact' ? (
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 10 }}>
                <h2 style={{ margin: 0 }}>Contact &amp; Allergy Confirmation</h2>
                <div>{cfg.email} · {cfg.openingHours}</div>
                <form onSubmit={(e) => { e.preventDefault(); if (cntText.trim().length >= 4) setCntDone(true); }} style={{ display: 'grid', gap: 10, maxWidth: 520 }}>
                  <textarea className="bk-input" style={{ minHeight: 84, paddingTop: 10 }} value={cntText} onChange={(e) => setCntText(e.target.value)} placeholder="Ask about allergens, bulk quotes, or custom cakes..." required />
                  <button type="submit" className="bk-btn bk-btn-primary">Send Message (Demo)</button>
                  {cntDone && <div className="bk-alert bk-alert-ok"><CheckCircle2 size={16} /> Message recorded (Demo).</div>}
                </form>
              </div>
              <div className="bk-card" style={{ padding: 20, display: 'grid', gap: 8 }}>
                <h3 style={{ margin: 0 }}>FAQs</h3>
                {cfg.faqs.map((f, i) => <div key={i}><strong>{f.q}</strong><p style={{ margin: '4px 0 0', color: cfg.theme.muted }}>{f.a}</p></div>)}
              </div>
            </div>
          ) : page === 'unique' && shared ? (
            <BakeryUniqueFeatures cfg={cfg} shared={shared} onUpdateShared={updateShared} onAddToCart={(it) => setCart((p) => [...p, it])} />
          ) : page === 'login' && shared ? (
            <BakeryAuthScreen cfg={cfg} shared={shared} onUpdateShared={updateShared} onLoginSuccess={(s) => { writeBakerySession(cfg.id, s); setSession(s); }} onNavigate={(p) => navigate(p)} />
          ) : (page === 'customer' || page === 'staff' || page === 'admin') && session && shared ? (
            <BakeryRolePanels cfg={cfg} rolePage={page} session={session} shared={shared} onUpdateShared={updateShared} onLogout={() => { writeBakerySession(cfg.id, null); setSession(null); navigate('login'); }} onNavigate={(p, extra) => navigate(p, extra)} />
          ) : (
            <div className="bk-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 12, justifyItems: 'center' }}>
              <h2 style={{ margin: 0 }}>404 — Bakery Page Not Found</h2>
              <button type="button" className="bk-btn bk-btn-primary" onClick={() => navigate('home')}>Return Home</button>
            </div>
          )}
        </div>
      </NavigationShell>

      <div className="bk-sticky-cart">
        <div><strong>{cartQty} item(s)</strong> · ₹{cartTotal}</div>
        <button type="button" className="bk-btn bk-btn-primary" onClick={() => navigate('cart')}><ShoppingBag size={16} /> View Cart</button>
      </div>
    </div>
  );
};
