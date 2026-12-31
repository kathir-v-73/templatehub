import React, { useState } from 'react';
import { Check, Copy, FileText, FolderOpen, Layers, Sparkles, X } from 'lucide-react';
import { getBrdEntry } from '../data/brdCatalog';

interface BrdViewerModalProps {
  templateId: string;
  onClose: () => void;
}

export const BrdViewerModal: React.FC<BrdViewerModalProps> = ({ templateId, onClose }) => {
  const brd = getBrdEntry(templateId);
  const [copied, setCopied] = useState(false);

  if (!brd) return null;

  const markdown = `# Business Requirements Document (BRD) — ${brd.brandName}
- **Template ID:** ${brd.id}
- **Standalone Project Path:** ${brd.projectPath}
- **Industry Category:** ${brd.categoryName} (${brd.categoryId})
- **Subdomain:** ${brd.domainName} (${brd.domainId})
- **Layout Edition:** ${brd.layoutName} (${brd.layoutId})
- **Default Navigation:** ${brd.defaultNav}
- **Interactive Core:** ${brd.interactiveModule}
- **Hero Headline:** ${brd.headline}
- **Primary CTA:** ${brd.ctaLabel}

## Unique Image Assets (${brd.uniqueImages.length})
${brd.uniqueImages.map((img, i) => `${i + 1}. ${img}`).join('\n')}
`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="p-2 rounded-xl bg-[#FF5F2E]/15 text-[#FF5F2E]">
              <FileText className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white truncate">
                BRD · {brd.brandName}
              </h3>
              <div className="text-xs text-slate-500 font-mono truncate">
                {brd.brdPath}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#FF5F2E]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied BRD' : 'Copy Markdown'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
              <div className="text-[11px] uppercase font-mono text-slate-500">Category &amp; Domain</div>
              <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                {brd.categoryName} → {brd.domainName}
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
              <div className="text-[11px] uppercase font-mono text-slate-500">Layout &amp; Default Nav</div>
              <div className="font-bold text-slate-900 dark:text-white mt-0.5">
                {brd.layoutName} · {brd.defaultNav}
              </div>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
              <div className="text-[11px] uppercase font-mono text-slate-500">Standalone Project</div>
              <div className="font-mono text-xs font-bold text-[#FF5F2E] mt-1 flex items-center gap-1 truncate">
                <FolderOpen className="w-3.5 h-3.5 shrink-0" /> {brd.projectPath}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Sparkles className="w-4 h-4 text-[#FF5F2E]" /> Executive Summary &amp; Interactive Core
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{brd.tagline}</p>
            <div className="text-xs text-slate-500">
              <strong className="text-slate-700 dark:text-slate-200">Interactive Core:</strong> {brd.interactiveModule}
            </div>
            <div className="text-xs text-slate-500">
              <strong className="text-slate-700 dark:text-slate-200">Hero Headline:</strong> &ldquo;{brd.headline}&rdquo; ·{' '}
              <strong className="text-slate-700 dark:text-slate-200">CTA:</strong> {brd.ctaLabel}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                <Layers className="w-4 h-4 text-brand-500" /> Functional Requirements Matrix
              </div>
              <span className="text-[11px] font-mono text-slate-500">FR-01 to FR-05 Verified</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {[
                ['FR-01 Navigation Shell', 'All 9 navigation modes switchable live without reload.'],
                ['FR-02 Domain Engine', brd.interactiveModule],
                ['FR-03 Responsive Viewports', 'Desktop (1440px), Tablet (768px), and Mobile (390px) parity.'],
                ['FR-04 Live Studio Tokens', 'Real-time palette, typography, 12 morphisms, 100 animations & Custom CSS.'],
              ].map(([k, v]) => (
                <div key={k} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white">{k}</div>
                  <div className="text-slate-500 mt-1">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-bold text-slate-900 dark:text-white">
              Exclusive Image Asset Manifest ({brd.uniqueImages.length} Unique Assets)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {brd.uniqueImages.map((img) => (
                <div key={img} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-950">
                  <img src={img} alt={img} className="w-full h-24 object-cover" />
                  <div className="px-2.5 py-1.5 text-[10px] font-mono text-slate-300 truncate bg-slate-900">
                    {img}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
