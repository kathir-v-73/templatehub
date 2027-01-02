import JSZip from 'jszip';
import {
  PenpotBoolOp,
  PenpotFill,
  PenpotNode,
  PenpotPage,
  PenpotProject,
  PenpotToken,
} from './penpotTypes';

export function uid(prefix = 'pp'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36).slice(-4)}`;
}

// --- Penpot Color Math & Harmony Engine (ported from penpot/colorpicker/harmony.cljs) ---

export function hexToRgb(hex: string): [number, number, number] {
  const clean = (hex || '#000000').replace('#', '').trim();
  const norm =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const n = parseInt(norm, 16);
  if (Number.isNaN(n)) return [15, 23, 42];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function hexToHsl(hex: string): [number, number, number] {
  const [r0, g0, b0] = hexToRgb(hex);
  const r = r0 / 255;
  const g = g0 / 255;
  const b = b0 / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function hslToHex(h: number, s: number, l: number): string {
  const hNorm = (((h % 360) + 360) % 360) / 360;
  const sNorm = Math.max(0, Math.min(100, s)) / 100;
  const lNorm = Math.max(0, Math.min(100, l)) / 100;
  if (sNorm === 0) {
    const v = Math.round(lNorm * 255);
    return rgbToHex(v, v, v);
  }
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = lNorm < 0.5 ? lNorm * (1 + sNorm) : lNorm + sNorm - lNorm * sNorm;
  const p = 2 * lNorm - q;
  return rgbToHex(
    hue2rgb(p, q, hNorm + 1 / 3) * 255,
    hue2rgb(p, q, hNorm) * 255,
    hue2rgb(p, q, hNorm - 1 / 3) * 255
  );
}

export type HarmonyMode = 'complementary' | 'analogous' | 'triadic' | 'split' | 'tetradic';

export function computeColorHarmony(baseHex: string, mode: HarmonyMode): string[] {
  const [h, s, l] = hexToHsl(baseHex);
  switch (mode) {
    case 'complementary':
      return [baseHex, hslToHex(h + 180, s, l), hslToHex(h, Math.max(15, s - 25), Math.min(94, l + 28))];
    case 'analogous':
      return [hslToHex(h - 30, s, l), baseHex, hslToHex(h + 30, s, l), hslToHex(h + 60, s, Math.max(20, l - 12))];
    case 'triadic':
      return [baseHex, hslToHex(h + 120, s, l), hslToHex(h + 240, s, l)];
    case 'split':
      return [baseHex, hslToHex(h + 150, s, l), hslToHex(h + 210, s, l)];
    case 'tetradic':
      return [baseHex, hslToHex(h + 90, s, l), hslToHex(h + 180, s, l), hslToHex(h + 270, s, l)];
  }
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function computeContrastRatio(hexA: string, hexB: string): { ratio: number; grade: 'AAA' | 'AA' | 'AA Large' | 'Fail' } {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const ratio = Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
  const grade = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'Fail';
  return { ratio, grade };
}

export function fillToCss(fill?: PenpotFill): string {
  if (!fill) return 'transparent';
  if (fill.type === 'solid') {
    const [r, g, b] = hexToRgb(fill.color);
    return `rgba(${r}, ${g}, ${b}, ${fill.opacity})`;
  }
  const stops =
    fill.stops && fill.stops.length >= 2
      ? fill.stops
          .map((s) => {
            const [r, g, b] = hexToRgb(s.color);
            return `rgba(${r}, ${g}, ${b}, ${s.opacity}) ${s.offset}%`;
          })
          .join(', ')
      : `${fill.color} 0%, #FFFFFF 100%`;
  if (fill.type === 'radial') {
    return `radial-gradient(circle, ${stops})`;
  }
  return `linear-gradient(${fill.angle ?? 135}deg, ${stops})`;
}

export function shadowsToCss(node: PenpotNode): string {
  if (!node.shadows || node.shadows.length === 0) return 'none';
  const active = node.shadows.filter((s) => !s.hidden);
  if (active.length === 0) return 'none';
  return active
    .map((s) => {
      const [r, g, b] = hexToRgb(s.color);
      const inset = s.style === 'inner-shadow' ? 'inset ' : '';
      return `${inset}${s.offsetX}px ${s.offsetY}px ${s.blur}px ${s.spread}px rgba(${r}, ${g}, ${b}, ${s.opacity})`;
    })
    .join(', ');
}

