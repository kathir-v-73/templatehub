import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Circle,
  Download,
  FolderOpen,
  Frame,
  Grid3X3,
  Image as ImageIcon,
  MessageSquare,
  Monitor,
  MousePointer,
  PenTool,
  Play,
  Redo2,
  Ruler,
  Save,
  Smartphone,
  Square,
  Tablet,
  Type,
  Undo2,
  X,
} from 'lucide-react';
import { ALL_DOMAINS, ALL_TEMPLATES_META, CATEGORIES, getTemplateDocument } from '../data';
import {
  alignNodes,
  AlignCommand,
  createBooleanComposite,
  exportPageSvg,
  exportPenpotProjectZip,
  uid,
} from '../studio/penpot/penpotEngine';
import {
  convertTemplateDocToPenpot,
  createBlankPenpotProject,
  insertWebBlockIntoPage,
  loadPenpotProject,
  makeNode,
  PenpotWebBlockMeta,
  savePenpotProject,
} from '../studio/penpot/penpotTemplates';
import {
  PenpotBoolOp,
  PenpotNode,
  PenpotPage,
  PenpotPathPoint,
  PenpotProject,
  PenpotTool,
} from '../studio/penpot/penpotTypes';
import { PenpotLeftSidebar } from '../studio/penpot/PenpotLeftSidebar';
import { PenpotCanvas } from '../studio/penpot/PenpotCanvas';
import { PenpotRightInspector } from '../studio/penpot/PenpotRightInspector';

