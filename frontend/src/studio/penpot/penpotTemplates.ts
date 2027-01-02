import { TemplateDocument } from '../../types/template';
import { uid } from './penpotEngine';
import {
  PenpotComponentDef,
  PenpotNode,
  PenpotPage,
  PenpotProject,
  PenpotShapeType,
  PenpotToken,
  PenpotTokenSet,
} from './penpotTypes';

export function makeNode(partial: Partial<PenpotNode> & { type: PenpotShapeType; name: string }): PenpotNode {
  return {
    id: partial.id || uid(partial.type),
    name: partial.name,
    type: partial.type,
    parentId: partial.parentId ?? null,
    x: partial.x ?? 40,
    y: partial.y ?? 40,
    width: partial.width ?? 240,
    height: partial.height ?? 140,
    rotation: partial.rotation ?? 0,
    opacity: partial.opacity ?? 1,
    visible: partial.visible ?? true,
    locked: partial.locked ?? false,
    blendMode: partial.blendMode ?? 'normal',
    fills:
      partial.fills ??
      (partial.type === 'text'
        ? [{ id: uid('f'), type: 'solid', color: '#0F172A', opacity: 1 }]
        : [{ id: uid('f'), type: 'solid', color: '#FFFFFF', opacity: 1 }]),
    strokes: partial.strokes ?? [],
    shadows: partial.shadows ?? [],
    blur: partial.blur ?? 0,
    backdropBlur: partial.backdropBlur ?? 0,
    radius: partial.radius ?? { linked: true, tl: 12, tr: 12, br: 12, bl: 12 },
    constraints: partial.constraints ?? { horizontal: 'left', vertical: 'top' },
    layout: partial.layout,
    text: partial.text,
    imageUrl: partial.imageUrl,
    imageFit: partial.imageFit ?? 'cover',
    pathPoints: partial.pathPoints,
    pathClosed: partial.pathClosed,
    svgPathData: partial.svgPathData,
    boolOp: partial.boolOp,
    children: partial.children ?? (partial.type === 'frame' || partial.type === 'group' ? [] : undefined),
    componentId: partial.componentId,
    interactions: partial.interactions ?? [],
    tokenBindings: partial.tokenBindings,
  };
}

export interface PenpotWebBlockMeta {
  id: 'navbar' | 'hero-split' | 'stats-strip' | 'feature-grid' | 'pricing-grid' | 'gallery-grid' | 'contact-form' | 'footer';
  label: string;
  desc: string;
}

export const PENPOT_WEB_BLOCKS: PenpotWebBlockMeta[] = [
  { id: 'navbar', label: 'Navbar (Flex)', desc: 'Top navigation bar with brand, links & CTA button' },
  { id: 'hero-split', label: 'Hero Split (Flex)', desc: 'Headline, subtitle, CTA button + feature image' },
  { id: 'stats-strip', label: 'Stats Strip (Grid)', desc: '4-column KPI metrics row' },
  { id: 'feature-grid', label: 'Feature Cards (Grid)', desc: '3-column service/feature showcase cards' },
  { id: 'pricing-grid', label: 'Pricing Tiers (Grid)', desc: '3-column pricing & plan comparison cards' },
  { id: 'gallery-grid', label: 'Photo Gallery (Grid)', desc: '3-image visual showcase grid' },
  { id: 'contact-form', label: 'Contact / Booking', desc: 'Interactive enquiry & appointment block' },
  { id: 'footer', label: 'Footer Bar (Flex)', desc: 'Dark footer with brand & quick links' },
];

