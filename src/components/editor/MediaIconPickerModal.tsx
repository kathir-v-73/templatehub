import React, { useState } from 'react';
import { X } from 'lucide-react';
import { STOCK_MEDIA_PRESETS, TEMPLATE_ICONS, renderIconSvg } from '../../data/presets';

interface MediaIconPickerModalProps {
  kind: 'image' | 'icon';
  currentValue: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}

export const MediaIconPickerModal: React.FC<MediaIconPickerModalProps> = ({
  kind,
  currentValue,
  onSelect,
  onClose,
}) => {
  const [urlInput, setUrlInput] = useState(kind === 'image' ? currentValue : '');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelect(reader.result);
        onClose();
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
            {kind === 'image' ? 'Replace Image' : 'Choose Vector Icon'}
          </h3>
          <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-5">
          {kind === 'image' ? (
            <>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Paste any image URL..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (urlInput.trim()) {
                      onSelect(urlInput.trim());
                      onClose();
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold"
                >
                  Apply URL
                </button>
                <label className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer text-center hover:bg-slate-100 dark:hover:bg-slate-800">
                  Upload File
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500 uppercase mb-2.5">Curated Stock Presets</div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {STOCK_MEDIA_PRESETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => {
                        onSelect(preset.url);
                        onClose();
                      }}
                      className="group text-left rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-brand-500"
                    >
                      <img src={preset.url} alt={preset.label} className="w-full h-24 object-cover" />
                      <div className="p-2 text-[11px] font-medium text-slate-700 dark:text-slate-300 truncate">
                        {preset.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {Object.keys(TEMPLATE_ICONS).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    onSelect(key);
                    onClose();
                  }}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 text-xs transition-colors ${
                    currentValue === key
                      ? 'border-brand-500 bg-brand-500/10 text-brand-500'
                      : 'border-slate-200 dark:border-slate-800 hover:border-brand-500 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <span dangerouslySetInnerHTML={{ __html: renderIconSvg(key, 22) }} />
                  <span className="text-[10px] truncate w-full text-center">{key}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