export function radiusToCss(node: PenpotNode): string {
  const r = node.radius;
  if (node.type === 'ellipse') return '9999px';
  if (r.linked) return `${r.tl}px`;
  return `${r.tl}px ${r.tr}px ${r.br}px ${r.bl}px`;
}

export function resolveTokenValue(project: PenpotProject, tokenIdOrName?: string): string | undefined {
  if (!tokenIdOrName) return undefined;
  const activeSetIds = new Set(project.tokenSets.filter((s) => s.active).map((s) => s.id));
  const match =
    project.tokens.find((t) => (t.id === tokenIdOrName || t.name === tokenIdOrName) && activeSetIds.has(t.setId)) ||
    project.tokens.find((t) => t.id === tokenIdOrName || t.name === tokenIdOrName);
  return match?.value;
}

export type AlignCommand =
  | 'left'
  | 'center-h'
  | 'right'
  | 'top'
  | 'center-v'
  | 'bottom'
  | 'distribute-h'
  | 'distribute-v';

export function alignNodes(page: PenpotPage, ids: string[], cmd: AlignCommand): PenpotPage {
  if (ids.length === 0) return page;
  const targets = ids.map((id) => page.nodes[id]).filter(Boolean);
  if (targets.length === 0) return page;

  const nextNodes = { ...page.nodes };
  if (targets.length === 1) {
    const n = targets[0];
    const upd = { ...n };
    if (cmd === 'left') upd.x = 0;
    else if (cmd === 'center-h') upd.x = Math.round((page.width - n.width) / 2);
    else if (cmd === 'right') upd.x = page.width - n.width;
    else if (cmd === 'top') upd.y = 0;
    else if (cmd === 'center-v') upd.y = Math.round((page.height - n.height) / 2);
    else if (cmd === 'bottom') upd.y = page.height - n.height;
    nextNodes[n.id] = upd;
    return { ...page, nodes: nextNodes };
  }

  const minX = Math.min(...targets.map((t) => t.x));
  const maxX = Math.max(...targets.map((t) => t.x + t.width));
  const minY = Math.min(...targets.map((t) => t.y));
  const maxY = Math.max(...targets.map((t) => t.y + t.height));

  if (cmd === 'distribute-h' && targets.length >= 3) {
    const sorted = [...targets].sort((a, b) => a.x - b.x);
    const totalW = sorted.reduce((acc, s) => acc + s.width, 0);
    const gap = (maxX - minX - totalW) / (sorted.length - 1);
    let cursor = minX;
    sorted.forEach((s) => {
      nextNodes[s.id] = { ...s, x: Math.round(cursor) };
      cursor += s.width + gap;
    });
    return { ...page, nodes: nextNodes };
  }

  if (cmd === 'distribute-v' && targets.length >= 3) {
    const sorted = [...targets].sort((a, b) => a.y - b.y);
    const totalH = sorted.reduce((acc, s) => acc + s.height, 0);
    const gap = (maxY - minY - totalH) / (sorted.length - 1);
    let cursor = minY;
    sorted.forEach((s) => {
      nextNodes[s.id] = { ...s, y: Math.round(cursor) };
      cursor += s.height + gap;
    });
    return { ...page, nodes: nextNodes };
  }

  targets.forEach((n) => {
    const upd = { ...n };
    if (cmd === 'left') upd.x = minX;
    else if (cmd === 'center-h') upd.x = Math.round((minX + maxX) / 2 - n.width / 2);
    else if (cmd === 'right') upd.x = maxX - n.width;
    else if (cmd === 'top') upd.y = minY;
    else if (cmd === 'center-v') upd.y = Math.round((minY + maxY) / 2 - n.height / 2);
    else if (cmd === 'bottom') upd.y = maxY - n.height;
    nextNodes[n.id] = upd;
  });

  return { ...page, nodes: nextNodes };
}