export function insertWebBlockIntoPage(
  page: PenpotPage,
  blockId: PenpotWebBlockMeta['id'],
  opts: {
    brandName?: string;
    primary?: string;
    surface?: string;
    text?: string;
    muted?: string;
    image?: string;
    yOffset?: number;
    targetPages?: { id: string; label: string }[];
  } = {}
): { page: PenpotPage; frameId: string } {
  const primary = opts.primary || '#FF5F2E';
  const surface = opts.surface || '#FFFFFF';
  const text = opts.text || '#1B1934';
  const muted = opts.muted || '#5F5C72';
  const img = opts.image || '/images/open-source/saas/1.jpg';
  const brand = opts.brandName || 'Your Brand';
  const existingBottom = page.rootIds.reduce((maxY, id) => {
    const n = page.nodes[id];
    return n ? Math.max(maxY, n.y + n.height + 24) : maxY;
  }, 24);
  const y = opts.yOffset ?? existingBottom;
  const nextNodes = { ...page.nodes };
  const addChild = (frame: PenpotNode, child: PenpotNode) => {
    child.parentId = frame.id;
    nextNodes[child.id] = child;
    frame.children = [...(frame.children || []), child.id];
  };

  let frame: PenpotNode;

  if (blockId === 'navbar') {
    frame = makeNode({
      type: 'frame',
      name: 'Navbar (Flex)',
      x: 40,
      y: opts.yOffset ?? 16,
      width: 1120,
      height: 76,
      fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 1 }],
      strokes: [{ id: uid('s'), color: '#E2E8F0', width: 1, opacity: 1, style: 'solid', align: 'inside' }],
      radius: { linked: true, tl: 14, tr: 14, br: 14, bl: 14 },
      layout: {
        mode: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
        gridCols: 3,
        gridRows: 1,
        paddingTop: 14,
        paddingRight: 24,
        paddingBottom: 14,
        paddingLeft: 24,
      },
    });
    addChild(
      frame,
      makeNode({
        type: 'text',
        name: 'Brand Title',
        width: 220,
        height: 28,
        fills: [{ id: uid('f'), type: 'solid', color: text, opacity: 1 }],
        text: {
          content: brand,
          fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
          fontSize: 20,
          fontWeight: 800,
          lineHeight: 1.2,
          letterSpacing: -0.3,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      })
    );
    const links = opts.targetPages && opts.targetPages.length > 0
      ? opts.targetPages.slice(0, 5)
      : [
          { id: page.id, label: 'Home' },
          { id: page.id, label: 'About' },
          { id: page.id, label: 'Services' },
          { id: page.id, label: 'Contact' },
        ];
    links.forEach((lnk) => {
      addChild(
        frame,
        makeNode({
          type: 'text',
          name: `Nav: ${lnk.label}`,
          width: 96,
          height: 24,
          fills: [{ id: uid('f'), type: 'solid', color: muted, opacity: 1 }],
          text: {
            content: lnk.label,
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1.4,
            letterSpacing: 0,
            textAlign: 'center',
            textTransform: 'none',
            textDecoration: 'none',
          },
          interactions: [
            { id: uid('int'), trigger: 'click', action: 'navigate', targetPageId: lnk.id, transition: 'dissolve' },
          ],
        })
      );
    });
    addChild(
      frame,
      makeNode({
        type: 'text',
        name: 'Nav CTA',
        width: 148,
        height: 40,
        fills: [{ id: uid('f'), type: 'solid', color: '#FFFFFF', opacity: 1 }],
        strokes: [{ id: uid('s'), color: primary, width: 2, opacity: 1, style: 'solid', align: 'inside' }],
        shadows: [{ id: uid('sh'), style: 'drop-shadow', offsetX: 0, offsetY: 4, blur: 12, spread: 0, color: primary, opacity: 0.25 }],
        radius: { linked: true, tl: 10, tr: 10, br: 10, bl: 10 },
        text: {
          content: 'Get Started →',
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          lineHeight: 2.8,
          letterSpacing: 0,
          textAlign: 'center',
          textTransform: 'none',
          textDecoration: 'none',
        },
        tokenBindings: { text: 'color.primary' },
        interactions: links[1]
          ? [{ id: uid('int'), trigger: 'click', action: 'navigate', targetPageId: links[links.length - 1].id, transition: 'slide-left' }]
          : [],
      })
    );
  } else if (blockId === 'hero-split') {
    frame = makeNode({
      type: 'frame',
      name: 'Hero Split (Flex)',
      x: 40,
      y,
      width: 1120,
      height: 410,
      fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 1 }],
      strokes: [{ id: uid('s'), color: '#E2E8F0', width: 1, opacity: 1, style: 'solid', align: 'inside' }],
      shadows: [{ id: uid('sh'), style: 'drop-shadow', offsetX: 0, offsetY: 14, blur: 32, spread: -8, color: '#0F172A', opacity: 0.08 }],
      radius: { linked: true, tl: 20, tr: 20, br: 20, bl: 20 },
      layout: {
        mode: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 32,
        gridCols: 2,
        gridRows: 1,
        paddingTop: 40,
        paddingRight: 40,
        paddingBottom: 40,
        paddingLeft: 40,
      },
    });
    const leftCol = makeNode({
      type: 'frame',
      name: 'Hero Content Column',
      width: 520,
      height: 310,
      fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 0 }],
      layout: {
        mode: 'flex',
        flexDirection: 'column',
        flexWrap: 'nowrap',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 16,
        gridCols: 1,
        gridRows: 3,
        paddingTop: 8,
        paddingRight: 8,
        paddingBottom: 8,
        paddingLeft: 8,
      },
    });
    addChild(frame, leftCol);

    const addToLeft = (child: PenpotNode) => {
      child.parentId = leftCol.id;
      nextNodes[child.id] = child;
      leftCol.children = [...(leftCol.children || []), child.id];
    };
    addToLeft(
      makeNode({
        type: 'text',
        name: 'Hero Eyebrow',
        width: 320,
        height: 22,
        fills: [{ id: uid('f'), type: 'solid', color: primary, opacity: 1 }],
        tokenBindings: { text: 'color.primary' },
        text: {
          content: `${brand.toUpperCase()} · MULTI-PAGE STUDIO`,
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 12,
          fontWeight: 700,
          lineHeight: 1.4,
          letterSpacing: 1.4,
          textAlign: 'left',
          textTransform: 'uppercase',
          textDecoration: 'none',
        },
      })
    );
    addToLeft(
      makeNode({
        type: 'text',
        name: 'Hero Headline',
        width: 500,
        height: 112,
        fills: [{ id: uid('f'), type: 'solid', color: text, opacity: 1 }],
        text: {
          content: `Build & Customize ${brand} With Open-Source Design Precision`,
          fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
          fontSize: 36,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: -0.6,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      })
    );
    addToLeft(
      makeNode({
        type: 'text',
        name: 'Hero Subheadline',
        width: 490,
        height: 60,
        fills: [{ id: uid('f'), type: 'solid', color: muted, opacity: 1 }],
        text: {
          content: 'Edit typography, flex layouts, design tokens, vector shapes, and prototype page links directly on canvas.',
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 15,
          fontWeight: 400,
          lineHeight: 1.55,
          letterSpacing: 0,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      })
    );
    addToLeft(
      makeNode({
        type: 'rect',
        name: 'Primary CTA Pill',
        width: 190,
        height: 46,
        fills: [{ id: uid('f'), type: 'linear', color: primary, opacity: 1, angle: 135, stops: [{ color: primary, opacity: 1, offset: 0 }, { color: '#1B1934', opacity: 1, offset: 100 }] }],
        radius: { linked: true, tl: 12, tr: 12, br: 12, bl: 12 },
        tokenBindings: { fill: 'color.primary' },
        interactions: opts.targetPages?.[1]
          ? [{ id: uid('int'), trigger: 'click', action: 'navigate', targetPageId: opts.targetPages[1].id, transition: 'slide-left' }]
          : [],
      })
    );

    addChild(
      frame,
      makeNode({
        type: 'image',
        name: 'Hero Showcase Photo',
        width: 480,
        height: 320,
        imageUrl: img,
        radius: { linked: true, tl: 16, tr: 16, br: 16, bl: 16 },
        shadows: [{ id: uid('sh'), style: 'drop-shadow', offsetX: 0, offsetY: 16, blur: 36, spread: -8, color: '#0F172A', opacity: 0.22 }],
      })
    );
  } else if (blockId === 'stats-strip') {
    frame = makeNode({
      type: 'frame',
      name: 'Stats Strip (Grid)',
      x: 40,
      y,
      width: 1120,
      height: 132,
      fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 0 }],
      layout: {
        mode: 'grid',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        gap: 16,
        gridCols: 4,
        gridRows: 1,
        paddingTop: 4,
        paddingRight: 4,
        paddingBottom: 4,
        paddingLeft: 4,
      },
    });
    [
      { val: '250+', lbl: 'Multi-Page Templates' },
      { val: '99.9%', lbl: 'Verified Uptime SLA' },
      { val: '24/7', lbl: 'Live Support & Care' },
      { val: '4.9 ★', lbl: 'Client Satisfaction' },
    ].forEach((st) => {
      const card = makeNode({
        type: 'frame',
        name: `KPI: ${st.lbl}`,
        width: 260,
        height: 112,
        fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 1 }],
        strokes: [{ id: uid('s'), color: '#E2E8F0', width: 1, opacity: 1, style: 'solid', align: 'inside' }],
        radius: { linked: true, tl: 14, tr: 14, br: 14, bl: 14 },
        layout: {
          mode: 'flex',
          flexDirection: 'column',
          flexWrap: 'nowrap',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 6,
          gridCols: 1,
          gridRows: 2,
          paddingTop: 18,
          paddingRight: 20,
          paddingBottom: 18,
          paddingLeft: 20,
        },
      });
      addChild(frame, card);
      const valNode = makeNode({
        type: 'text',
        name: `${st.lbl} Value`,
        width: 180,
        height: 36,
        fills: [{ id: uid('f'), type: 'solid', color: primary, opacity: 1 }],
        tokenBindings: { text: 'color.primary' },
        text: {
          content: st.val,
          fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
          fontSize: 28,
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: -0.5,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      });
      valNode.parentId = card.id;
      nextNodes[valNode.id] = valNode;
      const lblNode = makeNode({
        type: 'text',
        name: `${st.lbl} Label`,
        width: 200,
        height: 22,
        fills: [{ id: uid('f'), type: 'solid', color: muted, opacity: 1 }],
        text: {
          content: st.lbl,
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 600,
          lineHeight: 1.4,
          letterSpacing: 0,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      });
      lblNode.parentId = card.id;
      nextNodes[lblNode.id] = lblNode;
      card.children = [valNode.id, lblNode.id];
    });
  } else if (blockId === 'feature-grid' || blockId === 'pricing-grid' || blockId === 'gallery-grid') {
    frame = makeNode({
      type: 'frame',
      name:
        blockId === 'pricing-grid'
          ? 'Pricing Grid (3-Col)'
          : blockId === 'gallery-grid'
          ? 'Gallery Grid (3-Col)'
          : 'Feature Cards (3-Col)',
      x: 40,
      y,
      width: 1120,
      height: 330,
      fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 0 }],
      layout: {
        mode: 'grid',
        flexDirection: 'row',
        flexWrap: 'nowrap',
        justifyContent: 'space-between',
        alignItems: 'stretch',
        gap: 20,
        gridCols: 3,
        gridRows: 1,
        paddingTop: 6,
        paddingRight: 4,
        paddingBottom: 6,
        paddingLeft: 4,
      },
    });
    const cards =
      blockId === 'pricing-grid'
        ? [
            { title: 'Starter Plan · $49/mo', desc: 'Essential access, analytics & email support.' },
            { title: 'Pro Studio · $129/mo', desc: 'Full multi-page suite, automation & SLA.' },
            { title: 'Enterprise · Custom', desc: 'Dedicated cluster, SSO & 24/7 engineering.' },
          ]
        : blockId === 'gallery-grid'
        ? [
            { title: 'Signature Showcase 01', desc: 'Curated editorial photography & layout.' },
            { title: 'Signature Showcase 02', desc: 'High-contrast card architecture.' },
            { title: 'Signature Showcase 03', desc: 'Responsive mobile-ready frame.' },
          ]
        : [
            { title: 'Flex & CSS Grid Engine', desc: 'Auto-reflowing containers with padding, gap, and alignment controls.' },
            { title: 'Design Tokens & Themes', desc: 'W3C Design Tokens bound to colors, spacing, typography, and radii.' },
            { title: 'Multi-Page Prototype', desc: 'Connect interactive page transitions and export clean HTML/CSS/ZIP.' },
          ];
    cards.forEach((c, idx) => {
      const card = makeNode({
        type: 'frame',
        name: c.title,
        width: 356,
        height: 300,
        fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 1 }],
        strokes: [{ id: uid('s'), color: idx === 1 && blockId === 'pricing-grid' ? primary : '#E2E8F0', width: idx === 1 && blockId === 'pricing-grid' ? 2 : 1, opacity: 1, style: 'solid', align: 'inside' }],
        shadows: [{ id: uid('sh'), style: 'drop-shadow', offsetX: 0, offsetY: 8, blur: 20, spread: -4, color: '#0F172A', opacity: 0.06 }],
        radius: { linked: true, tl: 16, tr: 16, br: 16, bl: 16 },
        layout: {
          mode: 'flex',
          flexDirection: 'column',
          flexWrap: 'nowrap',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          gap: 10,
          gridCols: 1,
          gridRows: 3,
          paddingTop: 18,
          paddingRight: 18,
          paddingBottom: 18,
          paddingLeft: 18,
        },
      });
      addChild(frame, card);
      const im = makeNode({
        type: 'image',
        name: `${c.title} Photo`,
        width: 320,
        height: 156,
        imageUrl: img,
        radius: { linked: true, tl: 10, tr: 10, br: 10, bl: 10 },
      });
      const ttl = makeNode({
        type: 'text',
        name: `${c.title} Heading`,
        width: 320,
        height: 28,
        fills: [{ id: uid('f'), type: 'solid', color: text, opacity: 1 }],
        text: {
          content: c.title,
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          fontSize: 17,
          fontWeight: 700,
          lineHeight: 1.3,
          letterSpacing: 0,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      });
      const dsc = makeNode({
        type: 'text',
        name: `${c.title} Desc`,
        width: 320,
        height: 48,
        fills: [{ id: uid('f'), type: 'solid', color: muted, opacity: 1 }],
        text: {
          content: c.desc,
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 400,
          lineHeight: 1.5,
          letterSpacing: 0,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      });
      [im, ttl, dsc].forEach((n) => {
        n.parentId = card.id;
        nextNodes[n.id] = n;
      });
      card.children = [im.id, ttl.id, dsc.id];
    });
  } else if (blockId === 'contact-form') {
    frame = makeNode({
      type: 'frame',
      name: 'Contact & Booking Block',
      x: 40,
      y,
      width: 1120,
      height: 220,
      fills: [{ id: uid('f'), type: 'solid', color: surface, opacity: 1 }],
      strokes: [{ id: uid('s'), color: '#E2E8F0', width: 1, opacity: 1, style: 'solid', align: 'inside' }],
      radius: { linked: true, tl: 18, tr: 18, br: 18, bl: 18 },
      layout: {
        mode: 'flex',
        flexDirection: 'column',
        flexWrap: 'nowrap',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 14,
        gridCols: 1,
        gridRows: 3,
        paddingTop: 28,
        paddingRight: 32,
        paddingBottom: 28,
        paddingLeft: 32,
      },
    });
    addChild(
      frame,
      makeNode({
        type: 'text',
        name: 'Form Title',
        width: 560,
        height: 36,
        fills: [{ id: uid('f'), type: 'solid', color: text, opacity: 1 }],
        text: {
          content: `Schedule a Consultation or Inquiry — ${brand}`,
          fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
          fontSize: 24,
          fontWeight: 800,
          lineHeight: 1.2,
          letterSpacing: -0.3,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      })
    );
    addChild(
      frame,
      makeNode({
        type: 'text',
        name: 'Form Subtitle',
        width: 700,
        height: 44,
        fills: [{ id: uid('f'), type: 'solid', color: muted, opacity: 1 }],
        text: {
          content: 'Interactive booking & lead capture section. Click to customize copy, colors, or bind a prototype route.',
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 14,
          fontWeight: 400,
          lineHeight: 1.5,
          letterSpacing: 0,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      })
    );
    addChild(
      frame,
      makeNode({
        type: 'rect',
        name: 'Submit Inquiry Button',
        width: 210,
        height: 44,
        fills: [{ id: uid('f'), type: 'solid', color: primary, opacity: 1 }],
        radius: { linked: true, tl: 10, tr: 10, br: 10, bl: 10 },
      })
    );
  } else {
    frame = makeNode({
      type: 'frame',
      name: 'Footer Bar (Flex)',
      x: 40,
      y,
      width: 1120,
      height: 92,
      fills: [{ id: uid('f'), type: 'solid', color: '#1B1934', opacity: 1 }],
      radius: { linked: true, tl: 16, tr: 16, br: 16, bl: 16 },
      layout: {
        mode: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
        gridCols: 2,
        gridRows: 1,
        paddingTop: 20,
        paddingRight: 28,
        paddingBottom: 20,
        paddingLeft: 28,
      },
    });
    addChild(
      frame,
      makeNode({
        type: 'text',
        name: 'Footer Copyright',
        width: 520,
        height: 24,
        fills: [{ id: uid('f'), type: 'solid', color: '#F6F3EC', opacity: 1 }],
        text: {
          content: `© 2027 ${brand} · Designed with A² Design Your Own Website`,
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 600,
          lineHeight: 1.4,
          letterSpacing: 0,
          textAlign: 'left',
          textTransform: 'none',
          textDecoration: 'none',
        },
      })
    );
    addChild(
      frame,
      makeNode({
        type: 'text',
        name: 'Footer Back Top',
        width: 140,
        height: 24,
        fills: [{ id: uid('f'), type: 'solid', color: '#FF5F2E', opacity: 1 }],
        text: {
          content: 'Back to Home ↑',
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          lineHeight: 1.4,
          letterSpacing: 0,
          textAlign: 'right',
          textTransform: 'none',
          textDecoration: 'none',
        },
        interactions: opts.targetPages?.[0]
          ? [{ id: uid('int'), trigger: 'click', action: 'navigate', targetPageId: opts.targetPages[0].id, transition: 'dissolve' }]
          : [],
      })
    );
  }

  nextNodes[frame.id] = frame;
  return {
    page: {
      ...page,
      nodes: nextNodes,
      rootIds: [...page.rootIds, frame.id],
      height: Math.max(page.height, frame.y + frame.height + 60),
    },
    frameId: frame.id,
  };
}

export function createBlankPenpotProject(name = 'My Custom Website'): PenpotProject {
  const homeId = uid('pg');
  const aboutId = uid('pg');
  const servicesId = uid('pg');
  const contactId = uid('pg');

  const targetPages = [
    { id: homeId, label: 'Home' },
    { id: aboutId, label: 'About' },
    { id: servicesId, label: 'Services' },
    { id: contactId, label: 'Contact' },
  ];

  const makePage = (id: string, pgName: string, slug: string): PenpotPage => ({
    id,
    name: pgName,
    slug,
    background: '#F6F3EC',
    width: 1200,
    height: 1120,
    nodes: {},
    rootIds: [],
    guides: [{ id: uid('g'), axis: 'x', position: 40 }, { id: uid('g'), axis: 'x', position: 1160 }],
    gridEnabled: false,
    gridSize: 16,
    gridColumns: 12,
  });

  let home = makePage(homeId, 'Home', 'index');
  home = insertWebBlockIntoPage(home, 'navbar', { brandName: name, targetPages, yOffset: 16 }).page;
  home = insertWebBlockIntoPage(home, 'hero-split', { brandName: name, targetPages, yOffset: 112, image: '/images/open-source/saas/1.jpg' }).page;
  home = insertWebBlockIntoPage(home, 'stats-strip', { brandName: name, yOffset: 544 }).page;
  home = insertWebBlockIntoPage(home, 'feature-grid', { brandName: name, yOffset: 700, image: '/images/open-source/saas/2.jpg' }).page;
  home = insertWebBlockIntoPage(home, 'footer', { brandName: name, targetPages, yOffset: 1054 }).page;

  let about = makePage(aboutId, 'About', 'about');
  about = insertWebBlockIntoPage(about, 'navbar', { brandName: name, targetPages, yOffset: 16 }).page;
  about = insertWebBlockIntoPage(about, 'hero-split', { brandName: `${name} — Story`, targetPages, yOffset: 112, image: '/images/open-source/saas/3.jpg' }).page;
  about = insertWebBlockIntoPage(about, 'footer', { brandName: name, targetPages, yOffset: 550 }).page;

  let services = makePage(servicesId, 'Services', 'services');
  services = insertWebBlockIntoPage(services, 'navbar', { brandName: name, targetPages, yOffset: 16 }).page;
  services = insertWebBlockIntoPage(services, 'pricing-grid', { brandName: name, yOffset: 112, image: '/images/open-source/saas/4.jpg' }).page;
  services = insertWebBlockIntoPage(services, 'footer', { brandName: name, targetPages, yOffset: 480 }).page;

  let contact = makePage(contactId, 'Contact', 'contact');
  contact = insertWebBlockIntoPage(contact, 'navbar', { brandName: name, targetPages, yOffset: 16 }).page;
  contact = insertWebBlockIntoPage(contact, 'contact-form', { brandName: name, yOffset: 112 }).page;
  contact = insertWebBlockIntoPage(contact, 'footer', { brandName: name, targetPages, yOffset: 360 }).page;

  const setLight: PenpotTokenSet = { id: 'set-brand', name: 'A² Brand Tokens', theme: 'brand', active: true };
  const setDark: PenpotTokenSet = { id: 'set-dark', name: 'Midnight Dark', theme: 'dark', active: false };

  const tokens: PenpotToken[] = [
    { id: 'tok-primary', name: 'color.primary', type: 'color', value: '#FF5F2E', setId: setLight.id, description: 'Primary brand accent' },
    { id: 'tok-navy', name: 'color.secondary', type: 'color', value: '#1B1934', setId: setLight.id, description: 'Deep ink surface/text' },
    { id: 'tok-bg', name: 'color.background', type: 'color', value: '#F6F3EC', setId: setLight.id, description: 'Page canvas background' },
    { id: 'tok-rad', name: 'radius.card', type: 'radius', value: '16px', setId: setLight.id },
    { id: 'tok-sp', name: 'spacing.section', type: 'spacing', value: '24px', setId: setLight.id },
    { id: 'tok-fs', name: 'font.hero', type: 'fontSize', value: '36px', setId: setLight.id },
    { id: 'tok-primary-d', name: 'color.primary', type: 'color', value: '#38BDF8', setId: setDark.id },
  ];

  const ctaBtnComp: PenpotComponentDef = {
    id: uid('comp'),
    name: 'Primary CTA Button',
    category: 'Buttons',
    rootNode: makeNode({
      type: 'rect',
      name: 'Primary CTA Button',
      x: 40,
      y: 40,
      width: 196,
      height: 46,
      fills: [{ id: uid('f'), type: 'solid', color: '#FF5F2E', opacity: 1 }],
      radius: { linked: true, tl: 12, tr: 12, br: 12, bl: 12 },
    }),
    descendants: {},
  };

  return {
    id: uid('proj'),
    name,
    pages: [home, about, services, contact],
    activePageId: homeId,
    tokenSets: [setLight, setDark],
    tokens,
    components: [ctaBtnComp],
    colorLibrary: [
      { id: 'c1', name: 'Augment Orange', color: '#FF5F2E' },
      { id: 'c2', name: 'Ink Navy', color: '#1B1934' },
      { id: 'c3', name: 'Warm Cream', color: '#F6F3EC' },
      { id: 'c4', name: 'Clinical Teal', color: '#0D9488' },
      { id: 'c5', name: 'Electric Indigo', color: '#4F46E5' },
    ],
    typographyLibrary: [
      { id: 'ty1', name: 'Hero Display', fontFamily: "'Bricolage Grotesque', system-ui, sans-serif", fontSize: 36, fontWeight: 800, lineHeight: 1.12 },
      { id: 'ty2', name: 'Section Title', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 24, fontWeight: 700, lineHeight: 1.2 },
      { id: 'ty3', name: 'Body Copy', fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, fontWeight: 400, lineHeight: 1.55 },
    ],
    comments: [],
    versions: [],
    updatedAt: new Date().toISOString(),
  };
}

export function convertTemplateDocToPenpot(doc: TemplateDocument): PenpotProject {
  const heroSec = doc.sections.find((s) => s.type === 'hero');
  const statsSec = doc.sections.find((s) => s.type === 'stats');
  const featSec = doc.sections.find((s) => s.type === 'features');
  const heroImg = String(heroSec?.content?.image || `/images/open-source/${doc.domainId}/1.jpg`);
  const domainImages = [
    heroImg,
    `/images/open-source/${doc.domainId}/2.jpg`,
    `/images/open-source/${doc.domainId}/3.jpg`,
    `/images/open-source/${doc.domainId}/4.jpg`,
    `/images/open-source/${doc.domainId}/5.jpg`,
    `/images/open-source/${doc.domainId}/6.jpg`,
  ];

  const pageSpecs = [
    { id: uid('pg'), name: 'Home', slug: 'index' },
    { id: uid('pg'), name: 'About', slug: 'about' },
    { id: uid('pg'), name: 'Services & Offerings', slug: 'services' },
    { id: uid('pg'), name: 'Interactive Studio', slug: 'interactive' },
    { id: uid('pg'), name: 'Portal & Booking', slug: 'portal' },
    { id: uid('pg'), name: 'Reviews & FAQ', slug: 'faq' },
  ];
  const targetPages = pageSpecs.map((p) => ({ id: p.id, label: p.name.split(' ')[0] }));

  const buildPage = (spec: { id: string; name: string; slug: string }, idx: number): PenpotPage => {
    let pg: PenpotPage = {
      id: spec.id,
      name: spec.name,
      slug: spec.slug,
      background: doc.theme.background,
      width: 1200,
      height: 1120,
      nodes: {},
      rootIds: [],
      guides: [{ id: uid('g'), axis: 'x', position: 40 }, { id: uid('g'), axis: 'x', position: 1160 }],
      gridEnabled: false,
      gridSize: 16,
      gridColumns: 12,
    };

    pg = insertWebBlockIntoPage(pg, 'navbar', {
      brandName: doc.brandName,
      primary: doc.theme.primary,
      surface: doc.theme.surface,
      text: doc.theme.text,
      muted: doc.theme.muted,
      targetPages,
      yOffset: 16,
    }).page;

    const img = domainImages[idx % domainImages.length];
    if (idx === 0) {
      pg = insertWebBlockIntoPage(pg, 'hero-split', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: heroImg,
        targetPages,
        yOffset: 112,
      }).page;
      // Inject template's actual hero headline/subheadline
      Object.values(pg.nodes).forEach((n) => {
        if (n.name === 'Hero Headline' && n.text && heroSec?.content?.headline) {
          n.text = { ...n.text, content: String(heroSec.content.headline), fontFamily: doc.theme.fontHeading };
        }
        if (n.name === 'Hero Subheadline' && n.text && heroSec?.content?.subheadline) {
          n.text = { ...n.text, content: String(heroSec.content.subheadline), fontFamily: doc.theme.fontBody };
        }
      });
      pg = insertWebBlockIntoPage(pg, 'stats-strip', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        yOffset: 544,
      }).page;
      if (statsSec?.content?.items) {
        const items = statsSec.content.items as { label: string; value: string }[];
        let kpiIdx = 0;
        Object.values(pg.nodes).forEach((n) => {
          if (n.name.endsWith(' Value') && n.text && items[kpiIdx]) {
            n.text = { ...n.text, content: items[kpiIdx].value };
          }
          if (n.name.endsWith(' Label') && n.text && items[kpiIdx]) {
            n.text = { ...n.text, content: items[kpiIdx].label };
            kpiIdx++;
          }
        });
      }
      pg = insertWebBlockIntoPage(pg, 'feature-grid', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: domainImages[1],
        yOffset: 700,
      }).page;
      if (featSec?.content?.items) {
        const fItems = featSec.content.items as { title: string; description: string }[];
        let hIdx = 0;
        let dIdx = 0;
        Object.values(pg.nodes).forEach((n) => {
          if (n.name.endsWith(' Heading') && n.text && fItems[hIdx]) {
            n.text = { ...n.text, content: fItems[hIdx].title };
            hIdx++;
          }
          if (n.name.endsWith(' Desc') && n.text && fItems[dIdx]) {
            n.text = { ...n.text, content: fItems[dIdx].description };
            dIdx++;
          }
        });
      }
    } else if (idx === 1) {
      pg = insertWebBlockIntoPage(pg, 'hero-split', {
        brandName: `${doc.brandName} · About`,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: img,
        targetPages,
        yOffset: 112,
      }).page;
      pg = insertWebBlockIntoPage(pg, 'gallery-grid', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: domainImages[2],
        yOffset: 544,
      }).page;
    } else if (idx === 2) {
      pg = insertWebBlockIntoPage(pg, 'feature-grid', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: img,
        yOffset: 112,
      }).page;
      pg = insertWebBlockIntoPage(pg, 'pricing-grid', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: domainImages[4],
        yOffset: 468,
      }).page;
    } else if (idx === 3) {
      pg = insertWebBlockIntoPage(pg, 'pricing-grid', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: img,
        yOffset: 112,
      }).page;
      pg = insertWebBlockIntoPage(pg, 'contact-form', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        yOffset: 468,
      }).page;
    } else if (idx === 4) {
      pg = insertWebBlockIntoPage(pg, 'contact-form', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        yOffset: 112,
      }).page;
      pg = insertWebBlockIntoPage(pg, 'stats-strip', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        yOffset: 360,
      }).page;
    } else {
      pg = insertWebBlockIntoPage(pg, 'gallery-grid', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        image: img,
        yOffset: 112,
      }).page;
      pg = insertWebBlockIntoPage(pg, 'contact-form', {
        brandName: doc.brandName,
        primary: doc.theme.primary,
        surface: doc.theme.surface,
        text: doc.theme.text,
        muted: doc.theme.muted,
        yOffset: 468,
      }).page;
    }

    pg = insertWebBlockIntoPage(pg, 'footer', {
      brandName: doc.brandName,
      primary: doc.theme.primary,
      targetPages,
    }).page;

    return pg;
  };

  const pages = pageSpecs.map((spec, idx) => buildPage(spec, idx));
  const setBrand: PenpotTokenSet = { id: 'set-tpl', name: `${doc.brandName} Tokens`, theme: 'brand', active: true };

  return {
    id: `pp-${doc.id}`,
    name: `${doc.brandName} (${doc.layoutId})`,
    sourceTemplateId: doc.id,
    pages,
    activePageId: pages[0].id,
    tokenSets: [setBrand],
    tokens: [
      { id: 't1', name: 'color.primary', type: 'color', value: doc.theme.primary, setId: setBrand.id },
      { id: 't2', name: 'color.secondary', type: 'color', value: doc.theme.secondary, setId: setBrand.id },
      { id: 't3', name: 'color.accent', type: 'color', value: doc.theme.accent, setId: setBrand.id },
      { id: 't4', name: 'color.background', type: 'color', value: doc.theme.background, setId: setBrand.id },
      { id: 't5', name: 'radius.card', type: 'radius', value: `${doc.theme.radius}px`, setId: setBrand.id },
      { id: 't6', name: 'font.base', type: 'fontSize', value: `${doc.theme.baseFontSize}px`, setId: setBrand.id },
    ],
    components: [
      {
        id: uid('comp'),
        name: `${doc.brandName} CTA`,
        category: 'Buttons',
        rootNode: makeNode({
          type: 'rect',
          name: `${doc.brandName} CTA`,
          x: 40,
          y: 40,
          width: 190,
          height: 44,
          fills: [{ id: uid('f'), type: 'solid', color: doc.theme.primary, opacity: 1 }],
          radius: { linked: true, tl: doc.theme.radius, tr: doc.theme.radius, br: doc.theme.radius, bl: doc.theme.radius },
        }),
        descendants: {},
      },
    ],
    colorLibrary: [
      { id: 'cl1', name: 'Primary', color: doc.theme.primary },
      { id: 'cl2', name: 'Secondary', color: doc.theme.secondary },
      { id: 'cl3', name: 'Accent', color: doc.theme.accent },
      { id: 'cl4', name: 'Surface', color: doc.theme.surface },
      { id: 'cl5', name: 'Text', color: doc.theme.text },
    ],
    typographyLibrary: [
      { id: 'ty1', name: 'Heading Font', fontFamily: doc.theme.fontHeading, fontSize: 34, fontWeight: 800, lineHeight: 1.15 },
      { id: 'ty2', name: 'Body Font', fontFamily: doc.theme.fontBody, fontSize: doc.theme.baseFontSize, fontWeight: 400, lineHeight: 1.55 },
    ],
    comments: [],
    versions: [],
    updatedAt: new Date().toISOString(),
  };
}

const STORAGE_PREFIX = 'a2_penpot_studio_v1_';

export function savePenpotProject(project: PenpotProject): void {
  try {
    const slim: PenpotProject = {
      ...project,
      updatedAt: new Date().toISOString(),
      versions: project.versions.slice(-8),
    };
    localStorage.setItem(`${STORAGE_PREFIX}${project.id}`, JSON.stringify(slim));
    const idxRaw = localStorage.getItem(`${STORAGE_PREFIX}index`);
    const idx: { id: string; name: string; sourceTemplateId?: string; updatedAt: string }[] = idxRaw ? JSON.parse(idxRaw) : [];
    const filtered = idx.filter((x) => x.id !== project.id);
    filtered.unshift({
      id: project.id,
      name: project.name,
      sourceTemplateId: project.sourceTemplateId,
      updatedAt: slim.updatedAt,
    });
    localStorage.setItem(`${STORAGE_PREFIX}index`, JSON.stringify(filtered.slice(0, 30)));
  } catch {
    // ignore storage quota errors
  }
}

export function loadPenpotProject(projectId: string): PenpotProject | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${projectId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function listSavedPenpotProjects(): { id: string; name: string; sourceTemplateId?: string; updatedAt: string }[] {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}index`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
