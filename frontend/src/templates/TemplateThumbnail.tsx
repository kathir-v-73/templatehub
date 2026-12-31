import React, { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import { TemplateDocument } from '../types/template';
import { TemplateRenderer } from './TemplateRenderer';

interface TemplateThumbnailProps {
  doc: TemplateDocument;
  height?: number;
}

/**
 * Live responsive scaled preview of a real TemplateDocument (renders at 1280px
 * desktop width scaled via ResizeObserver to fit 100% of the container width).
 */
export const TemplateThumbnail: React.FC<TemplateThumbnailProps> = ({ doc, height = 240 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1280);
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const previewDoc: TemplateDocument = {
    ...doc,
    sections: doc.sections.slice(0, 4),
  };

  const slug = doc.brandName.toLowerCase().replace(/[^a-z0-9]+/g, '') || doc.domainId;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-t-xl border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 select-none pointer-events-none group"
      style={{ height }}
    >
      {/* Mini Website Browser Chrome */}
      <div className="h-6 px-3 bg-slate-900/95 border-b border-white/10 flex items-center justify-between text-[10px] text-slate-300 relative z-10">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[10px] text-slate-400 truncate max-w-[180px] flex items-center gap-1">
          <Globe className="w-2.5 h-2.5 text-emerald-400" /> https://{slug}.com
        </span>
        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">{doc.layoutId}</span>
      </div>

      <div
        className="origin-top-left"
        style={{
          width: 1280,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <TemplateRenderer doc={previewDoc} editable={false} />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/25 to-transparent" />
    </div>
  );
};
