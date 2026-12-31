import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { TemplateDocument, TemplateSection } from '../types/template';
import { SelectedElement, ViewportMode } from '../types/editor';
import { ensureGoogleFontsLoaded } from '../engine/fontLoader';
import { STUDIO_ANIMATIONS } from '../data/studioPresets';
import { NavigationShell } from './NavigationShell';
import { SectionRenderer } from './sections/SectionRenderer';
import type { DentalTemplateId } from './dentalSuite/dentalImages';
import type { PharmacyTemplateId } from './pharmacySuite/pharmacyData';
import type { LabTemplateId } from './labSuite/labData';
import type { TelemedTemplateId } from './telemedSuite/telemedData';
import type { SchoolTemplateId } from './schoolSuite/schoolData';

const ApexMedicalCenterTemplate = lazy(() => import('./apexMedical/ApexMedicalCenterTemplate').then((m) => ({ default: m.ApexMedicalCenterTemplate })));
const SuryaMedDashboardTemplate = lazy(() => import('./suryaMed/SuryaMedDashboardTemplate').then((m) => ({ default: m.SuryaMedDashboardTemplate })));
const HospitalSuiteTemplate = lazy(() => import('./hospitalSuite/HospitalSuiteTemplate').then((m) => ({ default: m.HospitalSuiteTemplate })));
const DentalSuiteTemplate = lazy(() => import('./dentalSuite/DentalSuiteTemplate').then((m) => ({ default: m.DentalSuiteTemplate })));
const PharmacySuiteTemplate = lazy(() => import('./pharmacySuite/PharmacySuiteTemplate').then((m) => ({ default: m.PharmacySuiteTemplate })));
const LabSuiteTemplate = lazy(() => import('./labSuite/LabSuiteTemplate').then((m) => ({ default: m.LabSuiteTemplate })));
const TelemedSuiteTemplate = lazy(() => import('./telemedSuite/TelemedSuiteTemplate').then((m) => ({ default: m.TelemedSuiteTemplate })));
const SchoolSuiteTemplate = lazy(() => import('./schoolSuite/SchoolSuiteTemplate').then((m) => ({ default: m.SchoolSuiteTemplate })));
const Edu20Entry = lazy(() => import('./eduSuite/Edu20Entry').then((m) => ({ default: m.Edu20Entry })));
const Fin25Entry = lazy(() => import('./finSuite/Fin25Entry').then((m) => ({ default: m.Fin25Entry })));
const Ecom25Entry = lazy(() => import('./ecomSuite/Ecom25Entry').then((m) => ({ default: m.Ecom25Entry })));
const Re5Entry = lazy(() => import('./realEstateSuite/Re5Entry').then((m) => ({ default: m.Re5Entry })));
const Bld5Entry = lazy(() => import('./builderSuite/Bld5Entry').then((m) => ({ default: m.Bld5Entry })));
const Rnt5Entry = lazy(() => import('./rentalSuite/Rnt5Entry').then((m) => ({ default: m.Rnt5Entry })));
const Int5Entry = lazy(() => import('./interiorSuite/Int5Entry').then((m) => ({ default: m.Int5Entry })));
const Comm5Entry = lazy(() => import('./commercialSuite/Comm5Entry').then((m) => ({ default: m.Comm5Entry })));
const Cafe5Entry = lazy(() => import('./cafeSuite/Cafe5Entry').then((m) => ({ default: m.Cafe5Entry })));
const Bakery5Entry = lazy(() => import('./bakerySuite/Bakery5Entry').then((m) => ({ default: m.Bakery5Entry })));
const FdEntry = lazy(() => import('./foodDeliverySuite/FdEntry').then((m) => ({ default: m.FdEntry })));
const Catering5Entry = lazy(() => import('./cateringSuite/Catering5Entry').then((m) => ({ default: m.Catering5Entry })));
const FineDiningSuiteTemplate = lazy(() => import('./fineDiningSuite/FineDiningSuiteTemplate').then((m) => ({ default: m.FineDiningSuiteTemplate })));
const TravelSuiteTemplate = lazy(() => import('./travelSuite/TravelSuiteTemplate').then((m) => ({ default: m.TravelSuiteTemplate })));
const TechSuiteTemplate = lazy(() => import('./techSuite/TechSuiteTemplate').then((m) => ({ default: m.TechSuiteTemplate })));
const FitnessSuiteTemplate = lazy(() => import('./fitnessSuite/FitnessSuiteTemplate').then((m) => ({ default: m.FitnessSuiteTemplate })));
const ManufacturingTemplate = lazy(() => import('./manufacturing/ManufacturingTemplate').then((m) => ({ default: m.ManufacturingTemplate })));
const UniversalSiteTemplate = lazy(() => import('./studio/UniversalSiteTemplate').then((m) => ({ default: m.UniversalSiteTemplate })));

