import React, { useState } from 'react';
import { TemplateDocument, TemplateSection } from '../../types/template';
import { SelectedElement } from '../../types/editor';
import { renderIconSvg } from '../../data/presets';

interface SectionRendererProps {
  section: TemplateSection;
  doc: TemplateDocument;
  editable?: boolean;
  selected?: SelectedElement | null;
  onSelect?: (sel: SelectedElement) => void;
  onUpdateText?: (sectionId: string, path: string, value: string) => void;
  onTriggerMediaPicker?: (sectionId: string, path: string, kind: 'image' | 'icon') => void;
}

function getShadowCss(shadow: TemplateDocument['theme']['shadow']): string {
  switch (shadow) {
    case 'none':
      return 'none';
    case 'sm':
      return '0 2px 8px rgba(15,23,42,0.06)';
    case 'md':
      return '0 10px 30px -10px rgba(15,23,42,0.12)';
    case 'lg':
      return '0 24px 48px -12px rgba(15,23,42,0.2)';
    case 'glow':
      return '0 14px 34px -8px color-mix(in srgb, var(--th-primary) 35%, transparent)';
  }
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({
  section,
  doc,
  editable = false,
  selected,
  onSelect,
  onUpdateText,
  onTriggerMediaPicker,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [bookedMsg, setBookedMsg] = useState<string | null>(null);
  const [calcAmount, setCalcAmount] = useState<number>(Number(section.content?.defaultAmount || 25000));
  const [calcTerm, setCalcTerm] = useState<number>(Number(section.content?.defaultTerm || 24));

  if (!section.visible && !editable) return null;

  const animType = section.animation || doc.theme.animationType;
  const animClass = animType && animType !== 'none' ? `th-anim-${animType}` : '';
  const isSectionSelected = editable && selected?.sectionId === section.id && !selected.path;

  const sectionInlineStyle: React.CSSProperties = {
    backgroundColor: section.style?.background,
    color: section.style?.textColor,
    paddingTop: section.style?.paddingY ? `${section.style.paddingY}px` : undefined,
    paddingBottom: section.style?.paddingY ? `${section.style.paddingY}px` : undefined,
    textAlign: section.style?.textAlign,
    opacity: !section.visible && editable ? 0.42 : 1,
    outline: isSectionSelected ? '2px solid #6366f1' : undefined,
    outlineOffset: isSectionSelected ? '-2px' : undefined,
  };

  const handleSelectSection = (e: React.MouseEvent) => {
    if (!editable || !onSelect) return;
    e.stopPropagation();
    onSelect({
      sectionId: section.id,
      elementType: 'section',
      label: section.label,
    });
  };

  const renderEditableText = (
    path: string,
    value: string,
    Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' = 'span',
    className = '',
    style?: React.CSSProperties
  ) => {
    const elId = `${section.id}:${path}`;
    const override = doc.elementOverrides[elId];
    const isSel = editable && selected?.sectionId === section.id && selected?.path === path;
    const mergedStyle: React.CSSProperties = {
      ...style,
      color: override?.color || style?.color,
      backgroundColor: override?.backgroundColor || style?.backgroundColor,
      fontSize: override?.fontSize ? `${override.fontSize}px` : style?.fontSize,
      fontWeight: override?.fontWeight || style?.fontWeight,
      textAlign: override?.textAlign || style?.textAlign,
      borderRadius: override?.borderRadius !== undefined ? `${override.borderRadius}px` : style?.borderRadius,
      boxShadow: override?.shadow ? getShadowCss(override.shadow) : style?.boxShadow,
      outline: isSel ? '2px dashed #6366f1' : undefined,
      outlineOffset: isSel ? '3px' : undefined,
      cursor: editable ? 'text' : undefined,
    };

    return (
      <Tag
        className={className}
        style={mergedStyle}
        contentEditable={editable}
        suppressContentEditableWarning
        onClick={(e) => {
          if (!editable || !onSelect) return;
          e.stopPropagation();
          onSelect({
            sectionId: section.id,
            elementId: elId,
            elementType: 'text',
            path,
            label: `${section.label} › ${path}`,
          });
        }}
        onBlur={(e) => {
          if (!editable || !onUpdateText) return;
          const next = e.currentTarget.textContent || '';
          if (next !== value) onUpdateText(section.id, path, next);
        }}
      >
        {value}
      </Tag>
    );
  };

  const renderEditableIcon = (path: string, iconKey: string, size = 20) => (
    <span
      className="th-icon-box"
      style={{ cursor: editable ? 'pointer' : undefined }}
      title={editable ? 'Click to change icon' : undefined}
      onClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onSelect?.({ sectionId: section.id, elementId: `${section.id}:${path}`, elementType: 'icon', path, label: `${section.label} Icon` });
        onTriggerMediaPicker?.(section.id, path, 'icon');
      }}
      dangerouslySetInnerHTML={{ __html: renderIconSvg(iconKey, size) }}
    />
  );

  const c = section.content;

  return (
    <section
      id={section.id}
      className={`th-section ${section.type === 'hero' ? 'th-hero-section' : ''} ${animClass}`}
      style={sectionInlineStyle}
      onClick={handleSelectSection}
    >
      {/* 1. HERO */}
      {section.type === 'hero' && (
        <div className="th-container">
          <div className="th-hero-grid">
            <div>
              {renderEditableText('badge', c.badge || doc.brandName, 'span', 'th-eyebrow')}
              {renderEditableText('headline', c.headline || '', 'h1', 'th-hero-title')}
              {renderEditableText('subheadline', c.subheadline || '', 'p', 'th-hero-desc')}
              <div className="th-hero-actions">
                <a href="#sec-cta" onClick={(e) => e.preventDefault()} className="th-btn th-btn-primary">
                  {renderEditableText('primaryCta', c.primaryCta || 'Get Started', 'span')}
                </a>
                <a href="#sec-features" onClick={(e) => e.preventDefault()} className="th-btn th-btn-secondary">
                  {renderEditableText('secondaryCta', c.secondaryCta || 'Learn More', 'span')}
                </a>
              </div>
            </div>
            <div
              className="th-hero-media"
              style={{ cursor: editable ? 'pointer' : undefined }}
              onClick={(e) => {
                if (!editable) return;
                e.stopPropagation();
                onSelect?.({ sectionId: section.id, elementId: `${section.id}:image`, elementType: 'image', path: 'image', label: 'Hero Image' });
                onTriggerMediaPicker?.(section.id, 'image', 'image');
              }}
            >
              <img
                src={c.image}
                alt={c.headline || doc.brandName}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. STATS */}
      {section.type === 'stats' && (
        <div className="th-container">
          <div className="th-stats-bar">
            {(c.items || []).map((st: { label: string; value: string }, idx: number) => (
              <div key={idx} className="th-stat-card th-card">
                {renderEditableText(`items.${idx}.value`, st.value, 'div' as any, 'th-stat-value')}
                {renderEditableText(`items.${idx}.label`, st.label, 'div' as any, 'th-stat-label')}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. FEATURES */}
      {section.type === 'features' && (
        <div className="th-container">
          <div className="th-section-header th-center">
            {renderEditableText('eyebrow', c.eyebrow || 'Features', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || '', 'h2', 'th-section-title')}
            {renderEditableText('subtitle', c.subtitle || '', 'p', 'th-section-subtitle')}
          </div>
          <div className="th-grid-3">
            {(c.items || []).map((item: { title: string; description: string; icon: string }, idx: number) => (
              <div key={idx} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {renderEditableIcon(`items.${idx}.icon`, item.icon, 22)}
                {renderEditableText(`items.${idx}.title`, item.title, 'h3', '', { fontSize: '1.12rem', fontWeight: 700 })}
                {renderEditableText(`items.${idx}.description`, item.description, 'p', '', { color: 'var(--th-muted)', fontSize: '0.94rem' })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. DOMAIN: DIRECTORY FINDER (Doctors, Dentists, Faculty, Advisors, Trainers, Agents) */}
      {section.type === 'directory-finder' && (
        <div className="th-container">
          <div className="th-section-header">
            {renderEditableText('eyebrow', c.eyebrow || 'Directory', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Find Specialists', 'h2', 'th-section-title')}
            {renderEditableText('subtitle', c.subtitle || '', 'p', 'th-section-subtitle')}
          </div>
          <div className="th-filter-bar">
            {['All', ...(c.categories || [])].map((cat: string) => (
              <button
                key={cat}
                type="button"
                className={`th-pill ${activeFilter === cat ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
            <input
              type="text"
              className="th-input"
              placeholder={c.searchPlaceholder || 'Search by name or specialty...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ maxWidth: 280, marginLeft: 'auto' }}
            />
          </div>
          <div className="th-grid-3">
            {(c.items || [])
              .filter(
                (item: any) =>
                  (activeFilter === 'All' || item.category === activeFilter) &&
                  (item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.role.toLowerCase().includes(searchQuery.toLowerCase()))
              )
              .map((item: any, idx: number) => (
                <div key={idx} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="th-tag">{item.category}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--th-muted)' }}>{item.meta}</span>
                  </div>
                  {renderEditableText(`items.${idx}.name`, item.name, 'h3', '', { fontSize: '1.15rem', fontWeight: 700 })}
                  {renderEditableText(`items.${idx}.role`, item.role, 'p', '', { color: 'var(--th-primary)', fontSize: '0.9rem', fontWeight: 600 })}
                  {renderEditableText(`items.${idx}.bio`, item.bio, 'p', '', { color: 'var(--th-muted)', fontSize: '0.88rem' })}
                  <button
                    type="button"
                    className="th-btn th-btn-secondary"
                    style={{ marginTop: 'auto', width: '100%' }}
                    onClick={() => setBookedMsg(`Selected ${item.name} — ready to schedule.`)}
                  >
                    {item.actionLabel || 'Select & Book'}
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 5. DOMAIN: BOOKING SCHEDULER */}
      {section.type === 'booking-scheduler' && (
        <div className="th-container">
          <div className="th-card" style={{ padding: 36 }}>
            <div className="th-grid-2" style={{ alignItems: 'center' }}>
              <div>
                {renderEditableText('eyebrow', c.eyebrow || 'Instant Booking', 'span', 'th-eyebrow')}
                {renderEditableText('title', c.title || 'Reserve Your Slot', 'h2', 'th-section-title')}
                {renderEditableText('subtitle', c.subtitle || '', 'p', 'th-section-subtitle')}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 20 }}>
                  {(c.slots || ['09:30 AM', '11:00 AM', '02:30 PM', '04:15 PM']).map((slot: string) => (
                    <span key={slot} className="th-tag" style={{ padding: '6px 12px' }}>
                      {slot}
                    </span>
                  ))}
                </div>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookedMsg(c.confirmationText || 'Reservation confirmed! Details sent to your inbox.');
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <input className="th-input" placeholder={c.namePlaceholder || 'Full Name'} required />
                <input className="th-input" type="email" placeholder="Email Address" required />
                <select className="th-select">
                  {(c.options || ['Standard Consultation', 'Priority Session']).map((opt: string) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
                <input className="th-input" type="date" />
                <button type="submit" className="th-btn th-btn-primary">
                  {c.submitLabel || 'Confirm Booking'}
                </button>
                {bookedMsg && (
                  <div style={{ fontSize: '0.86rem', color: 'var(--th-primary)', fontWeight: 600 }}>
                    ✓ {bookedMsg}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 6. DOMAIN: CATALOG GRID */}
      {section.type === 'catalog-grid' && (
        <div className="th-container">
          <div className="th-section-header">
            {renderEditableText('eyebrow', c.eyebrow || 'Catalog', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Featured Collection', 'h2', 'th-section-title')}
            {renderEditableText('subtitle', c.subtitle || '', 'p', 'th-section-subtitle')}
          </div>
          <div className="th-filter-bar">
            {['All', ...(c.categories || [])].map((cat: string) => (
              <button
                key={cat}
                type="button"
                className={`th-pill ${activeFilter === cat ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="th-grid-3">
            {(c.items || [])
              .filter((item: any) => activeFilter === 'All' || item.category === activeFilter)
              .map((item: any, idx: number) => (
                <div key={idx} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="th-tag">{item.category}</span>
                    <strong style={{ color: 'var(--th-primary)', fontSize: '1.05rem' }}>{item.price}</strong>
                  </div>
                  {renderEditableText(`items.${idx}.title`, item.title, 'h3', '', { fontSize: '1.1rem', fontWeight: 700 })}
                  {renderEditableText(`items.${idx}.description`, item.description, 'p', '', { color: 'var(--th-muted)', fontSize: '0.88rem' })}
                  <div style={{ fontSize: '0.8rem', color: 'var(--th-muted)', marginTop: 4 }}>{item.meta}</div>
                  <button type="button" className="th-btn th-btn-secondary" style={{ marginTop: 'auto' }}>
                    {item.actionLabel || 'View Details'}
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 7. DOMAIN: MENU / PRICING TIERS */}
      {section.type === 'menu-pricing' && (
        <div className="th-container">
          <div className="th-section-header th-center">
            {renderEditableText('eyebrow', c.eyebrow || 'Plans & Menu', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Transparent Options', 'h2', 'th-section-title')}
            {renderEditableText('subtitle', c.subtitle || '', 'p', 'th-section-subtitle')}
          </div>
          <div className="th-grid-3">
            {(c.items || []).map((tier: any, idx: number) => (
              <div
                key={idx}
                className="th-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  borderColor: tier.highlighted ? 'var(--th-primary)' : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {renderEditableText(`items.${idx}.name`, tier.name, 'h3', '', { fontSize: '1.15rem', fontWeight: 700 })}
                  {tier.badge && <span className="th-tag">{tier.badge}</span>}
                </div>
                <div style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--th-primary)', fontFamily: 'var(--th-font-heading)' }}>
                  {tier.price}
                </div>
                <p style={{ color: 'var(--th-muted)', fontSize: '0.9rem' }}>{tier.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(tier.features || []).map((f: string, fIdx: number) => (
                    <li key={fIdx} style={{ fontSize: '0.88rem', display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ color: 'var(--th-primary)', fontWeight: 700 }}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`th-btn ${tier.highlighted ? 'th-btn-primary' : 'th-btn-secondary'}`}
                  style={{ marginTop: 'auto', width: '100%' }}
                >
                  {tier.cta || 'Choose Plan'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. DOMAIN: INTERACTIVE CALCULATOR */}
      {section.type === 'calculator' && (
        <div className="th-container">
          <div className="th-card" style={{ padding: 36 }}>
            <div className="th-grid-2" style={{ alignItems: 'center' }}>
              <div>
                {renderEditableText('eyebrow', c.eyebrow || 'Estimator', 'span', 'th-eyebrow')}
                {renderEditableText('title', c.title || 'Interactive Calculator', 'h2', 'th-section-title')}
                {renderEditableText('subtitle', c.subtitle || '', 'p', 'th-section-subtitle')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600, marginBottom: 6 }}>
                    <span>{c.amountLabel || 'Amount / Quantity'}</span>
                    <span>{c.unitPrefix || '$'}{calcAmount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={c.minAmount || 1000}
                    max={c.maxAmount || 200000}
                    step={c.stepAmount || 1000}
                    value={calcAmount}
                    onChange={(e) => setCalcAmount(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--th-primary)' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 600, marginBottom: 6 }}>
                    <span>{c.termLabel || 'Duration / Months'}</span>
                    <span>{calcTerm}</span>
                  </div>
                  <input
                    type="range"
                    min={c.minTerm || 6}
                    max={c.maxTerm || 60}
                    step={6}
                    value={calcTerm}
                    onChange={(e) => setCalcTerm(Number(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--th-primary)' }}
                  />
                </div>
                <div className="th-stat-card" style={{ background: 'color-mix(in srgb, var(--th-primary) 8%, var(--th-surface))' }}>
                  <div className="th-stat-label">{c.resultLabel || 'Estimated Monthly Total'}</div>
                  <div className="th-stat-value">
                    {c.unitPrefix || '$'}
                    {Math.round((calcAmount * (1 + (Number(c.rate || 0.06)))) / calcTerm).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. DOMAIN: SCHEDULE / ITINERARY */}
      {section.type === 'schedule-itinerary' && (
        <div className="th-container">
          <div className="th-section-header">
            {renderEditableText('eyebrow', c.eyebrow || 'Schedule', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Program & Timeline', 'h2', 'th-section-title')}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {(c.items || []).map((step: any, idx: number) => (
              <div key={idx} className="th-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span className="th-tag">{step.time}</span>
                  <div>
                    {renderEditableText(`items.${idx}.title`, step.title, 'h3', '', { fontSize: '1.05rem', fontWeight: 700 })}
                    <p style={{ color: 'var(--th-muted)', fontSize: '0.88rem' }}>{step.description}</p>
                  </div>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--th-primary)' }}>{step.meta}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. DOMAIN: SHOWCASE GALLERY */}
      {section.type === 'showcase-gallery' && (
        <div className="th-container">
          <div className="th-section-header">
            {renderEditableText('eyebrow', c.eyebrow || 'Showcase', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Featured Work', 'h2', 'th-section-title')}
          </div>
          <div className="th-grid-3">
            {(c.items || []).map((item: any, idx: number) => (
              <div key={idx} className="th-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ height: 180, background: 'linear-gradient(135deg, color-mix(in srgb, var(--th-primary) 25%, var(--th-surface)), color-mix(in srgb, var(--th-accent) 25%, var(--th-surface)))' }}>
                  {item.image && (
                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                </div>
                <div style={{ padding: 20 }}>
                  <span className="th-tag" style={{ marginBottom: 8 }}>{item.category}</span>
                  {renderEditableText(`items.${idx}.title`, item.title, 'h3', '', { fontSize: '1.08rem', fontWeight: 700 })}
                  <p style={{ color: 'var(--th-muted)', fontSize: '0.88rem', marginTop: 6 }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 11. DOMAIN: SPEC MATRIX */}
      {section.type === 'spec-matrix' && (
        <div className="th-container">
          <div className="th-section-header">
            {renderEditableText('eyebrow', c.eyebrow || 'Specifications', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Technical & Service Matrix', 'h2', 'th-section-title')}
          </div>
          <div className="th-card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--th-border)' }}>
                  {(c.columns || ['Item', 'Specification', 'Turnaround', 'Status']).map((col: string) => (
                    <th key={col} style={{ padding: '12px 14px', fontWeight: 700 }}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(c.rows || []).map((row: string[], rIdx: number) => (
                  <tr key={rIdx} style={{ borderBottom: '1px solid var(--th-border)' }}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} style={{ padding: '12px 14px', color: cIdx === 0 ? 'var(--th-text)' : 'var(--th-muted)', fontWeight: cIdx === 0 ? 600 : 400 }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 12. TESTIMONIALS */}
      {section.type === 'testimonials' && (
        <div className="th-container">
          <div className="th-section-header th-center">
            {renderEditableText('eyebrow', c.eyebrow || 'Reviews', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Trusted by Clients', 'h2', 'th-section-title')}
          </div>
          <div className="th-grid-3">
            {(c.items || []).map((t: { name: string; role: string; quote: string; rating: number }, idx: number) => (
              <div key={idx} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ color: '#f59e0b', fontSize: '0.95rem' }}>{'★'.repeat(t.rating || 5)}</div>
                {renderEditableText(`items.${idx}.quote`, `“${t.quote}”`, 'p', '', { fontSize: '0.95rem' })}
                <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--th-muted)' }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 13. FAQ */}
      {section.type === 'faq' && (
        <div className="th-container">
          <div className="th-section-header th-center">
            {renderEditableText('eyebrow', c.eyebrow || 'FAQ', 'span', 'th-eyebrow')}
            {renderEditableText('title', c.title || 'Frequently Asked Questions', 'h2', 'th-section-title')}
          </div>
          <div className="th-faq-list">
            {(c.items || []).map((item: { question: string; answer: string }, idx: number) => (
              <div key={idx} className="th-faq-item">
                <button
                  type="button"
                  className="th-faq-trigger"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span>{item.question}</span>
                  <span>{openFaq === idx ? '−' : '+'}</span>
                </button>
                {openFaq === idx && <div className="th-faq-body">{item.answer}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 14. CTA */}
      {section.type === 'cta' && (
        <div className="th-container">
          <div
            className="th-card"
            style={{
              background: 'linear-gradient(135deg, var(--th-primary), var(--th-secondary))',
              color: '#ffffff',
              padding: '48px 36px',
              textAlign: 'center',
              border: 'none',
            }}
          >
            {renderEditableText('title', c.title || 'Get Started Today', 'h2', 'th-section-title', { color: '#ffffff' })}
            {renderEditableText('subtitle', c.subtitle || '', 'p', '', { color: 'rgba(255,255,255,0.84)', maxWidth: 560, margin: '0 auto 24px' })}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <a href="#top" onClick={(e) => e.preventDefault()} className="th-btn" style={{ background: '#ffffff', color: 'var(--th-secondary)' }}>
                {c.primaryCta || 'Start Now'}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 15. FOOTER */}
      {section.type === 'footer' && (
        <footer className="th-footer" style={{ margin: 'calc(var(--th-section-py) * -1) 0' }}>
          <div className="th-container">
            <div className="th-footer-grid">
              <div>
                <h4 style={{ fontSize: '1.15rem' }}>{c.brandName || doc.brandName}</h4>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: 12 }}>{c.description}</p>
                <div style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>
                  <div>{c.address}</div>
                  <div>{c.phone} · {c.email}</div>
                </div>
              </div>
              {(c.columns || []).map((col: { title: string; links: string[] }, idx: number) => (
                <div key={idx}>
                  <h4>{col.title}</h4>
                  <ul className="th-footer-links">
                    {col.links.map((lnk) => (
                      <li key={lnk}>
                        <a href="#top" onClick={(e) => e.preventDefault()}>{lnk}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="th-footer-bottom">
              <span>© {new Date().getFullYear()} {c.brandName || doc.brandName}. All rights reserved.</span>
              <span>Built with TemplateHub</span>
            </div>
          </div>
        </footer>
      )}
    </section>
  );
};
