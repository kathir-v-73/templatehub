import { TemplateDocument } from './template';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface SelectedElement {
  sectionId: string;
  elementId?: string;
  elementType?: 'section' | 'text' | 'image' | 'icon' | 'button' | 'card';
  path?: string; // JSON path in section.content, e.g. "headline" or "items.0.title"
  label: string;
}

export interface EditorHistoryState {
  past: TemplateDocument[];
  present: TemplateDocument;
  future: TemplateDocument[];
}

export interface SavedEditMeta {
  templateId: string;
  name: string;
  updatedAt: string;
}
