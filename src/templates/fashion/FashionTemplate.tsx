import React, { useEffect, useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { NavigationShell } from '../NavigationShell';
import { FASHION_BRANDS, FashionProduct } from './fashionData';
import './fashion.css';

type FashionPageId =
  | 'home'
  | 'collections'
  | 'shop'
  | 'product'
  | 'lookbook'
  | 'about'
  | 'help'
  | 'wishlist'
  | 'cart';

interface CartItem {
  productId: string;
  size: string;
  color: string;
  qty: number;
}

interface FashionTemplateProps {
  doc: TemplateDocument;
}

export const FashionTemplate: React.FC<FashionTemplateProps> = ({ doc }) => {
  const brand = FASHION_BRANDS[doc.layoutId] || FASHION_BRANDS.corporate;
  const cartKey = `fashion:cart:${doc.id}`;
  const wishKey = `fashion:wish:${doc.id}`;

  const [page, setPage] = useState<FashionPageId>('home');
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<FashionProduct>(brand.products[0]);
  const [activeSize, setActiveSize] = useState<string>(brand.products[0].sizes[0]);
  const [activeColor, setActiveColor] = useState<string>(brand.products[0].colors[0].name);

  // Shop filters
  const [shopSearch, setShopSearch] = useState('');
  const [shopCategory, setShopCategory] = useState('All');
  const [shopSort, setShopSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  // Cart & Wishlist persisted per template
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(cartKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(wishKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [coupon, setCoupon] = useState('');
  const [discountPct, setDiscountPct] = useState(0);
  const [checkoutSuccess, setCheckoutSuccess] = useState('');
  const [toast, setToast] = useState('');
  const [helpSent, setHelpSent] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch { /* ignore */ }
  }, [cart, cartKey]);

  useEffect(() => {
    try { localStorage.setItem(wishKey, JSON.stringify(wishlist)); } catch { /* ignore */ }
  }, [wishlist, wishKey]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const addToCart = (prod: FashionProduct, size?: string, color?: string) => {
    const s = size || prod.sizes[0];
    const c = color || prod.colors[0].name;
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === prod.id && i.size === s && i.color === c);
      if (existing) {
        return prev.map((i) =>
          i.productId === prod.id && i.size === s && i.color === c ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { productId: prod.id, size: s, color: c, qty: 1 }];
    });
    notify(`Added ${prod.name} (${s}) to Bag`);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      notify(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const openProduct = (prod: FashionProduct) => {
    setSelectedProduct(prod);
    setActiveSize(prod.sizes[0]);
    setActiveColor(prod.colors[0].name);
    setPage('product');
  };

  const openCollection = (collectionId: string) => {
    setSelectedCollectionId(collectionId);
    setShopCategory('All');
    setPage('shop');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, item) => {
    const prod = brand.products.find((p) => p.id === item.productId);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);
  const finalTotal = Math.max(0, Math.round(subtotal * (1 - discountPct)));

  const categories = ['All', ...Array.from(new Set(brand.products.map((p) => p.category)))];
  const filteredProducts = useMemo(() => {
    return brand.products
      .filter((p) => {
        if (selectedCollectionId !== 'all' && p.collectionId !== selectedCollectionId) return false;
        if (shopCategory !== 'All' && p.category !== shopCategory) return false;
        if (shopSearch.trim()) {
          const q = shopSearch.toLowerCase();
          return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (shopSort === 'price-asc') return a.price - b.price;
        if (shopSort === 'price-desc') return b.price - a.price;
        if (shopSort === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [brand.products, selectedCollectionId, shopCategory, shopSearch, shopSort]);

  const fashionStyle = {
    '--f-bg': brand.palette.bg,
    '--f-surface': brand.palette.surface,
    '--f-text': brand.palette.text,
    '--f-muted': brand.palette.muted,
    '--f-primary': brand.palette.primary,
    '--f-accent': brand.palette.accent,
    '--f-border': brand.palette.border,
    '--f-on-primary': brand.palette.onPrimary,
    '--f-heading': brand.fontHeading,
    '--f-body': brand.fontBody,
  } as React.CSSProperties;

  const navItems = [
    { id: 'home', label: 'Home', href: '#home', icon: 'home' },
    { id: 'collections', label: 'Collections', href: '#collections', icon: 'layers' },
    { id: 'shop', label: 'Shop', href: '#shop', icon: 'bag' },
    { id: 'lookbook', label: 'Lookbook', href: '#lookbook', icon: 'sparkles' },
    { id: 'about', label: 'About', href: '#about', icon: 'book' },
    { id: 'help', label: 'Help', href: '#help', icon: 'shield' },
  ];

  const renderProductCard = (prod: FashionProduct) => {
    const wished = wishlist.includes(prod.id);
    return (
      <div key={prod.id} className="th-f-card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="th-f-prod-media" style={{ cursor: 'pointer' }} onClick={() => openProduct(prod)}>
          <img src={prod.image} alt={prod.name} loading="lazy" />
          <img src={prod.hoverImage} alt={prod.name} className="th-f-hover-img" loading="lazy" />
          {prod.badge && (
            <span
              style={{
                position: 'absolute', top: 10, left: 10, padding: '4px 10px',
                background: 'var(--f-accent)', color: '#fff', fontSize: '0.7rem',
                fontWeight: 700, borderRadius: 'var(--f-btn-radius)',
              }}
            >
              {prod.badge}
            </span>
          )}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); toggleWishlist(prod.id); }}
            style={{
              position: 'absolute', top: 10, right: 10, width: 32, height: 32,
              borderRadius: '999px', border: '1px solid var(--f-border)',
              background: 'var(--f-surface)', color: wished ? '#e11d48' : 'var(--f-text)',
              cursor: 'pointer', fontWeight: 700,
            }}
            title="Save to Wishlist"
          >
            {wished ? '♥' : '♡'}
          </button>
        </div>

        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', color: 'var(--f-muted)' }}>
            <span>{prod.category}</span>
            <span>★ {prod.rating}</span>
          </div>
          <h3
            onClick={() => openProduct(prod)}
            style={{ fontSize: '1.02rem', fontWeight: 700, cursor: 'pointer', margin: 0 }}
          >
            {prod.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <strong style={{ fontSize: '1.05rem' }}>${prod.price}</strong>
            {prod.originalPrice && (
              <span style={{ textDecoration: 'line-through', color: 'var(--f-muted)', fontSize: '0.84rem' }}>
                ${prod.originalPrice}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 6, margin: '4px 0' }}>
            {prod.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                style={{ width: 14, height: 14, borderRadius: '50%', background: c.hex, border: '1px solid var(--f-border)' }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 6 }}>
            <button
              type="button"
              onClick={() => addToCart(prod)}
              className="th-f-btn-primary"
              style={{ flex: 1, padding: '9px 12px', fontSize: '0.8rem' }}
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => openProduct(prod)}
              className="th-f-btn-outline"
              style={{ padding: '9px 12px', fontSize: '0.8rem' }}
            >
              View
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={brand.brandName}
      logoIcon="bag"
      navItems={navItems}
      ctaLabel={`Bag (${cartCount})`}
      activeNavId={page}
      onNavigate={(id) => {
        if (id === 'interactive') setPage('cart');
        else setPage(id as FashionPageId);
      }}
    >
      <div className="th-fashion" data-fashion-brand={brand.brandSlug} style={fashionStyle}>
        {/* Announcement Bar */}
        <div className="th-f-announcement">{brand.announcement}</div>

        {/* Store Header with Inner Page Tabs + Bag & Wishlist */}
        <div className="th-f-header">
          <div className="th-f-header-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <strong style={{ fontFamily: 'var(--f-heading)', fontSize: '1.25rem', letterSpacing: '0.03em' }}>
                {brand.brandName}
              </strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--f-muted)' }} className="hidden sm:inline">
                {brand.tagline}
              </span>
            </div>

            <nav className="th-f-nav">
              {(
                [
                  ['home', 'Home'],
                  ['collections', 'Collections'],
                  ['shop', 'Shop'],
                  ['lookbook', 'Lookbook'],
                  ['about', 'About'],
                  ['help', 'Help'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    if (id === 'shop') setSelectedCollectionId('all');
                    setPage(id);
                  }}
                  className={`th-f-nav-btn ${page === id ? 'is-active' : ''}`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage('wishlist')}
                className={`th-f-nav-btn ${page === 'wishlist' ? 'is-active' : ''}`}
              >
                ♡ ({wishlist.length})
              </button>
              <button
                type="button"
                onClick={() => setPage('cart')}
                className="th-f-btn-primary"
                style={{ padding: '7px 14px', fontSize: '0.8rem' }}
              >
                Bag ({cartCount})
              </button>
            </nav>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div
            style={{
              position: 'fixed', bottom: 24, right: 24, zIndex: 70,
              padding: '10px 18px', borderRadius: 999,
              background: 'var(--f-primary)', color: 'var(--f-on-primary)',
              fontWeight: 700, fontSize: '0.84rem', boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
            }}
          >
            ✓ {toast}
          </div>
        )}

        {/* PAGE 1: HOME */}
        {page === 'home' && (
          <div className="th-f-container" style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
            <section className="th-f-hero">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--f-accent)' }}>
                  {brand.hero.eyebrow}
                </span>
                <h1 style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)', fontWeight: 800, lineHeight: 1.08, margin: 0 }}>
                  {brand.hero.headline}
                </h1>
                <p style={{ fontSize: '1.04rem', color: 'var(--f-muted)', lineHeight: 1.6, margin: 0 }}>
                  {brand.hero.subheadline}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                  <button type="button" onClick={() => setPage('collections')} className="th-f-btn-primary">
                    {brand.hero.ctaPrimary}
                  </button>
                  <button type="button" onClick={() => { setSelectedCollectionId('all'); setPage('shop'); }} className="th-f-btn-outline">
                    {brand.hero.ctaSecondary}
                  </button>
                </div>
              </div>
              <div className="th-f-hero-img-wrap">
                <img src={brand.hero.image} alt={brand.brandName} />
              </div>
            </section>

            {/* Collections Preview */}
            <section>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--f-accent)' }}>
                    Curated Edits
                  </span>
                  <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '4px 0 0' }}>Featured Collections</h2>
                </div>
                <button type="button" onClick={() => setPage('collections')} className="th-f-btn-outline">
                  All Collections →
                </button>
              </div>
              <div className="th-f-grid-3">
                {brand.collections.map((col) => (
                  <div key={col.id} className="th-f-card" style={{ cursor: 'pointer' }} onClick={() => openCollection(col.id)}>
                    <div style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                      <img src={col.image} alt={col.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ padding: 18 }}>
                      <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--f-accent)' }}>{col.season} · {col.itemCount} Pieces</div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '4px 0' }}>{col.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: 'var(--f-muted)', margin: 0 }}>{col.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Products */}
            <section>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--f-accent)' }}>
                    New Season
                  </span>
                  <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '4px 0 0' }}>Bestsellers &amp; New Drops</h2>
                </div>
                <button type="button" onClick={() => { setSelectedCollectionId('all'); setPage('shop'); }} className="th-f-btn-outline">
                  Shop All Pieces →
                </button>
              </div>
              <div className="th-f-grid-3">
                {brand.products.slice(0, 3).map(renderProductCard)}
              </div>
            </section>
          </div>
        )}

        {/* PAGE 2: COLLECTIONS */}
        {page === 'collections' && (
          <div className="th-f-container">
            <div style={{ marginBottom: 32 }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--f-accent)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
                {brand.brandName} / Collections
              </span>
              <h1 style={{ fontSize: '2.4rem', fontWeight: 800, margin: '6px 0' }}>Seasonal Collections</h1>
              <p style={{ color: 'var(--f-muted)', maxWidth: 620 }}>
                Select any collection below to view its curated garments, fabrics, and color stories.
              </p>
            </div>
            <div className="th-f-grid-2">
              {brand.collections.map((col) => (
                <div key={col.id} className="th-f-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                    <img src={col.image} alt={col.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--f-accent)' }}>
                      {col.season} · {col.itemCount} Garments
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>{col.title}</h2>
                    <p style={{ color: 'var(--f-muted)', fontSize: '0.94rem', margin: 0 }}>{col.subtitle}</p>
                    <button
                      type="button"
                      onClick={() => openCollection(col.id)}
                      className="th-f-btn-primary"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                    >
                      View {col.title} Pieces →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 3: SHOP (FILTERABLE CATALOG) */}
        {page === 'shop' && (
          <div className="th-f-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
              <div>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--f-accent)', textTransform: 'uppercase' }}>
                  {brand.brandName} / Shop
                </span>
                <h1 style={{ fontSize: '2.2rem', fontWeight: 800, margin: '4px 0 0' }}>
                  {selectedCollectionId === 'all'
                    ? 'All Garments'
                    : brand.collections.find((c) => c.id === selectedCollectionId)?.title || 'Collection'}
                </h1>
              </div>
              {selectedCollectionId !== 'all' && (
                <button type="button" onClick={() => setSelectedCollectionId('all')} className="th-f-btn-outline">
                  Show All Collections
                </button>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24, alignItems: 'center' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setShopCategory(cat)}
                  className={`th-f-nav-btn ${shopCategory === cat ? 'is-active' : ''}`}
                  style={{ border: '1px solid var(--f-border)' }}
                >
                  {cat}
                </button>
              ))}
              <input
                type="text"
                placeholder="Search garment or fabric..."
                value={shopSearch}
                onChange={(e) => setShopSearch(e.target.value)}
                style={{
                  marginLeft: 'auto', padding: '8px 14px', borderRadius: 'var(--f-btn-radius)',
                  border: '1px solid var(--f-border)', background: 'var(--f-surface)', color: 'var(--f-text)',
                }}
              />
              <select
                value={shopSort}
                onChange={(e) => setShopSort(e.target.value as any)}
                style={{
                  padding: '8px 12px', borderRadius: 'var(--f-btn-radius)',
                  border: '1px solid var(--f-border)', background: 'var(--f-surface)', color: 'var(--f-text)',
                }}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            <div className="th-f-grid-3">
              {filteredProducts.map(renderProductCard)}
            </div>
          </div>
        )}

        {/* PAGE 4: PRODUCT DETAIL */}
        {page === 'product' && (
          <div className="th-f-container">
            <button type="button" onClick={() => setPage('shop')} className="th-f-btn-outline" style={{ marginBottom: 24 }}>
              ← Back to Shop
            </button>
            <div className="th-f-grid-2" style={{ alignItems: 'start' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 'var(--f-radius)' }} />
                <img src={selectedProduct.hoverImage} alt={selectedProduct.name} style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: 'var(--f-radius)' }} />
              </div>
              <div className="th-f-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--f-accent)', textTransform: 'uppercase' }}>
                  {selectedProduct.category} · ★ {selectedProduct.rating}
                </span>
                <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0 }}>{selectedProduct.name}</h1>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>${selectedProduct.price}</div>
                <p style={{ color: 'var(--f-muted)', margin: 0 }}>{selectedProduct.description}</p>
                <div style={{ fontSize: '0.84rem', padding: '10px 12px', border: '1px solid var(--f-border)', borderRadius: 'var(--f-radius)' }}>
                  <strong>Fabric &amp; Craft:</strong> {selectedProduct.fabric}
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>Color: {activeColor}</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {selectedProduct.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setActiveColor(c.name)}
                        style={{
                          padding: '6px 12px', borderRadius: 999, cursor: 'pointer',
                          border: activeColor === c.name ? '2px solid var(--f-accent)' : '1px solid var(--f-border)',
                          background: 'var(--f-surface)', color: 'var(--f-text)', fontSize: '0.8rem',
                        }}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 8 }}>Size: {activeSize}</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {selectedProduct.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setActiveSize(s)}
                        className={`th-f-nav-btn ${activeSize === s ? 'is-active' : ''}`}
                        style={{ border: '1px solid var(--f-border)' }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, paddingTop: 8 }}>
                  <button
                    type="button"
                    onClick={() => addToCart(selectedProduct, activeSize, activeColor)}
                    className="th-f-btn-primary"
                    style={{ flex: 1 }}
                  >
                    Add to Bag — ${selectedProduct.price}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    className="th-f-btn-outline"
                  >
                    {wishlist.includes(selectedProduct.id) ? '♥ Saved' : '♡ Save'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 5: LOOKBOOK */}
        {page === 'lookbook' && (
          <div className="th-f-container">
            <h1 style={{ fontSize: '2.3rem', fontWeight: 800, marginBottom: 8 }}>{brand.brandName} Lookbook</h1>
            <p style={{ color: 'var(--f-muted)', marginBottom: 28 }}>Editorial styling &amp; shop-the-look silhouettes.</p>
            <div className="th-f-grid-2">
              {brand.looks.map((look) => {
                const feat = brand.products.find((p) => p.id === look.featuredProductId) || brand.products[0];
                return (
                  <div key={look.id} className="th-f-card">
                    <img src={look.image} alt={look.title} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} />
                    <div style={{ padding: 22 }}>
                      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, margin: '0 0 6px' }}>{look.title}</h2>
                      <p style={{ color: 'var(--f-muted)', fontSize: '0.9rem', marginBottom: 14 }}>{look.caption}</p>
                      <button type="button" onClick={() => openProduct(feat)} className="th-f-btn-primary">
                        Shop Featured Piece ({feat.name})
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PAGE 6: ABOUT */}
        {page === 'about' && (
          <div className="th-f-container">
            <div className="th-f-grid-2" style={{ alignItems: 'center', marginBottom: 40 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--f-accent)', textTransform: 'uppercase' }}>
                  Our Story · {brand.about.atelierCity}
                </span>
                <h1 style={{ fontSize: '2.3rem', fontWeight: 800, margin: 0 }}>{brand.about.storyTitle}</h1>
                <p style={{ color: 'var(--f-muted)', lineHeight: 1.7 }}>{brand.about.storyBody}</p>
              </div>
              <img src={brand.about.image} alt={brand.brandName} style={{ width: '100%', borderRadius: 'var(--f-radius)', aspectRatio: '4/3', objectFit: 'cover' }} />
            </div>
            <div className="th-f-grid-3">
              {brand.about.pillars.map((p) => (
                <div key={p.title} className="th-f-card" style={{ padding: 24 }}>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, margin: '0 0 8px' }}>{p.title}</h3>
                  <p style={{ color: 'var(--f-muted)', fontSize: '0.9rem', margin: 0 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 7: HELP */}
        {page === 'help' && (
          <div className="th-f-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>Client Care &amp; Help</h1>
            <div className="th-f-grid-2">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="th-f-card" style={{ padding: 22 }}>
                  <h3 style={{ margin: '0 0 6px' }}>Shipping</h3>
                  <p style={{ color: 'var(--f-muted)', fontSize: '0.9rem', margin: 0 }}>{brand.help.shippingNote}</p>
                </div>
                <div className="th-f-card" style={{ padding: 22 }}>
                  <h3 style={{ margin: '0 0 6px' }}>Returns &amp; Exchanges</h3>
                  <p style={{ color: 'var(--f-muted)', fontSize: '0.9rem', margin: 0 }}>{brand.help.returnsNote}</p>
                </div>
                {brand.help.faqs.map((f) => (
                  <div key={f.q} className="th-f-card" style={{ padding: 22 }}>
                    <h4 style={{ margin: '0 0 6px' }}>{f.q}</h4>
                    <p style={{ color: 'var(--f-muted)', fontSize: '0.88rem', margin: 0 }}>{f.a}</p>
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => { e.preventDefault(); setHelpSent(true); }}
                className="th-f-card"
                style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Message {brand.brandName} Concierge</h2>
                <input required placeholder="Your Name" style={{ padding: 10, borderRadius: 'var(--f-btn-radius)', border: '1px solid var(--f-border)', background: 'var(--f-bg)', color: 'var(--f-text)' }} />
                <input required type="email" placeholder="Email Address" style={{ padding: 10, borderRadius: 'var(--f-btn-radius)', border: '1px solid var(--f-border)', background: 'var(--f-bg)', color: 'var(--f-text)' }} />
                <textarea required rows={4} placeholder="Order number, sizing question, or styling request..." style={{ padding: 10, borderRadius: 'var(--f-btn-radius)', border: '1px solid var(--f-border)', background: 'var(--f-bg)', color: 'var(--f-text)' }} />
                <button type="submit" className="th-f-btn-primary">Send Message (Demo)</button>
                {helpSent && <div style={{ color: 'var(--f-accent)', fontWeight: 700 }}>✓ Inquiry sent (Demo)!</div>}
              </form>
            </div>
          </div>
        )}

        {/* PAGE 8: WISHLIST */}
        {page === 'wishlist' && (
          <div className="th-f-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>Saved Wishlist ({wishlist.length})</h1>
            {wishlist.length === 0 ? (
              <div className="th-f-card" style={{ padding: 40, textAlign: 'center' }}>
                <p style={{ color: 'var(--f-muted)', marginBottom: 16 }}>No saved garments yet.</p>
                <button type="button" onClick={() => setPage('shop')} className="th-f-btn-primary">Browse Shop</button>
              </div>
            ) : (
              <div className="th-f-grid-3">
                {brand.products.filter((p) => wishlist.includes(p.id)).map(renderProductCard)}
              </div>
            )}
          </div>
        )}

        {/* PAGE 9: CART & DEMO CHECKOUT */}
        {page === 'cart' && (
          <div className="th-f-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>Shopping Bag ({cartCount})</h1>
            {cart.length === 0 ? (
              <div className="th-f-card" style={{ padding: 40, textAlign: 'center' }}>
                <p style={{ color: 'var(--f-muted)', marginBottom: 16 }}>Your bag is currently empty.</p>
                <button type="button" onClick={() => setPage('shop')} className="th-f-btn-primary">Explore Shop</button>
              </div>
            ) : (
              <div className="th-f-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {cart.map((item) => {
                    const prod = brand.products.find((p) => p.id === item.productId);
                    if (!prod) return null;
                    return (
                      <div key={`${item.productId}-${item.size}-${item.color}`} className="th-f-card" style={{ padding: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
                        <img src={prod.image} alt={prod.name} style={{ width: 72, height: 92, objectFit: 'cover', borderRadius: 'var(--f-radius)' }} />
                        <div style={{ flex: 1 }}>
                          <strong style={{ display: 'block' }}>{prod.name}</strong>
                          <div style={{ fontSize: '0.8rem', color: 'var(--f-muted)' }}>{item.color} · Size {item.size}</div>
                          <div style={{ fontWeight: 700, marginTop: 4 }}>${prod.price * item.qty}</div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <button
                            type="button"
                            onClick={() =>
                              setCart((prev) =>
                                prev
                                  .map((i) => (i === item ? { ...i, qty: i.qty - 1 } : i))
                                  .filter((i) => i.qty > 0)
                              )
                            }
                            className="th-f-btn-outline"
                            style={{ padding: '4px 10px' }}
                          >
                            −
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setCart((prev) => prev.map((i) => (i === item ? { ...i, qty: i.qty + 1 } : i)))
                            }
                            className="th-f-btn-outline"
                            style={{ padding: '4px 10px' }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCheckoutSuccess(`Demo Order #${Math.floor(10000 + Math.random() * 89999)} confirmed for $${finalTotal}!`);
                    setCart([]);
                  }}
                  className="th-f-card"
                  style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <h2 style={{ margin: 0, fontSize: '1.35rem' }}>Demo Checkout</h2>
                  <div style={{ fontSize: '0.82rem', padding: 10, borderRadius: 8, background: 'color-mix(in srgb, var(--f-accent) 14%, transparent)' }}>
                    Demo mode only — no real payment is processed. Try promo code <strong>ATELIER10</strong> or <strong>PARADE15</strong>.
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Promo code"
                      style={{ flex: 1, padding: 9, borderRadius: 'var(--f-btn-radius)', border: '1px solid var(--f-border)', background: 'var(--f-bg)', color: 'var(--f-text)' }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const code = coupon.trim().toUpperCase();
                        if (code === 'ATELIER10') { setDiscountPct(0.1); notify('10% discount applied!'); }
                        else if (code === 'PARADE15') { setDiscountPct(0.15); notify('15% discount applied!'); }
                        else notify('Invalid demo code');
                      }}
                      className="th-f-btn-outline"
                    >
                      Apply
                    </button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.15rem' }}>
                    <span>Total</span>
                    <span>${finalTotal}</span>
                  </div>
                  <input required placeholder="Full Name (Demo)" style={{ padding: 10, borderRadius: 'var(--f-btn-radius)', border: '1px solid var(--f-border)', background: 'var(--f-bg)', color: 'var(--f-text)' }} />
                  <input required type="email" placeholder="Email for Demo Receipt" style={{ padding: 10, borderRadius: 'var(--f-btn-radius)', border: '1px solid var(--f-border)', background: 'var(--f-bg)', color: 'var(--f-text)' }} />
                  <button type="submit" className="th-f-btn-primary">Place Demo Order</button>
                  {checkoutSuccess && <div style={{ color: 'var(--f-accent)', fontWeight: 700 }}>✓ {checkoutSuccess}</div>}
                </form>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer style={{ background: 'var(--f-primary)', color: 'var(--f-on-primary)', padding: '48px 24px', marginTop: 48 }}>
          <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <strong style={{ fontFamily: 'var(--f-heading)', fontSize: '1.2rem' }}>{brand.brandName}</strong>
              <p style={{ opacity: 0.78, fontSize: '0.86rem', marginTop: 6 }}>{brand.tagline}</p>
            </div>
            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: '0.86rem' }}>
              {(['home', 'collections', 'shop', 'lookbook', 'about', 'help'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', textTransform: 'capitalize', fontWeight: 600 }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
