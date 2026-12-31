import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { EcomAuthSplitScreen, EcomRolePanelShell } from './EcomAuthAndPanels';
import { EcomUniqueFeatures } from './EcomUniqueFeatures';
import { EcomSession, canAccessPanel, readSession, writeSession } from './ecomAuthService';
import { createInitialSharedState, loadSharedStateSync, saveSharedState } from './ecomStore';
import { EcomCartItem, EcomOrder, EcomPageId, EcomProduct, EcomSharedState, EcomTemplateConfig } from './ecomTypes';
import './ecomUI.css';

const VALID_PAGES = new Set<EcomPageId>([
  'home', 'category', 'products', 'product-detail', 'wishlist', 'cart',
  'checkout', 'tracking', 'returns', 'help', 'login', 'user', 'staff', 'admin', 'unique', 'not-found',
]);

function readHashPage(): EcomPageId {
  if (window.location.hash === '#sec-cta') return 'cart';
  const m = window.location.hash.match(/p=([a-z0-9-]+)/i);
  if (!m) return 'home';
  const candidate = m[1] as EcomPageId;
  return VALID_PAGES.has(candidate) ? candidate : 'not-found';
}

export const EcomSuiteTemplate: React.FC<{ doc: TemplateDocument; config: EcomTemplateConfig }> = ({ doc, config }) => {
  const [page, setPage] = useState<EcomPageId>(readHashPage);
  const [session, setSession] = useState<EcomSession | null>(() => readSession(config.id));
  const [shared, setShared] = useState<EcomSharedState | null>(() => loadSharedStateSync(config));
  const [selectedProdId, setSelectedProdId] = useState<string>(config.products[0].id);
  const [selectedVariant, setSelectedVariant] = useState<string>(config.products[0].variants[0]);
  const [selectedColor, setSelectedColor] = useState<string>(config.products[0].colors?.[0]?.name || '');
  const [galleryIdx, setGalleryIdx] = useState<number>(0);

  // Search, filter & sort (preserved on Back)
  const [searchQ, setSearchQ] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Cart & Wishlist persisted per template
  const cartKey = `th_ecom_cart_${config.id}`;
  const wishKey = `th_ecom_wish_${config.id}`;
  const [cart, setCart] = useState<EcomCartItem[]>(() => {
    try { const r = localStorage.getItem(cartKey); return r ? JSON.parse(r) : []; } catch { return []; }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try { const r = localStorage.getItem(wishKey); return r ? JSON.parse(r) : [config.products[0].id]; } catch { return []; }
  });
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; pct: number } | null>(null);

  // Checkout, Tracking, Returns, Help states
  const [guestMode, setGuestMode] = useState(true);
  const [chkName, setChkName] = useState('');
  const [chkEmail, setChkEmail] = useState('');
  const [chkAddr, setChkAddr] = useState('');
  const [chkErr, setChkErr] = useState<string | null>(null);
  const [chkBusy, setChkBusy] = useState(false);
  const [lastOrderId, setLastOrderId] = useState<string>('ORD-2026-102');
  const [trackInput, setTrackInput] = useState('ORD-2026-102');
  const [retOrderId, setRetOrderId] = useState('ORD-2026-101');
  const [retReason, setRetReason] = useState('');
  const [helpSubject, setHelpSubject] = useState('');
  const [helpMessage, setHelpMessage] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const scrollPositionsRef = useRef<Record<string, number>>({});
  const isPopNavRef = useRef(false);

  useEffect(() => {
    ensureGoogleFontsLoaded([config.theme.headingFont, config.theme.bodyFont]);
  }, [config.theme.headingFont, config.theme.bodyFont]);

  useEffect(() => {
    if (!shared) {
      createInitialSharedState(config).then((init) => {
        setShared(init);
        saveSharedState(config.id, init);
      });
    } else if (shared.products.length < config.products.length) {
      const merged = { ...shared, products: config.products.map((p) => ({ ...p })) };
      setShared(merged);
      saveSharedState(config.id, merged);
    }
  }, [config, shared]);

  useEffect(() => {
    const onHash = () => {
      isPopNavRef.current = true;
      setSession(readSession(config.id));
      const next = readHashPage();
      setPage(next);
      requestAnimationFrame(() => {
        const savedY = scrollPositionsRef.current[next] ?? 0;
        window.scrollTo(0, savedY);
        isPopNavRef.current = false;
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [config.id]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3000);
  };

  const navigateTo = (nextPage: EcomPageId, trackId?: string) => {
    scrollPositionsRef.current[page] = window.scrollY;
    if (trackId) {
      setTrackInput(trackId);
      setLastOrderId(trackId);
    }
    setPage(nextPage);
    if (window.location.hash !== `#p=${nextPage}`) {
      window.location.hash = `p=${nextPage}`;
    }
    if (!isPopNavRef.current) {
      window.scrollTo(0, 0);
    }
  };

  const updateShared = (next: EcomSharedState) => {
    setShared(next);
    saveSharedState(config.id, next);
  };

  const persistCart = (next: EcomCartItem[]) => {
    setCart(next);
    try { localStorage.setItem(cartKey, JSON.stringify(next)); } catch {}
  };

  const toggleWish = (prodId: string) => {
    const next = wishlist.includes(prodId) ? wishlist.filter((x) => x !== prodId) : [...wishlist, prodId];
    setWishlist(next);
    try { localStorage.setItem(wishKey, JSON.stringify(next)); } catch {}
    showToast(wishlist.includes(prodId) ? 'Removed from Wishlist.' : 'Saved to Wishlist.');
  };

  const addToCart = (product: EcomProduct, variant?: string) => {
    const v = variant || product.variants[0];
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === product.id && c.variant === v);
      const next = existing
        ? prev.map((c) => (c.productId === product.id && c.variant === v ? { ...c, qty: c.qty + 1 } : c))
        : [...prev, { productId: product.id, variant: v, qty: 1 }];
      try { localStorage.setItem(cartKey, JSON.stringify(next)); } catch {}
      return next;
    });
    showToast(`Added ${product.title} (${v}) to Cart.`);
  };

  const products = shared?.products || config.products;
  const activeProduct = products.find((p) => p.id === selectedProdId) || products[0];

  const filteredProducts = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    let list = products.filter((p) => {
      const catOk = catFilter === 'All' || p.category === catFilter;
      const qOk = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, searchQ, catFilter, sortBy]);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const cartSubtotal = cart.reduce((s, c) => {
    const prod = products.find((p) => p.id === c.productId);
    return s + (prod ? prod.price * c.qty : 0);
  }, 0);
  const discountAmt = appliedCoupon ? Math.round((cartSubtotal * appliedCoupon.pct) / 100) : 0;
  const cartTotal = Math.max(0, cartSubtotal - discountAmt);

  const accountTarget: EcomPageId = session
    ? session.role === 'admin'
      ? 'admin'
      : session.role === 'staff'
      ? 'staff'
      : 'user'
    : 'login';

  const navItems = [
    { id: 'home', label: 'Home', href: '#p=home', icon: 'home' },
    { id: 'category', label: 'Categories', href: '#p=category', icon: 'grid' },
    { id: 'products', label: 'Shop', href: '#p=products', icon: 'bag' },
    { id: 'unique', label: config.uniqueFeature.navLabel, href: '#p=unique', icon: 'sparkles' },
    { id: 'tracking', label: 'Track', href: '#p=tracking', icon: 'truck' },
    { id: accountTarget, label: session ? `${session.role.toUpperCase()}` : 'Sign In', href: `#p=${accountTarget}`, icon: 'user' },
  ];

  const accessCheck = canAccessPanel(session, page);

  const placeDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (chkBusy || !shared) return;
    if (cart.length === 0) return setChkErr('Your cart is empty.');
    const useEmail = !guestMode && session ? session.email : chkEmail.trim();
    const useName = !guestMode && session ? session.name : chkName.trim();
    if (useName.length < 2) return setChkErr('Enter recipient full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(useEmail)) return setChkErr('Enter a valid email address for order tracking.');
    if (chkAddr.trim().length < 8) return setChkErr('Enter a complete delivery address.');

    setChkErr(null);
    setChkBusy(true);
    setTimeout(() => {
      const orderId = `ORD-2027-${Math.floor(100 + Math.random() * 899)}`;
      const newOrder: EcomOrder = {
        id: orderId,
        customerEmail: useEmail.toLowerCase(),
        customerName: useName,
        isGuest: guestMode || !session,
        items: cart.map((c) => {
          const p = products.find((x) => x.id === c.productId) || products[0];
          return { productId: p.id, title: p.title, variant: c.variant, qty: c.qty, price: p.price };
        }),
        subtotal: cartSubtotal,
        discount: discountAmt,
        total: cartTotal,
        status: 'Placed',
        createdAt: new Date().toISOString().slice(0, 10),
        shippingAddress: chkAddr.trim(),
        assignedStaffEmail: 'staff@demo.store',
      };
      // Decrement stock in unified shared state
      const nextProducts = shared.products.map((p) => {
        const bought = cart.filter((c) => c.productId === p.id).reduce((s, c) => s + c.qty, 0);
        return bought ? { ...p, stock: Math.max(0, p.stock - bought) } : p;
      });
      updateShared({ ...shared, products: nextProducts, orders: [newOrder, ...shared.orders] });
      persistCart([]);
      setAppliedCoupon(null);
      setLastOrderId(orderId);
      setTrackInput(orderId);
      setChkBusy(false);
      navigateTo('tracking', orderId);
      showToast(`Simulated Order ${orderId} placed!`);
    }, 180);
  };

  const resolveProductImg = (p: EcomProduct) => p.imageUrl || config.images[p.imageKey];

  const renderProductCard = (p: EcomProduct) => (
    <article
      key={p.id}
      className="ec-card-hover ec-animate-in"
      style={{
        background: config.theme.surface,
        border: config.cardStyle === 'hairline' ? `1px solid ${config.theme.border}` : config.cardStyle === 'elevated' ? 'none' : `1px solid ${config.theme.border}`,
        boxShadow: config.cardStyle === 'elevated' ? '0 8px 24px rgba(15,23,42,0.08)' : 'none',
        borderRadius: config.cardStyle === 'pill' ? 20 : config.theme.radius,
        padding: config.cardStyle === 'compact' ? 12 : 15,
        display: 'grid',
        gap: 10,
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: Math.max(6, config.theme.radius - 2) }}>
        <img
          src={resolveProductImg(p)}
          alt={p.title}
          loading="lazy"
          style={{ width: '100%', height: 185, objectFit: 'cover', display: 'block' }}
        />
        {p.badge && (
          <span style={{ position: 'absolute', top: 8, left: 8, padding: '3px 9px', borderRadius: 99, fontSize: 11, fontWeight: 800, background: config.theme.primary, color: '#FFFFFF' }}>
            {p.badge}
          </span>
        )}
      </div>
      <div style={{ fontSize: 12, fontWeight: 700, color: config.theme.primary }}>{p.category} · ★ {p.rating}</div>
      <h3 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 17 }}>{p.title}</h3>
      {p.colors && p.colors.length > 0 && (
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }} aria-label="Available colours">
          {p.colors.map((c) => (
            <span key={c.name} title={c.name} style={{ width: 13, height: 13, borderRadius: '50%', background: c.hex, border: '1px solid rgba(0,0,0,0.22)' }} />
          ))}
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ fontSize: 17 }}>₹{p.price.toLocaleString('en-IN')}</strong>
        <span style={{ fontSize: 12, color: config.theme.muted }}>{p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="button"
          className="ec-btn"
          onClick={() => {
            setSelectedProdId(p.id);
            setSelectedVariant(p.variants[0]);
            setSelectedColor(p.colors?.[0]?.name || '');
            setGalleryIdx(0);
            navigateTo('product-detail');
          }}
          style={{ flex: 1, background: config.theme.surfaceAlt, color: config.theme.text, borderRadius: 8 }}
        >
          Details
        </button>
        <button
          type="button"
          className="ec-btn"
          onClick={() => addToCart(p)}
          style={{ flex: 1, background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
        >
          Add
        </button>
        <button
          type="button"
          aria-label={`Toggle wishlist for ${p.title}`}
          className="ec-btn"
          onClick={() => toggleWish(p.id)}
          style={{ border: `1px solid ${config.theme.border}`, background: config.theme.surface, color: wishlist.includes(p.id) ? config.theme.accent : config.theme.muted, borderRadius: 8, padding: '8px 12px' }}
        >
          {wishlist.includes(p.id) ? '♥' : '♡'}
        </button>
      </div>
    </article>
  );

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={shared?.storeSettings.storeName || config.brandName}
      logoIcon="bag"
      navItems={navItems}
      activeNavId={page}
      onNavigate={(id: string) => {
        if (id === 'cta' || id === 'sec-cta' || id === 'interactive') {
          navigateTo('cart');
          return;
        }
        navigateTo(id as EcomPageId);
      }}
      ctaLabel={`Cart (${cartCount})`}
    >
      <div
        className="ec-root"
        style={{
          background: config.theme.bg,
          color: config.theme.text,
          fontFamily: config.theme.bodyFont,
        }}
      >
        {/* Top Demo Notice Bar */}
        <div style={{ background: config.theme.surfaceAlt, borderBottom: `1px solid ${config.theme.border}`, padding: '8px 16px', fontSize: 13, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span>{shared?.storeSettings.maintenanceBanner || 'Demo Storefront · Simulated Payments & RBAC'}</span>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => navigateTo('returns')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>
              Returns
            </button>
            <button type="button" onClick={() => navigateTo('help')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>
              Help
            </button>
            <button type="button" onClick={() => navigateTo('wishlist')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>
              Wishlist ({wishlist.length})
            </button>
            <button type="button" onClick={() => navigateTo(accountTarget)} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>
              {session ? `${session.name} (${session.role})` : 'Sign In / Sign Up'}
            </button>
          </div>
        </div>

        <main className="ec-container">
          {toast && (
            <div role="status" style={{ position: 'fixed', bottom: 72, right: 16, zIndex: 70, padding: '10px 16px', borderRadius: 10, background: '#0F172A', color: '#FFFFFF', fontSize: 14, fontWeight: 700, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
              {toast}
            </div>
          )}

          {/* RBAC GUARD FOR RESTRICTED PANELS */}
          {!accessCheck.ok && (
            <div role="alert" style={{ padding: 24, borderRadius: config.theme.radius, background: '#FEE2E2', color: '#991B1B', border: '1px solid #FCA5A5', display: 'grid', gap: 12 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Access Restricted (403)</h1>
              <p style={{ margin: 0, fontWeight: 600 }}>{accessCheck.reason}</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="ec-btn" onClick={() => navigateTo('login')} style={{ background: '#991B1B', color: '#FFFFFF', borderRadius: 8 }}>
                  Go to Sign In
                </button>
                <button type="button" className="ec-btn" onClick={() => navigateTo('home')} style={{ background: '#FFFFFF', color: '#991B1B', borderRadius: 8 }}>
                  Return to Storefront
                </button>
              </div>
            </div>
          )}

          {/* HOME */}
          {accessCheck.ok && page === 'home' && (
            <div style={{ display: 'grid', gap: 28 }}>
              <section
                style={{
                  background: config.theme.heroBg,
                  color: config.theme.heroText,
                  borderRadius: config.theme.radius,
                  padding: 'clamp(22px, 4vw, 44px)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                  gap: 24,
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'grid', gap: 12 }}>
                  <span style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.88 }}>
                    {config.heroBadge}
                  </span>
                  <h1 style={{ margin: 0, fontFamily: config.theme.headingFont, fontSize: 'clamp(1.7rem, 3.6vw, 2.7rem)', lineHeight: 1.12 }}>
                    {config.heroTitle}
                  </h1>
                  <p style={{ margin: 0, opacity: 0.92, fontSize: 16 }}>{config.heroSubtitle}</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
                    <button type="button" className="ec-btn" onClick={() => navigateTo('products')} style={{ background: config.theme.accent, color: '#111827', borderRadius: config.theme.radius }}>
                      {config.heroCta}
                    </button>
                    <button type="button" className="ec-btn" onClick={() => navigateTo('unique')} style={{ background: 'rgba(255,255,255,0.16)', color: config.theme.heroText, borderRadius: config.theme.radius }}>
                      Try {config.uniqueFeature.navLabel}
                    </button>
                  </div>
                </div>
                <img src={config.images.hero} alt={config.brandName} style={{ width: '100%', maxHeight: 280, objectFit: 'cover', borderRadius: config.theme.radius }} />
              </section>

              {/* Categories at first level */}
              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <h2 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Shop by Category</h2>
                  <button type="button" onClick={() => navigateTo('category')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 44 }}>
                    All Categories →
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {config.categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className="ec-btn"
                      onClick={() => { setCatFilter(cat); navigateTo('products'); }}
                      style={{ background: config.theme.surface, color: config.theme.text, border: `1px solid ${config.theme.border}`, borderRadius: 99 }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </section>

              {/* Featured Products */}
              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <h2 style={{ margin: 0, fontFamily: config.theme.headingFont }}>
                    {products.length >= 8 ? 'Complete Capsule Collection (8)' : 'Featured Arrivals'}
                  </h2>
                  <button type="button" onClick={() => navigateTo('products')} style={{ background: 'none', border: 'none', color: config.theme.primary, fontWeight: 700, cursor: 'pointer', minHeight: 44 }}>
                    View All →
                  </button>
                </div>
                <div className="ec-grid-products">{products.slice(0, 8).map(renderProductCard)}</div>
              </section>

              {/* Signature Feature Preview */}
              <section style={{ padding: 20, borderRadius: config.theme.radius, background: config.theme.surfaceAlt, border: `1px solid ${config.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                <div>
                  <strong style={{ color: config.theme.primary, fontSize: 13 }}>{config.uniqueFeature.navLabel}</strong>
                  <h3 style={{ margin: '4px 0', fontFamily: config.theme.headingFont }}>{config.uniqueFeature.title}</h3>
                  <p style={{ margin: 0, color: config.theme.muted, fontSize: 14 }}>{config.uniqueFeature.subtitle}</p>
                </div>
                <button type="button" className="ec-btn" onClick={() => navigateTo('unique')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: config.theme.radius }}>
                  Open Tool →
                </button>
              </section>
            </div>
          )}

          {/* CATEGORY */}
          {accessCheck.ok && page === 'category' && (
            <div style={{ display: 'grid', gap: 18 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Browse Categories</h1>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                {config.categories.map((cat) => {
                  const count = products.filter((p) => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setCatFilter(cat); navigateTo('products'); }}
                      style={{
                        textAlign: 'left',
                        padding: 20,
                        borderRadius: config.theme.radius,
                        background: config.theme.surface,
                        border: `1px solid ${config.theme.border}`,
                        cursor: 'pointer',
                        minHeight: 110,
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 800, color: config.theme.primary }}>{count} ITEMS</div>
                      <div style={{ fontSize: 20, fontWeight: 800, fontFamily: config.theme.headingFont, marginTop: 4, color: config.theme.text }}>{cat}</div>
                      <div style={{ fontSize: 13, color: config.theme.muted, marginTop: 6 }}>Explore curated {cat.toLowerCase()} →</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PRODUCTS LIST + SEARCH/FILTER/SORT + MOBILE BOTTOM SHEET */}
          {accessCheck.ok && page === 'products' && (
            <div style={{ display: 'grid', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>All Products ({filteredProducts.length})</h1>
                <button type="button" className="ec-btn" onClick={() => setMobileFilterOpen(true)} style={{ background: config.theme.surfaceAlt, color: config.theme.text, border: `1px solid ${config.theme.border}`, borderRadius: 8 }}>
                  Filters & Sort
                </button>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  type="search"
                  className="ec-input"
                  aria-label="Search products"
                  placeholder="Search products, categories..."
                  value={searchQ}
                  onChange={(e) => setSearchQ(e.target.value)}
                  style={{ flex: 2, minWidth: 200, border: `1px solid ${config.theme.border}`, background: config.theme.surface }}
                />
                <select aria-label="Filter category" className="ec-select" value={catFilter} onChange={(e) => setCatFilter(e.target.value)} style={{ flex: 1, minWidth: 140, border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="All">All Categories</option>
                  {config.categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select aria-label="Sort products" className="ec-select" value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} style={{ flex: 1, minWidth: 150, border: `1px solid ${config.theme.border}`, background: config.theme.surface }}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              {mobileFilterOpen && (
                <div className="ec-sheet-backdrop" onClick={() => setMobileFilterOpen(false)}>
                  <div className="ec-sheet-card" style={{ background: config.theme.surface, color: config.theme.text }} onClick={(e) => e.stopPropagation()}>
                    <h3 style={{ marginTop: 0 }}>Filter & Sort</h3>
                    <div style={{ display: 'grid', gap: 12 }}>
                      <select className="ec-select" value={catFilter} onChange={(e) => setCatFilter(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }}>
                        <option value="All">All Categories</option>
                        {config.categories.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <select className="ec-select" value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} style={{ border: `1px solid ${config.theme.border}` }}>
                        <option value="featured">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                      </select>
                      <button type="button" className="ec-btn" onClick={() => setMobileFilterOpen(false)} style={{ background: config.theme.primary, color: '#FFFFFF' }}>
                        Apply Filters
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {filteredProducts.length === 0 ? (
                <div style={{ padding: 28, textAlign: 'center', borderRadius: config.theme.radius, background: config.theme.surface }}>
                  No products matched "{searchQ}". <button type="button" className="ec-btn" onClick={() => { setSearchQ(''); setCatFilter('All'); }}>Reset Filters</button>
                </div>
              ) : (
                <div className="ec-grid-products">{filteredProducts.map(renderProductCard)}</div>
              )}
            </div>
          )}

          {/* PRODUCT DETAIL WITH GALLERY & COLOUR SWATCHES */}
          {accessCheck.ok && page === 'product-detail' && (() => {
            const galleryList = activeProduct.gallery && activeProduct.gallery.length > 0
              ? activeProduct.gallery
              : [resolveProductImg(activeProduct), config.images.hero, config.images.feature];
            const mainImg = galleryList[galleryIdx] || galleryList[0];
            return (
              <div className="ec-animate-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 24, background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                <div style={{ display: 'grid', gap: 10 }}>
                  <img src={mainImg} alt={activeProduct.title} style={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: config.theme.radius }} />
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {galleryList.map((src, i) => (
                      <button
                        key={`${src}-${i}`}
                        type="button"
                        aria-label={`View gallery image ${i + 1}`}
                        onClick={() => setGalleryIdx(i)}
                        style={{
                          padding: 0,
                          border: galleryIdx === i ? `2px solid ${config.theme.primary}` : `1px solid ${config.theme.border}`,
                          borderRadius: 8,
                          overflow: 'hidden',
                          width: 68,
                          height: 52,
                          cursor: 'pointer',
                          background: 'transparent',
                        }}
                      >
                        <img src={src} alt={`${activeProduct.title} view ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: config.theme.primary }}>{activeProduct.category} · SKU {activeProduct.sku} · {activeProduct.stock} in stock</div>
                  <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>{activeProduct.title}</h1>
                  <div style={{ fontSize: 24, fontWeight: 800 }}>₹{activeProduct.price.toLocaleString('en-IN')}</div>
                  <p style={{ margin: 0, color: config.theme.muted }}>{activeProduct.description}</p>
                  {activeProduct.colors && activeProduct.colors.length > 0 && (
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Colour: {selectedColor || activeProduct.colors[0].name}</div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {activeProduct.colors.map((c) => {
                          const active = (selectedColor || activeProduct.colors?.[0]?.name) === c.name;
                          return (
                            <button
                              key={c.name}
                              type="button"
                              aria-label={`Colour ${c.name}`}
                              onClick={() => setSelectedColor(c.name)}
                              style={{
                                width: 32,
                                height: 32,
                                borderRadius: '50%',
                                background: c.hex,
                                border: active ? `3px solid ${config.theme.primary}` : '1px solid rgba(0,0,0,0.25)',
                                cursor: 'pointer',
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Size / Option</div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {activeProduct.variants.map((v) => (
                        <button key={v} type="button" className="ec-btn" onClick={() => setSelectedVariant(v)} style={{ background: selectedVariant === v ? config.theme.primary : config.theme.surfaceAlt, color: selectedVariant === v ? '#FFFFFF' : config.theme.text, borderRadius: 8 }}>
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 18 }}>
                    {activeProduct.specs.map((sp) => <li key={sp}>{sp}</li>)}
                  </ul>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="ec-btn"
                      onClick={() => {
                        const col = selectedColor || activeProduct.colors?.[0]?.name || '';
                        addToCart(activeProduct, col ? `${selectedVariant} · ${col}` : selectedVariant);
                      }}
                      style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
                    >
                      Add to Cart
                    </button>
                    <button type="button" className="ec-btn" onClick={() => toggleWish(activeProduct.id)} style={{ border: `1px solid ${config.theme.border}`, borderRadius: 8 }}>
                      {wishlist.includes(activeProduct.id) ? '♥ Saved' : '♡ Wishlist'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* WISHLIST */}
          {accessCheck.ok && page === 'wishlist' && (
            <div style={{ display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Wishlist ({wishlist.length})</h1>
              {wishlist.length === 0 ? (
                <p>No saved items yet. <button type="button" className="ec-btn" onClick={() => navigateTo('products')}>Browse Store</button></p>
              ) : (
                <div className="ec-grid-products">{products.filter((p) => wishlist.includes(p.id)).map(renderProductCard)}</div>
              )}
            </div>
          )}

          {/* CART */}
          {accessCheck.ok && page === 'cart' && (
            <div style={{ display: 'grid', gap: 16, background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Shopping Cart ({cartCount})</h1>
              {cart.length === 0 ? (
                <p>Your cart is empty. <button type="button" className="ec-btn" onClick={() => navigateTo('products')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>Shop Products</button></p>
              ) : (
                <>
                  {cart.map((c) => {
                    const p = products.find((x) => x.id === c.productId) || products[0];
                    return (
                      <div key={`${c.productId}-${c.variant}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 8, border: `1px solid ${config.theme.border}`, flexWrap: 'wrap', gap: 10 }}>
                        <div><strong>{p.title}</strong> ({c.variant}) · ₹{p.price.toLocaleString('en-IN')}</div>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <button type="button" className="ec-btn" onClick={() => persistCart(c.qty > 1 ? cart.map((x) => (x === c ? { ...x, qty: x.qty - 1 } : x)) : cart.filter((x) => x !== c))} style={{ border: `1px solid ${config.theme.border}` }}>-</button>
                          <strong>{c.qty}</strong>
                          <button type="button" className="ec-btn" onClick={() => persistCart(cart.map((x) => (x === c ? { ...x, qty: x.qty + 1 } : x)))} style={{ border: `1px solid ${config.theme.border}` }}>+</button>
                        </div>
                      </div>
                    );
                  })}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <input type="text" className="ec-input" placeholder="Coupon (SAVE10 or WELCOME15)" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} style={{ flex: 1, minWidth: 200, border: `1px solid ${config.theme.border}` }} />
                    <button
                      type="button"
                      className="ec-btn"
                      onClick={() => {
                        const match = shared?.coupons.find((cp) => cp.active && cp.code === couponInput.trim().toUpperCase());
                        if (!match) return showToast('Invalid or paused coupon code.');
                        setAppliedCoupon(match);
                        showToast(`Applied ${match.code} (${match.pct}% OFF)!`);
                      }}
                      style={{ background: config.theme.surfaceAlt, color: config.theme.text, border: `1px solid ${config.theme.border}` }}
                    >
                      Apply Coupon
                    </button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <div>
                      <div>Subtotal: ₹{cartSubtotal.toLocaleString('en-IN')} {discountAmt > 0 && `· Discount: -₹${discountAmt}`}</div>
                      <strong style={{ fontSize: 20 }}>Total: ₹{cartTotal.toLocaleString('en-IN')}</strong>
                    </div>
                    <button type="button" className="ec-btn" onClick={() => navigateTo('checkout')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
                      Proceed to Checkout →
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* CHECKOUT (WITH GUEST OPTION + SIMULATED PAYMENT) */}
          {accessCheck.ok && page === 'checkout' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Simulated Checkout</h1>
              <div style={{ padding: 10, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: 13, fontWeight: 700 }}>
                Demo Notice: Payments are simulated locally. Never enter real credit card, UPI, or bank details.
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="ec-btn" onClick={() => setGuestMode(true)} style={{ background: guestMode ? config.theme.primary : config.theme.surfaceAlt, color: guestMode ? '#FFFFFF' : config.theme.text }}>
                  Guest Checkout
                </button>
                <button type="button" className="ec-btn" onClick={() => setGuestMode(false)} style={{ background: !guestMode ? config.theme.primary : config.theme.surfaceAlt, color: !guestMode ? '#FFFFFF' : config.theme.text }}>
                  {session ? `Use Signed-In (${session.email})` : 'Customer Account'}
                </button>
              </div>
              {chkErr && <div role="alert" style={{ padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontWeight: 600 }}>{chkErr}</div>}
              <form onSubmit={placeDemoOrder} noValidate style={{ display: 'grid', gap: 12 }}>
                {(guestMode || !session) && (
                  <>
                    <input type="text" className="ec-input" aria-label="Recipient Name" placeholder="Recipient Full Name *" value={chkName} onChange={(e) => setChkName(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                    <input type="email" className="ec-input" aria-label="Order Email" placeholder="Email for order tracking *" value={chkEmail} onChange={(e) => setChkEmail(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                  </>
                )}
                <input type="text" className="ec-input" aria-label="Delivery Address" placeholder="Street, City & PIN Code *" value={chkAddr} onChange={(e) => setChkAddr(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <button type="submit" disabled={chkBusy} className="ec-btn" style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
                  {chkBusy ? 'Placing Demo Order...' : `Simulate Payment & Place Order (₹${cartTotal.toLocaleString('en-IN')})`}
                </button>
              </form>
            </div>
          )}

          {/* ORDER TRACKING */}
          {accessCheck.ok && page === 'tracking' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Order Tracking</h1>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input type="text" className="ec-input" aria-label="Track Order ID" value={trackInput} onChange={(e) => setTrackInput(e.target.value)} placeholder="e.g. ORD-2026-102" style={{ flex: 1, minWidth: 200, border: `1px solid ${config.theme.border}` }} />
                <button type="button" className="ec-btn" onClick={() => setLastOrderId(trackInput.trim())} style={{ background: config.theme.primary, color: '#FFFFFF' }}>Track</button>
              </div>
              {(() => {
                const ord = shared?.orders.find((o) => o.id.toLowerCase() === (trackInput || lastOrderId).trim().toLowerCase());
                if (!ord) return <p style={{ color: config.theme.muted }}>No order found matching "{trackInput}".</p>;
                const steps = ['Placed', 'Packed', 'Shipped', 'Delivered'];
                const activeIdx = steps.indexOf(ord.status);
                return (
                  <div style={{ padding: 16, borderRadius: 10, background: config.theme.surfaceAlt, display: 'grid', gap: 10 }}>
                    <div><strong>Order {ord.id}</strong> · {ord.customerName} · <strong>₹{ord.total.toLocaleString('en-IN')}</strong></div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
                      {steps.map((s, idx) => (
                        <div key={s} style={{ padding: 8, borderRadius: 8, textAlign: 'center', fontSize: 13, fontWeight: 700, background: idx <= activeIdx ? config.theme.primary : config.theme.surface, color: idx <= activeIdx ? '#FFFFFF' : config.theme.muted }}>
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* RETURNS */}
          {accessCheck.ok && page === 'returns' && (
            <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 14 }}>
              <h1 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Returns & Exchanges</h1>
              <input type="text" className="ec-input" aria-label="Return Order ID" value={retOrderId} onChange={(e) => setRetOrderId(e.target.value)} placeholder="Order ID (e.g. ORD-2026-101)" style={{ border: `1px solid ${config.theme.border}` }} />
              <input type="text" className="ec-input" aria-label="Return Reason" value={retReason} onChange={(e) => setRetReason(e.target.value)} placeholder="Reason for return or exchange..." style={{ border: `1px solid ${config.theme.border}` }} />
              <button
                type="button"
                className="ec-btn"
                onClick={() => {
                  if (!shared || retReason.trim().length < 4) return showToast('Enter a valid return reason.');
                  const req = {
                    id: `RET-${Math.floor(100 + Math.random() * 899)}`,
                    orderId: retOrderId.trim(),
                    customerEmail: session?.email || 'guest@demo.store',
                    reason: retReason.trim(),
                    status: 'Requested' as const,
                    createdAt: new Date().toISOString().slice(0, 10),
                  };
                  updateShared({ ...shared, returns: [req, ...shared.returns] });
                  setRetReason('');
                  showToast(`Return ${req.id} submitted to Staff Operations.`);
                }}
                style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
              >
                Submit Return Request
              </button>
            </div>
          )}

          {/* HELP */}
          {accessCheck.ok && page === 'help' && (
            <div style={{ display: 'grid', gap: 18 }}>
              <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
                <h1 style={{ marginTop: 0, fontFamily: config.theme.headingFont }}>Help & FAQs</h1>
                <p>Helpline: {config.helpline} · Email: {config.supportEmail}</p>
                {config.faqs.map((f, i) => (
                  <div key={i} style={{ padding: '10px 0', borderTop: `1px solid ${config.theme.border}` }}>
                    <strong>{f.q}</strong>
                    <div style={{ color: config.theme.muted, fontSize: 14 }}>{f.a}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: config.theme.surface, padding: 22, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}`, display: 'grid', gap: 10 }}>
                <h2 style={{ margin: 0, fontFamily: config.theme.headingFont }}>Send Customer Query to Staff</h2>
                <input type="text" className="ec-input" placeholder="Subject *" value={helpSubject} onChange={(e) => setHelpSubject(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <input type="text" className="ec-input" placeholder="Message *" value={helpMessage} onChange={(e) => setHelpMessage(e.target.value)} style={{ border: `1px solid ${config.theme.border}` }} />
                <button
                  type="button"
                  className="ec-btn"
                  onClick={() => {
                    if (!shared || helpSubject.trim().length < 3 || helpMessage.trim().length < 5) return showToast('Enter subject and message.');
                    updateShared({
                      ...shared,
                      queries: [
                        { id: `QRY-${Math.floor(100 + Math.random() * 899)}`, customerEmail: session?.email || 'guest@demo.store', subject: helpSubject.trim(), message: helpMessage.trim(), status: 'Open', createdAt: new Date().toISOString().slice(0, 10) },
                        ...shared.queries,
                      ],
                    });
                    setHelpSubject('');
                    setHelpMessage('');
                    showToast('Query sent to Staff Desk.');
                  }}
                  style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}
                >
                  Submit Query
                </button>
              </div>
            </div>
          )}

          {/* UNIQUE FEATURE */}
          {accessCheck.ok && page === 'unique' && (
            <EcomUniqueFeatures
              cfg={config}
              products={products}
              onAddToCart={addToCart}
              onSelectProduct={(p) => { setSelectedProdId(p.id); navigateTo('product-detail'); }}
              onToast={showToast}
            />
          )}

          {/* AUTH LOGIN / SIGN UP */}
          {accessCheck.ok && page === 'login' && shared && (
            <EcomAuthSplitScreen
              cfg={config}
              state={shared}
              onUpdateState={updateShared}
              onLoginSuccess={(sess) => {
                setSession(sess);
                writeSession(config.id, sess);
                navigateTo(sess.role === 'admin' ? 'admin' : sess.role === 'staff' ? 'staff' : 'user');
              }}
              onNavigate={(p) => navigateTo(p)}
            />
          )}

          {/* 3 ROLE PANELS */}
          {accessCheck.ok && (page === 'user' || page === 'staff' || page === 'admin') && session && shared && (
            <EcomRolePanelShell
              cfg={config}
              session={session}
              state={shared}
              wishlist={wishlist}
              onUpdateState={updateShared}
              onSignOut={() => {
                setSession(null);
                writeSession(config.id, null);
                navigateTo('login');
                showToast('Signed out cleanly.');
              }}
              onNavigate={navigateTo}
              onToast={showToast}
              panelRole={page === 'user' ? 'customer' : page}
            />
          )}

          {/* 404 PAGE NOT FOUND */}
          {accessCheck.ok && page === 'not-found' && (
            <div style={{ padding: 36, textAlign: 'center', background: config.theme.surface, borderRadius: config.theme.radius, border: `1px solid ${config.theme.border}` }}>
              <div style={{ fontSize: 42, fontWeight: 900, color: config.theme.primary }}>404</div>
              <h1 style={{ fontFamily: config.theme.headingFont, margin: '8px 0' }}>Page Not Found</h1>
              <p style={{ color: config.theme.muted }}>The requested storefront route does not exist.</p>
              <button type="button" className="ec-btn" onClick={() => navigateTo('home')} style={{ background: config.theme.primary, color: '#FFFFFF', borderRadius: 8 }}>
                Back to Home
              </button>
            </div>
          )}
        </main>

        {/* Mobile Sticky Bottom Bar: Home, Categories, Search, Cart, Account */}
        <nav className="ec-mobile-bottom" aria-label="Mobile Bottom Navigation" style={{ background: config.theme.surface, color: config.theme.text }}>
          <button type="button" className="ec-bottom-item" onClick={() => navigateTo('home')} style={{ color: page === 'home' ? config.theme.primary : config.theme.muted }}>
            <span>⌂</span><span>Home</span>
          </button>
          <button type="button" className="ec-bottom-item" onClick={() => navigateTo('category')} style={{ color: page === 'category' ? config.theme.primary : config.theme.muted }}>
            <span>▦</span><span>Categories</span>
          </button>
          <button type="button" className="ec-bottom-item" onClick={() => navigateTo('products')} style={{ color: page === 'products' ? config.theme.primary : config.theme.muted }}>
            <span>⌕</span><span>Search</span>
          </button>
          <button type="button" className="ec-bottom-item" onClick={() => navigateTo('cart')} style={{ color: page === 'cart' ? config.theme.primary : config.theme.muted }}>
            <span>▤</span><span>Cart ({cartCount})</span>
          </button>
          <button type="button" className="ec-bottom-item" onClick={() => navigateTo(accountTarget)} style={{ color: page === 'login' || page === 'user' || page === 'staff' || page === 'admin' ? config.theme.primary : config.theme.muted }}>
            <span>◎</span><span>Account</span>
          </button>
        </nav>
      </div>
    </NavigationShell>
  );
};
