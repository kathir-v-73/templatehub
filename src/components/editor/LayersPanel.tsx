import React, { useState } from 'react';
import { Copy, Eye, EyeOff, GripVertical, Layers, Plus, Trash2 } from 'lucide-react';
import { SectionType, TemplateSection } from '../../types/template';
import { SelectedElement } from '../../types/editor';

interface LayersPanelProps {
  sections: TemplateSection[];
  selected: SelectedElement | null;
  onSelect: (sel: SelectedElement) => void;
  onReorder: (fromIdx: number, toIdx: number) => void;
  onToggleVisibility: (sectionId: string) => void;
  onDuplicate: (sectionId: string) => void;
  onDelete: (sectionId: string) => void;
  onAddSection: (type: SectionType) => void;
}

const ADDABLE_SECTIONS: { type: SectionType; label: string }[] = [
  { type: 'features', label: 'Features Grid' },
  { type: 'stats', label: 'Stats Strip' },
  { type: 'testimonials', label: 'Testimonials' },
  { type: 'faq', label: 'FAQ Accordion' },
  { type: 'cta', label: 'Call to Action' },
  { type: 'booking-scheduler', label: 'Booking Form' },
  { type: 'menu-pricing', label: 'Pricing / Menu' },
];

export const LayersPanel: React.FC<LayersPanelProps> = ({
  sections,
  selected,
  onSelect,
  onReorder,
  onToggleVisibility,
  onDuplicate,
  onDelete,
  onAddSection,
}) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [showAddMenu, setShowAddMenu] = useState(false);

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col shrink-0 select-none">
      <div className="px-3.5 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Layers className="w-3.5 h-3.5" />
          <span>Layers</span>
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowAddMenu(!showAddMenu)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-brand-500/10 text-brand-600 dark:text-brand-400 text-[11px] font-semibold hover:bg-brand-500/20"
          >
            <Plus className="w-3 h-3" /> Add
          </button>
          {showAddMenu && (
            <div className="absolute right-0 mt-1 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl py-1 z-40">
              {ADDABLE_SECTIONS.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => {
                    onAddSection(item.type);
                    setShowAddMenu(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  + {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sections.map((sec, idx) => {
          const isSel = selected?.sectionId === sec.id;
          return (
            <div
              key={sec.id}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null && dragIdx !== idx) {
                  onReorder(dragIdx, idx);
                }
                setDragIdx(null);
              }}
              onClick={() =>
                onSelect({ sectionId: sec.id, elementType: 'section', label: sec.label })
              }
              className={`group flex items-center justify-between gap-1.5 px-2 py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                isSel
                  ? 'bg-brand-500/15 text-brand-600 dark:text-brand-400 font-semibold'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              } ${!sec.visible ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <GripVertical className="w-3.5 h-3.5 text-slate-400 shrink-0 cursor-grab" />
                <span className="truncate">{sec.label}</span>
              </div>

              <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleVisibility(sec.id);
                  }}
                  title={sec.visible ? 'Hide section' : 'Show section'}
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  {sec.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicate(sec.id);
                  }}
                  title="Duplicate section"
                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <Copy className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(sec.id);
                  }}
                  title="Delete section"
                  className="p-1 rounded hover:bg-rose-100 dark:hover:bg-rose-900/40 text-rose-500"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
