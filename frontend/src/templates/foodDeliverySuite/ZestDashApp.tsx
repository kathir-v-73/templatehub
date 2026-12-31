import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle, Clock, FileText, Flame, Heart, Home, MapPin,
  Minus, Plus, RotateCcw, Search, ShieldAlert, ShoppingBag, Star, Trash2, User, Users, Zap,
} from 'lucide-react';
import { TemplateDocument } from '../../types/template';
import { ensureGoogleFontsLoaded } from '../../engine/fontLoader';
import { EditionCatalogCard, EditionCatalogGrid, EditionHeroStage, EditionLiveTicker } from '../shared/BespokeEditionFrame';
import '../shared/bespokeSuite.css';
import { FdAuthScreen, FdPartnerAndAdminPanels } from './FdAuthAndPanels';
import { FdSession, canAccessFdPage, readFdSession, writeFdSession } from './fdAuthService';
import { FD5_CONFIGS } from './fdData';
import { calculateServerBill, getVisibleOrdersForRole, transitionOrderStatus } from './fdServerEngine';
import { createInitialFdDatabase, getFdDbKey, loadFdDatabaseSync, saveFdDatabase } from './fdStore';
import { FdCartLine, FdDatabase, FdOrder, FdOrderStatus, FdPageId } from './fdTypes';
import './fdUI.css';

const VALID_PAGES: FdPageId[] = [
  'home', 'search', 'restaurant', 'cart', 'checkout', 'tracking',
  'orders', 'account', 'login', 'partner-rest', 'partner-delivery', 'admin', 'not-found',
];

const TRACK_STEPS: FdOrderStatus[] = ['Placed', 'Accepted', 'Preparing', 'Ready', 'Picked up', 'Delivered'];

