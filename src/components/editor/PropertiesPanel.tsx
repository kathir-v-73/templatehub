import React from 'react';
import { Sliders } from 'lucide-react';
import {
  AnimationSpeed,
  AnimationType,
  HoverEffect,
  ShadowLevel,
  TemplateDocument,
  TemplateThemeTokens,
} from '../../types/template';
import { SelectedElement } from '../../types/editor';
import { COLOR_PALETTES, FONT_PAIRS } from '../../data/presets';

interface PropertiesPanelProps {
  doc: TemplateDocument;
  selected: SelectedElement | null;
  onUpdateTheme: (patch: Partial<TemplateThemeTokens>) => void;
  onUpdateSectionStyle: (
    sectionId: string,
    patch: { background?: string; textColor?: string; paddingY?: number; textAlign?: 'left' | 'center' | 'right' },
    animation?: AnimationType
  ) => void;
  onUpdateElementOverride: (
    elementId: string,
    patch: { color?: string; fontSize?: number; textAlign?: 'left' | 'center' | 'right' }
  ) => void;
  onUpdateBrand: (brandName: string, ctaLabel: string) => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  doc,
  selected,
  onUpdateTheme,
  onUpdateSectionStyle,
  onUpdateElementOverride,
  onUpdateBrand,
}) => {
  const activeSection = selected ? doc.sections.find((s) => s.id === selected.sectionId) : null;
  const elOverride = selected?.elementId ? doc.elementOverrides[selected.elementId] : undefined;

  return (
    <aside className="w-72 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col shrink-0 overflow-y-auto">
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
        <Sliders className="w-3.5 h-3.5" />
        <span>Properties</span>
      </div>

      <div className="p-4 space-y-6 text-xs">
        {/* Selected Element / Section Inspector */}
        {selected && activeSection && (
          <div className="p-3 rounded-xl bg-brand-500/5 border border-brand-500/25 space-y-3">
            <div className="font-bold text-brand-600 dark:text-brand-400 truncate">
              Selected: {selected.label}
            </div>

            {selected.elementId && selected.elementType === 'text' && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-300">Text Color</span>
                  <input
                    type="color"
                    value={elOverride?.color || doc.theme.text}
                    onChange={(e) =>
                      onUpdateElementOverride(selected.elementId!, { color: e.target.value })
                    }
                    className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-slate-600 dark:text-slate-300">
                    <span>Font Size</span>
                    <span>{elOverride?.fontSize || doc.theme.baseFontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={72}
                    value={elOverride?.fontSize || doc.theme.baseFontSize}
                    onChange={(e) =>
                      onUpdateElementOverride(selected.elementId!, { fontSize: Number(e.target.value) })
                    }
                    className="w-full accent-brand-500"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2 pt-1 border-t border-brand-500/15">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-300">Section BG</span>
                <input
                  type="color"
                  value={activeSection.style?.background || doc.theme.background}
                  onChange={(e) =>
                    onUpdateSectionStyle(activeSection.id, { background: e.target.value })
                  }
                  className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                />
              </div>
              <div>
                <span className="block mb-1 text-slate-600 dark:text-slate-300">Alignment</span>
                <div className="grid grid-cols-3 gap-1">
                  {(['left', 'center', 'right'] as const).map((align) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => onUpdateSectionStyle(activeSection.id, { textAlign: align })}
                      className={`py-1 rounded border capitalize ${
                        activeSection.style?.textAlign === align
                          ? 'bg-brand-600 text-white border-brand-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {align}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Brand Identity */}
        <div className="space-y-2.5">
          <div className="font-bold text-slate-900 dark:text-white">Brand &amp; CTA</div>
          <input
            type="text"
            value={doc.brandName}
            onChange={(e) => onUpdateBrand(e.target.value, doc.ctaLabel)}
            placeholder="Brand Name"
            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={doc.ctaLabel}
            onChange={(e) => onUpdateBrand(doc.brandName, e.target.value)}
            placeholder="Primary Nav CTA"
            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>

        {/* Color Presets & Pickers */}
        <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-900 dark:text-white">Color Palette</div>
          <div className="flex flex-wrap gap-1.5">
            {COLOR_PALETTES.map((pal) => (
              <button
                key={pal.id}
                type="button"
                title={pal.name}
                onClick={() =>
                  onUpdateTheme({
                    primary: pal.primary,
                    secondary: pal.secondary,
                    accent: pal.accent,
                    background: pal.background,
                    surface: pal.surface,
                    text: pal.text,
                    muted: pal.muted,
                    border: pal.border,
                  })
                }
                className="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-700 shadow-sm"
                style={{ background: `linear-gradient(135deg, ${pal.primary} 50%, ${pal.background} 50%)` }}
              />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['primary', 'Primary'],
                ['accent', 'Accent'],
                ['background', 'Background'],
                ['surface', 'Surface'],
                ['text', 'Text'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center justify-between p-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-300">{label}</span>
                <input
                  type="color"
                  value={doc.theme[key]}
                  onChange={(e) => onUpdateTheme({ [key]: e.target.value })}
                  className="w-5 h-5 rounded cursor-pointer border-0 bg-transparent"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-900 dark:text-white">Typography</div>
          <select
            value={FONT_PAIRS.find((f) => f.heading === doc.theme.fontHeading)?.id || ''}
            onChange={(e) => {
              const pair = FONT_PAIRS.find((f) => f.id === e.target.value);
              if (pair) onUpdateTheme({ fontHeading: pair.heading, fontBody: pair.body });
            }}
            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="">Custom / Default Fonts</option>
            {FONT_PAIRS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
          <div>
            <div className="flex justify-between mb-1 text-slate-600 dark:text-slate-300">
              <span>Base Font Size</span>
              <span>{doc.theme.baseFontSize}px</span>
            </div>
            <input
              type="range"
              min={13}
              max={20}
              value={doc.theme.baseFontSize}
              onChange={(e) => onUpdateTheme({ baseFontSize: Number(e.target.value) })}
              className="w-full accent-brand-500"
            />
          </div>
        </div>

        {/* Spacing, Radius & Shadows */}
        <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-900 dark:text-white">Layout &amp; Surfaces</div>
          <div>
            <div className="flex justify-between mb-1 text-slate-600 dark:text-slate-300">
              <span>Border Radius</span>
              <span>{doc.theme.radius}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={28}
              value={doc.theme.radius}
              onChange={(e) => onUpdateTheme({ radius: Number(e.target.value) })}
              className="w-full accent-brand-500"
            />
          </div>
          <div>
            <div className="flex justify-between mb-1 text-slate-600 dark:text-slate-300">
              <span>Section Spacing</span>
              <span>{doc.theme.sectionPaddingY}px</span>
            </div>
            <input
              type="range"
              min={24}
              max={120}
              step={4}
              value={doc.theme.sectionPaddingY}
              onChange={(e) => onUpdateTheme({ sectionPaddingY: Number(e.target.value) })}
              className="w-full accent-brand-500"
            />
          </div>
          <div>
            <span className="block mb-1 text-slate-600 dark:text-slate-300">Card Shadow</span>
            <select
              value={doc.theme.shadow}
              onChange={(e) => onUpdateTheme({ shadow: e.target.value as ShadowLevel })}
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="none">None</option>
              <option value="sm">Soft</option>
              <option value="md">Medium</option>
              <option value="lg">Elevated</option>
              <option value="glow">Primary Glow</option>
            </select>
          </div>
        </div>

        {/* Animations & Hover */}
        <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <div className="font-bold text-slate-900 dark:text-white">Motion &amp; Hover</div>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={doc.theme.animationType}
              onChange={(e) => onUpdateTheme({ animationType: e.target.value as AnimationType })}
              className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="fade-up">Fade Up</option>
              <option value="fade-in">Fade In</option>
              <option value="slide-left">Slide Left</option>
              <option value="slide-right">Slide Right</option>
              <option value="zoom-in">Zoom In</option>
              <option value="none">No Motion</option>
            </select>
            <select
              value={doc.theme.animationSpeed}
              onChange={(e) => onUpdateTheme({ animationSpeed: e.target.value as AnimationSpeed })}
              className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="fast">Fast</option>
              <option value="normal">Normal</option>
              <option value="slow">Slow</option>
            </select>
          </div>
          <select
            value={doc.theme.hoverEffect}
            onChange={(e) => onUpdateTheme({ hoverEffect: e.target.value as HoverEffect })}
            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value="lift">Card Hover: Lift</option>
            <option value="scale">Card Hover: Scale</option>
            <option value="glow">Card Hover: Glow</option>
            <option value="border">Card Hover: Border Accent</option>
            <option value="none">Card Hover: None</option>
          </select>
        </div>
      </div>
    </aside>
  );
};