export const DesignOwnWebsitePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const templateParam = searchParams.get('template');
  const projectParam = searchParams.get('project');

  const [project, setProject] = useState<PenpotProject>(() => {
    if (projectParam) {
      const saved = loadPenpotProject(projectParam);
      if (saved) return saved;
    }
    if (templateParam) {
      const savedTpl = loadPenpotProject(`pp-${templateParam}`);
      if (savedTpl) return savedTpl;
      const doc = getTemplateDocument(templateParam);
      if (doc) return convertTemplateDocToPenpot(doc);
    }
    return createBlankPenpotProject('My Custom Website');
  });

  const [past, setPast] = useState<PenpotProject[]>([]);
  const [future, setFuture] = useState<PenpotProject[]>([]);
  const [tool, setTool] = useState<PenpotTool>('select');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [zoom, setZoom] = useState(85);
  const [showRulers, setShowRulers] = useState(true);
  const [prototypeMode, setPrototypeMode] = useState(false);
  const [pathDraft, setPathDraft] = useState<PenpotPathPoint[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showTemplatePicker, setShowTemplatePicker] = useState(false);
  const [tplCatFilter, setTplCatFilter] = useState('all');
  const [tplSearch, setTplSearch] = useState('');
  const [imagePickerNodeId, setImagePickerNodeId] = useState<string | null>(null);

  useEffect(() => {
    if (templateParam) {
      const saved = loadPenpotProject(`pp-${templateParam}`);
      if (saved) {
        setProject(saved);
        return;
      }
      const doc = getTemplateDocument(templateParam);
      if (doc) setProject(convertTemplateDocToPenpot(doc));
    }
  }, [templateParam]);

  const activePage = useMemo(
    () => project.pages.find((p) => p.id === project.activePageId) || project.pages[0],
    [project]
  );

  const selectedNodes = useMemo(
    () => selectedIds.map((id) => activePage.nodes[id]).filter(Boolean),
    [selectedIds, activePage]
  );

  const commitProject = useCallback((updater: (prev: PenpotProject) => PenpotProject) => {
    setProject((prev) => {
      const next = updater(prev);
      setPast((p) => [...p.slice(-20), prev]);
      setFuture([]);
      savePenpotProject(next);
      return next;
    });
  }, []);

  const updateActivePage = useCallback(
    (updater: (page: PenpotPage) => PenpotPage) => {
      commitProject((proj) => ({
        ...proj,
        pages: proj.pages.map((pg) => (pg.id === proj.activePageId ? updater(pg) : pg)),
      }));
    },
    [commitProject]
  );

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [project, ...f]);
    setProject(prev);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, project]);
    setProject(next);
  };

  // Keyboard shortcuts (Ctrl+Z, Ctrl+Y, Delete, Escape, Arrow Nudge)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if ((mod && e.key.toLowerCase() === 'y') || (mod && e.shiftKey && e.key.toLowerCase() === 'z')) {
        e.preventDefault();
        handleRedo();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedIds.length > 0) {
          e.preventDefault();
          selectedIds.forEach((id) => handleDeleteNode(id));
        }
      } else if (e.key === 'Escape') {
        setTool('select');
        setPathDraft([]);
        setSelectedIds([]);
      } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key) && selectedIds.length > 0) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 2;
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
        updateActivePage((pg) => {
          const nextNodes = { ...pg.nodes };
          selectedIds.forEach((id) => {
            if (nextNodes[id]) nextNodes[id] = { ...nextNodes[id], x: nextNodes[id].x + dx, y: nextNodes[id].y + dy };
          });
          return { ...pg, nodes: nextNodes };
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleUpdateNode = (nodeId: string, patch: Partial<PenpotNode>) => {
    updateActivePage((pg) => ({
      ...pg,
      nodes: { ...pg.nodes, [nodeId]: { ...pg.nodes[nodeId], ...patch } },
    }));
  };

  const handleDeleteNode = (nodeId: string) => {
    updateActivePage((pg) => {
      const node = pg.nodes[nodeId];
      if (!node) return pg;
      const nextNodes = { ...pg.nodes };
      delete nextNodes[nodeId];
      if (node.parentId && nextNodes[node.parentId]) {
        const p = nextNodes[node.parentId];
        nextNodes[node.parentId] = { ...p, children: (p.children || []).filter((id) => id !== nodeId) };
      }
      return { ...pg, nodes: nextNodes, rootIds: pg.rootIds.filter((id) => id !== nodeId) };
    });
    setSelectedIds((prev) => prev.filter((id) => id !== nodeId));
  };

  const handleDuplicateNode = (nodeId: string) => {
    const src = activePage.nodes[nodeId];
    if (!src) return;
    const copyId = uid(src.type);
    const copy: PenpotNode = { ...JSON.parse(JSON.stringify(src)), id: copyId, name: `${src.name} Copy`, x: src.x + 24, y: src.y + 24, children: [] };
    updateActivePage((pg) => {
      const nextNodes = { ...pg.nodes, [copyId]: copy };
      if (src.parentId && nextNodes[src.parentId]) {
        const p = nextNodes[src.parentId];
        nextNodes[src.parentId] = { ...p, children: [...(p.children || []), copyId] };
        return { ...pg, nodes: nextNodes };
      }
      return { ...pg, nodes: nextNodes, rootIds: [...pg.rootIds, copyId] };
    });
    setSelectedIds([copyId]);
  };

  const handleMoveNodeOrder = (nodeId: string, dir: 'up' | 'down') => {
    updateActivePage((pg) => {
      const idx = pg.rootIds.indexOf(nodeId);
      if (idx === -1) return pg;
      const next = [...pg.rootIds];
      const swapIdx = dir === 'up' ? Math.min(next.length - 1, idx + 1) : Math.max(0, idx - 1);
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      return { ...pg, rootIds: next };
    });
  };

  const handleCreateShapeAt = (shapeTool: PenpotTool, x: number, y: number) => {
    let created: PenpotNode;
    if (shapeTool === 'frame') {
      created = makeNode({
        type: 'frame',
        name: 'Board / Flex Frame',
        x,
        y,
        width: 480,
        height: 240,
        fills: [{ id: uid('f'), type: 'solid', color: '#FFFFFF', opacity: 1 }],
        strokes: [{ id: uid('s'), color: '#CBD5E1', width: 1, opacity: 1, style: 'solid', align: 'inside' }],
        layout: { mode: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start', alignItems: 'center', gap: 16, gridCols: 2, gridRows: 1, paddingTop: 20, paddingRight: 20, paddingBottom: 20, paddingLeft: 20 },
      });
    } else if (shapeTool === 'ellipse') {
      created = makeNode({
        type: 'ellipse',
        name: 'Ellipse',
        x,
        y,
        width: 140,
        height: 140,
        fills: [{ id: uid('f'), type: 'solid', color: '#FF5F2E', opacity: 1 }],
      });
    } else if (shapeTool === 'text') {
      created = makeNode({
        type: 'text',
        name: 'Text Layer',
        x,
        y,
        width: 320,
        height: 44,
        fills: [{ id: uid('f'), type: 'solid', color: '#1B1934', opacity: 1 }],
        text: {
          content: 'Double-click to edit text',
          fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
          fontSize: 24,
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: 0,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      });
    } else if (shapeTool === 'image') {
      created = makeNode({
        type: 'image',
        name: 'Image Frame',
        x,
        y,
        width: 340,
        height: 220,
        imageUrl: '/images/open-source/saas/1.jpg',
      });
    } else {
      created = makeNode({
        type: 'rect',
        name: 'Rectangle',
        x,
        y,
        width: 220,
        height: 120,
        fills: [{ id: uid('f'), type: 'solid', color: '#1B1934', opacity: 1 }],
      });
    }

    updateActivePage((pg) => ({
      ...pg,
      nodes: { ...pg.nodes, [created.id]: created },
      rootIds: [...pg.rootIds, created.id],
    }));
    setSelectedIds([created.id]);
    setTool('select');
  };

  const handleFinishPath = () => {
    if (pathDraft.length < 2) return;
    const minX = Math.min(...pathDraft.map((p) => p.x));
    const minY = Math.min(...pathDraft.map((p) => p.y));
    const maxX = Math.max(...pathDraft.map((p) => p.x));
    const maxY = Math.max(...pathDraft.map((p) => p.y));
    const relPts = pathDraft.map((p) => ({ x: p.x - minX, y: p.y - minY }));
    const node = makeNode({
      type: 'path',
      name: 'Vector Path',
      x: minX,
      y: minY,
      width: Math.max(20, maxX - minX),
      height: Math.max(20, maxY - minY),
      pathPoints: relPts,
      pathClosed: true,
      fills: [{ id: uid('f'), type: 'solid', color: '#FF5F2E', opacity: 0.85 }],
    });
    updateActivePage((pg) => ({
      ...pg,
      nodes: { ...pg.nodes, [node.id]: node },
      rootIds: [...pg.rootIds, node.id],
    }));
    setPathDraft([]);
    setSelectedIds([node.id]);
    setTool('select');
  };

  const handleInsertWebBlock = (blockId: PenpotWebBlockMeta['id']) => {
    const targetPages = project.pages.map((p) => ({ id: p.id, label: p.name }));
    const res = insertWebBlockIntoPage(activePage, blockId, {
      brandName: project.name,
      targetPages,
    });
    updateActivePage(() => res.page);
    setSelectedIds([res.frameId]);
  };

  const handleDownloadZip = async () => {
    const blob = await exportPenpotProjectZip(project);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-website.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadSvg = () => {
    const svg = exportPageSvg(activePage, project);
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePage.slug}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredTemplates = useMemo(() => {
    const q = tplSearch.trim().toLowerCase();
    return ALL_TEMPLATES_META.filter(
      (t) =>
        (tplCatFilter === 'all' || t.categoryId === tplCatFilter) &&
        (!q || t.brandName.toLowerCase().includes(q) || t.domainName.toLowerCase().includes(q) || t.id.toLowerCase().includes(q))
    );
  }, [tplCatFilter, tplSearch]);

  return (
    <div className="h-screen flex flex-col bg-[#0E0D1D] text-slate-100 overflow-hidden">
      {/* Top Penpot Workspace Bar */}
      <header className="h-14 px-3 border-b border-slate-800 bg-[#141326] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            to="/"
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-300"
            title="Back to A² TemplateHub"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <input
              type="text"
              value={project.name}
              onChange={(e) => commitProject((p) => ({ ...p, name: e.target.value }))}
              aria-label="Website project name"
              className="bg-transparent font-display font-bold text-sm text-white outline-none border-b border-transparent focus:border-[#FF5F2E] w-44 sm:w-56 truncate"
            />
            <div className="text-[10px] font-mono text-[#FF5F2E]">Design Your Own Website · Penpot Engine</div>
          </div>

          <button
            type="button"
            onClick={() => setShowTemplatePicker(true)}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 ml-1"
          >
            <FolderOpen className="w-3.5 h-3.5 text-[#FF5F2E]" /> Load / Redesign 250 Templates
          </button>
        </div>

        {/* Penpot Creation Toolbar */}
        <div className="flex items-center gap-1 bg-[#0E0D1D] p-1 rounded-xl border border-slate-800">
          {(
            [
              { id: 'select', icon: MousePointer, title: 'Select / Move (V)' },
              { id: 'frame', icon: Frame, title: 'Flex / Grid Frame (B)' },
              { id: 'rect', icon: Square, title: 'Rectangle (R)' },
              { id: 'ellipse', icon: Circle, title: 'Ellipse (E)' },
              { id: 'text', icon: Type, title: 'Text (T)' },
              { id: 'path', icon: PenTool, title: 'Vector Pen Tool (P)' },
              { id: 'image', icon: ImageIcon, title: 'Image (I)' },
              { id: 'comment', icon: MessageSquare, title: 'Comment Pin (C)' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              title={t.title}
              onClick={() => {
                setTool(t.id);
                setPrototypeMode(false);
              }}
              className={`p-2 rounded-lg transition-colors ${
                tool === t.id && !prototypeMode ? 'bg-[#FF5F2E] text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>

        {/* Right Controls: Undo/Redo, Viewport, Grid, Rulers, Play Prototype, Save, Export */}
        <div className="flex items-center gap-1.5">
          <button type="button" disabled={past.length === 0} onClick={handleUndo} title="Undo" className="p-1.5 rounded-lg hover:bg-slate-800 disabled:opacity-30">
            <Undo2 className="w-4 h-4" />
          </button>
          <button type="button" disabled={future.length === 0} onClick={handleRedo} title="Redo" className="p-1.5 rounded-lg hover:bg-slate-800 disabled:opacity-30">
            <Redo2 className="w-4 h-4" />
          </button>

          <div className="hidden xl:flex items-center gap-0.5 bg-[#0E0D1D] p-1 rounded-lg border border-slate-800">
            <button type="button" onClick={() => updateActivePage((pg) => ({ ...pg, width: 1200 }))} title="Desktop 1200px" className={`p-1 rounded ${activePage.width >= 1024 ? 'bg-slate-800 text-[#FF5F2E]' : 'text-slate-400'}`}>
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button type="button" onClick={() => updateActivePage((pg) => ({ ...pg, width: 768 }))} title="Tablet 768px" className={`p-1 rounded ${activePage.width === 768 ? 'bg-slate-800 text-[#FF5F2E]' : 'text-slate-400'}`}>
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button type="button" onClick={() => updateActivePage((pg) => ({ ...pg, width: 390 }))} title="Mobile 390px" className={`p-1 rounded ${activePage.width === 390 ? 'bg-slate-800 text-[#FF5F2E]' : 'text-slate-400'}`}>
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          <select
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="hidden sm:block px-2 py-1.5 rounded-lg bg-[#0E0D1D] border border-slate-800 text-xs font-mono"
          >
            {[50, 75, 85, 100, 125, 150].map((z) => (
              <option key={z} value={z}>{z}%</option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => updateActivePage((pg) => ({ ...pg, gridEnabled: !pg.gridEnabled }))}
            title="Toggle 12-Col Layout Grid"
            className={`p-1.5 rounded-lg border ${activePage.gridEnabled ? 'bg-[#FF5F2E] border-[#FF5F2E] text-white' : 'border-slate-800 text-slate-400'}`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowRulers((r) => !r)}
            title="Toggle Pixel Rulers"
            className={`hidden sm:inline-flex p-1.5 rounded-lg border ${showRulers ? 'bg-slate-800 border-slate-700 text-white' : 'border-slate-800 text-slate-400'}`}
          >
            <Ruler className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setPrototypeMode((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold ${
              prototypeMode ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Play className="w-3.5 h-3.5" /> {prototypeMode ? 'Playing' : 'Prototype'}
          </button>

          <button
            type="button"
            onClick={() => {
              savePenpotProject(project);
              setSavedNotice(true);
              setTimeout(() => setSavedNotice(false), 1500);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
          >
            {savedNotice ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Save className="w-3.5 h-3.5" />}
            <span className="hidden lg:inline">{savedNotice ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadSvg}
            title="Export Active Page SVG"
            className="hidden xl:inline-flex px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
          >
            SVG
          </button>

          <button
            type="button"
            onClick={handleDownloadZip}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FF5F2E] hover:opacity-95 text-white text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" /> Export ZIP
          </button>
        </div>
      </header>

      {/* Main 3-Pane Penpot Workspace */}
      <div className="flex-1 flex min-h-0">
        <PenpotLeftSidebar
          project={project}
          activePage={activePage}
          selectedIds={selectedIds}
          onSelectPage={(pageId) => {
            commitProject((p) => ({ ...p, activePageId: pageId }));
            setSelectedIds([]);
          }}
          onAddPage={() => {
            const newId = uid('pg');
            const num = project.pages.length + 1;
            const blank: PenpotPage = {
              id: newId,
              name: `Page ${num}`,
              slug: `page-${num}`,
              background: activePage.background,
              width: activePage.width,
              height: 980,
              nodes: {},
              rootIds: [],
              guides: [{ id: uid('g'), axis: 'x', position: 40 }],
              gridEnabled: false,
              gridSize: 16,
              gridColumns: 12,
            };
            commitProject((p) => ({ ...p, pages: [...p.pages, blank], activePageId: newId }));
          }}
          onDuplicatePage={(pageId) => {
            const src = project.pages.find((p) => p.id === pageId);
            if (!src) return;
            const copyId = uid('pg');
            const copy: PenpotPage = { ...JSON.parse(JSON.stringify(src)), id: copyId, name: `${src.name} Copy`, slug: `${src.slug}-copy` };
            commitProject((p) => ({ ...p, pages: [...p.pages, copy], activePageId: copyId }));
          }}
          onDeletePage={(pageId) => {
            if (project.pages.length <= 1) return;
            commitProject((p) => {
              const remaining = p.pages.filter((pg) => pg.id !== pageId);
              return { ...p, pages: remaining, activePageId: remaining[0].id };
            });
          }}
          onRenamePage={(pageId, name) => {
            commitProject((p) => ({
              ...p,
              pages: p.pages.map((pg) =>
                pg.id === pageId ? { ...pg, name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'page' } : pg
              ),
            }));
          }}
          onSelectNode={(id, additive) => {
            setSelectedIds((prev) => (additive ? (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]) : [id]));
          }}
          onUpdateNode={handleUpdateNode}
          onDeleteNode={handleDeleteNode}
          onDuplicateNode={handleDuplicateNode}
          onMoveNodeOrder={handleMoveNodeOrder}
          onInsertWebBlock={handleInsertWebBlock}
          onInsertImageUrl={(url, label) => {
            const imgNode = makeNode({ type: 'image', name: label, x: 60, y: 120, width: 380, height: 240, imageUrl: url });
            updateActivePage((pg) => ({ ...pg, nodes: { ...pg.nodes, [imgNode.id]: imgNode }, rootIds: [...pg.rootIds, imgNode.id] }));
            setSelectedIds([imgNode.id]);
          }}
          onInstantiateComponent={(compId) => {
            const comp = project.components.find((c) => c.id === compId);
            if (!comp) return;
            const inst = makeNode({ ...JSON.parse(JSON.stringify(comp.rootNode)), id: uid('inst'), name: `${comp.name} (Instance)`, x: 80, y: 120, componentId: comp.id });
            updateActivePage((pg) => ({ ...pg, nodes: { ...pg.nodes, [inst.id]: inst }, rootIds: [...pg.rootIds, inst.id] }));
            setSelectedIds([inst.id]);
          }}
          onApplyColorAsset={(hex) => {
            if (selectedIds.length === 0) return;
            selectedIds.forEach((id) => {
              const n = activePage.nodes[id];
              if (!n) return;
              const fills = [...n.fills];
              fills[0] = { ...(fills[0] || { id: uid('f'), type: 'solid', opacity: 1 }), color: hex };
              handleUpdateNode(id, { fills });
            });
          }}
          onUpdateProject={commitProject}
          onSaveSnapshot={(label) => {
            commitProject((p) => ({
              ...p,
              versions: [
                { id: uid('ver'), label, createdAt: new Date().toISOString(), pagesJson: JSON.stringify(p.pages) },
                ...p.versions,
              ],
            }));
          }}
          onRestoreSnapshot={(snapId) => {
            const snap = project.versions.find((v) => v.id === snapId);
            if (!snap) return;
            const pages = JSON.parse(snap.pagesJson) as PenpotPage[];
            commitProject((p) => ({ ...p, pages, activePageId: pages[0]?.id || p.activePageId }));
          }}
        />

        <PenpotCanvas
          project={project}
          activePage={activePage}
          tool={tool}
          zoom={zoom}
          showRulers={showRulers}
          prototypeMode={prototypeMode}
          selectedIds={selectedIds}
          pathDraft={pathDraft}
          onAddPathPoint={(pt) => setPathDraft((prev) => [...prev, pt])}
          onFinishPath={handleFinishPath}
          onSelectNode={(id, additive) => {
            if (!id) setSelectedIds([]);
            else setSelectedIds((prev) => (additive ? (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]) : [id]));
          }}
          onUpdateNode={handleUpdateNode}
          onCreateShapeAt={handleCreateShapeAt}
          onAddCommentAt={(x, y, text) => {
            commitProject((p) => ({
              ...p,
              comments: [
                ...p.comments,
                { id: uid('cm'), pageId: activePage.id, x, y, author: 'Designer', text, resolved: false, createdAt: new Date().toISOString() },
              ],
            }));
            setTool('select');
          }}
          onNavigatePage={(pageId) => {
            commitProject((p) => ({ ...p, activePageId: pageId }));
            setSelectedIds([]);
          }}
        />

        <PenpotRightInspector
          project={project}
          activePage={activePage}
          selectedNodes={selectedNodes}
          onUpdateNode={handleUpdateNode}
          onUpdatePage={(patch) => updateActivePage((pg) => ({ ...pg, ...patch }))}
          onAlign={(cmd: AlignCommand) => updateActivePage((pg) => alignNodes(pg, selectedIds, cmd))}
          onBooleanOp={(op: PenpotBoolOp) => {
            const res = createBooleanComposite(activePage, selectedIds, op);
            if (!res) return;
            updateActivePage(() => res.page);
            setSelectedIds([res.boolId]);
          }}
          onGroupSelected={() => {
            if (selectedNodes.length < 2) return;
            const minX = Math.min(...selectedNodes.map((s) => s.x));
            const minY = Math.min(...selectedNodes.map((s) => s.y));
            const maxX = Math.max(...selectedNodes.map((s) => s.x + s.width));
            const maxY = Math.max(...selectedNodes.map((s) => s.y + s.height));
            const grp = makeNode({
              type: 'group',
              name: 'Group',
              x: minX,
              y: minY,
              width: maxX - minX,
              height: maxY - minY,
              fills: [{ id: uid('f'), type: 'solid', color: '#FFFFFF', opacity: 0 }],
              children: selectedNodes.map((s) => s.id),
            });
            updateActivePage((pg) => {
              const nextNodes = { ...pg.nodes, [grp.id]: grp };
              selectedNodes.forEach((s) => {
                nextNodes[s.id] = { ...s, parentId: grp.id, x: s.x - minX, y: s.y - minY };
              });
              const selSet = new Set(selectedIds);
              return { ...pg, nodes: nextNodes, rootIds: [...pg.rootIds.filter((id) => !selSet.has(id)), grp.id] };
            });
            setSelectedIds([grp.id]);
          }}
          onCreateComponent={() => {
            const target = selectedNodes[0];
            if (!target) return;
            const compId = uid('comp');
            commitProject((p) => ({
              ...p,
              components: [...p.components, { id: compId, name: target.name, category: 'Custom', rootNode: JSON.parse(JSON.stringify(target)), descendants: {} }],
            }));
          }}
          onPickImageForNode={(nodeId) => setImagePickerNodeId(nodeId)}
        />
      </div>

      {/* Modal: Load & Redesign Any of the 250 Templates */}
      {showTemplatePicker && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141326] border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-lg text-white">Load &amp; Redesign Any of 250 Templates</h2>
                <p className="text-xs text-slate-400">Converts the template into multi-page Penpot boards with its existing images, tokens, and prototype links.</p>
              </div>
              <button type="button" onClick={() => setShowTemplatePicker(false)} className="p-1.5 rounded-lg hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 border-b border-slate-800 flex flex-wrap gap-2">
              <input
                type="text"
                value={tplSearch}
                onChange={(e) => setTplSearch(e.target.value)}
                placeholder="Search 250 templates (e.g. hospital, saas, fashion, resort)..."
                className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
              />
              <select
                value={tplCatFilter}
                onChange={(e) => setTplCatFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white"
              >
                <option value="all">All 10 Categories (250)</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} (25)</option>
                ))}
              </select>
            </div>
            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredTemplates.slice(0, 60).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    const doc = getTemplateDocument(t.id);
                    if (!doc) return;
                    const converted = convertTemplateDocToPenpot(doc);
                    setProject(converted);
                    savePenpotProject(converted);
                    setSelectedIds([]);
                    setShowTemplatePicker(false);
                  }}
                  className="text-left p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-[#FF5F2E] transition-colors"
                >
                  <div className="text-[10px] font-mono text-[#FF5F2E] uppercase">{t.categoryName} · {t.layoutName}</div>
                  <div className="font-bold text-sm text-white mt-0.5">{t.brandName}</div>
                  <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">{t.tagline}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Existing Image Picker for Selected Image Node */}
      {imagePickerNodeId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141326] border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[80vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-white">Select Existing Template Image</h3>
              <button type="button" onClick={() => setImagePickerNodeId(null)}><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {ALL_DOMAINS.slice(0, 24).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    handleUpdateNode(imagePickerNodeId, { imageUrl: `/images/open-source/${d.id}/1.jpg` });
                    setImagePickerNodeId(null);
                  }}
                  className="rounded-xl overflow-hidden border border-slate-800 hover:border-[#FF5F2E] bg-slate-900 text-left"
                >
                  <img src={`/images/open-source/${d.id}/1.jpg`} alt={d.name} className="w-full h-24 object-cover" />
                  <div className="p-1.5 text-[11px] font-semibold text-slate-200 truncate">{d.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
