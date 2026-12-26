import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  ORIGINAL_APPLET_JS,
  ORIGINAL_METADATA_JSON,
  ORIGINAL_RECORD_SH,
} from '../data/originalFiles';
import {
  APPLET_AUTHOR,
  APPLET_NAME,
  APPLET_UUID,
  APPLET_VERSION,
  OptimizationConfig,
  generateAppletJs,
  generateHudSettingsWidgetPy,
  generateInstallSh,
  generateMetadataJson,
  generateRecordSh,
  generateSettingsSchemaJson,
  generateVlogRecorderPy,
} from '../utils/appletGenerator';
import { computeLineDiff } from '../utils/diff';
import { downloadSingleFile } from '../utils/exportZip';

export type AppletFileName =
  | 'vlog_recorder.py'
  | 'applet.js'
  | 'settings-schema.json'
  | 'hud_settings_widget.py'
  | 'record.sh'
  | 'metadata.json'
  | 'install.sh';

interface CodeDiffViewProps {
  config: OptimizationConfig;
  activeFile: AppletFileName;
  onSelectFile: (file: AppletFileName) => void;
}

type ViewMode = 'diff' | 'optimized' | 'original';

export function CodeDiffView({ config, activeFile, onSelectFile }: CodeDiffViewProps) {
  const [mode, setMode] = useState<ViewMode>('optimized');
  const [copied, setCopied] = useState(false);

  const files = useMemo(() => {
    return {
      'vlog_recorder.py': {
        original: '',
        optimized: generateVlogRecorderPy(config),
        hasOriginal: false,
        subtitle: 'Neues Python3 + GTK3 + Cairo Hauptskript (Echtzeit-Vorschau & absturzsichere MKV→MP4-Aufnahme)',
      },
      'applet.js': {
        original: ORIGINAL_APPLET_JS,
        optimized: generateAppletJs(config),
        hasOriginal: true,
        subtitle: 'Cinnamon Panel-Applet: bindet das Einstellungsfenster (AppletSettings) und startet vlog_recorder.py',
      },
      'settings-schema.json': {
        original: '',
        optimized: generateSettingsSchemaJson(config),
        hasOriginal: false,
        subtitle: 'Natives Cinnamon-Einstellungsfenster mit Reitern „Aufnahme & Vorschau“ und „HUD“',
      },
      'hud_settings_widget.py': {
        original: '',
        optimized: generateHudSettingsWidgetPy(),
        hasOriginal: false,
        subtitle: 'Natives GTK-3-Widget für den HUD-Reiter (Checkboxen, „+“-Button, Drag & Drop)',
      },
      'record.sh': {
        original: ORIGINAL_RECORD_SH,
        optimized: generateRecordSh(),
        hasOriginal: true,
        subtitle: 'Kompatibilitäts-Wrapper, der direkt an vlog_recorder.py weiterleitet',
      },
      'metadata.json': {
        original: ORIGINAL_METADATA_JSON,
        optimized: generateMetadataJson(),
        hasOriginal: true,
        subtitle: `Cinnamon Applet-Metadaten (${APPLET_NAME} v${APPLET_VERSION} · Autor: ${APPLET_AUTHOR})`,
      },
      'install.sh': {
        original: '',
        optimized: generateInstallSh(),
        hasOriginal: false,
        subtitle: 'Installationsskript (kopiert alle 6 Applet-Dateien & setzt chmod +x)',
      },
    };
  }, [config]);

  const current = files[activeFile];
  const effectiveMode: ViewMode =
    !current.hasOriginal && mode !== 'optimized' ? 'optimized' : mode;

  const diffResult = useMemo(() => {
    return computeLineDiff(current.original, current.optimized);
  }, [current.original, current.optimized]);

  const activeTextToCopy =
    effectiveMode === 'original' ? current.original : current.optimized;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTextToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked fallback
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Code-Vergleich & Diff
          </h1>
          <p className="text-sm text-slate-600">{current.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Kopiert
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                Kopieren
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => downloadSingleFile(activeFile, current.optimized)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            {activeFile} laden
          </button>
        </div>
      </div>

      {/* File tabs + View mode switch toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
          {(
            [
              'vlog_recorder.py',
              'applet.js',
              'settings-schema.json',
              'hud_settings_widget.py',
              'record.sh',
              'metadata.json',
              'install.sh',
            ] as AppletFileName[]
          ).map((fileName) => {
            const isSelected = activeFile === fileName;
            return (
              <button
                key={fileName}
                type="button"
                onClick={() => onSelectFile(fileName)}
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {fileName}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          {current.hasOriginal && (
            <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-600">
              <span className="text-emerald-700 font-medium">+{diffResult.stats.additions}</span>
              <span aria-hidden="true">·</span>
              <span className="text-red-700 font-medium">−{diffResult.stats.deletions}</span>
            </div>
          )}

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(
              [
                { id: 'optimized', label: 'Neu' },
                ...(current.hasOriginal
                  ? [
                      { id: 'diff', label: 'Änderungen' },
                      { id: 'original', label: 'Original' },
                    ]
                  : []),
              ] as { id: ViewMode; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  effectiveMode === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Code Viewport */}
      <div className="bg-slate-950 text-slate-100 rounded-xl border border-slate-800 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>{APPLET_UUID}/{activeFile}</span>
          <span>
            {effectiveMode === 'diff'
              ? 'Unified Diff (Original → Neu)'
              : effectiveMode === 'optimized'
                ? `Version ${APPLET_VERSION} · UTF-8 · LF`
                : 'Hochgeladene Originalversion'}
          </span>
        </div>

        <div className="overflow-x-auto max-h-[620px] overflow-y-auto">
          {effectiveMode === 'diff' ? (
            <table className="w-full border-collapse font-mono text-xs leading-6">
              <tbody>
                {diffResult.lines.map((line, idx) => {
                  const rowBg =
                    line.type === 'add'
                      ? 'bg-emerald-950/60 text-emerald-100'
                      : line.type === 'remove'
                        ? 'bg-red-950/55 text-red-200'
                        : 'text-slate-300';
                  const marker =
                    line.type === 'add' ? '+' : line.type === 'remove' ? '−' : ' ';
                  const markerColor =
                    line.type === 'add'
                      ? 'text-emerald-400'
                      : line.type === 'remove'
                        ? 'text-red-400'
                        : 'text-slate-600';

                  return (
                    <tr key={idx} className={rowBg}>
                      <td className="select-none w-11 px-2 text-right text-slate-500 border-r border-slate-800/80 tabular-nums">
                        {line.oldLineNumber ?? ''}
                      </td>
                      <td className="select-none w-11 px-2 text-right text-slate-500 border-r border-slate-800/80 tabular-nums">
                        {line.newLineNumber ?? ''}
                      </td>
                      <td className={`select-none w-6 text-center font-semibold ${markerColor}`}>
                        {marker}
                      </td>
                      <td className="pr-4 whitespace-pre">{line.content || ' '}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <table className="w-full border-collapse font-mono text-xs leading-6">
              <tbody>
                {(effectiveMode === 'original' ? current.original : current.optimized)
                  .split('\n')
                  .map((line, idx) => (
                    <tr key={idx} className="text-slate-200 hover:bg-slate-900/70">
                      <td className="select-none w-12 px-3 text-right text-slate-500 border-r border-slate-800/80 tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="pl-4 pr-4 whitespace-pre">{line || ' '}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