import './styles/base.css';
import './styles/animations.css';
import './styles/morphisms.css';
import './styles/navigation.css';
import './styles/layouts/corporate.css';
import './styles/layouts/dashboard.css';
import './styles/layouts/editorial.css';
import './styles/layouts/visual.css';
import './styles/layouts/appStyle.css';
import './styles/suiteThemeBridge.css';

interface TemplateRendererProps {
  doc: TemplateDocument;
  viewport?: ViewportMode;
  editable?: boolean;
  selected?: SelectedElement | null;
  onSelect?: (sel: SelectedElement) => void;
  onUpdateText?: (sectionId: string, path: string, value: string) => void;
  onTriggerMediaPicker?: (sectionId: string, path: string, kind: 'image' | 'icon') => void;
}

function shadowVar(shadow: TemplateDocument['theme']['shadow']): string {
  switch (shadow) {
    case 'none':
      return 'none';
    case 'sm':
      return '0 2px 8px rgba(15, 23, 42, 0.06)';
    case 'md':
      return '0 10px 30px -10px rgba(15, 23, 42, 0.12)';
    case 'lg':
      return '0 24px 48px -12px rgba(15, 23, 42, 0.2)';
    case 'glow':
      return '0 14px 34px -8px color-mix(in srgb, var(--th-primary) 35%, transparent)';
  }
}

