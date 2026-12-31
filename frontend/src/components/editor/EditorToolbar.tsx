import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Code2,
  Download,
  FileText,
  Monitor,
  Redo2,
  RotateCcw,
  Save,
  Smartphone,
  Tablet,
  Undo2,
  Check,
  Grid3X3,
} from 'lucide-react';
import { NavMode } from '../../types/template';
import { ViewportMode } from '../../types/editor';
import { NAV_MODES } from '../../data/layouts';

interface EditorToolbarProps {
  templateName: string;
  backUrl: string;
  canUndo: boolean;
  canRedo: boolean;
  viewport: ViewportMode;
  navMode: NavMode;
  zoom: number;
  showGrid: boolean;
  showCssPanel: boolean;
  justSaved: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onViewportChange: (v: ViewportMode) => void;
  onNavModeChange: (n: NavMode) => void;
  onZoomChange: (z: number) => void;
  onToggleGrid: () => void;
  onToggleCssPanel: () => void;
  onSave: () => void;
  onReset: () => void;
  onOpenBrd?: () => void;
  onOpenExport: () => void;
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  templateName,
  backUrl,
  canUndo,
  canRedo,
  viewport,
  navMode,
  zoom,
  showGrid,
  showCssPanel,
  justSaved,
  onUndo,
  onRedo,
  onViewportChange,
  onNavModeChange,
  onZoomChange,
  onToggleGrid,
  onToggleCssPanel,
  onSave,
  onReset,
  onOpenBrd,
  onOpenExport,
}) => {
  return (
    <header className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 sm:px-4 flex items-center justify-between gap-2 shrink-0 z-30">
      {/* Left */}
      <div className="flex items-center gap-2.5 min-w-0">
        <Link
          to={backUrl}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
          title="Back to Verticals"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div className="truncate">
          <div className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
            {templateName}
          </div>
          <div className="text-[11px] text-slate-500 hidden sm:block">Visual Editor</div>
        </div>

        <div className="flex items-center gap-1 ml-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <button
            type="button"
            disabled={!canUndo}
            onClick={onUndo}
            title="Undo"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 text-slate-700 dark:text-slate-200"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!canRedo}
            onClick={onRedo}
            title="Redo"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 text-slate-700 dark:text-slate-200"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Center: Viewport + 9-Mode Nav Switcher */}
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
          {(
            [
              { id: 'desktop', icon: Monitor },
              { id: 'tablet', icon: Tablet },
              { id: 'mobile', icon: Smartphone },
            ] as const
          ).map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => onViewportChange(v.id)}
              className={`p-1.5 rounded-md transition-colors ${
                viewport === v.id
                  ? 'bg-white dark:bg-slate-900 text-brand-500 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
              title={`${v.id} view`}
            >
              <v.icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>

        <select
          value={navMode}
          onChange={(e) => onNavModeChange(e.target.value as NavMode)}
          title="Navigation Switcher (9 Modes)"
          className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
        >
          {NAV_MODES.map((m) => (
            <option key={m.id} value={m.id}>
              Nav: {m.label}
            </option>
          ))}
        </select>

        <select
          value={zoom}
          onChange={(e) => onZoomChange(Number(e.target.value))}
          title="Canvas Zoom"
          className="hidden lg:block px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200"
        >
          <option value={50}>50%</option>
          <option value={75}>75%</option>
          <option value={100}>100%</option>
          <option value={125}>125%</option>
        </select>

        <button
          type="button"
          onClick={onToggleGrid}
          title="Toggle Figma Alignment Grid"
          className={`hidden lg:inline-flex p-1.5 rounded-lg border transition-colors ${
            showGrid
              ? 'bg-[#FF5F2E] text-white border-[#FF5F2E]'
              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Right: BRD, Custom CSS, Save, Reset, Export */}
      <div className="flex items-center gap-1.5">
        {onOpenBrd && (
          <button
            type="button"
            onClick={onOpenBrd}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="View Business Requirements Document"
          >
            <FileText className="w-3.5 h-3.5 text-[#FF5F2E]" />
            <span className="hidden lg:inline">BRD</span>
          </button>
        )}
        <button
          type="button"
          onClick={onToggleCssPanel}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
            showCssPanel
              ? 'bg-brand-600 text-white border-brand-600'
              : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span className="hidden lg:inline">Custom CSS</span>
        </button>

        <button
          type="button"
          onClick={onSave}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {justSaved ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Save className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{justSaved ? 'Saved' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          title="Reset to template defaults"
          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-500 hover:border-rose-400"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onOpenExport}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
};
