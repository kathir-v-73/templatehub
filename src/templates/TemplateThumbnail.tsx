import React from 'react';
import { TemplateDocument } from '../types/template';
import { TemplateRenderer } from './TemplateRenderer';

interface TemplateThumbnailProps {
  doc: TemplateDocument;
  height?: number;
}

/**
 * Live scaled preview of a real TemplateDocument (renders first 3 sections
 * at 1200px desktop width scaled down via CSS transform for crisp thumbnails).
 */
export const TemplateThumbnail: React.FC<TemplateThumbnailProps> = ({ doc, height = 210 }) => {
  const previewDoc: TemplateDocument = {
    ...doc,
    sections: doc.sections.slice(0, 3),
  };

  return (
    <div
      className="relative w-full overflow-hidden rounded-t-xl border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 select-none pointer-events-none"
      style={{ height }}
    >
      <div
        className="origin-top-left"
        style={{
          width: 1200,
          transform: 'scale(0.29)',
          transformOrigin: 'top left',
        }}
      >
        <TemplateRenderer doc={previewDoc} editable={false} />
      </div>
    </div>
  );
};
