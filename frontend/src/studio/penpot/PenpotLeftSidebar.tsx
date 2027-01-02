import React, { useMemo, useState } from 'react';
import {
  Blocks,
  Box,
  Copy,
  Download,
  Eye,
  EyeOff,
  FilePlus2,
  FolderKanban,
  History,
  Image as ImageIcon,
  Layers,
  Lock,
  MessageSquare,
  Palette,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import { ALL_DOMAINS } from '../../data';
import { exportW3CTokensJson, importW3CTokensJson, uid } from './penpotEngine';
import { PENPOT_WEB_BLOCKS, PenpotWebBlockMeta } from './penpotTemplates';
import { PenpotNode, PenpotPage, PenpotProject, PenpotTokenType } from './penpotTypes';

type LeftTab = 'layers' | 'assets' | 'tokens' | 'history';

interface PenpotLeftSidebarProps {
  project: PenpotProject;
  activePage: PenpotPage;
  selectedIds: string[];
  onSelectPage: (pageId: string) => void;
  onAddPage: () => void;
  onDuplicatePage: (pageId: string) => void;
  onDeletePage: (pageId: string) => void;
  onRenamePage: (pageId: string, name: string) => void;
  onSelectNode: (nodeId: string, additive: boolean) => void;
  onUpdateNode: (nodeId: string, patch: Partial<PenpotNode>) => void;
  onDeleteNode: (nodeId: string) => void;
  onDuplicateNode: (nodeId: string) => void;
  onMoveNodeOrder: (nodeId: string, dir: 'up' | 'down') => void;
  onInsertWebBlock: (blockId: PenpotWebBlockMeta['id']) => void;
  onInsertImageUrl: (url: string, label: string) => void;
  onInstantiateComponent: (componentId: string) => void;
  onApplyColorAsset: (hex: string) => void;
  onUpdateProject: (updater: (p: PenpotProject) => PenpotProject) => void;
  onSaveSnapshot: (label: string) => void;
  onRestoreSnapshot: (snapId: string) => void;
}

export const PenpotLeftSidebar: React.FC<PenpotLeftSidebarProps> = ({
  project,
  activePage,
  selectedIds,
  onSelectPage,
  onAddPage,
  onDuplicatePage,
  onDeletePage,
  onRenamePage,
  onSelectNode,
  onUpdateNode,
  onDeleteNode,
  onDuplicateNode,
  onMoveNodeOrder,
  onInsertWebBlock,
  onInsertImageUrl,
  onInstantiateComponent,
  onApplyColorAsset,
  onUpdateProject,
  onSaveSnapshot,
  onRestoreSnapshot,
}) => {
  const [tab, setTab] = useState<LeftTab>('layers');
  const [imgSearch, setImgSearch] = useState('');
  const [newTokName, setNewTokName] = useState('');
  const [newTokType, setNewTokType] = useState<PenpotTokenType>('color');
  const [newTokVal, setNewTokVal] = useState('#FF5F2E');
  const [tokenJsonDraft, setTokenJsonDraft] = useState('');
  const [showTokenJson, setShowTokenJson] = useState(false);
  const [snapLabel, setSnapLabel] = useState('');

  const mediaItems = useMemo(() => {
    const q = imgSearch.trim().toLowerCase();
    const list: { label: string; domain: string; url: string }[] = [];
    ALL_DOMAINS.forEach((d) => {
      [1, 2, 3].forEach((n) => {
        if (!q || d.name.toLowerCase().includes(q) || d.brandName.toLowerCase().includes(q) || d.categoryId.toLowerCase().includes(q)) {
          list.push({
            label: `${d.name} #${n}`,
            domain: d.brandName,
            url: `/images/open-source/${d.id}/${n}.jpg`,
          });
        }
      });
    });
    return list.slice(0, 36);
  }, [imgSearch]);

  const renderLayerTree = (ids: string[], depth = 0): React.ReactNode => {
    return [...ids].reverse().map((id) => {
      const node = activePage.nodes[id];
      if (!node) return null;
      const isSel = selectedIds.includes(id);
      return (
        <div key={id}>
          <div
            onClick={(e) => onSelectNode(id, e.shiftKey)}
            style={{ paddingLeft: 8 + depth * 12 }}
            className={`group flex items-center justify-between gap-1 py-1.5 pr-2 rounded-lg text-xs cursor-pointer transition-colors ${
              isSel
                ? 'bg-[#FF5F2E]/20 text-[#FF5F2E] font-semibold'
                : 'text-slate-300 hover:bg-slate-800/80'
            } ${!node.visible ? 'opacity-45' : ''}`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-[10px] uppercase font-mono px-1 rounded bg-slate-800 text-slate-400 shrink-0">
                {node.type === 'frame'
                  ? node.layout?.mode === 'flex'
                    ? 'FLX'
                    : node.layout?.mode === 'grid'
                    ? 'GRD'
                    : 'FRM'
                  : node.type.slice(0, 3)}
              </span>
              <span className="truncate">{node.name}</span>
            </div>

            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onMoveNodeOrder(id, 'up'); }}
                title="Bring Forward"
                className="px-1 text-[10px] rounded hover:bg-slate-700"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onMoveNodeOrder(id, 'down'); }}
                title="Send Backward"
                className="px-1 text-[10px] rounded hover:bg-slate-700"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onUpdateNode(id, { visible: !node.visible }); }}
                title="Toggle Visibility"
                className="p-0.5 rounded hover:bg-slate-700"
              >
                {node.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onUpdateNode(id, { locked: !node.locked }); }}
                title="Lock / Unlock"
                className="p-0.5 rounded hover:bg-slate-700"
              >
                {node.locked ? <Lock className="w-3 h-3 text-amber-400" /> : <Unlock className="w-3 h-3" />}
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onDuplicateNode(id); }}
                title="Duplicate"
                className="p-0.5 rounded hover:bg-slate-700"
              >
                <Copy className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onDeleteNode(id); }}
                title="Delete"
                className="p-0.5 rounded hover:bg-rose-900/60 text-rose-400"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          </div>
          {node.children && node.children.length > 0 && renderLayerTree(node.children, depth + 1)}
        </div>
      );
    });
  };

  return (
    <aside className="w-72 bg-[#141326] border-r border-slate-800 text-slate-200 flex flex-col shrink-0 select-none overflow-hidden">
      {/* 4 Penpot Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1.5 bg-[#0E0D1D] border-b border-slate-800 shrink-0">
        {(
          [
            { id: 'layers', icon: Layers, label: 'Layers' },
            { id: 'assets', icon: Blocks, label: 'Blocks' },
            { id: 'tokens', icon: Sparkles, label: 'Tokens' },
            { id: 'history', icon: History, label: 'History' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`py-1.5 rounded-lg text-[11px] font-semibold flex flex-col items-center gap-0.5 transition-colors ${
              tab === t.id ? 'bg-[#FF5F2E] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <t.icon className="w-3.5 h-3.5" />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: PAGES + LAYERS */}
      {tab === 'layers' && (
        <div className="flex-1 flex flex-col min-h-0">
          {/* Pages Sitemap */}
          <div className="p-2.5 border-b border-slate-800 max-h-52 overflow-y-auto shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <FolderKanban className="w-3.5 h-3.5" /> Pages ({project.pages.length})
              </span>
              <button
                type="button"
                onClick={onAddPage}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FF5F2E]/20 text-[#FF5F2E] text-[11px] font-bold hover:bg-[#FF5F2E]/30"
              >
                <FilePlus2 className="w-3 h-3" /> Page
              </button>
            </div>

            <div className="space-y-1">
              {project.pages.map((pg) => {
                const isAct = pg.id === activePage.id;
                return (
                  <div
                    key={pg.id}
                    onClick={() => onSelectPage(pg.id)}
                    className={`group flex items-center justify-between gap-1 px-2 py-1.5 rounded-lg text-xs cursor-pointer ${
                      isAct ? 'bg-slate-800 text-white font-semibold border border-[#FF5F2E]/40' : 'text-slate-400 hover:bg-slate-800/60'
                    }`}
                  >
                    <input
                      type="text"
                      value={pg.name}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => onRenamePage(pg.id, e.target.value)}
                      className="bg-transparent border-0 outline-none w-full text-xs text-inherit truncate"
                    />
                    <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); onDuplicatePage(pg.id); }}
                        title="Duplicate Page"
                        className="p-0.5 hover:text-white"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                      {project.pages.length > 1 && (
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onDeletePage(pg.id); }}
                          title="Delete Page"
                          className="p-0.5 hover:text-rose-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layers Hierarchy */}
          <div className="px-3 py-2 border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>Layers · {activePage.name}</span>
            <span>{Object.keys(activePage.nodes).length}</span>
          </div>
          <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5">
            {activePage.rootIds.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                Empty canvas. Draw shapes from the top toolbar or insert Web Blocks!
              </div>
            ) : (
              renderLayerTree(activePage.rootIds)
            )}
          </div>
        </div>
      )}

      {/* TAB 2: WEB BLOCKS, COMPONENTS & EXISTING IMAGES */}
      {tab === 'assets' && (
        <div className="flex-1 overflow-y-auto p-3 space-y-5 text-xs">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Blocks className="w-3.5 h-3.5 text-[#FF5F2E]" /> Web Section Blocks
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {PENPOT_WEB_BLOCKS.map((blk) => (
                <button
                  key={blk.id}
                  type="button"
                  onClick={() => onInsertWebBlock(blk.id)}
                  className="text-left p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-[#FF5F2E] transition-colors"
                >
                  <div className="font-bold text-slate-100 flex items-center justify-between">
                    <span>{blk.label}</span>
                    <Plus className="w-3.5 h-3.5 text-[#FF5F2E]" />
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{blk.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Box className="w-3.5 h-3.5 text-emerald-400" /> Reusable Components ({project.components.length})
            </div>
            <div className="space-y-1.5">
              {project.components.map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => onInstantiateComponent(comp.id)}
                  className="w-full text-left px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-400 flex items-center justify-between"
                >
                  <span className="font-semibold truncate">{comp.name}</span>
                  <span className="text-[10px] text-emerald-400">+ Insert</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-sky-400" /> Color Palette Library
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.colorLibrary.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onApplyColorAsset(c.color)}
                  title={`${c.name} (${c.color}) — Click to apply to selected`}
                  className="w-7 h-7 rounded-lg border border-white/20 hover:scale-110 transition-transform"
                  style={{ backgroundColor: c.color }}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-amber-400" /> Existing Template Images
            </div>
            <div className="relative mb-2">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={imgSearch}
                onChange={(e) => setImgSearch(e.target.value)}
                placeholder="Filter by industry (hospital, saas...)"
                className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {mediaItems.map((m) => (
                <button
                  key={m.url}
                  type="button"
                  onClick={() => onInsertImageUrl(m.url, m.label)}
                  className="group rounded-lg overflow-hidden border border-slate-800 hover:border-[#FF5F2E] bg-slate-900 text-left"
                >
                  <img src={m.url} alt={m.label} loading="lazy" className="w-full h-16 object-cover" />
                  <div className="p-1 text-[10px] text-slate-300 truncate">{m.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PENPOT DESIGN TOKENS */}
      {tab === 'tokens' && (
        <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Token Sets &amp; Themes
            </div>
            <div className="space-y-1.5">
              {project.tokenSets.map((set) => (
                <label
                  key={set.id}
                  className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer"
                >
                  <div>
                    <div className="font-semibold text-slate-100">{set.name}</div>
                    <div className="text-[10px] text-slate-400 uppercase">{set.theme}</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={set.active}
                    onChange={(e) =>
                      onUpdateProject((p) => ({
                        ...p,
                        tokenSets: p.tokenSets.map((s) => (s.id === set.id ? { ...s, active: e.target.checked } : s)),
                      }))
                    }
                    className="accent-[#FF5F2E]"
                  />
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Design Tokens ({project.tokens.length})
            </div>
            <div className="space-y-1.5">
              {project.tokens.map((tok) => (
                <div key={tok.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-slate-100 truncate">{tok.name}</div>
                    <div className="text-[10px] text-slate-500">{tok.type}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {tok.type === 'color' && (
                      <input
                        type="color"
                        value={tok.value.startsWith('#') ? tok.value : '#FF5F2E'}
                        onChange={(e) =>
                          onUpdateProject((p) => ({
                            ...p,
                            tokens: p.tokens.map((t) => (t.id === tok.id ? { ...t, value: e.target.value } : t)),
                          }))
                        }
                        className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
                      />
                    )}
                    <input
                      type="text"
                      value={tok.value}
                      onChange={(e) =>
                        onUpdateProject((p) => ({
                          ...p,
                          tokens: p.tokens.map((t) => (t.id === tok.id ? { ...t, value: e.target.value } : t)),
                        }))
                      }
                      className="w-20 px-1.5 py-1 rounded bg-slate-950 border border-slate-700 text-[11px] font-mono text-slate-200"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Token */}
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="font-bold text-slate-200">Create Token</div>
            <input
              type="text"
              placeholder="e.g. color.highlight"
              value={newTokName}
              onChange={(e) => setNewTokName(e.target.value)}
              className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-xs"
            />
            <div className="flex gap-1.5">
              <select
                value={newTokType}
                onChange={(e) => setNewTokType(e.target.value as PenpotTokenType)}
                className="px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-xs"
              >
                <option value="color">color</option>
                <option value="spacing">spacing</option>
                <option value="radius">radius</option>
                <option value="fontSize">fontSize</option>
              </select>
              <input
                type="text"
                value={newTokVal}
                onChange={(e) => setNewTokVal(e.target.value)}
                className="flex-1 px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-xs font-mono"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (!newTokName.trim()) return;
                const activeSet = project.tokenSets.find((s) => s.active) || project.tokenSets[0];
                onUpdateProject((p) => ({
                  ...p,
                  tokens: [
                    ...p.tokens,
                    { id: uid('tok'), name: newTokName.trim(), type: newTokType, value: newTokVal, setId: activeSet.id },
                  ],
                }));
                setNewTokName('');
              }}
              className="w-full py-1.5 rounded-lg bg-[#FF5F2E] text-white font-bold"
            >
              + Add Token
            </button>
          </div>

          {/* W3C DTCG Import / Export */}
          <div className="space-y-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTokenJsonDraft(exportW3CTokensJson(project));
                  setShowTokenJson((s) => !s);
                }}
                className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold flex items-center justify-center gap-1"
              >
                <Download className="w-3 h-3" /> W3C JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    const updated = importW3CTokensJson(tokenJsonDraft, project);
                    onUpdateProject(() => updated);
                    setShowTokenJson(false);
                  } catch {
                    // ignore invalid JSON
                  }
                }}
                className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 font-semibold flex items-center justify-center gap-1"
              >
                <Upload className="w-3 h-3" /> Import
              </button>
            </div>
            {showTokenJson && (
              <textarea
                rows={7}
                value={tokenJsonDraft}
                onChange={(e) => setTokenJsonDraft(e.target.value)}
                className="w-full p-2 rounded-lg bg-slate-950 border border-slate-700 font-mono text-[10px] text-emerald-300"
              />
            )}
          </div>
        </div>
      )}

      {/* TAB 4: VERSIONS & COMMENTS */}
      {tab === 'history' && (
        <div className="flex-1 overflow-y-auto p-3 space-y-5 text-xs">
          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Version Snapshots ({project.versions.length})
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="Snapshot label..."
                value={snapLabel}
                onChange={(e) => setSnapLabel(e.target.value)}
                className="flex-1 px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  onSaveSnapshot(snapLabel.trim() || `Checkpoint ${project.versions.length + 1}`);
                  setSnapLabel('');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#FF5F2E] text-white font-bold"
              >
                Save
              </button>
            </div>
            <div className="space-y-1.5">
              {project.versions.map((v) => (
                <div key={v.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{v.label}</div>
                    <div className="text-[10px] text-slate-500">{new Date(v.createdAt).toLocaleTimeString()}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRestoreSnapshot(v.id)}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-[#FF5F2E] text-[10px] font-bold"
                  >
                    Restore
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Canvas Comments ({project.comments.length})
            </div>
            {project.comments.length === 0 ? (
              <p className="text-slate-500">Select the Comment Pin tool (C) and click anywhere on the canvas to leave feedback.</p>
            ) : (
              project.comments.map((cm) => (
                <div key={cm.id} className="p-2 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-200">{cm.author}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateProject((p) => ({
                          ...p,
                          comments: p.comments.map((x) => (x.id === cm.id ? { ...x, resolved: !x.resolved } : x)),
                        }))
                      }
                      className={`text-[10px] font-bold ${cm.resolved ? 'text-emerald-400' : 'text-amber-400'}`}
                    >
                      {cm.resolved ? 'Resolved ✓' : 'Resolve'}
                    </button>
                  </div>
                  <p className="text-slate-300">{cm.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
