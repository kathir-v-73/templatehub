export type PenpotTool =
  | 'select'
  | 'frame'
  | 'rect'
  | 'ellipse'
  | 'text'
  | 'path'
  | 'image'
  | 'comment';

export type PenpotShapeType =
  | 'frame'
  | 'rect'
  | 'ellipse'
  | 'text'
  | 'path'
  | 'image'
  | 'bool'
  | 'group'
  | 'component-instance';

export type PenpotBoolOp = 'union' | 'difference' | 'intersection' | 'exclusion';

export interface PenpotGradientStop {
  color: string;
  opacity: number;
  offset: number;
}

export interface PenpotFill {
  id: string;
  type: 'solid' | 'linear' | 'radial';
  color: string;
  opacity: number;
  angle?: number;
  stops?: PenpotGradientStop[];
  tokenRef?: string;
}

export interface PenpotStroke {
  id: string;
  color: string;
  width: number;
  opacity: number;
  style: 'solid' | 'dashed' | 'dotted';
  align: 'center' | 'inside' | 'outside';
}

export interface PenpotShadow {
  id: string;
  style: 'drop-shadow' | 'inner-shadow';
  offsetX: number;
  offsetY: number;
  blur: number;
  spread: number;
  color: string;
  opacity: number;
  hidden?: boolean;
}

export type PenpotBlendMode =
  | 'normal'
  | 'multiply'
  | 'screen'
  | 'overlay'
  | 'darken'
  | 'lighten';

export interface PenpotLayoutConfig {
  mode: 'none' | 'flex' | 'grid';
  flexDirection: 'row' | 'column';
  flexWrap: 'nowrap' | 'wrap';
  justifyContent: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
  alignItems: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  gap: number;
  gridCols: number;
  gridRows: number;
  paddingTop: number;
  paddingRight: number;
  paddingBottom: number;
  paddingLeft: number;
}

export interface PenpotConstraints {
  horizontal: 'left' | 'right' | 'center' | 'leftright' | 'scale';
  vertical: 'top' | 'bottom' | 'center' | 'topbottom' | 'scale';
}

export interface PenpotInteraction {
  id: string;
  trigger: 'click' | 'hover';
  action: 'navigate' | 'scroll-to' | 'open-overlay' | 'external-url';
  targetPageId?: string;
  targetNodeId?: string;
  url?: string;
  transition: 'instant' | 'dissolve' | 'slide-left' | 'slide-up';
}

export interface PenpotCornerRadii {
  linked: boolean;
  tl: number;
  tr: number;
  br: number;
  bl: number;
}

export interface PenpotTextStyle {
  content: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
  textAlign: 'left' | 'center' | 'right' | 'justify';
  textTransform: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration: 'none' | 'underline' | 'line-through';
}

export interface PenpotPathPoint {
  x: number;
  y: number;
  curve?: boolean;
}

export interface PenpotNode {
  id: string;
  name: string;
  type: PenpotShapeType;
  parentId: string | null;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  visible: boolean;
  locked: boolean;
  blendMode: PenpotBlendMode;
  fills: PenpotFill[];
  strokes: PenpotStroke[];
  shadows: PenpotShadow[];
  blur: number;
  backdropBlur: number;
  radius: PenpotCornerRadii;
  constraints: PenpotConstraints;
  layout?: PenpotLayoutConfig;
  text?: PenpotTextStyle;
  imageUrl?: string;
  imageFit?: 'cover' | 'contain' | 'fill';
  pathPoints?: PenpotPathPoint[];
  pathClosed?: boolean;
  svgPathData?: string;
  boolOp?: PenpotBoolOp;
  children?: string[];
  componentId?: string;
  interactions: PenpotInteraction[];
  tokenBindings?: {
    fill?: string;
    text?: string;
    radius?: string;
    fontSize?: string;
  };
}

export interface PenpotGuide {
  id: string;
  axis: 'x' | 'y';
  position: number;
}

export interface PenpotPage {
  id: string;
  name: string;
  slug: string;
  background: string;
  width: number;
  height: number;
  nodes: Record<string, PenpotNode>;
  rootIds: string[];
  guides: PenpotGuide[];
  gridEnabled: boolean;
  gridSize: number;
  gridColumns: number;
}

export type PenpotTokenType = 'color' | 'spacing' | 'radius' | 'fontSize' | 'shadow';

export interface PenpotToken {
  id: string;
  name: string;
  type: PenpotTokenType;
  value: string;
  setId: string;
  description?: string;
}

export interface PenpotTokenSet {
  id: string;
  name: string;
  theme: 'light' | 'dark' | 'brand';
  active: boolean;
}

export interface PenpotComponentDef {
  id: string;
  name: string;
  category: string;
  rootNode: PenpotNode;
  descendants: Record<string, PenpotNode>;
}

export interface PenpotTypographyAsset {
  id: string;
  name: string;
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
}

export interface PenpotComment {
  id: string;
  pageId: string;
  x: number;
  y: number;
  author: string;
  text: string;
  resolved: boolean;
  createdAt: string;
}

export interface PenpotVersionSnapshot {
  id: string;
  label: string;
  createdAt: string;
  pagesJson: string;
}

export interface PenpotProject {
  id: string;
  name: string;
  sourceTemplateId?: string;
  pages: PenpotPage[];
  activePageId: string;
  tokenSets: PenpotTokenSet[];
  tokens: PenpotToken[];
  components: PenpotComponentDef[];
  colorLibrary: { id: string; name: string; color: string }[];
  typographyLibrary: PenpotTypographyAsset[];
  comments: PenpotComment[];
  versions: PenpotVersionSnapshot[];
  updatedAt: string;
}