export function nodeToSvgPath(node: PenpotNode, offsetX = 0, offsetY = 0): string {
  const x = node.x - offsetX;
  const y = node.y - offsetY;
  const w = Math.max(1, node.width);
  const h = Math.max(1, node.height);

  if (node.type === 'ellipse') {
    const rx = w / 2;
    const ry = h / 2;
    const cx = x + rx;
    const cy = y + ry;
    return `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
  }
  if (node.type === 'path' && node.pathPoints && node.pathPoints.length >= 2) {
    const pts = node.pathPoints;
    let d = `M ${x + pts[0].x} ${y + pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].curve && i + 1 < pts.length) {
        d += ` Q ${x + pts[i].x} ${y + pts[i].y} ${x + pts[i + 1].x} ${y + pts[i + 1].y}`;
        i++;
      } else {
        d += ` L ${x + pts[i].x} ${y + pts[i].y}`;
      }
    }
    if (node.pathClosed) d += ' Z';
    return d;
  }
  const r = Math.min(node.radius.tl, w / 2, h / 2);
  if (r <= 0) {
    return `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
  }
  return `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
}

export function createBooleanComposite(
  page: PenpotPage,
  selectedIds: string[],
  op: PenpotBoolOp
): { page: PenpotPage; boolId: string } | null {
  const shapes = selectedIds.map((id) => page.nodes[id]).filter(Boolean);
  if (shapes.length < 2) return null;

  const minX = Math.min(...shapes.map((s) => s.x));
  const minY = Math.min(...shapes.map((s) => s.y));
  const maxX = Math.max(...shapes.map((s) => s.x + s.width));
  const maxY = Math.max(...shapes.map((s) => s.y + s.height));

  const boolId = uid('bool');
  const firstParent = shapes[0].parentId;
  const combinedPaths = shapes.map((s) => nodeToSvgPath(s, minX, minY)).join(' ');

  const boolNode: PenpotNode = {
    id: boolId,
    name: `Boolean (${op})`,
    type: 'bool',
    boolOp: op,
    parentId: firstParent,
    x: minX,
    y: minY,
    width: Math.max(20, maxX - minX),
    height: Math.max(20, maxY - minY),
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    blendMode: 'normal',
    fills: [...shapes[0].fills],
    strokes: [...shapes[0].strokes],
    shadows: [...shapes[0].shadows],
    blur: 0,
    backdropBlur: 0,
    radius: { linked: true, tl: 0, tr: 0, br: 0, bl: 0 },
    constraints: { horizontal: 'left', vertical: 'top' },
    svgPathData: combinedPaths,
    children: shapes.map((s) => s.id),
    interactions: [],
  };

  const nextNodes = { ...page.nodes, [boolId]: boolNode };
  shapes.forEach((s) => {
    nextNodes[s.id] = { ...s, parentId: boolId, x: s.x - minX, y: s.y - minY };
  });

  const selectedSet = new Set(selectedIds);
  let nextRootIds = page.rootIds.filter((id) => !selectedSet.has(id));
  if (!firstParent) {
    nextRootIds = [...nextRootIds, boolId];
  } else if (nextNodes[firstParent]) {
    const p = nextNodes[firstParent];
    nextNodes[firstParent] = {
      ...p,
      children: [...(p.children || []).filter((id) => !selectedSet.has(id)), boolId],
    };
  }

  return {
    page: { ...page, nodes: nextNodes, rootIds: nextRootIds },
    boolId,
  };
}

export function exportW3CTokensJson(project: PenpotProject): string {
  const out: Record<string, Record<string, { $type: string; $value: string; $description?: string }>> = {};
  project.tokenSets.forEach((set) => {
    const group: Record<string, { $type: string; $value: string; $description?: string }> = {};
    project.tokens
      .filter((t) => t.setId === set.id)
      .forEach((t) => {
        group[t.name] = {
          $type: t.type === 'fontSize' ? 'dimension' : t.type,
          $value: t.value,
          ...(t.description ? { $description: t.description } : {}),
        };
      });
    out[set.name] = group;
  });
  return JSON.stringify(out, null, 2);
}

