import React, { useEffect, useState } from 'react';
import { Activity, Bell, CheckCircle2, Clock, Search, Sparkles, Zap } from 'lucide-react';
import { BaseLayoutId } from '../../types/template';

export interface EditionCatalogCard {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  priceLabel: string;
  meta: string;
  highlights: string[];
  image: string;
}

interface EditionLiveTickerProps {
  edition: BaseLayoutId;
  brandName: string;
  events: string[];
  onQuickAction?: () => void;
  quickActionLabel?: string;
}

export const EditionLiveTicker: React.FC<EditionLiveTickerProps> = ({
  edition,
  brandName,
  events,
  onQuickAction,
  quickActionLabel = 'Live Desk',
}) => {
  const [clock, setClock] = useState(() => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  const [eventIdx, setEventIdx] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => {
      setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    const t2 = setInterval(() => {
      setEventIdx((i) => (i + 1) % Math.max(1, events.length));
    }, 3600);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, [events.length]);

  const currentEvent = events[eventIdx % Math.max(1, events.length)] || `${brandName} live feed active`;

  if (edition === 'editorial') {
    return (
      <div className="th-live-strip th-live-editorial">
        <span>ISSUE NO. 26 · {brandName.toUpperCase()}</span>
        <span className="th-live-mid">✦ {currentEvent}</span>
        <span>UPDATED LIVE · {clock}</span>
      </div>
    );
  }

  return (
    <div className={`th-live-strip th-live-${edition}`}>
      <div className="th-live-left">
        <span className="th-pulse-dot" />
        <strong style={{ fontSize: '0.76rem', letterSpacing: '0.06em' }}>
          {edition === 'dashboard' ? 'LIVE TELEMETRY' : edition === 'visual' ? 'LIVE STAGE' : edition === 'app-style' ? 'LIVE NOW' : 'REAL-TIME DESK'}
        </strong>
        <span className="th-live-event">{currentEvent}</span>
      </div>
      <div className="th-live-right">
        <span className="th-live-clock"><Clock size={12} /> {clock}</span>
        {onQuickAction && (
          <button type="button" className="th-live-btn" onClick={onQuickAction}>
            {quickActionLabel} →
          </button>
        )}
      </div>
    </div>
  );
};

interface EditionHeroProps {
  edition: BaseLayoutId;
  badge: string;
  brandName: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  secondaryLabel: string;
  heroImage: string;
  showcaseImage: string;
  stats: { label: string; value: string }[];
  liveFeed: string[];
  spotlightItems?: { title: string; meta: string; image: string }[];
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  onPrimaryCta: () => void;
  onSecondaryCta: () => void;
  onQuickJump?: (tab: string) => void;
}

export const EditionHeroStage: React.FC<EditionHeroProps> = ({
  edition,
  badge,
  brandName,
  headline,
  subheadline,
  ctaLabel,
  secondaryLabel,
  heroImage,
  showcaseImage,
  stats,
  liveFeed,
  spotlightItems = [],
  searchValue = '',
  onSearchChange,
  onPrimaryCta,
  onSecondaryCta,
  onQuickJump,
}) => {
  const [stageIdx, setStageIdx] = useState(0);
  const stagePhotos = spotlightItems.length > 0
    ? spotlightItems
    : [
        { title: brandName, meta: badge, image: heroImage },
        { title: `${brandName} Highlight`, meta: stats[0] ? `${stats[0].label}: ${stats[0].value}` : 'Featured', image: showcaseImage },
      ];
  const activeStage = stagePhotos[stageIdx % stagePhotos.length];

  if (edition === 'dashboard') {
    return (
      <section className="th-hero-dashboard">
        <div className="th-dash-top">
          <div>
            <span className="th-bs-badge"><Activity size={13} /> {badge}</span>
            <h1 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.2rem)', marginBottom: 8 }}>{headline}</h1>
            <p style={{ color: 'var(--bs-muted)', fontSize: '0.94rem', margin: 0 }}>{subheadline}</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={onPrimaryCta}>
              <Zap size={15} /> {ctaLabel}
            </button>
            <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={onSecondaryCta}>
              {secondaryLabel}
            </button>
          </div>
        </div>

        <div className="th-bs-stats" style={{ marginBottom: 18 }}>
          {stats.map((s, i) => (
            <div key={i} className="th-bs-card th-dash-kpi">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--bs-muted)', fontWeight: 600 }}>{s.label}</span>
                <span className="th-dash-delta">● LIVE</span>
              </div>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--bs-primary)', fontFamily: 'var(--bs-heading)', margin: '6px 0' }}>{s.value}</div>
              <div className="th-spark-bars">
                {[38, 62, 54, 80, 72, 95].map((h, idx) => (
                  <span key={idx} style={{ height: `${Math.max(24, (h + i * 7) % 100)}%` }} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="th-dash-split">
          <div className="th-bs-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <strong style={{ fontSize: '0.92rem' }}>Real-Time Operations Stream</strong>
              <span className="th-bs-badge" style={{ marginBottom: 0 }}>Auto-Sync</span>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {liveFeed.slice(0, 4).map((ev, idx) => (
                <div key={idx} className="th-dash-feed-row">
                  <span className="th-pulse-dot" />
                  <span style={{ flex: 1, fontSize: '0.86rem' }}>{ev}</span>
                  <span style={{ fontSize: '0.74rem', color: 'var(--bs-muted)' }}>{idx === 0 ? 'Just now' : `${idx * 3}m ago`}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="th-bs-card" style={{ position: 'relative', minHeight: 210 }}>
            <img src={heroImage} alt={brandName} style={{ width: '100%', height: '100%', minHeight: 210, objectFit: 'cover', display: 'block' }} />
            <div className="th-visual-scrim">
              <span style={{ fontSize: '0.74rem', opacity: 0.85, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Active Spotlight</span>
              <strong style={{ fontSize: '1.05rem', color: '#fff' }}>{activeStage.title}</strong>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (edition === 'editorial') {
    return (
      <section className="th-hero-editorial">
        <div className="th-ed-masthead">
          <span className="th-bs-badge">{badge}</span>
          <h1 className="th-ed-display">{headline}</h1>
          <p className="th-ed-lead">{subheadline}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
            <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={onPrimaryCta}>{ctaLabel}</button>
            <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={onSecondaryCta}>{secondaryLabel}</button>
          </div>
        </div>

        <figure className="th-ed-figure">
          <img src={heroImage} alt={brandName} />
          <figcaption className="th-ed-caption">
            <span><strong>{brandName}</strong> — Curated Feature Dispatch</span>
            <span>{stats.map((s) => `${s.label}: ${s.value}`).join('  ·  ')}</span>
          </figcaption>
        </figure>
      </section>
    );
  }

  if (edition === 'visual') {
    return (
      <section className="th-hero-visual">
        <img src={activeStage.image} alt={activeStage.title} className="th-hero-visual-bg" />
        <div className="th-hero-visual-overlay">
          <div style={{ maxWidth: 680 }}>
            <span className="th-bs-badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}>
              <Sparkles size={13} /> {badge}
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 4.2vw, 3.3rem)', color: '#fff', marginBottom: 12 }}>{headline}</h1>
            <p style={{ color: 'rgba(255,255,255,0.86)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: 20 }}>{subheadline}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={onPrimaryCta}>{ctaLabel}</button>
              <button type="button" className="th-bs-btn th-bs-btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.35)', background: 'rgba(0,0,0,0.25)' }} onClick={onSecondaryCta}>
                {secondaryLabel}
              </button>
            </div>
          </div>

          <div className="th-visual-stage-switcher">
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.75)', marginBottom: 8 }}>
              Interactive Stage Switcher
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {stagePhotos.slice(0, 4).map((sp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`th-stage-thumb ${stageIdx === idx ? 'is-active' : ''}`}
                >
                  <img src={sp.image} alt={sp.title} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.76rem' }}>{sp.title}</div>
                    <div style={{ fontSize: '0.68rem', opacity: 0.78 }}>{sp.meta}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (edition === 'app-style') {
    return (
      <section className="th-hero-app">
        <div className="th-app-header-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
            <div>
              <span className="th-bs-badge" style={{ marginBottom: 6 }}><Bell size={12} /> {badge}</span>
              <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)' }}>{headline}</h1>
            </div>
            <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={onPrimaryCta}>{ctaLabel}</button>
          </div>

          <p style={{ color: 'var(--bs-muted)', marginBottom: 16 }}>{subheadline}</p>

          <div className="th-app-search-bar">
            <Search size={17} style={{ color: 'var(--bs-muted)' }} />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder={`Search ${brandName} catalog, slots, or tools...`}
            />
            <button type="button" className="th-bs-btn th-bs-btn-primary" style={{ minHeight: 36, padding: '6px 14px' }} onClick={onPrimaryCta}>
              Go
            </button>
          </div>

          <div className="th-app-shortcuts">
            {(onQuickJump ? [
              { id: 'explore', label: 'Browse Catalog' },
              { id: 'interactive', label: secondaryLabel },
              { id: 'portal', label: 'Live Pass / Portal' },
            ] : []).map((sc) => (
              <button key={sc.id} type="button" className="th-bs-pill" onClick={() => onQuickJump?.(sc.id)}>
                {sc.label} →
              </button>
            ))}
          </div>
        </div>

        <div className="th-app-side-preview">
          <img src={heroImage} alt={brandName} />
          <div className="th-app-floating-stat">
            {stats.slice(0, 2).map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--bs-primary)' }}>{s.value}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--bs-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default: corporate (Enterprise Flagship)
  return (
    <>
      <section className="th-bs-hero">
        <div>
          <span className="th-bs-badge"><CheckCircle2 size={13} /> {badge}</span>
          <h1 style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.85rem)', marginBottom: 14 }}>{headline}</h1>
          <p style={{ color: 'var(--bs-muted)', fontSize: '1.02rem', lineHeight: 1.6, marginBottom: 22 }}>{subheadline}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="th-bs-btn th-bs-btn-primary" onClick={onPrimaryCta}>{ctaLabel}</button>
            <button type="button" className="th-bs-btn th-bs-btn-outline" onClick={onSecondaryCta}>{secondaryLabel}</button>
          </div>
        </div>
        <div className="th-bs-hero-media">
          <img src={heroImage} alt={brandName} />
        </div>
      </section>

      <div className="th-bs-stats">
        {stats.map((s, i) => (
          <div key={i} className="th-bs-card" style={{ padding: '18px 20px' }}>
            <div style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--bs-primary)', fontFamily: 'var(--bs-heading)' }}>{s.value}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--bs-muted)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </>
  );
};

interface EditionCatalogProps {
  edition: BaseLayoutId;
  items: EditionCatalogCard[];
  actionLabel: string;
  onSelect: (item: EditionCatalogCard) => void;
  savedIds?: string[];
  onToggleSave?: (id: string) => void;
}

export const EditionCatalogGrid: React.FC<EditionCatalogProps> = ({
  edition,
  items,
  actionLabel,
  onSelect,
  savedIds = [],
  onToggleSave,
}) => {
  if (edition === 'dashboard') {
    return (
      <div className="th-bs-card" style={{ overflowX: 'auto' }}>
        <table className="th-ops-table">
          <thead>
            <tr>
              <th>Item / Offering</th>
              <th>Category</th>
              <th>Live Spec</th>
              <th>Rate</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={it.image} alt={it.title} style={{ width: 52, height: 40, objectFit: 'cover', borderRadius: 6 }} />
                    <div>
                      <div style={{ fontWeight: 700 }}>{it.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--bs-muted)' }}>{it.subtitle}</div>
                    </div>
                  </div>
                </td>
                <td><span className="th-bs-badge" style={{ marginBottom: 0 }}>{it.category}</span></td>
                <td style={{ fontSize: '0.84rem', color: 'var(--bs-muted)' }}>{it.meta}</td>
                <td><strong style={{ color: 'var(--bs-primary)' }}>{it.priceLabel}</strong></td>
                <td style={{ textAlign: 'right' }}>
                  <button type="button" className="th-bs-btn th-bs-btn-primary" style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => onSelect(it)}>
                    {actionLabel}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (edition === 'editorial') {
    return (
      <div className="th-ed-grid">
        {items.map((it, idx) => (
          <article key={it.id} className="th-bs-card th-ed-card">
            <img src={it.image} alt={it.title} className="th-ed-card-img" />
            <div style={{ padding: 20, display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--bs-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                <span>0{idx + 1} · {it.category}</span>
                <span>{it.meta}</span>
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>{it.title}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--bs-muted)', lineHeight: 1.55 }}>{it.subtitle}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid var(--bs-border)' }}>
                <strong style={{ color: 'var(--bs-primary)', fontSize: '1.05rem' }}>{it.priceLabel}</strong>
                <button type="button" className="th-bs-btn th-bs-btn-outline" style={{ minHeight: 38, padding: '6px 14px' }} onClick={() => onSelect(it)}>
                  {actionLabel} →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  }

  if (edition === 'visual') {
    return (
      <div className="th-bs-grid-2">
        {items.map((it) => (
          <article key={it.id} className="th-visual-card">
            <img src={it.image} alt={it.title} />
            <div className="th-visual-card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span className="th-bs-badge" style={{ marginBottom: 0, background: 'rgba(255,255,255,0.18)', color: '#fff' }}>{it.category}</span>
                <strong style={{ color: '#fff', fontSize: '1.05rem' }}>{it.priceLabel}</strong>
              </div>
              <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: 4 }}>{it.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.84rem', margin: '0 0 12px' }}>{it.subtitle}</p>
              <button type="button" className="th-bs-btn th-bs-btn-primary" style={{ minHeight: 38 }} onClick={() => onSelect(it)}>
                {actionLabel}
              </button>
            </div>
          </article>
        ))}
      </div>
    );
  }

  if (edition === 'app-style') {
    return (
      <div className="th-app-list">
        {items.map((it) => {
          const isSaved = savedIds.includes(it.id);
          return (
            <article key={it.id} className="th-bs-card th-app-tile">
              <img src={it.image} alt={it.title} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                  <span className="th-bs-badge" style={{ marginBottom: 4 }}>{it.category}</span>
                  <strong style={{ color: 'var(--bs-primary)', fontSize: '1rem' }}>{it.priceLabel}</strong>
                </div>
                <h3 style={{ fontSize: '1.02rem', marginBottom: 4 }}>{it.title}</h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--bs-muted)' }}>{it.subtitle} · {it.meta}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button type="button" className="th-bs-btn th-bs-btn-primary" style={{ minHeight: 38, padding: '6px 14px' }} onClick={() => onSelect(it)}>
                  {actionLabel}
                </button>
                {onToggleSave && (
                  <button type="button" className="th-bs-pill" onClick={() => onToggleSave(it.id)}>
                    {isSaved ? 'Saved ♥' : 'Save ♡'}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  // Default: corporate 3-column grid
  return (
    <div className="th-bs-grid-3">
      {items.map((it) => (
        <article key={it.id} className="th-bs-card" style={{ display: 'grid', gridTemplateRows: '175px 1fr' }}>
          <img src={it.image} alt={it.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ padding: 16, display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="th-bs-badge" style={{ marginBottom: 0 }}>{it.category}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--bs-muted)' }}>{it.meta}</span>
            </div>
            <h3 style={{ fontSize: '1.05rem' }}>{it.title}</h3>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--bs-muted)' }}>{it.subtitle}</p>
            {it.highlights.length > 0 && (
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {it.highlights.slice(0, 3).map((h, i) => (
                  <span key={i} className="th-bs-pill" style={{ fontSize: '0.74rem', padding: '4px 10px' }}>{h}</span>
                ))}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
              <strong style={{ color: 'var(--bs-primary)', fontSize: '1.05rem' }}>{it.priceLabel}</strong>
              <button type="button" className="th-bs-btn th-bs-btn-primary" style={{ minHeight: 38, padding: '6px 12px', fontSize: '0.82rem' }} onClick={() => onSelect(it)}>
                {actionLabel}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
