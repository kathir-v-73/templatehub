import React, { useMemo, useState } from 'react';
import { Check, Copy, Image as ImageIcon, Moon, Play, Sliders, Sparkles, Sun, Layers } from 'lucide-react';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [15, 23, 42];
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number {
  const l1 = luminance(hexA);
  const l2 = luminance(hexB);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2));
}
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
import {
  ANIM_CATEGORIES,
  STUDIO_ANIMATIONS,
  STUDIO_ARCHETYPES,
  STUDIO_PATTERNS,
} from '../../data/studioPresets';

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
  onUpdateHeroContent?: (patch: { headline?: string; subheadline?: string }) => void;
  onPickHeroImage?: () => void;
}

type PanelTab = 'design' | 'morphism' | 'animations';

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  doc,
  selected,
  onUpdateTheme,
  onUpdateSectionStyle,
  onUpdateElementOverride,
  onUpdateBrand,
  onUpdateHeroContent,
  onPickHeroImage,
}) => {
  const [tab, setTab] = useState<PanelTab>('design');
  const [animSearch, setAnimSearch] = useState('');
  const [animCat, setAnimCat] = useState<string>('all');
  const [copiedTokenCss, setCopiedTokenCss] = useState(false);

  const textContrast = useMemo(
    () => contrastRatio(doc.theme.text, doc.theme.background),
    [doc.theme.text, doc.theme.background]
  );

  const activeSection = selected ? doc.sections.find((s) => s.id === selected.sectionId) : null;
  const elOverride = selected?.elementId ? doc.elementOverrides[selected.elementId] : undefined;

  const filteredAnims = useMemo(() => {
    const q = animSearch.trim().toLowerCase();
    return STUDIO_ANIMATIONS.filter(
      (a) =>
        (animCat === 'all' || a.cat === animCat) &&
        (!q || a.name.toLowerCase().includes(q) || a.cat.includes(q))
    );
  }, [animSearch, animCat]);

  return (
    <aside className="w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col shrink-0 overflow-hidden">
      {/* Header + 3 Tabs */}
      <div className="p-2 border-b border-slate-200 dark:border-slate-800 grid grid-cols-3 gap-1 bg-slate-50 dark:bg-slate-950/60 shrink-0">
        <button
          type="button"
          onClick={() => setTab('design')}
          className={`py-1.5 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors ${
            tab === 'design'
              ? 'bg-[#FF5F2E] text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
          }`}
        >
          <Sliders className="w-3 h-3" /> Design
        </button>
        <button
          type="button"
          onClick={() => setTab('morphism')}
          className={`py-1.5 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors ${
            tab === 'morphism'
              ? 'bg-[#FF5F2E] text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
          }`}
        >
          <Layers className="w-3 h-3" /> Morphism
        </button>
        <button
          type="button"
          onClick={() => setTab('animations')}
          className={`py-1.5 px-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors ${
            tab === 'animations'
              ? 'bg-[#FF5F2E] text-white'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3 h-3" /> Anims (100)
        </button>
      </div>

      {/* TAB 1: DESIGN */}
      {tab === 'design' && (
        <div className="flex-1 overflow-y-auto p-4 space-y-6 text-xs">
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

          {/* Live Studio Override Status */}
          <div className="p-2.5 rounded-xl border border-[#FF5F2E]/30 bg-[#FF5F2E]/10 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[#FF5F2E] uppercase tracking-wider">
                {doc.themeCustomized ? 'Live Override Active' : 'Suite Default Theme'}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                Edit any color, font, hero, or morphism below
              </div>
            </div>
            <button
              type="button"
              title="Flip Dark / Light Surface"
              onClick={() => {
                const isDark = doc.theme.background.toLowerCase().startsWith('#0') || doc.theme.background.toLowerCase().startsWith('#1');
                onUpdateTheme(
                  isDark
                    ? { background: '#f8fafc', surface: '#ffffff', text: '#0f172a', muted: '#64748b', border: '#e2e8f0' }
                    : { background: '#09090b', surface: '#141419', text: '#f8fafc', muted: '#94a3b8', border: '#27272f' }
                );
              }}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#FF5F2E]"
            >
              {doc.theme.background.toLowerCase().startsWith('#0') || doc.theme.background.toLowerCase().startsWith('#1') ? (
                <Sun className="w-3.5 h-3.5 text-amber-500" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-indigo-500" />
              )}
            </button>
          </div>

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

          {/* Live Hero Copy & Image */}
          {onUpdateHeroContent && (
            <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white">Hero Content &amp; Image</span>
                {onPickHeroImage && (
                  <button
                    type="button"
                    onClick={onPickHeroImage}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-600 hover:bg-brand-500 text-white text-[11px] font-semibold"
                  >
                    <ImageIcon className="w-3 h-3" /> Swap Image
                  </button>
                )}
              </div>
              <input
                type="text"
                value={String(doc.sections.find((s) => s.type === 'hero')?.content?.headline || '')}
                onChange={(e) => onUpdateHeroContent({ headline: e.target.value })}
                placeholder="Hero Headline"
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
              <textarea
                rows={2}
                value={String(doc.sections.find((s) => s.type === 'hero')?.content?.subheadline || '')}
                onChange={(e) => onUpdateHeroContent({ subheadline: e.target.value })}
                placeholder="Hero Subheadline"
                className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white resize-none"
              />
            </div>
          )}

          {/* Color Presets & Pickers */}
          <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div className="font-bold text-slate-900 dark:text-white">Color Palette</div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  textContrast >= 7
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : textContrast >= 4.5
                    ? 'bg-amber-500/15 text-amber-500'
                    : 'bg-rose-500/15 text-rose-500'
                }`}
                title="WCAG Contrast Ratio (Text vs Background)"
              >
                {textContrast}:1 {textContrast >= 7 ? 'AAA' : textContrast >= 4.5 ? 'AA' : 'Low'}
              </span>
            </div>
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
              <div className="flex justify-between mb-1 text-slate-600 dark:text-slate-300">
                <span>Container Max-Width</span>
                <span>{doc.theme.containerWidth}px</span>
              </div>
              <input
                type="range"
                min={880}
                max={1440}
                step={20}
                value={doc.theme.containerWidth}
                onChange={(e) => onUpdateTheme({ containerWidth: Number(e.target.value) })}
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

            {/* Reverse-Engineered CSS Inspector */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white">Reverse-Engineered CSS</span>
                <button
                  type="button"
                  onClick={() => {
                    const snippet = `:root {\n  --th-primary: ${doc.theme.primary};\n  --th-accent: ${doc.theme.accent};\n  --th-bg: ${doc.theme.background};\n  --th-surface: ${doc.theme.surface};\n  --th-text: ${doc.theme.text};\n  --th-radius: ${doc.theme.radius}px;\n  --th-blur: ${doc.theme.glassBlur ?? 0}px;\n  --th-container: ${doc.theme.containerWidth}px;\n}`;
                    navigator.clipboard?.writeText(snippet);
                    setCopiedTokenCss(true);
                    setTimeout(() => setCopiedTokenCss(false), 1500);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#FF5F2E] text-white text-[10px] font-bold"
                >
                  {copiedTokenCss ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedTokenCss ? 'Copied' : 'Copy CSS'}</span>
                </button>
              </div>
              <pre className="p-2.5 rounded-lg bg-slate-950 text-emerald-300 font-mono text-[10px] overflow-x-auto">
{`--th-primary: ${doc.theme.primary};
--th-bg: ${doc.theme.background};
--th-radius: ${doc.theme.radius}px;
--th-blur: ${doc.theme.glassBlur ?? 0}px;
--th-archetype: ${doc.theme.archetype || 'standard'};`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MORPHISM & SURFACE PATTERNS */}
      {tab === 'morphism' && (
        <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
          <div className="space-y-2">
            <div className="font-bold text-slate-900 dark:text-white">
              Morphism &amp; Style Archetypes (12)
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {STUDIO_ARCHETYPES.map((arch) => {
                const active = (doc.theme.archetype || 'standard') === arch.id;
                return (
                  <button
                    key={arch.id}
                    type="button"
                    onClick={() =>
                      onUpdateTheme({
                        archetype: arch.id,
                        radius: arch.defaultRadius,
                        glassBlur: arch.defaultBlur,
                      })
                    }
                    className={`text-left p-2.5 rounded-xl border transition-colors ${
                      active
                        ? 'border-[#FF5F2E] bg-[#FF5F2E]/10 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-slate-800 hover:border-[#FF5F2E]/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between">
                      <span>{arch.name}</span>
                      {active && <span className="text-[10px] text-[#FF5F2E]">Active</span>}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {arch.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex justify-between text-slate-700 dark:text-slate-200 font-semibold">
              <span>Glass Blur</span>
              <span className="font-mono">{doc.theme.glassBlur ?? 0}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={24}
              value={doc.theme.glassBlur ?? 0}
              onChange={(e) => onUpdateTheme({ glassBlur: Number(e.target.value) })}
              className="w-full accent-[#FF5F2E]"
            />
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="font-bold text-slate-900 dark:text-white">Surface Patterns (11)</div>
            <div className="grid grid-cols-2 gap-1.5">
              {STUDIO_PATTERNS.map((pat) => {
                const active = (doc.theme.surfacePattern || 'pat-none') === pat.id;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => onUpdateTheme({ surfacePattern: pat.id })}
                    className={`p-2 rounded-lg border text-left text-[11px] font-semibold transition-colors ${
                      active
                        ? 'border-[#FF5F2E] bg-[#FF5F2E]/10 text-[#FF5F2E]'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {pat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 100 ANIMATIONS */}
      {tab === 'animations' && (
        <div className="flex-1 flex flex-col min-h-0 text-xs">
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-2.5 shrink-0">
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={animSearch}
                onChange={(e) => setAnimSearch(e.target.value)}
                placeholder="Search 100 animations..."
                className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                title="Replay active animation"
                onClick={() => {
                  const id = doc.theme.studioAnimId;
                  if (!id) return;
                  onUpdateTheme({ studioAnimId: '' });
                  setTimeout(() => onUpdateTheme({ studioAnimId: id }), 30);
                }}
                className="p-2 rounded-lg bg-[#FF5F2E] text-white hover:opacity-90"
              >
                <Play className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <select
                value={doc.theme.studioAnimTarget || 'cards'}
                onChange={(e) =>
                  onUpdateTheme({ studioAnimTarget: e.target.value as any })
                }
                className="px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-semibold"
              >
                <option value="cards">Target: Cards &amp; KPIs</option>
                <option value="all">Target: Everything</option>
                <option value="buttons">Target: Buttons</option>
                <option value="hero">Target: Hero</option>
              </select>

              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <span className="text-[10px] text-slate-500">Speed</span>
                <input
                  type="range"
                  min={0.3}
                  max={2.5}
                  step={0.1}
                  value={doc.theme.studioAnimDuration ?? 0.9}
                  onChange={(e) =>
                    onUpdateTheme({ studioAnimDuration: Number(e.target.value) })
                  }
                  className="w-full accent-[#FF5F2E]"
                />
                <span className="font-mono text-[10px]">
                  {(doc.theme.studioAnimDuration ?? 0.9).toFixed(1)}s
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {ANIM_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setAnimCat(c.id)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                    animCat === c.id
                      ? 'bg-[#FF5F2E] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-200 dark:border-slate-800">
              <select
                value={doc.theme.hoverEffect}
                onChange={(e) => onUpdateTheme({ hoverEffect: e.target.value as HoverEffect })}
                className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[10px]"
              >
                <option value="lift">Card Hover: Lift</option>
                <option value="scale">Card Hover: Scale</option>
                <option value="glow">Card Hover: Glow</option>
                <option value="border">Card Hover: Border</option>
                <option value="none">Card Hover: None</option>
              </select>
              <select
                value={doc.theme.animationSpeed}
                onChange={(e) => onUpdateTheme({ animationSpeed: e.target.value as AnimationSpeed })}
                className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[10px]"
              >
                <option value="fast">Scroll: Fast</option>
                <option value="normal">Scroll: Normal</option>
                <option value="slow">Scroll: Slow</option>
              </select>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
            <button
              type="button"
              onClick={() => onUpdateTheme({ studioAnimId: '' })}
              className={`w-full text-left px-2.5 py-2 rounded-lg border text-xs font-semibold ${
                !doc.theme.studioAnimId
                  ? 'border-[#FF5F2E] bg-[#FF5F2E]/10 text-[#FF5F2E]'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500'
              }`}
            >
              ✕ No Studio Animation
            </button>
            {filteredAnims.map((a) => {
              const active = doc.theme.studioAnimId === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onUpdateTheme({ studioAnimId: a.id })}
                  className={`w-full text-left p-2 rounded-xl border flex items-center justify-between gap-2 transition-colors ${
                    active
                      ? 'border-[#FF5F2E] bg-[#FF5F2E]/10 text-slate-900 dark:text-white font-semibold'
                      : 'border-slate-200 dark:border-slate-800 hover:border-[#FF5F2E]/50 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <span className="truncate">{a.name}</span>
                  <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                    {a.mode === 'hover' ? 'Hover' : a.iter === 'infinite' ? 'Loop' : 'Play'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
};
