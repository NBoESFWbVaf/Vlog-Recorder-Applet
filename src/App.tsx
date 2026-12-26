import { useState } from 'react';
import {
  Activity,
  Archive,
  Check,
  FileCode2,
  PackageCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { AnalysisView } from './components/AnalysisView';
import { AppletFileName, CodeDiffView } from './components/CodeDiffView';
import { ExportView } from './components/ExportView';
import { OptimizerView } from './components/OptimizerView';
import {
  APPLET_AUTHOR,
  APPLET_NAME,
  APPLET_UUID,
  APPLET_VERSION,
  DEFAULT_CONFIG,
  OptimizationConfig,
  calculateLatencyBreakdown,
} from './utils/appletGenerator';
import { downloadAppletZip } from './utils/exportZip';

type WorkspaceTab = 'analysis' | 'optimizer' | 'diff' | 'export';

const NAV_ITEMS: {
  id: WorkspaceTab;
  label: string;
  breadcrumb: string;
  icon: typeof Activity;
}[] = [
  { id: 'analysis', label: 'Latenz-Analyse', breadcrumb: 'Latenz-Analyse', icon: Activity },
  { id: 'optimizer', label: 'Optimierungen', breadcrumb: 'Optimierungen', icon: SlidersHorizontal },
  { id: 'diff', label: 'Code & Diff', breadcrumb: 'Code & Diff', icon: FileCode2 },
  { id: 'export', label: 'Export & Setup', breadcrumb: 'Export & Installation', icon: PackageCheck },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('analysis');
  const [activeFile, setActiveFile] = useState<AppletFileName>('vlog_recorder.py');
  const [config, setConfig] = useState<OptimizationConfig>(DEFAULT_CONFIG);
  const [exporting, setExporting] = useState(false);
  const [exportedRecently, setExportedRecently] = useState(false);

  const breakdown = calculateLatencyBreakdown(config);
  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) ?? NAV_ITEMS[0];

  const handleNavigate = (tab: WorkspaceTab, file?: 'vlog_recorder.py' | 'applet.js') => {
    if (file) {
      setActiveFile(file);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickZipExport = async () => {
    setExporting(true);
    try {
      await downloadAppletZip(config);
      setExportedRecently(true);
      window.setTimeout(() => setExportedRecently(false), 2200);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar (256px) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 lg:sticky lg:top-0 lg:h-screen">
        <div className="h-16 px-6 flex items-center justify-between gap-2 border-b border-slate-200">
          <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            {APPLET_NAME}
          </span>
          <span className="font-mono text-xs text-slate-500 whitespace-nowrap shrink-0">
            v{APPLET_VERSION}
          </span>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Hauptnavigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quiet Sidebar Summary */}
        <div className="p-5 border-t border-slate-200 space-y-3 text-xs">
          <div className="space-y-1">
            <p className="text-slate-500">Ziel-Applet (v{APPLET_VERSION})</p>
            <p className="font-mono text-slate-900 font-medium truncate" title={APPLET_UUID}>
              {APPLET_UUID}
            </p>
            <p className="text-slate-500 truncate">Autor: {APPLET_AUTHOR}</p>
          </div>

          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-3">
            <div>
              <p className="text-slate-500">Vorher</p>
              <p className="font-mono tabular-nums text-slate-700 font-medium mt-0.5">
                ~{breakdown.totalOriginalMs} ms
              </p>
            </div>
            <div>
              <p className="text-slate-500">Optimiert</p>
              <p className="font-mono tabular-nums text-emerald-700 font-semibold mt-0.5">
                ~{breakdown.totalOptimizedMs} ms
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb left + 1 Primary Action right */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-6 sticky top-0 z-20">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="font-display font-bold text-slate-900 lg:hidden whitespace-nowrap shrink-0">
              {APPLET_NAME} <span className="font-mono font-normal text-xs text-slate-500">v{APPLET_VERSION}</span>
            </span>
            <span className="hidden lg:inline font-mono text-xs text-slate-500 whitespace-nowrap shrink-0">
              {APPLET_UUID} · v{APPLET_VERSION}
            </span>
            <span className="text-slate-300 shrink-0" aria-hidden="true">/</span>
            <span className="font-medium text-slate-900 truncate">{currentNav.breadcrumb}</span>
          </div>

          <button
            type="button"
            disabled={exporting}
            onClick={handleQuickZipExport}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            {exportedRecently ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                ZIP exportiert
              </>
            ) : (
              <>
                <Archive className="w-4 h-4" />
                {exporting ? 'Exportiert…' : 'Applet als ZIP exportieren'}
              </>
            )}
          </button>
        </header>

        {/* Mobile / Tablet Navigation Bar */}
        <nav
          className="lg:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-1 overflow-x-auto"
          aria-label="Mobile Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Main Content Viewport */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
          {activeTab === 'analysis' && (
            <AnalysisView config={config} onNavigate={handleNavigate} />
          )}
          {activeTab === 'optimizer' && (
            <OptimizerView
              config={config}
              onChange={setConfig}
              onNavigateToDiff={() => handleNavigate('diff', 'vlog_recorder.py')}
            />
          )}
          {activeTab === 'diff' && (
            <CodeDiffView
              config={config}
              activeFile={activeFile}
              onSelectFile={setActiveFile}
            />
          )}
          {activeTab === 'export' && <ExportView config={config} />}
        </main>
      </div>
    </div>
  );
}
