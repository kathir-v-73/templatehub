import React from 'react';
import { Code2, X } from 'lucide-react';

interface CustomCssPanelProps {
  css: string;
  onChange: (next: string) => void;
  onClose: () => void;
}

const CSS_SNIPPETS = [
  { label: 'Hero Gradient', code: '.th-hero-section { background: linear-gradient(135deg, #0f172a, #1e1b4b); color: #fff; }' },
  { label: 'Glass Cards', code: '.th-card { backdrop-filter: blur(10px); border-width: 1.5px; }' },
  { label: 'Pill Buttons', code: '.th-btn { border-radius: 999px; letter-spacing: 0.02em; }' },
];

export const CustomCssPanel: React.FC<CustomCssPanelProps> = ({ css, onChange, onClose }) => {
  return (
    <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-4 flex flex-col gap-3 h-56 shrink-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-brand-400">
          <Code2 className="w-4 h-4" />
          <span>Custom Scoped CSS (Live Preview)</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {CSS_SNIPPETS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => onChange(css ? `${css}\n${s.code}` : s.code)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300"
            >
              + {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <textarea
        value={css}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        placeholder="/* Write scoped CSS targeting .th-card, .th-btn, .th-hero-title, or --th-primary */"
        className="flex-1 w-full rounded-xl bg-slate-900 border border-slate-800 p-3 font-mono text-xs text-emerald-300 focus:outline-none focus:border-brand-500 resize-none"
      />
    </div>
  );
};
