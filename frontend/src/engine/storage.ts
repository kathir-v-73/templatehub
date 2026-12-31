import { TemplateDocument } from '../types/template';
import { SavedEditMeta } from '../types/editor';

const EDIT_PREFIX = 'templatehub:edit:';
const THEME_KEY = 'templatehub:app-theme';

export function saveTemplateEdit(doc: TemplateDocument): void {
  try {
    const payload: TemplateDocument = {
      ...doc,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(`${EDIT_PREFIX}${doc.id}`, JSON.stringify(payload));
  } catch (err) {
    console.warn('Failed to save template edit to localStorage:', err);
  }
}

export function loadTemplateEdit(templateId: string): TemplateDocument | null {
  try {
    const raw = localStorage.getItem(`${EDIT_PREFIX}${templateId}`);
    if (!raw) return null;
    return JSON.parse(raw) as TemplateDocument;
  } catch {
    return null;
  }
}

export function deleteTemplateEdit(templateId: string): void {
  try {
    localStorage.removeItem(`${EDIT_PREFIX}${templateId}`);
  } catch {
    // ignore
  }
}

export function listSavedEdits(): SavedEditMeta[] {
  const results: SavedEditMeta[] = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(EDIT_PREFIX)) {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw) as TemplateDocument;
          results.push({
            templateId: parsed.id,
            name: parsed.name,
            updatedAt: parsed.updatedAt || new Date().toISOString(),
          });
        }
      }
    }
  } catch {
    // ignore
  }
  return results.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function loadAppTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'dark';
}

export function saveAppTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}