export function importW3CTokensJson(jsonText: string, project: PenpotProject): PenpotProject {
  const parsed = JSON.parse(jsonText);
  const nextSets = [...project.tokenSets];
  const nextTokens = [...project.tokens];

  Object.entries(parsed).forEach(([setName, entries]) => {
    if (!entries || typeof entries !== 'object') return;
    let setObj = nextSets.find((s) => s.name === setName);
    if (!setObj) {
      setObj = { id: uid('tset'), name: setName, theme: 'brand', active: true };
      nextSets.push(setObj);
    }
    Object.entries(entries as Record<string, any>).forEach(([tokName, tokVal]) => {
      if (!tokVal || typeof tokVal !== 'object' || !('$value' in tokVal)) return;
      const rawType = String(tokVal.$type || 'color');
      const mappedType: PenpotToken['type'] =
        rawType === 'spacing' || rawType === 'radius' || rawType === 'shadow' || rawType === 'color'
          ? (rawType as PenpotToken['type'])
          : 'fontSize';
      const existingIdx = nextTokens.findIndex((t) => t.setId === setObj!.id && t.name === tokName);
      const token: PenpotToken = {
        id: existingIdx >= 0 ? nextTokens[existingIdx].id : uid('tok'),
        name: tokName,
        type: mappedType,
        value: String(tokVal.$value),
        setId: setObj!.id,
        description: tokVal.$description ? String(tokVal.$description) : undefined,
      };
      if (existingIdx >= 0) nextTokens[existingIdx] = token;
      else nextTokens.push(token);
    });
  });

  return { ...project, tokenSets: nextSets, tokens: nextTokens };
}

export function nodeToCssRules(node: PenpotNode, project: PenpotProject): string {
  const lines: string[] = [];
  const tokenFill = resolveTokenValue(project, node.tokenBindings?.fill);
  const bg = tokenFill || fillToCss(node.fills[0]);
  lines.push(`width: ${node.width}px;`);
  lines.push(`height: ${node.height}px;`);
  if (node.type === 'text' && node.text) {
    const tokText = resolveTokenValue(project, node.tokenBindings?.text);
    const tokSize = resolveTokenValue(project, node.tokenBindings?.fontSize);
    lines.push(`font-family: ${node.text.fontFamily};`);
    lines.push(`font-size: ${tokSize || `${node.text.fontSize}px`};`);
    lines.push(`font-weight: ${node.text.fontWeight};`);
    lines.push(`line-height: ${node.text.lineHeight};`);
    lines.push(`letter-spacing: ${node.text.letterSpacing}px;`);
    lines.push(`text-align: ${node.text.textAlign};`);
    lines.push(`color: ${tokText || (node.fills[0]?.color || '#0F172A')};`);
  } else {
    lines.push(`background: ${bg};`);
  }
  const tokRad = resolveTokenValue(project, node.tokenBindings?.radius);
  lines.push(`border-radius: ${tokRad || radiusToCss(node)};`);
  if (node.strokes.length > 0) {
    const st = node.strokes[0];
    lines.push(`border: ${st.width}px ${st.style} ${st.color};`);
  }
  const shadow = shadowsToCss(node);
  if (shadow !== 'none') lines.push(`box-shadow: ${shadow};`);
  if (node.opacity < 1) lines.push(`opacity: ${node.opacity};`);
  if (node.rotation !== 0) lines.push(`transform: rotate(${node.rotation}deg);`);
  if (node.blur > 0) lines.push(`filter: blur(${node.blur}px);`);
  if (node.backdropBlur > 0) lines.push(`backdrop-filter: blur(${node.backdropBlur}px);`);
  if (node.blendMode !== 'normal') lines.push(`mix-blend-mode: ${node.blendMode};`);
  if (node.layout && node.layout.mode === 'flex') {
    lines.push(`display: flex;`);
    lines.push(`flex-direction: ${node.layout.flexDirection};`);
    lines.push(`justify-content: ${node.layout.justifyContent};`);
    lines.push(`align-items: ${node.layout.alignItems};`);
    lines.push(`gap: ${node.layout.gap}px;`);
    lines.push(
      `padding: ${node.layout.paddingTop}px ${node.layout.paddingRight}px ${node.layout.paddingBottom}px ${node.layout.paddingLeft}px;`
    );
  } else if (node.layout && node.layout.mode === 'grid') {
    lines.push(`display: grid;`);
    lines.push(`grid-template-columns: repeat(${node.layout.gridCols}, minmax(0, 1fr));`);
    lines.push(`gap: ${node.layout.gap}px;`);
    lines.push(
      `padding: ${node.layout.paddingTop}px ${node.layout.paddingRight}px ${node.layout.paddingBottom}px ${node.layout.paddingLeft}px;`
    );
  }
  return lines.join('\n  ');
}

