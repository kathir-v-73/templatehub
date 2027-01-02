import React, { useRef, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import {
  fillToCss,
  nodeToSvgPath,
  radiusToCss,
  resolveTokenValue,
  shadowsToCss,
} from './penpotEngine';
import {
  PenpotNode,
  PenpotPage,
  PenpotPathPoint,
  PenpotProject,
  PenpotTool,
} from './penpotTypes';

interface PenpotCanvasProps {
  project: PenpotProject;
  activePage: PenpotPage;
  tool: PenpotTool;
  zoom: number;
  showRulers: boolean;
  prototypeMode: boolean;
  selectedIds: string[];
  pathDraft: PenpotPathPoint[];
  onAddPathPoint: (pt: PenpotPathPoint) => void;
  onFinishPath: () => void;
  onSelectNode: (nodeId: string | null, additive?: boolean) => void;
  onUpdateNode: (nodeId: string, patch: Partial<PenpotNode>) => void;
  onCreateShapeAt: (type: PenpotTool, x: number, y: number) => void;
  onAddCommentAt: (x: number, y: number, text: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export const PenpotCanvas: React.FC<PenpotCanvasProps> = ({
  project,
  activePage,
  tool,
  zoom,
  showRulers,
  prototypeMode,
  selectedIds,
  pathDraft,
  onAddPathPoint,
  onFinishPath,
  onSelectNode,
  onUpdateNode,
  onCreateShapeAt,
  onAddCommentAt,
  onNavigatePage,
}) => {
  const boardRef = useRef<HTMLDivElement>(null);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [dragState, setDragState] = useState<{
    mode: 'move' | 'resize';
    nodeId: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const scale = zoom / 100;

  const toCanvasCoords = (clientX: number, clientY: number) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return { x: 40, y: 40 };
    return {
      x: Math.round((clientX - rect.left) / scale),
      y: Math.round((clientY - rect.top) / scale),
    };
  };

  const handleBoardMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prototypeMode) return;
    const { x, y } = toCanvasCoords(e.clientX, e.clientY);

    if (tool === 'path') {
      onAddPathPoint({ x, y });
      return;
    }

    if (tool === 'comment') {
      const text = window.prompt('Add design review comment:');
      if (text && text.trim()) onAddCommentAt(x, y, text.trim());
      return;
    }

    if (tool !== 'select') {
      onCreateShapeAt(tool, x, y);
      return;
    }

    if (e.target === boardRef.current) {
      onSelectNode(null, false);
      setEditingTextId(null);
    }
  };

  const handleBoardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragState || prototypeMode) return;
    const dx = Math.round((e.clientX - dragState.startX) / scale);
    const dy = Math.round((e.clientY - dragState.startY) / scale);
    if (dragState.mode === 'move') {
      onUpdateNode(dragState.nodeId, {
        x: Math.round(dragState.origX + dx),
        y: Math.round(dragState.origY + dy),
      });
    } else {
      onUpdateNode(dragState.nodeId, {
        width: Math.max(24, Math.round(dragState.origW + dx)),
        height: Math.max(20, Math.round(dragState.origH + dy)),
      });
    }
  };

  const handleBoardMouseUp = () => {
    setDragState(null);
  };

  const renderNode = (nodeId: string, parentLayoutMode?: 'none' | 'flex' | 'grid'): React.ReactNode => {
    const node = activePage.nodes[nodeId];
    if (!node || !node.visible) return null;

    const isSel = !prototypeMode && selectedIds.includes(node.id);
    const isFlowChild = parentLayoutMode === 'flex' || parentLayoutMode === 'grid';

    const resolvedFill = resolveTokenValue(project, node.tokenBindings?.fill);
    const bgStyle = resolvedFill || fillToCss(node.fills[0]);
    const stroke = node.strokes[0];
    const resolvedRad = resolveTokenValue(project, node.tokenBindings?.radius);
    const radiusStyle = resolvedRad || radiusToCss(node);

    const layoutStyle: React.CSSProperties =
      node.layout?.mode === 'flex'
        ? {
            display: 'flex',
            flexDirection: node.layout.flexDirection,
            flexWrap: node.layout.flexWrap,
            justifyContent: node.layout.justifyContent,
            alignItems: node.layout.alignItems,
            gap: `${node.layout.gap}px`,
            padding: `${node.layout.paddingTop}px ${node.layout.paddingRight}px ${node.layout.paddingBottom}px ${node.layout.paddingLeft}px`,
          }
        : node.layout?.mode === 'grid'
        ? {
            display: 'grid',
            gridTemplateColumns: `repeat(${node.layout.gridCols}, minmax(0, 1fr))`,
            gap: `${node.layout.gap}px`,
            padding: `${node.layout.paddingTop}px ${node.layout.paddingRight}px ${node.layout.paddingBottom}px ${node.layout.paddingLeft}px`,
          }
        : {};

    const hasNav = node.interactions.some((i) => i.action === 'navigate' || i.action === 'external-url');

    const baseStyle: React.CSSProperties = {
      position: isFlowChild ? 'relative' : 'absolute',
      left: isFlowChild ? undefined : node.x,
      top: isFlowChild ? undefined : node.y,
      width: node.width,
      minHeight: node.height,
      height: node.layout && node.layout.mode !== 'none' ? 'auto' : node.height,
      transform: node.rotation ? `rotate(${node.rotation}deg)` : undefined,
      opacity: node.opacity,
      mixBlendMode: node.blendMode,
      borderRadius: radiusStyle,
      boxShadow: shadowsToCss(node),
      filter: node.blur > 0 ? `blur(${node.blur}px)` : undefined,
      backdropFilter: node.backdropBlur > 0 ? `blur(${node.backdropBlur}px)` : undefined,
      border: stroke ? `${stroke.width}px ${stroke.style} ${stroke.color}` : undefined,
      background: node.type === 'text' || node.type === 'path' || node.type === 'bool' ? 'transparent' : bgStyle,
      outline: isSel ? '2px solid #FF5F2E' : undefined,
      outlineOffset: isSel ? '1px' : undefined,
      cursor: prototypeMode ? (hasNav ? 'pointer' : 'default') : node.locked ? 'not-allowed' : 'move',
      boxSizing: 'border-box',
      ...layoutStyle,
    };

    const onNodeClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (prototypeMode) {
        const nav = node.interactions.find((i) => i.trigger === 'click');
        if (nav?.action === 'navigate' && nav.targetPageId) {
          onNavigatePage(nav.targetPageId);
        } else if (nav?.action === 'external-url' && nav.url) {
          window.open(nav.url, '_blank', 'noopener,noreferrer');
        }
        return;
      }
      if (tool !== 'select') return;
      onSelectNode(node.id, e.shiftKey);
    };

    const onNodeMouseDown = (e: React.MouseEvent) => {
      if (prototypeMode || tool !== 'select' || node.locked || isFlowChild) return;
      e.stopPropagation();
      onSelectNode(node.id, e.shiftKey);
      setDragState({
        mode: 'move',
        nodeId: node.id,
        startX: e.clientX,
        startY: e.clientY,
        origX: node.x,
        origY: node.y,
        origW: node.width,
        origH: node.height,
      });
    };

    return (
      <div
        key={node.id}
        style={baseStyle}
        onClick={onNodeClick}
        onMouseDown={onNodeMouseDown}
        onDoubleClick={(e) => {
          if (!prototypeMode && node.type === 'text') {
            e.stopPropagation();
            setEditingTextId(node.id);
          }
        }}
      >
        {node.type === 'text' && node.text && (
          editingTextId === node.id ? (
            <textarea
              autoFocus
              value={node.text.content}
              onChange={(e) => onUpdateNode(node.id, { text: { ...node.text!, content: e.target.value } })}
              onBlur={() => setEditingTextId(null)}
              style={{
                width: '100%',
                height: '100%',
                background: 'rgba(255,95,46,0.08)',
                border: '1px dashed #FF5F2E',
                outline: 'none',
                resize: 'none',
                fontFamily: node.text.fontFamily,
                fontSize: node.text.fontSize,
                fontWeight: node.text.fontWeight,
                lineHeight: node.text.lineHeight,
                color: resolveTokenValue(project, node.tokenBindings?.text) || node.fills[0]?.color || '#0F172A',
              }}
            />
          ) : (
            <div
              style={{
                width: '100%',
                fontFamily: node.text.fontFamily,
                fontSize: resolveTokenValue(project, node.tokenBindings?.fontSize) || node.text.fontSize,
                fontWeight: node.text.fontWeight,
                lineHeight: node.text.lineHeight,
                letterSpacing: `${node.text.letterSpacing}px`,
                textAlign: node.text.textAlign,
                textTransform: node.text.textTransform,
                textDecoration: node.text.textDecoration,
                color: resolveTokenValue(project, node.tokenBindings?.text) || node.fills[0]?.color || '#0F172A',
                wordBreak: 'break-word',
              }}
            >
              {node.text.content}
            </div>
          )
        )}

        {node.type === 'image' && (
          <img
            src={node.imageUrl || '/images/open-source/saas/1.jpg'}
            alt={node.name}
            draggable={false}
            style={{
              width: '100%',
              height: '100%',
              objectFit: node.imageFit || 'cover',
              borderRadius: radiusStyle,
              display: 'block',
            }}
          />
        )}

        {(node.type === 'path' || node.type === 'bool') && (
          <svg width={node.width} height={node.height} viewBox={`0 0 ${node.width} ${node.height}`} style={{ overflow: 'visible', display: 'block' }}>
            <path
              d={node.svgPathData || nodeToSvgPath(node, node.x, node.y)}
              fill={resolvedFill || node.fills[0]?.color || '#FF5F2E'}
              fillRule={node.boolOp === 'exclusion' ? 'evenodd' : 'nonzero'}
              stroke={stroke?.color || (node.type === 'path' && !node.pathClosed ? '#FF5F2E' : 'none')}
              strokeWidth={stroke?.width || (node.type === 'path' && !node.pathClosed ? 3 : 0)}
            />
          </svg>
        )}

        {node.children && node.children.map((cid) => renderNode(cid, node.layout?.mode))}

        {/* Resize Handle */}
        {isSel && !node.locked && (
          <div
            onMouseDown={(e) => {
              e.stopPropagation();
              setDragState({
                mode: 'resize',
                nodeId: node.id,
                startX: e.clientX,
                startY: e.clientY,
                origX: node.x,
                origY: node.y,
                origW: node.width,
                origH: node.height,
              });
            }}
            title="Drag to resize"
            className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 rounded-sm bg-white border-2 border-[#FF5F2E] cursor-nwse-resize z-30"
          />
        )}
      </div>
    );
  };

  const pageComments = project.comments.filter((c) => c.pageId === activePage.id);

  return (
    <div
      className="flex-1 overflow-auto bg-[#1D1C31] relative flex justify-center p-8"
      onMouseMove={handleBoardMouseMove}
      onMouseUp={handleBoardMouseUp}
    >
      <div className="relative" style={{ width: activePage.width * scale, height: activePage.height * scale }}>
        {/* Pixel Rulers */}
        {showRulers && !prototypeMode && (
          <>
            <div
              className="absolute -top-5 left-0 right-0 h-5 bg-[#111022] border-b border-slate-700 flex text-[9px] font-mono text-slate-400 select-none overflow-hidden"
              style={{ width: activePage.width * scale }}
            >
              {Array.from({ length: Math.ceil(activePage.width / 100) }).map((_, i) => (
                <div key={i} style={{ width: 100 * scale }} className="border-l border-slate-700 pl-1 shrink-0">
                  {i * 100}
                </div>
              ))}
            </div>
            <div
              className="absolute top-0 -left-6 bottom-0 w-6 bg-[#111022] border-r border-slate-700 flex flex-col text-[9px] font-mono text-slate-400 select-none overflow-hidden"
              style={{ height: activePage.height * scale }}
            >
              {Array.from({ length: Math.ceil(activePage.height / 100) }).map((_, i) => (
                <div key={i} style={{ height: 100 * scale }} className="border-t border-slate-700 pt-0.5 pl-0.5 shrink-0">
                  {i * 100}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Scaled Artboard Canvas */}
        <div
          ref={boardRef}
          onMouseDown={handleBoardMouseDown}
          style={{
            width: activePage.width,
            height: activePage.height,
            background: activePage.background,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            cursor: tool === 'select' ? 'default' : 'crosshair',
          }}
          className="relative shadow-2xl overflow-hidden rounded-lg"
        >
          {/* 12-Column Layout Grid Overlay */}
          {activePage.gridEnabled && !prototypeMode && (
            <div
              className="pointer-events-none absolute inset-0 z-10 px-10 grid gap-4"
              style={{ gridTemplateColumns: `repeat(${activePage.gridColumns}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: activePage.gridColumns }).map((_, i) => (
                <div key={i} className="bg-[#FF5F2E]/[0.07] border-x border-[#FF5F2E]/15 h-full" />
              ))}
            </div>
          )}

          {/* Guides */}
          {!prototypeMode &&
            activePage.guides.map((g) =>
              g.axis === 'x' ? (
                <div
                  key={g.id}
                  className="pointer-events-none absolute top-0 bottom-0 w-px bg-cyan-400/45 z-10"
                  style={{ left: g.position }}
                />
              ) : (
                <div
                  key={g.id}
                  className="pointer-events-none absolute left-0 right-0 h-px bg-cyan-400/45 z-10"
                  style={{ top: g.position }}
                />
              )
            )}

          {/* Render Root Nodes */}
          {activePage.rootIds.map((id) => renderNode(id, 'none'))}

          {/* Live Pen / Bezier Path Draft Overlay */}
          {tool === 'path' && pathDraft.length > 0 && (
            <svg className="pointer-events-none absolute inset-0 z-30" width={activePage.width} height={activePage.height}>
              <polyline
                fill="none"
                stroke="#FF5F2E"
                strokeWidth={2.5}
                points={pathDraft.map((p) => `${p.x},${p.y}`).join(' ')}
              />
              {pathDraft.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={5} fill="#FFFFFF" stroke="#FF5F2E" strokeWidth={2} />
              ))}
            </svg>
          )}

          {/* Path Finish Floating Prompt */}
          {tool === 'path' && pathDraft.length >= 2 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onFinishPath();
              }}
              className="absolute top-3 left-1/2 -translate-x-1/2 z-40 px-3 py-1.5 rounded-full bg-[#FF5F2E] text-white text-xs font-bold shadow-lg"
            >
              Finish Vector Path ({pathDraft.length} pts)
            </button>
          )}

          {/* Comment Pins */}
          {!prototypeMode &&
            pageComments.map((cm) => (
              <div
                key={cm.id}
                title={`${cm.author}: ${cm.text}`}
                style={{ left: cm.x, top: cm.y }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-40 w-7 h-7 rounded-full flex items-center justify-center shadow-lg border-2 border-white ${
                  cm.resolved ? 'bg-emerald-500' : 'bg-[#FF5F2E]'
                } text-white`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
