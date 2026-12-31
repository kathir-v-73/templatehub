import React, { useEffect, useMemo, useState } from 'react';
import { TemplateDocument } from '../../types/template';
import { getDomainById } from '../../data';
import { CATEGORY_LAYOUT_IMAGES } from '../../data/presets';
import { NavigationShell } from '../NavigationShell';
import { SectionRenderer } from '../sections/SectionRenderer';
import { LAYOUT_BRAND_THEMES } from './layoutThemes';
import { DomainInteractiveWidget } from './domainWidgets';
import { getDomainNavLabels } from './domainNavConfig';
import './universalSite.css';

type SitePageId =
  | 'home'
  | 'collections'
  | 'explore'
  | 'detail'
  | 'showcase'
  | 'about'
  | 'help'
  | 'saved'
  | 'bag';

interface UniversalItem {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  priceLabel: string;
  meta: string;
  image: string;
}

interface BagEntry {
  itemId: string;
  title: string;
  priceLabel: string;
  qty: number;
}

interface UniversalSiteTemplateProps {
  doc: TemplateDocument;
}

export const UniversalSiteTemplate: React.FC<UniversalSiteTemplateProps> = ({ doc }) => {
  const domain = getDomainById(doc.domainId);
  const layoutTheme = LAYOUT_BRAND_THEMES[doc.layoutId] || LAYOUT_BRAND_THEMES.corporate;
  const imgPool = CATEGORY_LAYOUT_IMAGES[doc.categoryId] || CATEGORY_LAYOUT_IMAGES.technology;
  const labels = getDomainNavLabels(doc.categoryId);

  const savedKey = `th:saved:${doc.id}`;
  const bagKey = `th:bag:${doc.id}`;

  const [page, setPage] = useState<SitePageId>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'az'>('featured');
  const [activeItem, setActiveItem] = useState<UniversalItem | null>(null);
  const [toast, setToast] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [helpSent, setHelpSent] = useState(false);
  const [checkoutMsg, setCheckoutMsg] = useState('');

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(savedKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bag, setBag] = useState<BagEntry[]>(() => {
    try {
      const raw = localStorage.getItem(bagKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { localStorage.setItem(savedKey, JSON.stringify(savedIds)); } catch { /* ignore */ }
  }, [savedIds, savedKey]);

  useEffect(() => {
    try { localStorage.setItem(bagKey, JSON.stringify(bag)); } catch { /* ignore */ }
  }, [bag, bagKey]);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  // Extract unified visual items with real category photography from the domain's sections
  const heroSec = doc.sections.find((s) => s.type === 'hero');
  const statsSec = doc.sections.find((s) => s.type === 'stats');
  const featSec = doc.sections.find((s) => s.type === 'features');
  const testSec = doc.sections.find((s) => s.type === 'testimonials');
  const faqSec = doc.sections.find((s) => s.type === 'faq');
  const footerSec = doc.sections.find((s) => s.type === 'footer');

  const interactiveSections = doc.sections.filter((s) =>
    [
      'directory-finder',
      'booking-scheduler',
      'catalog-grid',
      'menu-pricing',
      'calculator',
      'schedule-itinerary',
      'showcase-gallery',
      'spec-matrix',
    ].includes(s.type)
  );

  const catalogItems: UniversalItem[] = useMemo(() => {
    const out: UniversalItem[] = [];
    let imgIdx = 0;

    interactiveSections.forEach((sec) => {
      const items = sec.content?.items;
      if (Array.isArray(items)) {
        items.forEach((it: any, i: number) => {
          const title = it.title || it.name || `${sec.label} #${i + 1}`;
          const cat = it.category || sec.label;
          const photo = it.image || imgPool[imgIdx % imgPool.length];
          imgIdx++;
          out.push({
            id: `${sec.id}-${i}`,
            title,
            category: cat,
            subtitle: it.role || it.badge || it.time || sec.label,
            description: it.description || it.bio || domain?.tagline || '',
            priceLabel: it.price || it.meta || 'Available Now',
            meta: it.meta || it.time || sec.label,
            image: photo,
          });
        });
      }
      if (sec.type === 'spec-matrix' && Array.isArray(sec.content?.rows)) {
        sec.content.rows.forEach((row: string[], rIdx: number) => {
          const photo = imgPool[imgIdx % imgPool.length];
          imgIdx++;
          out.push({
            id: `${sec.id}-row-${rIdx}`,
            title: row[0] || `Option ${rIdx + 1}`,
            category: sec.label,
            subtitle: row[1] || 'Verified Specification',
            description: `${row[1] || ''} · ${row[2] || ''}`,
            priceLabel: row[3] || row[2] || 'Request Quote',
            meta: row[2] || sec.label,
            image: photo,
          });
        });
      }
    });

    // Guarantee rich items from features if domain has few list items
    if (out.length === 0 && featSec?.content?.items) {
      featSec.content.items.forEach((f: any, idx: number) => {
        out.push({
          id: `feat-item-${idx}`,
          title: f.title,
          category: 'Core Services',
          subtitle: doc.brandName,
          description: f.description,
          priceLabel: 'Included',
          meta: 'Featured',
          image: imgPool[idx % imgPool.length],
        });
      });
    }

    return out;
  }, [interactiveSections, featSec, imgPool, doc.brandName, domain?.tagline]);

  const collections = useMemo(() => {
    const cats = Array.from(new Set(catalogItems.map((i) => i.category)));
    return cats.map((cat, idx) => {
      const itemsInCat = catalogItems.filter((i) => i.category === cat);
      return {
        id: cat,
        title: cat,
        count: itemsInCat.length,
        subtitle: itemsInCat[0]?.description || doc.sections[0]?.content?.subheadline || '',
        image: itemsInCat[0]?.image || imgPool[idx % imgPool.length],
      };
    });
  }, [catalogItems, imgPool, doc.sections]);

  const categories = ['All', ...collections.map((c) => c.title)];

  const filteredItems = useMemo(() => {
    return catalogItems
      .filter((it) => {
        if (selectedCategory !== 'All' && it.category !== selectedCategory) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            it.title.toLowerCase().includes(q) ||
            it.category.toLowerCase().includes(q) ||
            it.description.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => (sortBy === 'az' ? a.title.localeCompare(b.title) : 0));
  }, [catalogItems, selectedCategory, searchQuery, sortBy]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      notify(exists ? 'Removed from Saved' : 'Saved to Favorites');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const addToBag = (item: UniversalItem) => {
    setBag((prev) => {
      const existing = prev.find((b) => b.itemId === item.id);
      if (existing) {
        return prev.map((b) => (b.itemId === item.id ? { ...b, qty: b.qty + 1 } : b));
      }
      return [...prev, { itemId: item.id, title: item.title, priceLabel: item.priceLabel, qty: 1 }];
    });
    notify(`Added "${item.title}" to Request Bag`);
  };

  const openDetail = (item: UniversalItem) => {
    setActiveItem(item);
    setPage('detail');
  };

  // Respect user's Editor theme overrides if customized, otherwise use the distinct 5-layout brand theme
  const accentColor = doc.theme.primary;
  const cssVars = {
    '--u-bg': layoutTheme.palette.bg,
    '--u-surface': layoutTheme.palette.surface,
    '--u-text': layoutTheme.palette.text,
    '--u-muted': layoutTheme.palette.muted,
    '--u-border': layoutTheme.palette.border,
    '--u-accent': accentColor,
    '--u-on-accent': '#FFFFFF',
    '--u-radius': `${layoutTheme.radius}px`,
    '--u-btn-radius': `${layoutTheme.btnRadius}px`,
    '--u-border-w': `${layoutTheme.borderWidth}px`,
    '--u-heading': layoutTheme.fontHeading,
    '--u-body': layoutTheme.fontBody,
    '--th-text': layoutTheme.palette.text,
    '--th-bg': layoutTheme.palette.bg,
    '--th-surface': layoutTheme.palette.surface,
  } as React.CSSProperties;

  const navItems = [
    { id: 'home', label: labels.home, href: '#home', icon: 'home' },
    { id: 'collections', label: labels.collections, href: '#collections', icon: 'layers' },
    { id: 'explore', label: labels.explore, href: '#explore', icon: 'sparkles' },
    { id: 'showcase', label: labels.showcase, href: '#showcase', icon: 'star' },
    { id: 'about', label: labels.about, href: '#about', icon: 'book' },
    { id: 'help', label: labels.help, href: '#help', icon: 'shield' },
  ];

  const bagCount = bag.reduce((s, b) => s + b.qty, 0);

  const renderItemCard = (item: UniversalItem) => {
    const isSaved = savedIds.includes(item.id);
    return (
      <div key={item.id} className="th-u-card" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="th-u-card-img" style={{ cursor: 'pointer' }} onClick={() => openDetail(item)}>
          <img src={item.image} alt={item.title} loading="lazy" />
          <span
            style={{
              position: 'absolute', top: 10, left: 10, padding: '4px 10px',
              background: 'var(--u-accent)', color: 'var(--u-on-accent)',
              fontSize: '0.7rem', fontWeight: 700, borderRadius: 'var(--u-btn-radius)',
            }}
          >
            {item.category}
          </span>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); toggleSave(item.id); }}
            style={{
              position: 'absolute', top: 10, right: 10, width: 32, height: 32,
              borderRadius: 999, border: '1px solid var(--u-border)',
              background: 'var(--u-surface)', color: isSaved ? '#e11d48' : 'var(--u-text)',
              cursor: 'pointer', fontWeight: 700,
            }}
          >
            {isSaved ? '♥' : '♡'}
          </button>
        </div>

        <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--u-muted)' }}>
            <span>{item.subtitle}</span>
            <strong style={{ color: 'var(--u-accent)' }}>{item.priceLabel}</strong>
          </div>
          <h3 onClick={() => openDetail(item)} style={{ fontSize: '1.08rem', fontWeight: 700, margin: 0, cursor: 'pointer' }}>
            {item.title}
          </h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--u-muted)', margin: 0 }}>{item.description}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
            <button
              type="button"
              onClick={() => addToBag(item)}
              className="th-u-btn-primary"
              style={{ flex: 1, padding: '9px 12px', fontSize: '0.8rem' }}
            >
              {doc.ctaLabel}
            </button>
            <button
              type="button"
              onClick={() => openDetail(item)}
              className="th-u-btn-outline"
              style={{ padding: '9px 12px', fontSize: '0.8rem' }}
            >
              Details
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <NavigationShell
      navMode={doc.navMode}
      brandName={doc.brandName}
      logoIcon={doc.logoIcon}
      navItems={navItems}
      ctaLabel={`${labels.bag} (${bagCount})`}
      activeNavId={page}
      onNavigate={(id) => {
        if (id === 'interactive') setPage('bag');
        else setPage(id as SitePageId);
      }}
      extraActions={
        <button
          type="button"
          onClick={() => setPage('saved')}
          className="th-btn th-btn-secondary"
          style={{ padding: '7px 12px', fontSize: '0.8rem' }}
        >
          ♡ {savedIds.length}
        </button>
      }
    >
      <div className="th-u" data-u-layout={doc.layoutId} style={cssVars}>
        {/* Brand Announcement Bar */}
        <div className="th-u-announce">
          {heroSec?.content?.badge || doc.brandName} · {domain?.tagline || doc.name}
        </div>

        {toast && (
          <div
            style={{
              position: 'fixed', bottom: 24, right: 24, zIndex: 70,
              padding: '10px 18px', borderRadius: 999,
              background: 'var(--u-accent)', color: 'var(--u-on-accent)',
              fontWeight: 700, fontSize: '0.84rem', boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
            }}
          >
            ✓ {toast}
          </div>
        )}

        {/* PAGE 1: HOME */}
        {page === 'home' && (
          <div className="th-u-container" style={{ display: 'flex', flexDirection: 'column', gap: 52 }}>
            {doc.layoutId === 'corporate' && (
              <section className="th-u-hero">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--u-accent)' }}>
                    {heroSec?.content?.badge || doc.brandName}
                  </span>
                  <h1 style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.4rem)', fontWeight: 800, lineHeight: 1.08, margin: 0 }}>
                    {heroSec?.content?.headline || doc.brandName}
                  </h1>
                  <p style={{ fontSize: '1.04rem', color: 'var(--u-muted)', lineHeight: 1.6, margin: 0 }}>
                    {heroSec?.content?.subheadline || domain?.tagline}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                    <button type="button" onClick={() => setPage('collections')} className="th-u-btn-primary">
                      View Collections
                    </button>
                    <button type="button" onClick={() => { setSelectedCategory('All'); setPage('explore'); }} className="th-u-btn-outline">
                      {heroSec?.content?.secondaryCta || 'Explore All'}
                    </button>
                  </div>
                </div>
                <div className="th-u-hero-media">
                  <img src={heroSec?.content?.image || imgPool[0]} alt={doc.brandName} />
                </div>
              </section>
            )}

            {doc.layoutId === 'dashboard' && (
              <section className="th-u-card" style={{ padding: 26, borderLeft: '4px solid var(--u-accent)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                  <div style={{ maxWidth: 660 }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--u-accent)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                      ● LIVE {domain?.name.toUpperCase()} WORKSPACE · {doc.brandName}
                    </span>
                    <h1 style={{ fontSize: '1.95rem', fontWeight: 800, margin: '6px 0 4px' }}>
                      {heroSec?.content?.headline || doc.brandName}
                    </h1>
                    <p style={{ fontSize: '0.92rem', color: 'var(--u-muted)', margin: 0 }}>
                      {heroSec?.content?.subheadline || domain?.tagline}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button type="button" onClick={() => setPage('explore')} className="th-u-btn-primary">
                      Open {domain?.name} Hub
                    </button>
                    <button type="button" onClick={() => setPage('collections')} className="th-u-btn-outline">
                      Collections
                    </button>
                  </div>
                </div>
              </section>
            )}

            {doc.layoutId === 'editorial' && (
              <>
                <section style={{ textAlign: 'center', maxWidth: 840, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.18em', color: 'var(--u-accent)', textTransform: 'uppercase' }}>
                    {heroSec?.content?.badge || doc.brandName}
                  </span>
                  <h1 style={{ fontSize: 'clamp(2.3rem, 5vw, 3.9rem)', fontWeight: 700, lineHeight: 1.06, margin: 0 }}>
                    {heroSec?.content?.headline || doc.brandName}
                  </h1>
                  <p style={{ fontSize: '1.06rem', color: 'var(--u-muted)', maxWidth: 620, margin: '0 auto' }}>
                    {heroSec?.content?.subheadline || domain?.tagline}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 12, paddingTop: 6 }}>
                    <button type="button" onClick={() => setPage('collections')} className="th-u-btn-primary">
                      Explore Collections
                    </button>
                    <button type="button" onClick={() => setPage('about')} className="th-u-btn-outline">
                      Our Story
                    </button>
                  </div>
                </section>
                <div style={{ borderRadius: 'var(--u-radius)', overflow: 'hidden', aspectRatio: '21 / 9', border: '1px solid var(--u-border)' }}>
                  <img src={heroSec?.content?.image || imgPool[0]} alt={doc.brandName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </>
            )}

            {doc.layoutId === 'visual' && (
              <section style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', minHeight: 410, display: 'flex', alignItems: 'flex-end', border: '1px solid var(--u-border)' }}>
                <img src={heroSec?.content?.image || imgPool[0]} alt={doc.brandName} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'relative', zIndex: 2, width: '100%', padding: 36, background: 'linear-gradient(180deg, rgba(18,16,22,0.15) 0%, rgba(18,16,22,0.92) 70%)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.16em', color: 'var(--u-accent)', textTransform: 'uppercase' }}>
                    {heroSec?.content?.badge || doc.brandName}
                  </span>
                  <h1 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.3rem)', fontWeight: 800, margin: '8px 0', color: '#FFFFFF' }}>
                    {heroSec?.content?.headline || doc.brandName}
                  </h1>
                  <p style={{ color: '#D1D5DB', maxWidth: 640, margin: '0 0 18px' }}>
                    {heroSec?.content?.subheadline || domain?.tagline}
                  </p>
                  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <button type="button" onClick={() => setPage('collections')} className="th-u-btn-primary">
                      Explore {domain?.name}
                    </button>
                    <button type="button" onClick={() => setPage('showcase')} className="th-u-btn-outline" style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.35)' }}>
                      Showcase
                    </button>
                  </div>
                </div>
              </section>
            )}

            {doc.layoutId === 'app-style' && (
              <section className="th-u-card" style={{ padding: 26, background: 'linear-gradient(135deg, color-mix(in srgb, var(--u-accent) 10%, var(--u-surface)), var(--u-surface))' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 16 }}>
                  <div>
                    <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
                      {heroSec?.content?.badge || doc.brandName}
                    </span>
                    <h1 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '4px 0' }}>
                      {heroSec?.content?.headline || doc.brandName}
                    </h1>
                  </div>
                  <button type="button" onClick={() => setPage('explore')} className="th-u-btn-primary">
                    {doc.ctaLabel} →
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setSelectedCategory(cat); setPage('explore'); }}
                      className="th-u-nav-btn"
                      style={{ border: '1px solid var(--u-border)', background: 'var(--u-surface)' }}
                    >
                      {cat}
                    </button>
                  ))}
                  <input
                    className="th-u-input"
                    style={{ maxWidth: 260, marginLeft: 'auto' }}
                    placeholder={`Search ${domain?.name.toLowerCase()}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') setPage('explore'); }}
                  />
                </div>
              </section>
            )}

            {/* Stats */}
            {statsSec?.content?.items && (
              <section className="th-u-grid-4">
                {statsSec.content.items.map((st: any) => (
                  <div key={st.label} className="th-u-card" style={{ padding: 20 }}>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--u-accent)' }}>{st.value}</div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--u-muted)', marginTop: 4 }}>{st.label}</div>
                  </div>
                ))}
              </section>
            )}

            {/* Domain-Specific 4-Step Workflow + Web-Researched Interactive Widget (HomePage-inspired) */}
            <section className="th-u-grid-2" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--u-accent)' }}>
                  How {doc.brandName} Works
                </span>
                <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: 0 }}>
                  Built for Effortless {domain?.name} Outcomes.
                </h2>
                <div className="th-u-grid-2" style={{ gap: 12, marginTop: 6 }}>
                  {[
                    { step: '01', title: 'Discover', desc: `Explore ${domain?.name.toLowerCase()} options with live filters.` },
                    { step: '02', title: 'Simulate', desc: 'Use our instant interactive planner & calculator.' },
                    { step: '03', title: 'Personalize', desc: 'Save favorites and tailor your exact request.' },
                    { step: '04', title: 'Confirm', desc: 'Submit in 1 click with instant confirmation.' },
                  ].map((w) => (
                    <div key={w.step} className="th-u-card" style={{ padding: 14 }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--u-accent)' }}>{w.step}</div>
                      <strong style={{ display: 'block', marginTop: 2 }}>{w.title}</strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--u-muted)' }}>{w.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <DomainInteractiveWidget
                categoryId={doc.categoryId}
                domainName={domain?.name || doc.name}
                brandName={doc.brandName}
                onAction={(msg) => notify(msg)}
              />
            </section>

            {/* Collections Preview */}
            <section>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--u-accent)' }}>
                    Featured Verticals
                  </span>
                  <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '4px 0 0' }}>Collections &amp; Programs</h2>
                </div>
                <button type="button" onClick={() => setPage('collections')} className="th-u-btn-outline">
                  All Collections →
                </button>
              </div>
              <div className="th-u-grid-3">
                {collections.slice(0, 3).map((col) => (
                  <div
                    key={col.id}
                    className="th-u-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => { setSelectedCategory(col.title); setPage('explore'); }}
                  >
                    <div className="th-u-card-img">
                      <img src={col.image} alt={col.title} />
                    </div>
                    <div style={{ padding: 18 }}>
                      <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--u-accent)' }}>{col.count} Options</div>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '4px 0' }}>{col.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: 'var(--u-muted)', margin: 0 }}>{col.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Offerings */}
            <section>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--u-accent)' }}>
                    Highlights
                  </span>
                  <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '4px 0 0' }}>Popular {domain?.name} Selections</h2>
                </div>
                <button type="button" onClick={() => setPage('explore')} className="th-u-btn-outline">
                  Explore All →
                </button>
              </div>
              <div className="th-u-grid-3">
                {catalogItems.slice(0, 3).map(renderItemCard)}
              </div>
            </section>
          </div>
        )}

        {/* PAGE 2: COLLECTIONS */}
        {page === 'collections' && (
          <div className="th-u-container">
            <div style={{ marginBottom: 28 }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
                {doc.brandName} / {labels.collections}
              </span>
              <h1 style={{ fontSize: '2.3rem', fontWeight: 800, margin: '6px 0' }}>{labels.collectionsTitle}</h1>
              <p style={{ color: 'var(--u-muted)' }}>Select any category below to filter and explore its offerings.</p>
            </div>
            <div className="th-u-grid-2">
              {collections.map((col) => (
                <div key={col.id} className="th-u-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="th-u-card-img">
                    <img src={col.image} alt={col.title} />
                  </div>
                  <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--u-accent)' }}>{col.count} Items</div>
                    <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: 0 }}>{col.title}</h2>
                    <p style={{ color: 'var(--u-muted)', fontSize: '0.92rem', margin: 0 }}>{col.subtitle}</p>
                    <button
                      type="button"
                      onClick={() => { setSelectedCategory(col.title); setPage('explore'); }}
                      className="th-u-btn-primary"
                      style={{ marginTop: 'auto', alignSelf: 'flex-start' }}
                    >
                      Open {col.title} →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGE 3: EXPLORE (FILTERABLE + INTERACTIVE TOOLS) */}
        {page === 'explore' && (
          <div className="th-u-container" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            <div>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
                {doc.brandName} / {labels.explore}
              </span>
              <h1 style={{ fontSize: '2.2rem', fontWeight: 800, margin: '6px 0 18px' }}>
                {selectedCategory === 'All' ? labels.exploreTitle : selectedCategory}
              </h1>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24, alignItems: 'center' }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`th-u-nav-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                    style={{ border: '1px solid var(--u-border)' }}
                  >
                    {cat}
                  </button>
                ))}
                <input
                  className="th-u-input"
                  style={{ maxWidth: 260, marginLeft: 'auto' }}
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  className="th-u-input"
                  style={{ maxWidth: 170 }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="az">Sort: A–Z</option>
                </select>
              </div>

              <div className="th-u-grid-3">
                {filteredItems.map(renderItemCard)}
              </div>
            </div>

            {/* Also render interactive calculators / booking forms for this domain */}
            {interactiveSections
              .filter((s) => s.type === 'booking-scheduler' || s.type === 'calculator')
              .map((sec) => (
                <SectionRenderer key={sec.id} section={sec} doc={doc} />
              ))}
          </div>
        )}

        {/* PAGE 4: DETAIL */}
        {page === 'detail' && activeItem && (
          <div className="th-u-container">
            <button type="button" onClick={() => setPage('explore')} className="th-u-btn-outline" style={{ marginBottom: 24 }}>
              ← Back to Explore
            </button>
            <div className="th-u-grid-2" style={{ alignItems: 'start' }}>
              <div className="th-u-hero-media">
                <img src={activeItem.image} alt={activeItem.title} />
              </div>
              <div className="th-u-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
                  {activeItem.category} · {activeItem.meta}
                </span>
                <h1 style={{ fontSize: '1.9rem', fontWeight: 800, margin: 0 }}>{activeItem.title}</h1>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--u-accent)' }}>{activeItem.priceLabel}</div>
                <p style={{ color: 'var(--u-muted)', lineHeight: 1.65 }}>{activeItem.description}</p>
                <div style={{ display: 'flex', gap: 10, paddingTop: 10 }}>
                  <button type="button" onClick={() => addToBag(activeItem)} className="th-u-btn-primary" style={{ flex: 1 }}>
                    {doc.ctaLabel}
                  </button>
                  <button type="button" onClick={() => toggleSave(activeItem.id)} className="th-u-btn-outline">
                    {savedIds.includes(activeItem.id) ? '♥ Saved' : '♡ Save'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 5: SHOWCASE & REVIEWS */}
        {page === 'showcase' && (
          <div className="th-u-container" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            <div>
              <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 8 }}>{labels.showcaseTitle}</h1>
              <p style={{ color: 'var(--u-muted)', marginBottom: 24 }}>Real stories and highlights from {doc.brandName}.</p>
              <div className="th-u-grid-3">
                {imgPool.slice(0, 3).map((src, idx) => (
                  <div key={idx} className="th-u-card">
                    <div className="th-u-card-img">
                      <img src={src} alt={`${doc.brandName} gallery ${idx + 1}`} />
                    </div>
                    <div style={{ padding: 18 }}>
                      <h3 style={{ margin: '0 0 6px' }}>{featSec?.content?.items?.[idx]?.title || `Highlight 0${idx + 1}`}</h3>
                      <p style={{ fontSize: '0.86rem', color: 'var(--u-muted)', margin: 0 }}>
                        {featSec?.content?.items?.[idx]?.description || domain?.tagline}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {testSec?.content?.items && (
              <div className="th-u-grid-3">
                {testSec.content.items.map((t: any, idx: number) => (
                  <div key={idx} className="th-u-card" style={{ padding: 22 }}>
                    <div style={{ color: '#f59e0b', marginBottom: 8 }}>{'★'.repeat(t.rating || 5)}</div>
                    <p style={{ fontSize: '0.94rem', marginBottom: 12 }}>“{t.quote}”</p>
                    <strong>{t.name}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--u-muted)' }}>{t.role}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PAGE 6: ABOUT */}
        {page === 'about' && (
          <div className="th-u-container">
            <div className="th-u-grid-2" style={{ alignItems: 'center', marginBottom: 36 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--u-accent)', textTransform: 'uppercase' }}>
                  About {doc.brandName}
                </span>
                <h1 style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0 }}>
                  {featSec?.content?.title || `Built for Modern ${domain?.name}`}
                </h1>
                <p style={{ color: 'var(--u-muted)', lineHeight: 1.7 }}>
                  {footerSec?.content?.description || domain?.tagline}
                </p>
                <div style={{ fontSize: '0.88rem', color: 'var(--u-muted)' }}>
                  {footerSec?.content?.address} · {footerSec?.content?.phone}
                </div>
              </div>
              <div className="th-u-hero-media">
                <img src={imgPool[1 % imgPool.length]} alt={doc.brandName} />
              </div>
            </div>
            {featSec?.content?.items && (
              <div className="th-u-grid-3">
                {featSec.content.items.map((f: any, idx: number) => (
                  <div key={idx} className="th-u-card" style={{ padding: 22 }}>
                    <h3 style={{ margin: '0 0 8px' }}>{f.title}</h3>
                    <p style={{ color: 'var(--u-muted)', fontSize: '0.88rem', margin: 0 }}>{f.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PAGE 7: HELP */}
        {page === 'help' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>{labels.helpTitle}</h1>
            <div className="th-u-grid-2">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(faqSec?.content?.items || []).map((q: any, idx: number) => (
                  <div key={idx} className="th-u-card" style={{ padding: 18 }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      style={{
                        width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        background: 'none', border: 'none', color: 'var(--u-text)', fontWeight: 700,
                        fontSize: '0.98rem', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
                      }}
                    >
                      <span>{q.question}</span>
                      <span>{openFaq === idx ? '−' : '+'}</span>
                    </button>
                    {openFaq === idx && (
                      <p style={{ marginTop: 10, fontSize: '0.88rem', color: 'var(--u-muted)' }}>{q.answer}</p>
                    )}
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => { e.preventDefault(); setHelpSent(true); }}
                className="th-u-card"
                style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Contact {doc.brandName}</h2>
                <input required className="th-u-input" placeholder="Your Name" />
                <input required type="email" className="th-u-input" placeholder="Email Address" />
                <textarea required rows={4} className="th-u-input" placeholder="How can we help?" />
                <button type="submit" className="th-u-btn-primary">Send Inquiry (Demo)</button>
                {helpSent && <div style={{ color: 'var(--u-accent)', fontWeight: 700 }}>✓ Inquiry sent (Demo)!</div>}
              </form>
            </div>
          </div>
        )}

        {/* PAGE 8: SAVED */}
        {page === 'saved' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>{labels.savedTitle} ({savedIds.length})</h1>
            {savedIds.length === 0 ? (
              <div className="th-u-card" style={{ padding: 40, textAlign: 'center' }}>
                <p style={{ color: 'var(--u-muted)', marginBottom: 16 }}>No saved items yet.</p>
                <button type="button" onClick={() => setPage('explore')} className="th-u-btn-primary">{labels.bagEmptyCta}</button>
              </div>
            ) : (
              <div className="th-u-grid-3">
                {catalogItems.filter((i) => savedIds.includes(i.id)).map(renderItemCard)}
              </div>
            )}
          </div>
        )}

        {/* PAGE 9: REQUEST / BOOKING BAG */}
        {page === 'bag' && (
          <div className="th-u-container">
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: 24 }}>{labels.bagTitle} ({bagCount})</h1>
            {bag.length === 0 ? (
              <div className="th-u-card" style={{ padding: 40, textAlign: 'center' }}>
                <p style={{ color: 'var(--u-muted)', marginBottom: 16 }}>No items or bookings added yet.</p>
                <button type="button" onClick={() => setPage('explore')} className="th-u-btn-primary">{labels.bagEmptyCta}</button>
              </div>
            ) : (
              <div className="th-u-grid-2" style={{ alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {bag.map((b) => (
                    <div key={b.itemId} className="th-u-card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <div>
                        <strong>{b.title}</strong>
                        <div style={{ fontSize: '0.82rem', color: 'var(--u-muted)' }}>{b.priceLabel} · Qty {b.qty}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBag((prev) => prev.filter((x) => x.itemId !== b.itemId))}
                        className="th-u-btn-outline"
                        style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCheckoutMsg(`Demo Request #${Math.floor(1000 + Math.random() * 9000)} confirmed!`);
                    setBag([]);
                  }}
                  className="th-u-card"
                  style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12 }}
                >
                  <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Confirm Demo Request</h2>
                  <input required className="th-u-input" placeholder="Full Name (Demo)" />
                  <input required type="email" className="th-u-input" placeholder="Email Address" />
                  <button type="submit" className="th-u-btn-primary">Submit Request (Demo)</button>
                  {checkoutMsg && <div style={{ color: 'var(--u-accent)', fontWeight: 700 }}>✓ {checkoutMsg}</div>}
                </form>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer style={{ background: 'var(--u-surface)', borderTop: '1px solid var(--u-border)', padding: '44px 24px', marginTop: 40 }}>
          <div style={{ maxWidth: 1240, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <strong style={{ fontFamily: 'var(--u-heading)', fontSize: '1.15rem' }}>{doc.brandName}</strong>
              <p style={{ color: 'var(--u-muted)', fontSize: '0.86rem', marginTop: 6 }}>{domain?.tagline}</p>
            </div>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.86rem' }}>
              {navItems.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setPage(n.id as SitePageId)}
                  style={{ background: 'none', border: 'none', color: 'var(--u-text)', cursor: 'pointer', fontWeight: 600 }}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </NavigationShell>
  );
};