function escapeHtml(str: string): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderNodeHtml(
  nodeId: string,
  page: PenpotPage,
  project: PenpotProject,
  slugMap: Record<string, string>,
  indent = '  '
): string {
  const node = page.nodes[nodeId];
  if (!node || !node.visible) return '';

  const navInt = node.interactions.find((i) => i.action === 'navigate' && i.targetPageId);
  const href = navInt?.targetPageId ? `${slugMap[navInt.targetPageId] || 'index'}.html` : undefined;
  const cls = `pp-node pp-${node.id}`;

  const wrapLink = (inner: string) =>
    href ? `${indent}<a href="${href}" class="${cls}" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center;">${inner}</a>` : inner;

  if (node.type === 'text' && node.text) {
    const tag = node.text.fontSize >= 28 ? 'h1' : node.text.fontSize >= 20 ? 'h2' : 'p';
    const el = `${indent}<${tag} class="${cls}">${escapeHtml(node.text.content)}</${tag}>`;
    return href ? `${indent}<a href="${href}" style="text-decoration:none;color:inherit;">${el.trim()}</a>` : el;
  }

  if (node.type === 'image') {
    return wrapLink(
      `${indent}<img class="${cls}" src="${escapeHtml(node.imageUrl || '/images/open-source/saas/1.jpg')}" alt="${escapeHtml(node.name)}" />`
    );
  }

  if (node.type === 'path' || node.type === 'bool') {
    const d = node.svgPathData || nodeToSvgPath(node, node.x, node.y);
    const fill = node.fills[0]?.color || '#FF5F2E';
    return `${indent}<svg class="${cls}" viewBox="0 0 ${node.width} ${node.height}" xmlns="http://www.w3.org/2000/svg"><path d="${d}" fill="${fill}" fill-rule="${node.boolOp === 'exclusion' ? 'evenodd' : 'nonzero'}" /></svg>`;
  }

  const childrenHtml = (node.children || [])
    .map((cid) => renderNodeHtml(cid, page, project, slugMap, indent + '  '))
    .filter(Boolean)
    .join('\n');

  if (href && !childrenHtml) {
    return `${indent}<a href="${href}" class="${cls}">${escapeHtml(node.name)}</a>`;
  }
  return `${indent}<div class="${cls}">\n${childrenHtml}\n${indent}</div>`;
}

export function generateInspectCode(
  node: PenpotNode | null,
  page: PenpotPage,
  project: PenpotProject
): { html: string; css: string; tokensCss: string; svg: string } {
  const slugMap = Object.fromEntries(project.pages.map((p, idx) => [p.id, idx === 0 ? 'index' : p.slug]));
  const tokensCss = `:root {\n${project.tokens
    .map((t) => `  --token-${t.name.replace(/[^a-z0-9-]/gi, '-')}: ${t.value};`)
    .join('\n')}\n}`;

  if (!node) {
    const css = Object.values(page.nodes)
      .map((n) => `.pp-${n.id} {\n  ${nodeToCssRules(n, project)}\n}`)
      .join('\n\n');
    const html = page.rootIds.map((id) => renderNodeHtml(id, page, project, slugMap)).join('\n');
    return { html, css, tokensCss, svg: exportPageSvg(page, project) };
  }

  const css = `.pp-${node.id} {\n  ${nodeToCssRules(node, project)}\n}`;
  const html = renderNodeHtml(node.id, page, project, slugMap);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${node.width}" height="${node.height}" viewBox="0 0 ${node.width} ${node.height}">\n  <path d="${nodeToSvgPath(node, node.x, node.y)}" fill="${node.fills[0]?.color || '#FF5F2E'}" />\n</svg>`;
  return { html, css, tokensCss, svg };
}

