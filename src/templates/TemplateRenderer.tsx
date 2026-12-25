import React, { useEffect, useMemo } from 'react';
import { TemplateDocument } from '../types/template';
import { SelectedElement } from '../types/editor';
import { ensureGoogleFontsLoaded } from '../engine/fontLoader';
import { NavigationShell } from './NavigationShell';
import { SectionRenderer } from './sections/SectionRenderer';

import './styles/base.css';
import './styles/animations.css';
import './styles/navigation.css';
import './styles/layouts/corporate.css';
import './styles/layouts/dashboard.css';
import './styles/layouts/editorial.css';
import './styles/layouts/visual.css';
import './styles/layouts/appStyle.css';

interface TemplateRendererProps {
  doc: TemplateDocument;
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

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({
  doc,
  editable = false,
  selected,
  onSelect,
  onUpdateText,
  onTriggerMediaPicker,
}) => {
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
        '--th-shadow': shadowVar(doc.theme.shadow),
        '--th-section-py': `${doc.theme.sectionPaddingY}px`,
        '--th-container-w': `${doc.theme.containerWidth}px`,
      }) as React.CSSProperties,
    [doc.theme]
  );

  // Scope user custom CSS safely under the unique template instance id
  const scopeId = `th-scope-${doc.id}`;

  return (
    <div
      id={scopeId}
      className="th-tpl"
      data-layout={doc.layoutId}
      data-anim-speed={doc.theme.animationSpeed}
      data-hover={doc.theme.hoverEffect}
      style={cssVars}
    >
      {doc.customCss && (
        <style>{`#${scopeId} { ${doc.customCss} }`}</style>
      )}
      <NavigationShell
        navMode={doc.navMode}
        brandName={doc.brandName}
        logoIcon={doc.logoIcon}
        navItems={doc.navItems}
        ctaLabel={doc.ctaLabel}
      >
        {doc.sections.map((section) => (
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
    </div>
  );
};