function getPageSections(sections: TemplateSection[], activePage: string): TemplateSection[] {
  if (activePage === 'all') return sections;
  const footer = sections.filter((s) => s.type === 'footer');
  const cta = sections.filter((s) => s.type === 'cta');

  switch (activePage) {
    case 'features': {
      const matched = sections.filter((s) => s.type === 'features' || s.type === 'stats');
      return [...matched, ...cta, ...footer];
    }
    case 'interactive': {
      const domainTypes = new Set([
        'directory-finder',
        'booking-scheduler',
        'catalog-grid',
        'menu-pricing',
        'calculator',
        'schedule-itinerary',
        'showcase-gallery',
        'spec-matrix',
      ]);
      const matched = sections.filter((s) => domainTypes.has(s.type));
      return [...matched, ...cta, ...footer];
    }
    case 'reviews': {
      const matched = sections.filter((s) => s.type === 'testimonials' || s.type === 'stats');
      return [...matched, ...cta, ...footer];
    }
    case 'faq': {
      const matched = sections.filter((s) => s.type === 'faq');
      return [...matched, ...cta, ...footer];
    }
    case 'home':
    default: {
      // Home shows Hero, Stats, Highlights (Features), 1st Interactive preview, CTA, Footer
      const hero = sections.filter((s) => s.type === 'hero');
      const stats = sections.filter((s) => s.type === 'stats');
      const features = sections.filter((s) => s.type === 'features').slice(0, 1);
      return [...hero, ...stats, ...features, ...cta, ...footer];
    }
  }
}

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({
  doc,
  viewport = 'desktop',
  editable = false,
  selected,
  onSelect,
  onUpdateText,
  onTriggerMediaPicker,
}) => {
  const [activePage, setActivePage] = useState<string>(editable ? 'all' : 'home');

  useEffect(() => {
    setActivePage(editable ? 'all' : 'home');
  }, [doc.id, editable]);

  useEffect(() => {
    ensureGoogleFontsLoaded([doc.theme.fontHeading, doc.theme.fontBody]);
  }, [doc.theme.fontHeading, doc.theme.fontBody]);

  const cssVars = useMemo(
    () =>
      ({
        '--th-primary': doc.theme.primary,
        '--th-secondary': doc.theme.secondary,
        '--th-accent': doc.theme.accent,
        '--th-bg': doc.theme.background,
        '--th-surface': doc.theme.surface,
        '--th-text': doc.theme.text,
        '--th-muted': doc.theme.muted,
        '--th-border': doc.theme.border,
        '--th-font-heading': doc.theme.fontHeading,
        '--th-font-body': doc.theme.fontBody,
        '--th-font-size': `${doc.theme.baseFontSize}px`,
        '--th-radius': `${doc.theme.radius}px`,
        '--th-blur': `${doc.theme.glassBlur ?? 0}px`,
        '--th-shadow': shadowVar(doc.theme.shadow),
        '--th-section-py': `${doc.theme.sectionPaddingY}px`,
        '--th-container-w': `${doc.theme.containerWidth}px`,
      }) as React.CSSProperties,
    [doc.theme]
  );

  // Scope user custom CSS safely under the unique template instance id
  const scopeId = `th-scope-${doc.id}`;

  const visibleSections = getPageSections(doc.sections, activePage);
  const activeNavMeta = doc.navItems.find((n) => n.id === activePage);

  // Build scoped CSS for any selected animation from the 100-Animation library
  const studioAnimCss = useMemo(() => {
    if (!doc.theme.studioAnimId) return '';
    const anim = STUDIO_ANIMATIONS.find((a) => a.id === doc.theme.studioAnimId);
    if (!anim) return '';
    const dur = doc.theme.studioAnimDuration ?? 0.9;
    const target = doc.theme.studioAnimTarget || 'cards';
    const selMap: Record<string, string> = {
      cards: `#${scopeId} .th-card, #${scopeId} .th-stat-card, #${scopeId} .th-bs-card, #${scopeId} .th-u-card, #${scopeId} .bk-card, #${scopeId} .cf-card`,
      all: `#${scopeId} .th-card, #${scopeId} .th-stat-card, #${scopeId} .th-bs-card, #${scopeId} .th-u-card, #${scopeId} .th-btn, #${scopeId} .th-bs-btn, #${scopeId} .th-hero-media, #${scopeId} .th-bs-hero-media`,
      buttons: `#${scopeId} .th-btn, #${scopeId} .th-bs-btn, #${scopeId} .th-u-btn-primary, #${scopeId} .bk-btn`,
      hero: `#${scopeId} .th-hero-section, #${scopeId} .th-bs-hero, #${scopeId} .th-u-hero`,
    };
    const sel = selMap[target] || selMap.cards;
    if (anim.mode === 'hover') {
      return `${sel} { transition: all ${dur}s cubic-bezier(0.22, 1, 0.36, 1) !important; }\n${sel}:hover { ${anim.kf} }`;
    }
    const kfName = `th_studio_${anim.id.replace(/[^a-z0-9]/gi, '_')}`;
    return `@keyframes ${kfName} { ${anim.kf} }\n${sel} { animation: ${kfName} ${dur}s cubic-bezier(0.22, 1, 0.36, 1) ${anim.iter || '1'} both; }`;
  }, [doc.theme.studioAnimId, doc.theme.studioAnimTarget, doc.theme.studioAnimDuration, scopeId]);

  return (
    <div
      id={scopeId}
      className="th-tpl"
      data-layout={doc.layoutId}
      data-viewport={viewport}
      data-customized={doc.themeCustomized ? 'true' : 'false'}
      data-archetype={doc.theme.archetype || 'standard'}
      data-pattern={doc.theme.surfacePattern || 'pat-none'}
      data-anim-speed={doc.theme.animationSpeed}
      data-hover={doc.theme.hoverEffect}
      style={cssVars}
    >
      {studioAnimCss && <style>{studioAnimCss}</style>}
      {doc.customCss && (
        <style>{`#${scopeId} { ${doc.customCss} }`}</style>
      )}
      <Suspense fallback={<div style={{ padding: '48px 24px', textAlign: 'center', fontFamily: 'sans-serif', opacity: 0.75 }}>Loading template workspace...</div>}>
      {doc.id === 'hospital-corporate' ? (
        <ApexMedicalCenterTemplate doc={doc} />
      ) : doc.id === 'hospital-dashboard' ? (
        <SuryaMedDashboardTemplate doc={doc} />
      ) : doc.id === 'hospital-editorial' || doc.id === 'hospital-visual' || doc.id === 'hospital-app-style' ? (
        <HospitalSuiteTemplate doc={doc} suiteId={doc.id} />
      ) : doc.domainId === 'dental-clinic' ? (
        <DentalSuiteTemplate doc={doc} chainId={doc.id as DentalTemplateId} />
      ) : doc.domainId === 'pharmacy' ? (
        <PharmacySuiteTemplate doc={doc} chainId={doc.id as PharmacyTemplateId} />
      ) : doc.domainId === 'diagnostic-lab' ? (
        <LabSuiteTemplate doc={doc} chainId={doc.id as LabTemplateId} />
      ) : doc.domainId === 'telemedicine' ? (
        <TelemedSuiteTemplate doc={doc} chainId={doc.id as TelemedTemplateId} />
      ) : doc.domainId === 'school' ? (
        <SchoolSuiteTemplate doc={doc} schoolId={doc.id as SchoolTemplateId} />
      ) : doc.domainId === 'college' || doc.domainId === 'online-courses' || doc.domainId === 'coaching-center' || doc.domainId === 'preschool' ? (
        <Edu20Entry doc={doc} />
      ) : doc.domainId === 'bank' || doc.domainId === 'insurance' || doc.domainId === 'investment' || doc.domainId === 'accounting' || doc.domainId === 'loan-services' ? (
        <Fin25Entry doc={doc} />
      ) : doc.domainId === 'fashion' || doc.domainId === 'electronics' || doc.domainId === 'grocery' || doc.domainId === 'furniture' || doc.domainId === 'beauty' ? (
        <Ecom25Entry doc={doc} />
      ) : doc.domainId === 'property-listings' ? (
        <Re5Entry doc={doc} />
      ) : doc.domainId === 'builder' ? (
        <Bld5Entry doc={doc} />
      ) : doc.domainId === 'rentals' ? (
        <Rnt5Entry doc={doc} />
      ) : doc.domainId === 'interior-design' ? (
        <Int5Entry doc={doc} />
      ) : doc.domainId === 'commercial-space' ? (
        <Comm5Entry doc={doc} />
      ) : doc.domainId === 'cafe' ? (
        <Cafe5Entry doc={doc} />
      ) : doc.domainId === 'bakery' ? (
        <Bakery5Entry doc={doc} />
      ) : doc.domainId === 'food-delivery' ? (
        <FdEntry doc={doc} />
      ) : doc.domainId === 'catering' ? (
        <Catering5Entry doc={doc} />
      ) : doc.domainId === 'fine-dining' ? (
        <FineDiningSuiteTemplate doc={doc} />
      ) : doc.categoryId === 'travel' ? (
        <TravelSuiteTemplate doc={doc} />
      ) : doc.categoryId === 'technology' ? (
        <TechSuiteTemplate doc={doc} />
      ) : doc.categoryId === 'fitness' ? (
        <FitnessSuiteTemplate doc={doc} />
      ) : doc.categoryId === 'manufacturing' ? (
        <ManufacturingTemplate doc={doc} />
      ) : !editable ? (
        <UniversalSiteTemplate doc={doc} />
      ) : (
        <NavigationShell
          navMode={doc.navMode}
          brandName={doc.brandName}
          logoIcon={doc.logoIcon}
          navItems={doc.navItems}
          ctaLabel={doc.ctaLabel}
          activeNavId={activePage}
          onNavigate={(id) => setActivePage(id)}
        >
          {activePage !== 'home' && activePage !== 'all' && (
            <div
              style={{
                borderBottom: '1px solid var(--th-border)',
                background: 'var(--th-surface)',
                padding: '12px 24px',
                fontSize: '0.84rem',
                color: 'var(--th-muted)',
              }}
            >
              <div className="th-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, padding: 0 }}>
                <div>
                  <button
                    type="button"
                    onClick={() => setActivePage('home')}
                    style={{ background: 'none', border: 'none', color: 'var(--th-primary)', fontWeight: 600, cursor: 'pointer', padding: 0, fontFamily: 'inherit' }}
                  >
                    {doc.brandName}
                  </button>
                  <span style={{ margin: '0 8px' }}>/</span>
                  <strong style={{ color: 'var(--th-text)' }}>{activeNavMeta?.label || activePage}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePage('home')}
                  className="th-btn th-btn-secondary"
                  style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                >
                  ← Back to Home
                </button>
              </div>
            </div>
          )}

          {visibleSections.map((section) => (
            <SectionRenderer
              key={section.id}
              section={section}
              doc={doc}
              editable={editable}
              selected={selected}
              onSelect={onSelect}
              onUpdateText={onUpdateText}
              onTriggerMediaPicker={onTriggerMediaPicker}
            />
          ))}
        </NavigationShell>
      )}
      </Suspense>
    </div>
  );
};
