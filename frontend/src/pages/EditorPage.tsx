import React, { useCallback, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getTemplateDocument } from '../data';
import { deleteTemplateEdit, loadTemplateEdit, saveTemplateEdit } from '../engine/storage';
import { SectionType, TemplateDocument, TemplateSection } from '../types/template';
import { SelectedElement, ViewportMode } from '../types/editor';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { EditorToolbar } from '../components/editor/EditorToolbar';
import { LayersPanel } from '../components/editor/LayersPanel';
import { PropertiesPanel } from '../components/editor/PropertiesPanel';
import { CustomCssPanel } from '../components/editor/CustomCssPanel';
import { MediaIconPickerModal } from '../components/editor/MediaIconPickerModal';
import { ExportModal } from '../components/editor/ExportModal';
import { BrdViewerModal } from '../components/BrdViewerModal';

function setByPath(obj: any, path: string, value: any): any {
  const parts = path.split('.');
  const clone = Array.isArray(obj) ? [...obj] : { ...obj };
  let cur = clone;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    cur[key] = Array.isArray(cur[key]) ? [...cur[key]] : { ...cur[key] };
    cur = cur[key];
  }
  cur[parts[parts.length - 1]] = value;
  return clone;
}

function getByPath(obj: any, path: string): any {
  return path.split('.').reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function createNewSection(type: SectionType): TemplateSection {
  const id = `sec-${type}-${Date.now()}`;
  switch (type) {
    case 'features':
      return {
        id,
        type,
        label: 'Features Grid',
        visible: true,
        content: {
          eyebrow: 'Highlights',
          title: 'New Feature Section',
          subtitle: 'Customize this section directly on the canvas.',
          items: [
            { title: 'Fast Setup', description: 'Ready to launch in minutes.', icon: 'zap' },
            { title: 'Trusted Quality', description: 'Built to industry standards.', icon: 'shield' },
            { title: '24/7 Support', description: 'Dedicated assistance anytime.', icon: 'heart' },
          ],
        },
      };
    case 'stats':
      return {
        id,
        type,
        label: 'Stats Strip',
        visible: true,
        content: {
          items: [
            { label: 'Active Clients', value: '2,500+' },
            { label: 'Satisfaction', value: '99%' },
            { label: 'Response Time', value: '< 5m' },
          ],
        },
      };
    case 'cta':
      return {
        id,
        type,
        label: 'Call to Action',
        visible: true,
        content: {
          title: 'Ready to Get Started?',
          subtitle: 'Click to edit this call to action headline and button.',
          primaryCta: 'Contact Us',
        },
      };
    case 'faq':
      return {
        id,
        type,
        label: 'FAQ Accordion',
        visible: true,
        content: {
          eyebrow: 'FAQ',
          title: 'Frequently Asked Questions',
          items: [{ question: 'How does it work?', answer: 'Edit any question and answer in seconds.' }],
        },
      };
    case 'testimonials':
      return {
        id,
        type,
        label: 'Testimonials',
        visible: true,
        content: {
          eyebrow: 'Reviews',
          title: 'Client Feedback',
          items: [{ name: 'Alex Morgan', role: 'Customer', quote: 'Exceptional quality and speed.', rating: 5 }],
        },
      };
    case 'booking-scheduler':
      return {
        id,
        type,
        label: 'Booking Form',
        visible: true,
        content: {
          eyebrow: 'Schedule',
          title: 'Book an Appointment',
          subtitle: 'Select your preferred service and date.',
          options: ['Consultation', 'Demo Session'],
          submitLabel: 'Confirm Booking',
        },
      };
    default:
      return {
        id,
        type: 'menu-pricing',
        label: 'Pricing Tiers',
        visible: true,
        content: {
          eyebrow: 'Plans',
          title: 'Transparent Pricing',
          items: [
            { name: 'Starter', price: '$49', description: 'Essential plan.', features: ['Core Access', 'Email Support'], cta: 'Choose' },
            { name: 'Pro', price: '$99', highlighted: true, badge: 'Popular', description: 'Full suite.', features: ['Priority Support', 'Analytics'], cta: 'Choose Pro' },
          ],
        },
      };
  }
}

export const EditorPage: React.FC = () => {
  const { templateId = 'hospital-corporate' } = useParams();
  const [searchParams] = useSearchParams();

  const [past, setPast] = useState<TemplateDocument[]>([]);
  const [doc, setDoc] = useState<TemplateDocument | null>(null);
  const [future, setFuture] = useState<TemplateDocument[]>([]);

  const [selected, setSelected] = useState<SelectedElement | null>(null);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [zoom, setZoom] = useState<number>(100);
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [showCssPanel, setShowCssPanel] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showBrd, setShowBrd] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [mediaPicker, setMediaPicker] = useState<{
    sectionId: string;
    path: string;
    kind: 'image' | 'icon';
    currentValue: string;
  } | null>(null);

  useEffect(() => {
    const initial = loadTemplateEdit(templateId) || getTemplateDocument(templateId);
    const navParam = searchParams.get('nav') as any;
    const withNav = initial && navParam ? { ...initial, navMode: navParam } : initial;
    setDoc(withNav);
    setPast([]);
    setFuture([]);
    setSelected(withNav?.sections[0] ? { sectionId: withNav.sections[0].id, elementType: 'section', label: withNav.sections[0].label } : null);
  }, [templateId, searchParams]);

  const commitDoc = useCallback((updater: (prev: TemplateDocument) => TemplateDocument) => {
    setDoc((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      setPast((p) => [...p.slice(-24), prev]);
      setFuture([]);
      saveTemplateEdit(next);
      return next;
    });
  }, []);

  const handleUndo = () => {
    if (past.length === 0 || !doc) return;
    const previous = past[past.length - 1];
    setPast((p) => p.slice(0, -1));
    setFuture((f) => [doc, ...f]);
    setDoc(previous);
    saveTemplateEdit(previous);
  };

  const handleRedo = () => {
    if (future.length === 0 || !doc) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setPast((p) => [...p, doc]);
    setDoc(next);
    saveTemplateEdit(next);
  };

  const handleSave = () => {
    if (!doc) return;
    saveTemplateEdit(doc);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1600);
  };

  // Figma-style keyboard shortcuts: Ctrl+Z, Ctrl+Y / Ctrl+Shift+Z, Ctrl+S, Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if ((mod && e.key.toLowerCase() === 'y') || (mod && e.shiftKey && e.key.toLowerCase() === 'z')) {
        e.preventDefault();
        handleRedo();
      } else if (mod && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSave();
      } else if (e.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleReset = () => {
    deleteTemplateEdit(templateId);
    const fresh = getTemplateDocument(templateId);
    if (fresh) {
      setDoc(fresh);
      setPast([]);
      setFuture([]);
    }
  };

  if (!doc) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="font-display text-2xl font-bold">Template Not Found</h1>
        <Link to="/verticals" className="text-brand-500 underline">
          Return to Verticals
        </Link>
      </div>
    );
  }

  const canvasWidthClass =
    viewport === 'desktop' ? 'w-full' : viewport === 'tablet' ? 'w-[768px]' : 'w-[390px]';

  return (
    <div className="h-screen flex flex-col bg-slate-100 dark:bg-slate-950 overflow-hidden">
      <EditorToolbar
        templateName={doc.name}
        backUrl={`/verticals?category=${doc.categoryId}&domain=${doc.domainId}`}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        viewport={viewport}
        navMode={doc.navMode}
        zoom={zoom}
        showGrid={showGrid}
        showCssPanel={showCssPanel}
        justSaved={justSaved}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onViewportChange={setViewport}
        onNavModeChange={(navMode) => commitDoc((d) => ({ ...d, navMode }))}
        onZoomChange={setZoom}
        onToggleGrid={() => setShowGrid((g) => !g)}
        onToggleCssPanel={() => setShowCssPanel((s) => !s)}
        onSave={handleSave}
        onReset={handleReset}
        onOpenBrd={() => setShowBrd(true)}
        onOpenExport={() => setShowExport(true)}
      />

      <div className="flex-1 flex min-h-0">
        <LayersPanel
          sections={doc.sections}
          selected={selected}
          onSelect={setSelected}
          onReorder={(fromIdx, toIdx) =>
            commitDoc((d) => {
              const next = [...d.sections];
              const [moved] = next.splice(fromIdx, 1);
              next.splice(toIdx, 0, moved);
              return { ...d, sections: next };
            })
          }
          onToggleVisibility={(sectionId) =>
            commitDoc((d) => ({
              ...d,
              sections: d.sections.map((s) => (s.id === sectionId ? { ...s, visible: !s.visible } : s)),
            }))
          }
          onDuplicate={(sectionId) =>
            commitDoc((d) => {
              const idx = d.sections.findIndex((s) => s.id === sectionId);
              if (idx === -1) return d;
              const copy: TemplateSection = {
                ...JSON.parse(JSON.stringify(d.sections[idx])),
                id: `${d.sections[idx].id}-copy-${Date.now()}`,
                label: `${d.sections[idx].label} (Copy)`,
              };
              const next = [...d.sections];
              next.splice(idx + 1, 0, copy);
              return { ...d, sections: next };
            })
          }
          onDelete={(sectionId) =>
            commitDoc((d) => ({
              ...d,
              sections: d.sections.filter((s) => s.id !== sectionId),
            }))
          }
          onAddSection={(type) =>
            commitDoc((d) => {
              const newSec = createNewSection(type);
              const footerIdx = d.sections.findIndex((s) => s.type === 'footer');
              const next = [...d.sections];
              if (footerIdx >= 0) next.splice(footerIdx, 0, newSec);
              else next.push(newSec);
              return { ...d, sections: next };
            })
          }
        />

        {/* Center Live Canvas */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center bg-slate-200/70 dark:bg-slate-950">
            <div
              className={`${canvasWidthClass} max-w-full bg-white rounded-xl shadow-2xl border border-slate-300 dark:border-slate-800 overflow-hidden transition-all duration-300 h-fit relative`}
              style={{
                transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined,
                transformOrigin: 'top center',
              }}
            >
              {showGrid && (
                <div
                  className="pointer-events-none absolute inset-0 z-50"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,95,46,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,95,46,0.12) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
              )}
              <TemplateRenderer
                doc={doc}
                viewport={viewport}
                editable
                selected={selected}
                onSelect={setSelected}
                onUpdateText={(sectionId, path, value) =>
                  commitDoc((d) => ({
                    ...d,
                    sections: d.sections.map((s) =>
                      s.id === sectionId ? { ...s, content: setByPath(s.content, path, value) } : s
                    ),
                  }))
                }
                onTriggerMediaPicker={(sectionId, path, kind) => {
                  const sec = doc.sections.find((s) => s.id === sectionId);
                  const currentValue = sec ? String(getByPath(sec.content, path) || '') : '';
                  setMediaPicker({ sectionId, path, kind, currentValue });
                }}
              />
            </div>
          </div>

          {showCssPanel && (
            <CustomCssPanel
              css={doc.customCss}
              onChange={(customCss) => commitDoc((d) => ({ ...d, customCss }))}
              onClose={() => setShowCssPanel(false)}
            />
          )}
        </div>

        <PropertiesPanel
          doc={doc}
          selected={selected}
          onUpdateTheme={(patch) =>
            commitDoc((d) => ({ ...d, themeCustomized: true, theme: { ...d.theme, ...patch } }))
          }
          onUpdateSectionStyle={(sectionId, patch, animation) =>
            commitDoc((d) => ({
              ...d,
              themeCustomized: true,
              sections: d.sections.map((s) =>
                s.id === sectionId
                  ? { ...s, style: { ...s.style, ...patch }, animation: animation ?? s.animation }
                  : s
              ),
            }))
          }
          onUpdateElementOverride={(elementId, patch) =>
            commitDoc((d) => ({
              ...d,
              themeCustomized: true,
              elementOverrides: {
                ...d.elementOverrides,
                [elementId]: { ...d.elementOverrides[elementId], ...patch },
              },
            }))
          }
          onUpdateBrand={(brandName, ctaLabel) =>
            commitDoc((d) => ({ ...d, themeCustomized: true, brandName, ctaLabel }))
          }
          onUpdateHeroContent={(patch) =>
            commitDoc((d) => ({
              ...d,
              themeCustomized: true,
              sections: d.sections.map((s) =>
                s.type === 'hero' ? { ...s, content: { ...s.content, ...patch } } : s
              ),
            }))
          }
          onPickHeroImage={() => {
            const heroSec = doc.sections.find((s) => s.type === 'hero');
            if (heroSec) {
              setMediaPicker({
                sectionId: heroSec.id,
                path: 'image',
                kind: 'image',
                currentValue: String(heroSec.content?.image || ''),
              });
            }
          }}
        />
      </div>

      {mediaPicker && (
        <MediaIconPickerModal
          kind={mediaPicker.kind}
          currentValue={mediaPicker.currentValue}
          onSelect={(val) =>
            commitDoc((d) => ({
              ...d,
              themeCustomized: true,
              sections: d.sections.map((s) =>
                s.id === mediaPicker.sectionId
                  ? { ...s, content: setByPath(s.content, mediaPicker.path, val) }
                  : s
              ),
            }))
          }
          onClose={() => setMediaPicker(null)}
        />
      )}

      {showBrd && <BrdViewerModal templateId={doc.id} onClose={() => setShowBrd(false)} />}
      {showExport && <ExportModal doc={doc} onClose={() => setShowExport(false)} />}
    </div>
  );
};
