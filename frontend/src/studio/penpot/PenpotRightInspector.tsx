import React, { useMemo, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Box,
  Check,
  Code2,
  Copy,
  Image as ImageIcon,
  Layers,
  MousePointerClick,
  Palette,
  Plus,
  Sliders,
  Trash2,
} from 'lucide-react';
import {
  AlignCommand,
  computeColorHarmony,
  computeContrastRatio,
  generateInspectCode,
  HarmonyMode,
  uid,
} from './penpotEngine';
import {
  PenpotBlendMode,
  PenpotBoolOp,
  PenpotNode,
  PenpotPage,
  PenpotProject,
} from './penpotTypes';

type RightTab = 'design' | 'prototype' | 'inspect';

interface PenpotRightInspectorProps {
  project: PenpotProject;
  activePage: PenpotPage;
  selectedNodes: PenpotNode[];
  onUpdateNode: (nodeId: string, patch: Partial<PenpotNode>) => void;
  onUpdatePage: (patch: Partial<PenpotPage>) => void;
  onAlign: (cmd: AlignCommand) => void;
  onBooleanOp: (op: PenpotBoolOp) => void;
  onGroupSelected: () => void;
  onCreateComponent: () => void;
  onPickImageForNode: (nodeId: string) => void;
}

export const PenpotRightInspector: React.FC<PenpotRightInspectorProps> = ({
  project,
  activePage,
  selectedNodes,
  onUpdateNode,
  onUpdatePage,
  onAlign,
  onBooleanOp,
  onGroupSelected,
  onCreateComponent,
  onPickImageForNode,
}) => {
  const [tab, setTab] = useState<RightTab>('design');
  const [harmonyMode, setHarmonyMode] = useState<HarmonyMode>('triadic');
  const [inspectLang, setInspectLang] = useState<'css' | 'html' | 'tokens' | 'svg'>('css');
  const [copiedCode, setCopiedCode] = useState(false);

  const node = selectedNodes[0] || null;
  const baseColor = node?.fills[0]?.color || '#FF5F2E';

  const harmonySwatches = useMemo(
    () => computeColorHarmony(baseColor, harmonyMode),
    [baseColor, harmonyMode]
  );

  const contrast = useMemo(
    () => computeContrastRatio(baseColor, activePage.background),
    [baseColor, activePage.background]
  );

  const inspectCode = useMemo(
    () => generateInspectCode(node, activePage, project),
    [node, activePage, project]
  );

  const colorTokens = project.tokens.filter((t) => t.type === 'color');

  return (
    <aside className="w-80 bg-[#141326] border-l border-slate-800 text-slate-200 flex flex-col shrink-0 overflow-hidden">
      {/* 3 Penpot Tabs: Design | Prototype | Inspect */}
      <div className="grid grid-cols-3 gap-1 p-1.5 bg-[#0E0D1D] border-b border-slate-800 shrink-0">
        {(
          [
            { id: 'design', icon: Sliders, label: 'Design' },
            { id: 'prototype', icon: MousePointerClick, label: 'Prototype' },
            { id: 'inspect', icon: Code2, label: 'Inspect' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition-colors ${
              tab === t.id ? 'bg-[#FF5F2E] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <t.icon className="w-3.5 h-3.5" />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* DESIGN TAB */}
      {tab === 'design' && (
        <div className="flex-1 overflow-y-auto p-3.5 space-y-5 text-xs">
          {!node ? (
            /* Page Properties when nothing selected */
            <div className="space-y-4">
              <div className="font-bold text-slate-100 uppercase tracking-wider text-[11px]">
                Page Canvas Settings
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Canvas Background</span>
                <input
                  type="color"
                  value={activePage.background}
                  onChange={(e) => onUpdatePage({ background: e.target.value })}
                  className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400">Width (px)</label>
                  <input
                    type="number"
                    value={activePage.width}
                    onChange={(e) => onUpdatePage({ width: Math.max(320, Number(e.target.value)) })}
                    className="w-full mt-1 px-2 py-1.5 rounded bg-slate-900 border border-slate-800 font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400">Height (px)</label>
                  <input
                    type="number"
                    value={activePage.height}
                    onChange={(e) => onUpdatePage({ height: Math.max(400, Number(e.target.value)) })}
                    className="w-full mt-1 px-2 py-1.5 rounded bg-slate-900 border border-slate-800 font-mono"
                  />
                </div>
              </div>
              <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer">
                <span>12-Column Layout Grid</span>
                <input
                  type="checkbox"
                  checked={activePage.gridEnabled}
                  onChange={(e) => onUpdatePage({ gridEnabled: e.target.checked })}
                  className="accent-[#FF5F2E]"
                />
              </label>
              <p className="text-slate-500 leading-relaxed">
                Click any frame, text, shape, or image on the canvas to edit Flex/Grid layout, fills, gradients, harmony, strokes, shadows, blur, and prototype links.
              </p>
            </div>
          ) : (
            <>
              {/* Align & Distribute + Boolean + Component Actions */}
              <div className="space-y-2 pb-3 border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-100 truncate">{node.name}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-[#FF5F2E]">
                    {selectedNodes.length > 1 ? `${selectedNodes.length} selected` : node.type}
                  </span>
                </div>

                {/* Align Toolbar */}
                <div className="grid grid-cols-6 gap-1">
                  {(
                    [
                      ['left', '◧', 'Align Left'],
                      ['center-h', '◫', 'Center H'],
                      ['right', '◨', 'Align Right'],
                      ['top', '⬒', 'Align Top'],
                      ['center-v', '⊟', 'Center V'],
                      ['bottom', '⬓', 'Align Bottom'],
                    ] as [AlignCommand, string, string][]
                  ).map(([cmd, sym, title]) => (
                    <button
                      key={cmd}
                      type="button"
                      title={title}
                      onClick={() => onAlign(cmd)}
                      className="py-1 rounded bg-slate-900 border border-slate-800 hover:border-[#FF5F2E] text-xs"
                    >
                      {sym}
                    </button>
                  ))}
                </div>

                {/* Boolean & Component Toolbar */}
                <div className="grid grid-cols-3 gap-1 pt-1">
                  <button
                    type="button"
                    onClick={onCreateComponent}
                    className="py-1 px-1.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold flex items-center justify-center gap-1"
                  >
                    <Box className="w-3 h-3" /> Component
                  </button>
                  <button
                    type="button"
                    disabled={selectedNodes.length < 2}
                    onClick={onGroupSelected}
                    className="py-1 px-1.5 rounded bg-slate-900 border border-slate-800 disabled:opacity-35 text-[10px] font-bold flex items-center justify-center gap-1"
                  >
                    <Layers className="w-3 h-3" /> Group
                  </button>
                  <button
                    type="button"
                    disabled={selectedNodes.length < 2}
                    onClick={() => onBooleanOp('union')}
                    className="py-1 px-1.5 rounded bg-slate-900 border border-slate-800 disabled:opacity-35 text-[10px] font-bold"
                  >
                    ∪ Union
                  </button>
                </div>
                {selectedNodes.length >= 2 && (
                  <div className="grid grid-cols-3 gap-1">
                    <button type="button" onClick={() => onBooleanOp('difference')} className="py-1 rounded bg-slate-900 border border-slate-800 text-[10px]">
                      ∖ Subtract
                    </button>
                    <button type="button" onClick={() => onBooleanOp('intersection')} className="py-1 rounded bg-slate-900 border border-slate-800 text-[10px]">
                      ∩ Intersect
                    </button>
                    <button type="button" onClick={() => onBooleanOp('exclusion')} className="py-1 rounded bg-slate-900 border border-slate-800 text-[10px]">
                      ⊕ Exclude
                    </button>
                  </div>
                )}
              </div>

              {/* Measures & Radius */}
              <div className="space-y-2 pb-3 border-b border-slate-800">
                <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Measures</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      ['X', 'x'],
                      ['Y', 'y'],
                      ['W', 'width'],
                      ['H', 'height'],
                    ] as const
                  ).map(([lbl, key]) => (
                    <div key={key} className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded px-2 py-1">
                      <span className="text-slate-500 font-mono w-3">{lbl}</span>
                      <input
                        type="number"
                        value={Math.round(node[key])}
                        onChange={(e) => onUpdateNode(node.id, { [key]: Number(e.target.value) })}
                        className="w-full bg-transparent outline-none font-mono text-slate-100"
                      />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded px-2 py-1">
                    <span className="text-slate-500 text-[10px]">Rot</span>
                    <input
                      type="number"
                      value={node.rotation}
                      onChange={(e) => onUpdateNode(node.id, { rotation: Number(e.target.value) })}
                      className="w-full bg-transparent outline-none font-mono"
                    />
                  </div>
                  <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded px-2 py-1">
                    <span className="text-slate-500 text-[10px]">Rad</span>
                    <input
                      type="number"
                      min={0}
                      value={node.radius.tl}
                      onChange={(e) =>
                        onUpdateNode(node.id, {
                          radius: { ...node.radius, linked: true, tl: Number(e.target.value), tr: Number(e.target.value), br: Number(e.target.value), bl: Number(e.target.value) },
                        })
                      }
                      className="w-full bg-transparent outline-none font-mono"
                    />
                  </div>
                  <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded px-2 py-1">
                    <span className="text-slate-500 text-[10px]">Op</span>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={Math.round(node.opacity * 100)}
                      onChange={(e) => onUpdateNode(node.id, { opacity: Math.max(0, Math.min(1, Number(e.target.value) / 100)) })}
                      className="w-full bg-transparent outline-none font-mono"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Blend Mode</span>
                  <select
                    value={node.blendMode}
                    onChange={(e) => onUpdateNode(node.id, { blendMode: e.target.value as PenpotBlendMode })}
                    className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-xs"
                  >
                    {['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten'].map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Penpot Flex & Grid Layout Container */}
              {node.type === 'frame' && (
                <div className="space-y-2 pb-3 border-b border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Layout Engine</span>
                    <select
                      value={node.layout?.mode || 'none'}
                      onChange={(e) => {
                        const mode = e.target.value as 'none' | 'flex' | 'grid';
                        onUpdateNode(node.id, {
                          layout: {
                            flexDirection: 'row',
                            flexWrap: 'wrap',
                            justifyContent: 'flex-start',
                            alignItems: 'center',
                            gap: 16,
                            gridCols: 3,
                            gridRows: 1,
                            paddingTop: 16,
                            paddingRight: 16,
                            paddingBottom: 16,
                            paddingLeft: 16,
                            ...(node.layout || {}),
                            mode,
                          },
                        });
                      }}
                      className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-xs text-[#FF5F2E] font-bold"
                    >
                      <option value="none">Absolute</option>
                      <option value="flex">Flex Layout</option>
                      <option value="grid">Grid Layout</option>
                    </select>
                  </div>

                  {node.layout && node.layout.mode !== 'none' && (
                    <div className="space-y-2 p-2 rounded-lg bg-slate-900/70 border border-slate-800">
                      {node.layout.mode === 'flex' ? (
                        <div className="grid grid-cols-2 gap-1.5">
                          <select
                            value={node.layout.flexDirection}
                            onChange={(e) => onUpdateNode(node.id, { layout: { ...node.layout!, flexDirection: e.target.value as 'row' | 'column' } })}
                            className="px-1.5 py-1 rounded bg-slate-950 border border-slate-800 text-[11px]"
                          >
                            <option value="row">Row →</option>
                            <option value="column">Column ↓</option>
                          </select>
                          <select
                            value={node.layout.justifyContent}
                            onChange={(e) => onUpdateNode(node.id, { layout: { ...node.layout!, justifyContent: e.target.value as any } })}
                            className="px-1.5 py-1 rounded bg-slate-950 border border-slate-800 text-[11px]"
                          >
                            <option value="flex-start">Start</option>
                            <option value="center">Center</option>
                            <option value="space-between">Between</option>
                            <option value="flex-end">End</option>
                          </select>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded px-2 py-1">
                            <span className="text-[10px] text-slate-400">Cols</span>
                            <input
                              type="number"
                              min={1}
                              max={12}
                              value={node.layout.gridCols}
                              onChange={(e) => onUpdateNode(node.id, { layout: { ...node.layout!, gridCols: Math.max(1, Number(e.target.value)) } })}
                              className="w-full bg-transparent outline-none font-mono"
                            />
                          </div>
                          <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded px-2 py-1">
                            <span className="text-[10px] text-slate-400">Gap</span>
                            <input
                              type="number"
                              min={0}
                              value={node.layout.gap}
                              onChange={(e) => onUpdateNode(node.id, { layout: { ...node.layout!, gap: Number(e.target.value) } })}
                              className="w-full bg-transparent outline-none font-mono"
                            />
                          </div>
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded px-2 py-1">
                          <span className="text-[10px] text-slate-400">Gap</span>
                          <input
                            type="number"
                            min={0}
                            value={node.layout.gap}
                            onChange={(e) => onUpdateNode(node.id, { layout: { ...node.layout!, gap: Number(e.target.value) } })}
                            className="w-full bg-transparent outline-none font-mono"
                          />
                        </div>
                        <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded px-2 py-1">
                          <span className="text-[10px] text-slate-400">Pad</span>
                          <input
                            type="number"
                            min={0}
                            value={node.layout.paddingTop}
                            onChange={(e) => {
                              const p = Number(e.target.value);
                              onUpdateNode(node.id, { layout: { ...node.layout!, paddingTop: p, paddingRight: p, paddingBottom: p, paddingLeft: p } });
                            }}
                            className="w-full bg-transparent outline-none font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Image Picker if Image Node */}
              {node.type === 'image' && (
                <div className="space-y-2 pb-3 border-b border-slate-800">
                  <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Image Asset</div>
                  <input
                    type="text"
                    value={node.imageUrl || ''}
                    onChange={(e) => onUpdateNode(node.id, { imageUrl: e.target.value })}
                    className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => onPickImageForNode(node.id)}
                    className="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-[#FF5F2E] font-semibold flex items-center justify-center gap-1.5"
                  >
                    <ImageIcon className="w-3.5 h-3.5" /> Browse Existing Images
                  </button>
                </div>
              )}

              {/* Typography if Text Node */}
              {node.type === 'text' && node.text && (
                <div className="space-y-2 pb-3 border-b border-slate-800">
                  <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Typography</div>
                  <textarea
                    rows={2}
                    value={node.text.content}
                    onChange={(e) => onUpdateNode(node.id, { text: { ...node.text!, content: e.target.value } })}
                    className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                  <select
                    value={node.text.fontFamily}
                    onChange={(e) => onUpdateNode(node.id, { text: { ...node.text!, fontFamily: e.target.value } })}
                    className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs"
                  >
                    <option value="'Bricolage Grotesque', system-ui, sans-serif">Bricolage Grotesque</option>
                    <option value="'Plus Jakarta Sans', system-ui, sans-serif">Plus Jakarta Sans</option>
                    <option value="'Inter', system-ui, sans-serif">Inter</option>
                    <option value="'Space Grotesk', system-ui, sans-serif">Space Grotesk</option>
                    <option value="'Playfair Display', Georgia, serif">Playfair Display</option>
                    <option value="'Outfit', system-ui, sans-serif">Outfit</option>
                    <option value="'IBM Plex Mono', monospace">IBM Plex Mono</option>
                  </select>
                  <div className="grid grid-cols-3 gap-1.5">
                    <div className="bg-slate-900 border border-slate-800 rounded px-2 py-1">
                      <span className="text-[9px] text-slate-500 block">Size</span>
                      <input
                        type="number"
                        min={10}
                        max={120}
                        value={node.text.fontSize}
                        onChange={(e) => onUpdateNode(node.id, { text: { ...node.text!, fontSize: Number(e.target.value) } })}
                        className="w-full bg-transparent outline-none font-mono"
                      />
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded px-2 py-1">
                      <span className="text-[9px] text-slate-500 block">Weight</span>
                      <input
                        type="number"
                        step={100}
                        min={300}
                        max={900}
                        value={node.text.fontWeight}
                        onChange={(e) => onUpdateNode(node.id, { text: { ...node.text!, fontWeight: Number(e.target.value) } })}
                        className="w-full bg-transparent outline-none font-mono"
                      />
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded px-2 py-1">
                      <span className="text-[9px] text-slate-500 block">LineH</span>
                      <input
                        type="number"
                        step={0.1}
                        min={0.8}
                        max={3}
                        value={node.text.lineHeight}
                        onChange={(e) => onUpdateNode(node.id, { text: { ...node.text!, lineHeight: Number(e.target.value) } })}
                        className="w-full bg-transparent outline-none font-mono"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        ['left', AlignLeft],
                        ['center', AlignCenter],
                        ['right', AlignRight],
                      ] as const
                    ).map(([al, Icon]) => (
                      <button
                        key={al}
                        type="button"
                        onClick={() => onUpdateNode(node.id, { text: { ...node.text!, textAlign: al } })}
                        className={`py-1 rounded border flex justify-center ${
                          node.text?.textAlign === al ? 'bg-[#FF5F2E] border-[#FF5F2E] text-white' : 'bg-slate-900 border-slate-800'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Fill + Gradients + Penpot Color Harmony + Contrast + Token Binding */}
              <div className="space-y-2.5 pb-3 border-b border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                    {node.type === 'text' ? 'Text Color & Harmony' : 'Fill & Gradient'}
                  </span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${contrast.grade === 'Fail' ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    {contrast.ratio}:1 {contrast.grade}
                  </span>
                </div>

                {node.fills[0] && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={node.fills[0].color}
                        onChange={(e) => {
                          const next = [...node.fills];
                          next[0] = { ...next[0], color: e.target.value };
                          onUpdateNode(node.id, { fills: next });
                        }}
                        className="w-8 h-8 rounded border-0 bg-transparent cursor-pointer"
                      />
                      <select
                        value={node.fills[0].type}
                        onChange={(e) => {
                          const t = e.target.value as 'solid' | 'linear' | 'radial';
                          const next = [...node.fills];
                          next[0] = {
                            ...next[0],
                            type: t,
                            angle: 135,
                            stops: next[0].stops || [
                              { color: next[0].color, opacity: 1, offset: 0 },
                              { color: '#1B1934', opacity: 1, offset: 100 },
                            ],
                          };
                          onUpdateNode(node.id, { fills: next });
                        }}
                        className="flex-1 px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs"
                      >
                        <option value="solid">Solid Fill</option>
                        <option value="linear">Linear Gradient</option>
                        <option value="radial">Radial Gradient</option>
                      </select>
                    </div>

                    {node.fills[0].type !== 'solid' && node.fills[0].stops && (
                      <div className="flex items-center gap-2 p-2 rounded bg-slate-900 border border-slate-800">
                        <span className="text-[10px] text-slate-400">Stop 2</span>
                        <input
                          type="color"
                          value={node.fills[0].stops[1]?.color || '#1B1934'}
                          onChange={(e) => {
                            const next = [...node.fills];
                            const stops = [...(next[0].stops || [])];
                            stops[0] = { color: next[0].color, opacity: 1, offset: 0 };
                            stops[1] = { color: e.target.value, opacity: 1, offset: 100 };
                            next[0] = { ...next[0], stops };
                            onUpdateNode(node.id, { fills: next });
                          }}
                          className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
                        />
                        {node.fills[0].type === 'linear' && (
                          <input
                            type="number"
                            value={node.fills[0].angle ?? 135}
                            onChange={(e) => {
                              const next = [...node.fills];
                              next[0] = { ...next[0], angle: Number(e.target.value) };
                              onUpdateNode(node.id, { fills: next });
                            }}
                            className="w-16 px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 font-mono text-[11px]"
                            title="Gradient Angle"
                          />
                        )}
                      </div>
                    )}

                    {/* Token Binding */}
                    <select
                      value={node.tokenBindings?.fill || ''}
                      onChange={(e) =>
                        onUpdateNode(node.id, {
                          tokenBindings: { ...node.tokenBindings, fill: e.target.value || undefined },
                        })
                      }
                      className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-800 text-[11px]"
                    >
                      <option value="">Bind Color Token (Optional)...</option>
                      {colorTokens.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name} ({t.value})
                        </option>
                      ))}
                    </select>

                    {/* Penpot Color Harmony Generator */}
                    <div className="p-2 rounded-lg bg-slate-900/70 border border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Palette className="w-3 h-3 text-[#FF5F2E]" /> Harmony
                        </span>
                        <select
                          value={harmonyMode}
                          onChange={(e) => setHarmonyMode(e.target.value as HarmonyMode)}
                          className="bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5 text-[10px]"
                        >
                          <option value="complementary">Complementary</option>
                          <option value="analogous">Analogous</option>
                          <option value="triadic">Triadic</option>
                          <option value="split">Split Comp.</option>
                          <option value="tetradic">Tetradic</option>
                        </select>
                      </div>
                      <div className="flex gap-1.5">
                        {harmonySwatches.map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() => {
                              const next = [...node.fills];
                              next[0] = { ...next[0], color: hex };
                              onUpdateNode(node.id, { fills: next });
                            }}
                            title={`Apply ${hex}`}
                            className="flex-1 h-6 rounded border border-white/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Stroke, Shadows & Blur */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Stroke &amp; Effects</span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateNode(node.id, {
                        shadows: [
                          ...node.shadows,
                          { id: uid('sh'), style: 'drop-shadow', offsetX: 0, offsetY: 12, blur: 24, spread: -4, color: '#0F172A', opacity: 0.16 },
                        ],
                      })
                    }
                    className="text-[10px] text-[#FF5F2E] font-bold flex items-center gap-0.5"
                  >
                    <Plus className="w-3 h-3" /> Shadow
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={node.strokes[0]?.color || '#CBD5E1'}
                    onChange={(e) =>
                      onUpdateNode(node.id, {
                        strokes: [{ id: node.strokes[0]?.id || uid('st'), color: e.target.value, width: node.strokes[0]?.width ?? 1, opacity: 1, style: node.strokes[0]?.style || 'solid', align: 'inside' }],
                      })
                    }
                    className="w-7 h-7 rounded border-0 bg-transparent cursor-pointer"
                  />
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={node.strokes[0]?.width ?? 0}
                    onChange={(e) => {
                      const w = Number(e.target.value);
                      onUpdateNode(node.id, {
                        strokes: w <= 0 ? [] : [{ id: node.strokes[0]?.id || uid('st'), color: node.strokes[0]?.color || '#CBD5E1', width: w, opacity: 1, style: node.strokes[0]?.style || 'solid', align: 'inside' }],
                      });
                    }}
                    className="w-16 px-2 py-1 rounded bg-slate-900 border border-slate-800 font-mono"
                    title="Stroke width"
                  />
                  <select
                    value={node.strokes[0]?.style || 'solid'}
                    onChange={(e) => {
                      if (!node.strokes[0]) return;
                      onUpdateNode(node.id, { strokes: [{ ...node.strokes[0], style: e.target.value as any }] });
                    }}
                    className="flex-1 px-2 py-1 rounded bg-slate-900 border border-slate-800 text-xs"
                  >
                    <option value="solid">Solid</option>
                    <option value="dashed">Dashed</option>
                    <option value="dotted">Dotted</option>
                  </select>
                </div>

                {node.shadows.map((sh, i) => (
                  <div key={sh.id} className="p-2 rounded bg-slate-900 border border-slate-800 flex items-center justify-between gap-2 text-[10px]">
                    <span>{sh.style} · Y:{sh.offsetY} B:{sh.blur}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateNode(node.id, { shadows: node.shadows.filter((_, idx) => idx !== i) })}
                      className="text-rose-400"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400">Layer Blur ({node.blur}px)</span>
                    <input
                      type="range"
                      min={0}
                      max={24}
                      value={node.blur}
                      onChange={(e) => onUpdateNode(node.id, { blur: Number(e.target.value) })}
                      className="w-full accent-[#FF5F2E]"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400">Glass Blur ({node.backdropBlur}px)</span>
                    <input
                      type="range"
                      min={0}
                      max={28}
                      value={node.backdropBlur}
                      onChange={(e) => onUpdateNode(node.id, { backdropBlur: Number(e.target.value) })}
                      className="w-full accent-[#FF5F2E]"
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* PROTOTYPE TAB */}
      {tab === 'prototype' && (
        <div className="flex-1 overflow-y-auto p-3.5 space-y-4 text-xs">
          {!node ? (
            <p className="text-slate-400">Select any button, card, or nav item on the canvas to attach clickable prototype page transitions.</p>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-100">Interactions ({node.interactions.length})</span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateNode(node.id, {
                      interactions: [
                        ...node.interactions,
                        {
                          id: uid('int'),
                          trigger: 'click',
                          action: 'navigate',
                          targetPageId: project.pages[0]?.id,
                          transition: 'dissolve',
                        },
                      ],
                    })
                  }
                  className="px-2.5 py-1 rounded bg-[#FF5F2E] text-white font-bold flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Flow
                </button>
              </div>

              {node.interactions.map((inter, idx) => (
                <div key={inter.id} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#FF5F2E]">Interaction #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateNode(node.id, { interactions: node.interactions.filter((x) => x.id !== inter.id) })}
                      className="text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <select
                    value={inter.action}
                    onChange={(e) => {
                      const next = [...node.interactions];
                      next[idx] = { ...inter, action: e.target.value as any };
                      onUpdateNode(node.id, { interactions: next });
                    }}
                    className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-800"
                  >
                    <option value="navigate">Navigate to Page</option>
                    <option value="external-url">Open External URL</option>
                  </select>
                  {inter.action === 'navigate' ? (
                    <select
                      value={inter.targetPageId || ''}
                      onChange={(e) => {
                        const next = [...node.interactions];
                        next[idx] = { ...inter, targetPageId: e.target.value };
                        onUpdateNode(node.id, { interactions: next });
                      }}
                      className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-800"
                    >
                      {project.pages.map((p) => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="url"
                      placeholder="https://..."
                      value={inter.url || ''}
                      onChange={(e) => {
                        const next = [...node.interactions];
                        next[idx] = { ...inter, url: e.target.value };
                        onUpdateNode(node.id, { interactions: next });
                      }}
                      className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-800"
                    />
                  )}
                  <select
                    value={inter.transition}
                    onChange={(e) => {
                      const next = [...node.interactions];
                      next[idx] = { ...inter, transition: e.target.value as any };
                      onUpdateNode(node.id, { interactions: next });
                    }}
                    className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-800"
                  >
                    <option value="instant">Instant</option>
                    <option value="dissolve">Dissolve</option>
                    <option value="slide-left">Slide Left</option>
                    <option value="slide-up">Slide Up</option>
                  </select>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {/* INSPECT CODE TAB (Penpot viewer/inspect) */}
      {tab === 'inspect' && (
        <div className="flex-1 flex flex-col p-3.5 space-y-3 text-xs min-h-0">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-100">{node ? node.name : `Page: ${activePage.name}`}</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(
                  inspectLang === 'css'
                    ? inspectCode.css
                    : inspectLang === 'html'
                    ? inspectCode.html
                    : inspectLang === 'tokens'
                    ? inspectCode.tokensCss
                    : inspectCode.svg
                );
                setCopiedCode(true);
                setTimeout(() => setCopiedCode(false), 1400);
              }}
              className="px-2 py-1 rounded bg-[#FF5F2E] text-white font-bold flex items-center gap-1 text-[11px]"
            >
              {copiedCode ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedCode ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {(['css', 'html', 'tokens', 'svg'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setInspectLang(l)}
                className={`py-1 rounded uppercase font-bold text-[10px] ${
                  inspectLang === l ? 'bg-slate-700 text-white' : 'bg-slate-900 text-slate-400'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <pre className="flex-1 overflow-auto p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-sky-300 whitespace-pre-wrap">
            {inspectLang === 'css'
              ? inspectCode.css
              : inspectLang === 'html'
              ? inspectCode.html
              : inspectLang === 'tokens'
              ? inspectCode.tokensCss
              : inspectCode.svg}
          </pre>
        </div>
      )}
    </aside>
  );
};