export function exportPageSvg(page: PenpotPage, project: PenpotProject): string {
  const elements = Object.values(page.nodes)
    .filter((n) => n.visible)
    .map((n) => {
      const fill = resolveTokenValue(project, n.tokenBindings?.fill) || n.fills[0]?.color || 'transparent';
      if (n.type === 'text' && n.text) {
        return `  <text x="${n.x}" y="${n.y + n.text.fontSize}" font-size="${n.text.fontSize}" font-weight="${n.text.fontWeight}" fill="${fill}">${escapeHtml(n.text.content)}</text>`;
      }
      if (n.type === 'ellipse') {
        return `  <ellipse cx="${n.x + n.width / 2}" cy="${n.y + n.height / 2}" rx="${n.width / 2}" ry="${n.height / 2}" fill="${fill}" opacity="${n.opacity}" />`;
      }
      return `  <rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="${n.radius.tl}" fill="${fill}" opacity="${n.opacity}" />`;
    })
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${page.width}" height="${page.height}" viewBox="0 0 ${page.width} ${page.height}">\n  <rect width="100%" height="100%" fill="${page.background}" />\n${elements}\n</svg>`;
}

export async function exportPenpotProjectZip(project: PenpotProject): Promise<Blob> {
  const zip = new JSZip();
  const slugMap = Object.fromEntries(project.pages.map((p, idx) => [p.id, idx === 0 ? 'index' : p.slug]));

  const tokensCss = `:root {\n${project.tokens
    .map((t) => `  --token-${t.name.replace(/[^a-z0-9-]/gi, '-')}: ${t.value};`)
    .join('\n')}\n}`;
  zip.file('tokens.css', tokensCss);
  zip.file('tokens.w3c.json', exportW3CTokensJson(project));
  zip.file('project.penpot.json', JSON.stringify(project, null, 2));

  const allCssParts: string[] = [
    '* { box-sizing: border-box; margin: 0; padding: 0; }',
    'body { font-family: Plus Jakarta Sans, Inter, system-ui, sans-serif; line-height: 1.5; }',
    '.pp-canvas { position: relative; max-width: 1280px; margin: 0 auto; min-height: 100vh; overflow-x: hidden; }',
    '.pp-topbar { display: flex; gap: 12px; padding: 12px 24px; background: #1B1934; color: #fff; flex-wrap: wrap; align-items: center; }',
    '.pp-topbar a { color: #F6F3EC; text-decoration: none; font-size: 13px; font-weight: 600; padding: 6px 12px; border-radius: 8px; }',
    '.pp-topbar a:hover { background: #FF5F2E; color: #fff; }',
  ];

  project.pages.forEach((page) => {
    Object.values(page.nodes).forEach((n) => {
      const parent = n.parentId ? page.nodes[n.parentId] : null;
      const posRule =
        parent && parent.layout && parent.layout.mode !== 'none'
          ? 'position: relative;'
          : `position: absolute; left: ${n.x}px; top: ${n.y}px;`;
      allCssParts.push(`.pp-${n.id} {\n  ${posRule}\n  ${nodeToCssRules(n, project)}\n}`);
    });
  });

  zip.file('styles.css', allCssParts.join('\n\n'));

  const navLinksHtml = project.pages
    .map((p) => `<a href="${slugMap[p.id]}.html">${escapeHtml(p.name)}</a>`)
    .join('');

  project.pages.forEach((page) => {
    const fileName = `${slugMap[page.id]}.html`;
    const bodyHtml = page.rootIds.map((id) => renderNodeHtml(id, page, project, slugMap)).join('\n');
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(project.name)} — ${escapeHtml(page.name)}</title>
  <link rel="stylesheet" href="./tokens.css" />
  <link rel="stylesheet" href="./styles.css" />
</head>
<body style="background:${page.background};">
  <nav class="pp-topbar"><strong>${escapeHtml(project.name)}</strong>${navLinksHtml}</nav>
  <main class="pp-canvas" style="min-height:${page.height}px;background:${page.background};">
${bodyHtml}
  </main>
</body>
</html>`;
    zip.file(fileName, html);
  });

  return zip.generateAsync({ type: 'blob' });
}
