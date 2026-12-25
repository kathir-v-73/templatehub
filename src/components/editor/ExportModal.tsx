import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { TemplateDocument } from '../../types/template';
import { downloadTemplateZip, generateExportBundle } from '../../engine/exportEngine';

interface ExportModalProps {
  doc: TemplateDocument;
  onClose: () => void;
}

type TabKey = 'html' | 'css' | 'animations' | 'js';

export const ExportModal: React.FC<ExportModalProps> = ({ doc, onClose }) => {
  const [tab, setTab] = useState<TabKey>('html');
  const [copied, setCopied] = useState(false);

  const bundle = useMemo(() => generateExportBundle(doc), [doc]);

  const activeCode =
    tab === 'html'
      ? bundle.html
      : tab === 'css'
      ? bundle.stylesCss
      : tab === 'animations'
      ? bundle.animationsCss
      : bundle.scriptJs;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Export Standalone Template
            </h3>
            <p className="text-xs text-slate-500">
              Includes all your visual edits, {doc.navMode} navigation, scoped CSS variables, and custom CSS.
            </p>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/50">
          <div className="flex gap-1.5">
            {(
              [
                { id: 'html', label: 'index.html' },
                { id: 'css', label: 'styles.css' },
                { id: 'animations', label: 'animations.css' },
                { id: 'js', label: 'script.js' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  tab === t.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-brand-500"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : `Copy ${tab.toUpperCase()}`}</span>
            </button>

            <button
              type="button"
              onClick={() => downloadTemplateZip(doc)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download ZIP</span>
            </button>
          </div>
        </div>

        <pre className="flex-1 overflow-auto p-5 bg-slate-950 text-emerald-300 font-mono text-xs leading-relaxed">
          <code>{activeCode}</code>
        </pre>
      </div>
    </div>
  );
};