export const ZestDashApp: React.FC<{ doc?: TemplateDocument }> = ({ doc }) => {
  const tplId = doc?.id || 'food-delivery-corporate';
  const cfg = FD5_CONFIGS[tplId] || FD5_CONFIGS['food-delivery-corporate'];
  const hashPrefix = `fd-${cfg.layoutId}-`;

  const readHash = (): { p: FdPageId; rid?: string } => {
    try {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (h.startsWith(hashPrefix)) {
        const [rawPage, rid] = h.slice(hashPrefix.length).split(':');
        if (VALID_PAGES.includes(rawPage as FdPageId)) return { p: rawPage as FdPageId, rid };
        return { p: 'not-found' };
      }
    } catch {}
    return { p: 'home' };
  };

  const initRoute = useMemo(readHash, [hashPrefix]);
  const [page, setPage] = useState<FdPageId>(initRoute.p);
  const [activeRestId, setActiveRestId] = useState<string>(initRoute.rid || cfg.restaurants[0].id);
  const [trackOrderId, setTrackOrderId] = useState<string>(initRoute.rid || `${cfg.layoutId.slice(0, 2).toUpperCase()}-1001`);

  const [db, setDb] = useState<FdDatabase | null>(() => loadFdDatabaseSync(tplId));
  const [loading, setLoading] = useState<boolean>(() => !loadFdDatabaseSync(tplId));
  const [session, setSession] = useState<FdSession | null>(() => readFdSession());

  const cartStorageKey = `th_fd_cart_${tplId}`;
  const [cart, setCart] = useState<FdCartLine[]>(() => {
    try { return JSON.parse(localStorage.getItem(cartStorageKey) || '[]'); } catch { return []; }
  });
  const [pendingReplace, setPendingReplace] = useState<{ line: FdCartLine; oldRestName: string; newRestName: string } | null>(null);

  // Filters & interactive helpers
  const [location, setLocation] = useState(cfg.locations[0]);
  const [q, setQ] = useState('');
  const [cuisine, setCuisine] = useState('All');
  const [pureVegOnly, setPureVegOnly] = useState(false);
  const [fastOnly, setFastOnly] = useState(false);
  const [rating45, setRating45] = useState(false);
  const [splitDiners, setSplitDiners] = useState(3);

  // Restaurant Menu Category
  const [menuCat, setMenuCat] = useState('All');
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, string[]>>({});
  const [dishFeedback, setDishFeedback] = useState('');

  // Cart & Checkout
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [selectedAddr, setSelectedAddr] = useState('18 Church Street, Apt 4B, Bengaluru');
  const [newAddr, setNewAddr] = useState('');
  const [instructions, setInstructions] = useState('Ring bell once');
  const [payMethod, setPayMethod] = useState<'UPI (Demo)' | 'Card (Demo)' | 'Cash on Delivery (Demo)'>('UPI (Demo)');
  const [payBusy, setPayBusy] = useState(false);
  const payLockRef = useRef(false);
  const [chkError, setChkError] = useState('');

  // Invoice & Order extras
  const [invoiceOrder, setInvoiceOrder] = useState<FdOrder | null>(null);
  const [helpOrderId, setHelpOrderId] = useState<string | null>(null);
  const [helpText, setHelpText] = useState('');

  const scrollPos = useRef<Record<string, number>>({});

  useEffect(() => {
    ensureGoogleFontsLoaded([cfg.palette.headingFont, cfg.palette.bodyFont]);
  }, [cfg.palette.headingFont, cfg.palette.bodyFont]);

  // Reset per-template state when switching among the 5 food delivery templates
  useEffect(() => {
    setPage('home');
    setLocation(cfg.locations[0]);
    setCuisine('All');
    setQ('');
    setActiveRestId(cfg.restaurants[0].id);
    setAppliedCoupon('');
    setCouponInput('');
    setCouponMsg(null);
    setDishFeedback('');
    try {
      setCart(JSON.parse(localStorage.getItem(`th_fd_cart_${tplId}`) || '[]'));
    } catch {
      setCart([]);
    }
    const cached = loadFdDatabaseSync(tplId);
    if (cached) {
      setDb(cached);
      setLoading(false);
    } else {
      setDb(null);
      setLoading(true);
    }
  }, [tplId, cfg]);

  // Initial DB load + live cross-tab sync
  useEffect(() => {
    let mounted = true;
    if (!db) {
      createInitialFdDatabase(cfg).then((init) => {
        if (mounted) {
          saveFdDatabase(init, tplId);
          setDb(init);
          setLoading(false);
        }
      });
    } else {
      const t = setTimeout(() => { if (mounted) setLoading(false); }, 80);
      return () => clearTimeout(t);
    }
    return () => { mounted = false; };
  }, [db, cfg, tplId]);

  useEffect(() => {
    const dbKey = getFdDbKey(tplId);
    const reload = () => {
      const latest = loadFdDatabaseSync(tplId);
      if (latest) setDb(latest);
    };
    const onStorage = (e: StorageEvent) => { if (e.key === dbKey) reload(); };
    window.addEventListener('storage', onStorage);
    let ch: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      ch = new BroadcastChannel('zestdash_live_db');
      ch.onmessage = (ev) => {
        if (!ev?.data?.templateId || ev.data.templateId === tplId) reload();
      };
    }
    return () => {
      window.removeEventListener('storage', onStorage);
      ch?.close();
    };
  }, [tplId]);

  useEffect(() => {
    try { localStorage.setItem(cartStorageKey, JSON.stringify(cart)); } catch {}
  }, [cart, cartStorageKey]);

  useEffect(() => {
    const onHash = () => {
      const next = readHash();
      setPage(next.p);
      if (next.rid) {
        if (next.p === 'tracking') setTrackOrderId(next.rid);
        else setActiveRestId(next.rid);
      }
      const y = scrollPos.current[next.p] ?? 0;
      setTimeout(() => window.scrollTo({ top: y, behavior: 'auto' }), 10);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  });

  const navigate = (nextPage: FdPageId, rid?: string) => {
    scrollPos.current[page] = window.scrollY;
    if (rid) {
      if (nextPage === 'tracking') setTrackOrderId(rid);
      else setActiveRestId(rid);
    }
    setPage(nextPage);
    try { window.location.hash = `#${hashPrefix}${nextPage}${rid ? `:${rid}` : ''}`; } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateDb = (next: FdDatabase) => {
    saveFdDatabase(next, tplId);
    setDb(next);
  };

  const restaurants = db?.restaurants ?? [];
  const activeRest = restaurants.find((r) => r.id === activeRestId) ?? restaurants[0];

  const filteredRestaurants = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return restaurants.filter((r) => {
      if (cuisine !== 'All' && r.cuisine !== cuisine) return false;
      if (pureVegOnly && !r.pureVeg) return false;
      if (fastOnly && r.etaMins > 25) return false;
      if (rating45 && r.rating < 4.5) return false;
      if (needle) {
        const hitRest = `${r.name} ${r.cuisine} ${r.area}`.toLowerCase().includes(needle);
        const hitDish = r.dishes.some((d) => d.name.toLowerCase().includes(needle));
        if (!hitRest && !hitDish) return false;
      }
      return true;
    });
  }, [restaurants, q, cuisine, pureVegOnly, fastOnly, rating45]);

  const cartRestId = cart[0]?.restaurantId;
  const cartRest = restaurants.find((r) => r.id === cartRestId);
  const totalCartQty = cart.reduce((s, c) => s + c.qty, 0);

  const serverBillResult = useMemo(() => {
    if (!db || !cartRestId || cart.length === 0) return null;
    return calculateServerBill(db, cartRestId, cart, appliedCoupon);
  }, [db, cartRestId, cart, appliedCoupon]);

  const addToCart = (restaurantId: string, dishId: string, addOnIds: string[]) => {
    const r = restaurants.find((x) => x.id === restaurantId);
    const d = r?.dishes.find((x) => x.id === dishId);
    if (!r || !d) return;
    if (!r.open) { setDishFeedback(`${r.name} is currently Closed.`); return; }
    if (d.soldOut) { setDishFeedback(`${d.name} is Sold Out.`); return; }

    const newLine: FdCartLine = { lineId: `${dishId}-${Date.now()}`, restaurantId, dishId, qty: 1, addOnIds };

    if (cartRestId && cartRestId !== restaurantId) {
      setPendingReplace({ line: newLine, oldRestName: cartRest?.name ?? 'Previous Kitchen', newRestName: r.name });
      return;
    }

    const existing = cart.find((c) => c.dishId === dishId && c.addOnIds.join(',') === addOnIds.join(','));
    if (existing) {
      setCart((prev) => prev.map((c) => (c.lineId === existing.lineId ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart((prev) => [...prev, newLine]);
    }
    setDishFeedback(`Added ${d.name} to Cart!`);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || payLockRef.current || payBusy) return;
    if (!session) { navigate('login'); return; }
    if (!serverBillResult || !serverBillResult.ok) {
      setChkError(serverBillResult ? serverBillResult.error : 'Cart is empty.');
      return;
    }
    if (selectedAddr.trim().length < 5) {
      setChkError('Please select or enter a delivery address.');
      return;
    }
    payLockRef.current = true;
    setPayBusy(true);
    setChkError('');

    const newOrderId = `ZD-${Date.now().toString().slice(-4)}`;
    const newOrder: FdOrder = {
      id: newOrderId,
      customerEmail: session.email,
      customerName: session.name,
      restaurantId: cartRest!.id,
      restaurantName: cartRest!.name,
      address: selectedAddr,
      instructions: instructions.trim() || 'None',
      paymentMethod: payMethod,
      items: serverBillResult.resolvedItems,
      couponCode: serverBillResult.appliedCode,
      bill: serverBillResult.bill,
      status: 'Placed',
      prepMins: cartRest!.prepMins,
      refundStatus: 'None',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    updateDb({ ...db, orders: [newOrder, ...db.orders] });
    setCart([]);
    setAppliedCoupon('');
    setTrackOrderId(newOrderId);
    setPayBusy(false);
    payLockRef.current = false;
    navigate('tracking', newOrderId);
  };

  const cancelCustomerOrder = (order: FdOrder) => {
    if (!db || !session) return;
    const res = transitionOrderStatus(order, 'Cancelled', session.role, session.email);
    if (!res.ok) { setDishFeedback(res.error); return; }
    updateDb({ ...db, orders: db.orders.map((o) => (o.id === order.id ? { ...o, status: 'Cancelled' } : o)) });
  };

  const curAccount = db?.accounts.find((a) => a.email === session?.email);
  const favIds = curAccount?.favourites ?? [];
  const toggleFav = (rid: string) => {
    if (!db || !session) { navigate('login'); return; }
    updateDb({
      ...db,
      accounts: db.accounts.map((a) =>
        a.email === session.email
          ? { ...a, favourites: a.favourites.includes(rid) ? a.favourites.filter((x) => x !== rid) : [...a.favourites, rid] }
          : a,
      ),
    });
  };

  const accessCheck = canAccessFdPage(session, page);

  const rootStyle = {
    '--fd-bg': cfg.palette.bg,
    '--fd-surface': cfg.palette.surface,
    '--fd-surface-alt': cfg.palette.surfaceAlt,
    '--fd-text': cfg.palette.text,
    '--fd-muted': cfg.palette.muted,
    '--fd-primary': cfg.palette.primary,
    '--fd-accent': cfg.palette.accent,
    '--fd-border': cfg.palette.border,
    '--fd-font-h': cfg.palette.headingFont,
    '--fd-font-b': cfg.palette.bodyFont,
  } as React.CSSProperties;

  const restCatalogCards: EditionCatalogCard[] = filteredRestaurants.map((r) => ({
    id: r.id,
    title: r.name,
    subtitle: `${r.cuisine} · ${r.area} · ${r.open ? `${r.etaMins} mins ETA` : 'Closed'}`,
    category: r.cuisine,
    priceLabel: `₹${r.costForTwo} for two`,
    meta: `★ ${r.rating} · ${r.pureVeg ? 'Pure Veg' : 'Veg & Non-Veg'}`,
    highlights: r.dishes.slice(0, 3).map((d) => d.name),
    image: r.image,
  }));

  return (
    <div className="zd-root" style={rootStyle}>
      <header className="zd-topbar">
        <div className="zd-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button type="button" onClick={() => navigate('home')} style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, padding: 0 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: cfg.palette.primary, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Zap size={18} /></span>
              <strong style={{ fontSize: '1.12rem', color: cfg.palette.text }}>{cfg.brandName}</strong>
            </button>
            <select aria-label="Delivery Location" className="zd-select" style={{ maxWidth: 230, minHeight: 38 }} value={location} onChange={(e) => setLocation(e.target.value)}>
              {cfg.locations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <nav className="zd-desktop-nav">
            <button type="button" className={`zd-btn ${page === 'home' ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => navigate('home')}>Home</button>
            <button type="button" className={`zd-btn ${page === 'search' ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => navigate('search')}>Search</button>
            <button type="button" className={`zd-btn ${page === 'orders' ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => navigate('orders')}>Orders</button>
            <button type="button" className={`zd-btn ${page === 'cart' ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => navigate('cart')}><ShoppingBag size={16} /> Cart ({totalCartQty})</button>
            {session?.role === 'restaurant' && <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('partner-rest')}>Restaurant Panel</button>}
            {session?.role === 'partner' && <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('partner-delivery')}>Rider Panel</button>}
            {session?.role === 'admin' && <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('admin')}>Admin</button>}
            <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate(session ? 'account' : 'login')}>
              <User size={16} /> {session ? session.name.split(' ')[0] : 'Sign In'}
            </button>
          </nav>
        </div>
      </header>

      <main className="zd-wrap">
        <EditionLiveTicker
          edition={cfg.layoutId}
          brandName={cfg.brandName}
          events={cfg.liveEvents}
          quickActionLabel={`Track Order`}
          onQuickAction={() => navigate('tracking', db?.orders[0]?.id)}
        />

        {!accessCheck.ok ? (
          <div className="zd-card" style={{ padding: 32, textAlign: 'center', display: 'grid', gap: 12, justifyItems: 'center' }}>
            <ShieldAlert size={36} color="#B91C1C" />
            <h2 style={{ margin: 0 }}>{accessCheck.reason}</h2>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="zd-btn zd-btn-primary" onClick={() => navigate('login')}>Sign In</button>
              <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('home')}>Home</button>
            </div>
          </div>
        ) : loading ? (
          <div className="zd-grid-rest">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="zd-skeleton" />)}
          </div>
        ) : (page === 'home' || page === 'search') ? (
          <div style={{ display: 'grid', gap: 20 }}>
            <EditionHeroStage
              edition={cfg.layoutId}
              badge={cfg.badge}
              brandName={cfg.brandName}
              headline={cfg.headline}
              subheadline={cfg.subheadline}
              ctaLabel={`Explore ${cfg.restaurants.length} Kitchens`}
              secondaryLabel={`Use ${cfg.coupons[0]?.code || 'PROMO'}`}
              heroImage={cfg.heroImage}
              showcaseImage={cfg.restaurants[1]?.image || cfg.heroImage}
              stats={cfg.stats}
              liveFeed={cfg.liveEvents}
              spotlightItems={cfg.restaurants.slice(0, 4).map((r) => ({ title: r.name, meta: `${r.cuisine} · ${r.etaMins}m`, image: r.image }))}
              searchValue={q}
              onSearchChange={setQ}
              onPrimaryCta={() => navigate('restaurant', cfg.restaurants[0].id)}
              onSecondaryCta={() => {
                setCouponInput(cfg.coupons[0]?.code || '');
                navigate('cart');
              }}
              onQuickJump={(t) => {
                if (t === 'portal') navigate(session ? 'account' : 'login');
                else navigate('search');
              }}
            />

            {/* Edition-specific interactive module */}
            <div className="zd-card" style={{ padding: 18, display: 'grid', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <span className="zd-badge" style={{ marginBottom: 4 }}>{cfg.specialWidgetTitle}</span>
                  <div style={{ fontSize: '0.86rem', color: 'var(--fd-muted)' }}>
                    Active Coupons: <strong>{cfg.coupons.map((c) => `${c.code} (${c.title})`).join(' · ')}</strong>
                  </div>
                </div>
                {cfg.layoutId === 'app-style' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Users size={15} />
                    <span style={{ fontSize: '0.84rem' }}>Split bill among</span>
                    <select className="zd-select" style={{ width: 95, minHeight: 36 }} value={splitDiners} onChange={(e) => setSplitDiners(Number(e.target.value))}>
                      {[2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} friends</option>)}
                    </select>
                    <span className="zd-badge">≈ ₹{Math.round(((serverBillResult?.ok ? serverBillResult.bill.total : 720)) / splitDiners)}/each</span>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ display: 'flex', flex: '1 1 260px', alignItems: 'center', gap: 8, borderRadius: 12, padding: '0 12px', border: '1px solid var(--fd-border)', background: 'var(--fd-bg)' }}>
                  <Search size={17} style={{ color: 'var(--fd-muted)' }} />
                  <input
                    className="zd-input"
                    style={{ border: 'none', paddingLeft: 0, background: 'transparent' }}
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={`Search ${cfg.brandName} kitchens or dishes...`}
                  />
                </div>
                <button type="button" className={`zd-btn ${rating45 ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setRating45((v) => !v)}>Rating 4.5+</button>
                <button type="button" className={`zd-btn ${pureVegOnly ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setPureVegOnly((v) => !v)}>Pure Veg</button>
                <button type="button" className={`zd-btn ${fastOnly ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setFastOnly((v) => !v)}>Under 25 mins</button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
              {cfg.cuisines.map((c) => (
                <button key={c} type="button" className={`zd-btn ${cuisine === c ? 'zd-btn-primary' : 'zd-btn-outline'}`} style={{ whiteSpace: 'nowrap' }} onClick={() => setCuisine(c)}>
                  {c}
                </button>
              ))}
            </div>

            {filteredRestaurants.length === 0 ? (
              <div className="zd-card" style={{ padding: 28, textAlign: 'center' }}>
                No restaurants match these filters.{' '}
                <button type="button" className="zd-btn zd-btn-primary" onClick={() => { setQ(''); setCuisine('All'); setPureVegOnly(false); setFastOnly(false); setRating45(false); }}>
                  Reset Filters
                </button>
              </div>
            ) : cfg.layoutId === 'corporate' ? (
              <div className="zd-grid-rest">
                {filteredRestaurants.map((r) => (
                  <article key={r.id} className="zd-card" style={{ display: 'grid', gridTemplateRows: '190px 1fr', opacity: r.open ? 1 : 0.78 }}>
                    <div style={{ position: 'relative' }}>
                      <img src={r.image} alt={r.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: r.open ? 'none' : 'grayscale(0.7)' }} />
                      <span className="zd-badge" style={{ position: 'absolute', top: 10, left: 10, background: r.open ? '#18181B' : '#991B1B', color: '#fff' }}>
                        {r.open ? `${r.etaMins} mins` : 'CLOSED'}
                      </span>
                      <button
                        type="button"
                        aria-label={`Favourite ${r.name}`}
                        onClick={() => toggleFav(r.id)}
                        style={{ position: 'absolute', top: 10, right: 10, width: 38, height: 38, borderRadius: '50%', border: 'none', background: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Heart size={16} fill={favIds.includes(r.id) ? cfg.palette.primary : 'none'} color={cfg.palette.primary} />
                      </button>
                    </div>
                    <div style={{ padding: 16, display: 'grid', gap: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{r.name}</h3>
                        <span className="zd-badge"><Star size={12} fill="currentColor" /> {r.rating}</span>
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--fd-muted)' }}>{r.cuisine} · {r.area} · ₹{r.costForTwo} for two</div>
                      <button type="button" className="zd-btn zd-btn-primary" onClick={() => { setMenuCat('All'); setDishFeedback(''); navigate('restaurant', r.id); }}>
                        {r.open ? `View Menu (${r.dishes.length} Dishes)` : 'View Closed Menu'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <EditionCatalogGrid
                edition={cfg.layoutId}
                items={restCatalogCards}
                actionLabel="View Menu"
                savedIds={favIds}
                onToggleSave={toggleFav}
                onSelect={(card) => {
                  setMenuCat('All');
                  setDishFeedback('');
                  navigate('restaurant', card.id);
                }}
              />
            )}
          </div>
        ) : page === 'restaurant' && activeRest ? (
          <div style={{ display: 'grid', gap: 16 }}>
            <button type="button" className="zd-btn zd-btn-outline" style={{ width: 'fit-content' }} onClick={() => navigate('home')}>← All Kitchens</button>
            <div className="zd-card" style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18, alignItems: 'center' }}>
              <img src={activeRest.image} alt={activeRest.name} style={{ width: '100%', height: 210, objectFit: 'cover', borderRadius: 12 }} />
              <div style={{ display: 'grid', gap: 8 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="zd-badge">{activeRest.cuisine}</span>
                  <span className="zd-badge"><Star size={12} fill="currentColor" /> {activeRest.rating}</span>
                  {!activeRest.open && <span className="zd-badge" style={{ background: '#991B1B', color: '#fff' }}>CURRENTLY CLOSED</span>}
                </div>
                <h1 style={{ margin: 0 }}>{activeRest.name}</h1>
                <div style={{ color: 'var(--fd-muted)' }}><MapPin size={14} /> {activeRest.area} · {activeRest.etaMins} mins · ₹{activeRest.costForTwo} for two</div>
              </div>
            </div>

            {dishFeedback && <div className="zd-alert zd-alert-ok">{dishFeedback}</div>}

            <div className="zd-sticky-cats">
              {['All', 'Starters', 'Mains', 'Sides & Breads', 'Desserts & Drinks'].map((c) => (
                <button key={c} type="button" className={`zd-btn ${menuCat === c ? 'zd-btn-primary' : 'zd-btn-outline'}`} style={{ whiteSpace: 'nowrap' }} onClick={() => setMenuCat(c)}>{c}</button>
              ))}
            </div>

            <div className="zd-grid-dish">
              {activeRest.dishes.filter((d) => menuCat === 'All' || d.category === menuCat).map((d) => {
                const addOnList = selectedAddOns[d.id] ?? [];
                return (
                  <article key={d.id} className="zd-card" style={{ padding: 14, display: 'grid', gridTemplateColumns: '120px 1fr', gap: 14, alignItems: 'start' }}>
                    <img src={d.image} alt={d.name} loading="lazy" style={{ width: 120, height: 110, objectFit: 'cover', borderRadius: 10 }} />
                    <div style={{ display: 'grid', gap: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span className={d.veg ? 'zd-veg' : 'zd-nonveg'} />
                        {d.bestseller && <span className="zd-badge"><Flame size={11} /> Bestseller</span>}
                        {d.soldOut && <span className="zd-badge" style={{ background: '#991B1B', color: '#fff' }}>SOLD OUT</span>}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <strong>{d.name}</strong>
                        <strong style={{ color: 'var(--fd-primary)' }}>₹{d.price}</strong>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--fd-muted)' }}>{d.description}</div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {d.addOns.map((a) => {
                          const on = addOnList.includes(a.id);
                          return (
                            <button
                              key={a.id}
                              type="button"
                              className={`zd-btn ${on ? 'zd-btn-primary' : 'zd-btn-outline'}`}
                              style={{ minHeight: 32, padding: '2px 8px', fontSize: '0.74rem' }}
                              onClick={() => setSelectedAddOns((p) => ({ ...p, [d.id]: on ? addOnList.filter((x) => x !== a.id) : [...addOnList, a.id] }))}
                            >
                              + {a.name} (₹{a.price})
                            </button>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        disabled={!activeRest.open || d.soldOut}
                        className="zd-btn zd-btn-primary"
                        style={{ opacity: !activeRest.open || d.soldOut ? 0.5 : 1 }}
                        onClick={() => addToCart(activeRest.id, d.id, addOnList)}
                      >
                        {!activeRest.open ? 'Restaurant Closed' : d.soldOut ? 'Sold Out' : 'Add to Cart'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : page === 'cart' ? (
          <div style={{ display: 'grid', gap: 16 }}>
            <h2 style={{ margin: 0 }}>Cart {cartRest ? `— ${cartRest.name}` : ''}</h2>
            {cart.length === 0 || !serverBillResult || !serverBillResult.ok ? (
              <div className="zd-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 12, justifyItems: 'center' }}>
                <ShoppingBag size={32} color={cfg.palette.primary} />
                <div>{serverBillResult && !serverBillResult.ok ? serverBillResult.error : `Your ${cfg.brandName} cart is empty.`}</div>
                <button type="button" className="zd-btn zd-btn-primary" onClick={() => navigate('home')}>Browse Kitchens</button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18, alignItems: 'start' }}>
                <div className="zd-card" style={{ padding: 18, display: 'grid', gap: 12 }}>
                  {cart.map((c, idx) => {
                    const resolved = serverBillResult.resolvedItems[idx];
                    return (
                      <div key={c.lineId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--fd-border)', paddingBottom: 10 }}>
                        <div>
                          <strong>{resolved?.name}</strong>
                          <div style={{ fontSize: '0.82rem', color: 'var(--fd-muted)' }}>
                            ₹{resolved?.unitPrice.toFixed(2)} {resolved?.addOns.length ? `· ${resolved.addOns.join(', ')}` : ''}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <button type="button" className="zd-btn zd-btn-outline" onClick={() => setCart((p) => p.map((x) => (x.lineId === c.lineId ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))}><Minus size={14} /></button>
                          <strong>{c.qty}</strong>
                          <button type="button" className="zd-btn zd-btn-outline" onClick={() => setCart((p) => p.map((x) => (x.lineId === c.lineId ? { ...x, qty: x.qty + 1 } : x)))}><Plus size={14} /></button>
                          <button type="button" className="zd-btn zd-btn-outline" onClick={() => setCart((p) => p.filter((x) => x.lineId !== c.lineId))}><Trash2 size={14} /></button>
                        </div>
                      </div>
                    );
                  })}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <input className="zd-input" style={{ maxWidth: 240 }} value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder={`Coupon (${cfg.coupons.map((c) => c.code).join(' / ')})`} />
                    <button
                      type="button"
                      className="zd-btn zd-btn-outline"
                      onClick={() => {
                        if (!db || !cartRestId) return;
                        const test = calculateServerBill(db, cartRestId, cart, couponInput);
                        if (!test.ok) { setAppliedCoupon(''); setCouponMsg({ ok: false, text: test.error }); }
                        else { setAppliedCoupon(test.appliedCode ?? ''); setCouponMsg({ ok: true, text: `Applied ${test.appliedCode}!` }); }
                      }}
                    >
                      Apply
                    </button>
                  </div>
                  {couponMsg && <div className={`zd-alert ${couponMsg.ok ? 'zd-alert-ok' : 'zd-alert-err'}`}>{couponMsg.text}</div>}
                </div>

                <div className="zd-card" style={{ padding: 18, display: 'grid', gap: 8 }}>
                  <h3 style={{ margin: '0 0 6px' }}>Bill Details (Server Calculated)</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Item Total</span><span>₹{serverBillResult.bill.itemTotal.toFixed(2)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10B981' }}><span>Coupon Discount</span><span>-₹{serverBillResult.bill.discount.toFixed(2)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Discounted Subtotal</span><span>₹{serverBillResult.bill.discountedSubtotal.toFixed(2)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Sample Tax (5% on discounted)</span><span>₹{serverBillResult.bill.tax.toFixed(2)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Delivery Fee</span><span>₹{serverBillResult.bill.deliveryFee.toFixed(2)}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Platform Fee</span><span>₹{serverBillResult.bill.platformFee.toFixed(2)}</span></div>
                  <div style={{ borderTop: '1px solid var(--fd-border)', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 800 }}>
                    <span>To Pay</span><span style={{ color: 'var(--fd-primary)' }}>₹{serverBillResult.bill.total.toFixed(2)}</span>
                  </div>
                  <button type="button" className="zd-btn zd-btn-primary" style={{ marginTop: 8 }} onClick={() => navigate(session ? 'checkout' : 'login')}>
                    {session ? 'Proceed to Checkout' : 'Sign In to Checkout'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : page === 'checkout' ? (
          <div className="zd-card" style={{ padding: 22, maxWidth: 680, margin: '0 auto', display: 'grid', gap: 14 }}>
            <h2 style={{ margin: 0 }}>Checkout · ₹{serverBillResult && serverBillResult.ok ? serverBillResult.bill.total.toFixed(2) : '0.00'}</h2>
            <form onSubmit={handleCheckoutSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label style={{ fontWeight: 700, fontSize: '0.85rem' }} htmlFor="zd-addr">Saved Delivery Address</label>
                <select id="zd-addr" className="zd-select" value={selectedAddr} onChange={(e) => setSelectedAddr(e.target.value)}>
                  {(curAccount?.addresses.length ? curAccount.addresses : ['18 Church Street, Apt 4B, Bengaluru']).map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input className="zd-input" value={newAddr} onChange={(e) => setNewAddr(e.target.value)} placeholder="Or add a new address..." />
                <button
                  type="button"
                  className="zd-btn zd-btn-outline"
                  onClick={() => {
                    if (!db || !session || newAddr.trim().length < 5) return;
                    const addr = newAddr.trim();
                    updateDb({ ...db, accounts: db.accounts.map((a) => (a.email === session.email ? { ...a, addresses: [...a.addresses, addr] } : a)) });
                    setSelectedAddr(addr);
                    setNewAddr('');
                  }}
                >
                  Save
                </button>
              </div>
              <div><label style={{ fontWeight: 700, fontSize: '0.85rem' }} htmlFor="zd-inst">Delivery Instructions</label><input id="zd-inst" className="zd-input" value={instructions} onChange={(e) => setInstructions(e.target.value)} /></div>
              <div>
                <label style={{ fontWeight: 700, fontSize: '0.85rem' }}>Simulated Payment Method</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                  {(['UPI (Demo)', 'Card (Demo)', 'Cash on Delivery (Demo)'] as const).map((m) => (
                    <button key={m} type="button" className={`zd-btn ${payMethod === m ? 'zd-btn-primary' : 'zd-btn-outline'}`} onClick={() => setPayMethod(m)}>{m}</button>
                  ))}
                </div>
              </div>
              {chkError && <div className="zd-alert zd-alert-err">{chkError}</div>}
              <button type="submit" disabled={payBusy || !serverBillResult?.ok} className="zd-btn zd-btn-primary">
                {payBusy ? 'Processing...' : `Pay ₹${serverBillResult && serverBillResult.ok ? serverBillResult.bill.total.toFixed(2) : '0.00'} (Demo)`}
              </button>
            </form>
          </div>
        ) : page === 'tracking' ? (
          (() => {
            const ord = db?.orders.find((o) => o.id === trackOrderId) ?? db?.orders[0];
            if (!ord) return <div className="zd-card" style={{ padding: 24 }}>No orders found.</div>;
            const curIdx = TRACK_STEPS.indexOf(ord.status);
            return (
              <div style={{ display: 'grid', gap: 16 }}>
                <div className="zd-card" style={{ padding: 20, display: 'grid', gap: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                    <div>
                      <span className="zd-badge">ORDER {ord.id}</span>
                      <h2 style={{ margin: '6px 0 0' }}>{ord.restaurantName} · {ord.status}</h2>
                      <div style={{ fontSize: '0.88rem', color: '#52525B' }}>ETA: {ord.status === 'Delivered' ? 'Delivered' : `${ord.prepMins + 10} mins`} · Drop: {ord.address}</div>
                    </div>
                    {ord.status === 'Placed' && session?.email === ord.customerEmail && (
                      <button type="button" className="zd-btn zd-btn-outline" style={{ borderColor: '#B91C1C', color: '#B91C1C' }} onClick={() => cancelCustomerOrder(ord)}>
                        Cancel Order (Before Accepted)
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 8 }}>
                    {TRACK_STEPS.map((st, idx) => (
                      <div key={st} className="zd-card" style={{ padding: 10, textAlign: 'center', background: idx <= curIdx && ord.status !== 'Cancelled' ? '#FFF1EC' : '#fff', borderColor: idx <= curIdx && ord.status !== 'Cancelled' ? '#EA3815' : '#F1E5DC' }}>
                        <strong style={{ fontSize: '0.82rem', color: idx <= curIdx && ord.status !== 'Cancelled' ? '#EA3815' : '#71717A' }}>{st}</strong>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="zd-card" style={{ padding: 18 }}>
                  <div style={{ fontSize: '0.84rem', color: '#52525B', marginBottom: 8 }}>Simulated Delivery Map (Demo — live GPS not connected)</div>
                  <svg viewBox="0 0 600 180" width="100%" height="180" style={{ background: '#FFF5EE', borderRadius: 12 }}>
                    <path d="M 60 120 Q 260 35 520 110" fill="none" stroke="#EA3815" strokeWidth="4" strokeDasharray="8 6" />
                    <circle cx="60" cy="120" r="10" fill="#18181B" />
                    <text x="45" y="150" fontSize="11" fontWeight="700" fill="#18181B">Kitchen</text>
                    <circle cx={ord.status === 'Delivered' ? 520 : ord.status === 'Picked up' ? 340 : 120} cy={ord.status === 'Delivered' ? 110 : 80} r="11" fill="#EA3815" />
                    <circle cx="520" cy="110" r="10" fill="#15803D" />
                    <text x="495" y="142" fontSize="11" fontWeight="700" fill="#15803D">You</text>
                  </svg>
                </div>
              </div>
            );
          })()
        ) : page === 'orders' ? (
          <div style={{ display: 'grid', gap: 14 }}>
            <h2 style={{ margin: 0 }}>Your Orders</h2>
            {!session ? (
              <div className="zd-card" style={{ padding: 24 }}>Sign in to inspect your order history. <button type="button" className="zd-btn zd-btn-primary" onClick={() => navigate('login')}>Sign In</button></div>
            ) : (
              getVisibleOrdersForRole(db!, 'customer', session.email).map((o) => (
                <div key={o.id} className="zd-card" style={{ padding: 16, display: 'grid', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <div><strong>{o.restaurantName}</strong> · {o.id} · <span className="zd-badge">{o.status}</span></div>
                    <strong>₹{o.bill.total.toFixed(2)}</strong>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: '#52525B' }}>{o.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('tracking', o.id)}><Clock size={14} /> Track</button>
                    <button type="button" className="zd-btn zd-btn-outline" onClick={() => setInvoiceOrder(o)}><FileText size={14} /> Invoice</button>
                    <button type="button" className="zd-btn zd-btn-outline" onClick={() => { setCart(o.items.map((it, idx) => ({ lineId: `re-${idx}-${Date.now()}`, restaurantId: o.restaurantId, dishId: it.dishId, qty: it.qty, addOnIds: [] }))); navigate('cart'); }}><RotateCcw size={14} /> Reorder</button>
                    {o.status === 'Delivered' && !o.rating && (
                      <button type="button" className="zd-btn zd-btn-outline" onClick={() => updateDb({ ...db!, orders: db!.orders.map((x) => (x.id === o.id ? { ...x, rating: 5 } : x)) })}><Star size={14} /> Rate 5★</button>
                    )}
                    <button type="button" className="zd-btn zd-btn-outline" onClick={() => setHelpOrderId(o.id)}>Help / Refund</button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : page === 'account' ? (
          <div className="zd-card" style={{ padding: 22, maxWidth: 680, display: 'grid', gap: 14 }}>
            <h2 style={{ margin: 0 }}>Account &amp; Role Portals</h2>
            {session ? (
              <>
                <div>Signed in as <strong>{session.name}</strong> ({session.email}) · Role: <span className="zd-badge">{session.role}</span></div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('partner-rest')}>Restaurant Panel</button>
                  <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('partner-delivery')}>Delivery Partner Panel</button>
                  <button type="button" className="zd-btn zd-btn-outline" onClick={() => navigate('admin')}>Admin Panel</button>
                  <button type="button" className="zd-btn zd-btn-primary" onClick={() => { writeFdSession(null); setSession(null); navigate('login'); }}>Sign Out</button>
                </div>
              </>
            ) : (
              <button type="button" className="zd-btn zd-btn-primary" onClick={() => navigate('login')}>Sign In / Sign Up</button>
            )}
          </div>
        ) : page === 'login' && db ? (
          <FdAuthScreen db={db} onUpdateDb={updateDb} onLoginSuccess={(s) => { writeFdSession(s); setSession(s); }} onNavigate={navigate} />
        ) : (page === 'partner-rest' || page === 'partner-delivery' || page === 'admin') && session && db ? (
          <FdPartnerAndAdminPanels db={db} session={session} panel={page} onUpdateDb={updateDb} onLogout={() => { writeFdSession(null); setSession(null); navigate('login'); }} onNavigate={navigate} />
        ) : (
          <div className="zd-card" style={{ padding: 28, textAlign: 'center', display: 'grid', gap: 12, justifyItems: 'center' }}>
            <AlertTriangle size={32} color="#EA3815" />
            <h2 style={{ margin: 0 }}>404 — Page Not Found</h2>
            <button type="button" className="zd-btn zd-btn-primary" onClick={() => navigate('home')}>Return to ZestDash Home</button>
          </div>
        )}
      </main>

      {pendingReplace && (
        <div className="zd-modal-backdrop">
          <div className="zd-card" style={{ padding: 22, maxWidth: 420, display: 'grid', gap: 12 }}>
            <h3 style={{ margin: 0 }}>Replace cart items?</h3>
            <p style={{ margin: 0, color: '#52525B' }}>
              Your cart contains dishes from <strong>{pendingReplace.oldRestName}</strong>. Discard them and add from <strong>{pendingReplace.newRestName}</strong>?
            </p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button type="button" className="zd-btn zd-btn-outline" onClick={() => setPendingReplace(null)}>Keep Existing</button>
              <button type="button" className="zd-btn zd-btn-primary" onClick={() => { setCart([pendingReplace.line]); setAppliedCoupon(''); setPendingReplace(null); setDishFeedback('Cart replaced with new restaurant.'); }}>Replace Cart</button>
            </div>
          </div>
        </div>
      )}

      {invoiceOrder && (
        <div className="zd-modal-backdrop" onClick={() => setInvoiceOrder(null)}>
          <div className="zd-card" style={{ padding: 22, maxWidth: 440, width: '100%', display: 'grid', gap: 8 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: 0 }}>Sample Invoice — {invoiceOrder.id}</h3>
            <div>{invoiceOrder.restaurantName} · {invoiceOrder.createdAt}</div>
            {invoiceOrder.items.map((i, idx) => <div key={idx}>{i.qty}x {i.name} — ₹{i.lineTotal.toFixed(2)}</div>)}
            <hr style={{ border: 'none', borderTop: '1px solid #F1E5DC', width: '100%' }} />
            <div>Tax (5%): ₹{invoiceOrder.bill.tax.toFixed(2)} · Delivery: ₹{invoiceOrder.bill.deliveryFee.toFixed(2)} · Platform: ₹{invoiceOrder.bill.platformFee.toFixed(2)}</div>
            <strong>Total Paid ({invoiceOrder.paymentMethod}): ₹{invoiceOrder.bill.total.toFixed(2)}</strong>
            <button type="button" className="zd-btn zd-btn-primary" onClick={() => setInvoiceOrder(null)}>Close Invoice</button>
          </div>
        </div>
      )}

      {helpOrderId && (
        <div className="zd-modal-backdrop" onClick={() => setHelpOrderId(null)}>
          <div className="zd-card" style={{ padding: 22, maxWidth: 440, width: '100%', display: 'grid', gap: 10 }} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: 0 }}>Help &amp; Refund Request ({helpOrderId})</h3>
            <textarea className="zd-input" style={{ minHeight: 80, paddingTop: 8 }} value={helpText} onChange={(e) => setHelpText(e.target.value)} placeholder="Describe issue..." />
            <button
              type="button"
              className="zd-btn zd-btn-primary"
              onClick={() => {
                if (!db) return;
                updateDb({ ...db, orders: db.orders.map((o) => (o.id === helpOrderId ? { ...o, refundStatus: 'Requested', helpNote: helpText.trim() || 'Issue reported' } : o)) });
                setHelpOrderId(null);
                setHelpText('');
              }}
            >
              Submit Refund Request
            </button>
          </div>
        </div>
      )}

      <nav className="zd-mobile-bar" aria-label="Mobile Navigation">
        <button type="button" className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}><Home size={18} />Home</button>
        <button type="button" className={page === 'search' ? 'active' : ''} onClick={() => navigate('search')}><Search size={18} />Search</button>
        <button type="button" className={page === 'cart' ? 'active' : ''} onClick={() => navigate('cart')}><ShoppingBag size={18} />Cart ({totalCartQty})</button>
        <button type="button" className={page === 'orders' ? 'active' : ''} onClick={() => navigate('orders')}><Clock size={18} />Orders</button>
        <button type="button" className={page === 'account' || page === 'login' ? 'active' : ''} onClick={() => navigate(session ? 'account' : 'login')}><User size={18} />Account</button>
      </nav>
    </div>
  );
};
