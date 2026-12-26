import { useState } from 'react';
import { Archive, Check, Copy, Download, Terminal } from 'lucide-react';
import {
  APPLET_AUTHOR,
  APPLET_NAME,
  APPLET_UUID,
  APPLET_VERSION,
  APPLET_ZIP_FILENAME,
  OptimizationConfig,
  calculateLatencyBreakdown,
  generateAppletJs,
  generateHudSettingsWidgetPy,
  generateInstallSh,
  generateMetadataJson,
  generateReadmeTxt,
  generateRecordSh,
  generateSettingsSchemaJson,
  generateVlogRecorderPy,
} from '../utils/appletGenerator';
import { downloadAppletZip, downloadSingleFile } from '../utils/exportZip';

interface ExportViewProps {
  config: OptimizationConfig;
}

export function ExportView({ config }: ExportViewProps) {
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [zipDone, setZipDone] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const breakdown = calculateLatencyBreakdown(config);

  const vlogRecorderPy = generateVlogRecorderPy(config);
  const recordSh = generateRecordSh();
  const appletJs = generateAppletJs(config);
  const settingsSchemaJson = generateSettingsSchemaJson(config);
  const hudSettingsWidgetPy = generateHudSettingsWidgetPy();
  const metadataJson = generateMetadataJson();
  const installSh = generateInstallSh();
  const readmeTxt = generateReadmeTxt(config);

  const formatBytes = (str: string) => {
    const bytes = new Blob([str]).size;
    return bytes >= 1024 ? `${(bytes / 1024).toFixed(1).replace('.', ',')} KB` : `${bytes} B`;
  };

  const handleZipDownload = async () => {
    setDownloadingZip(true);
    try {
      await downloadAppletZip(config);
      setZipDone(true);
      window.setTimeout(() => setZipDone(false), 2500);
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleCopyCmd = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCmd(id);
      window.setTimeout(() => setCopiedCmd(null), 1800);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const installCommand = `unzip -o ${APPLET_ZIP_FILENAME} && chmod +x ${APPLET_UUID}/install.sh && ./${APPLET_UUID}/install.sh`;
  const manualCommand = `mkdir -p ~/.local/share/cinnamon/applets/${APPLET_UUID} && cp applet.js metadata.json settings-schema.json hud_settings_widget.py vlog_recorder.py record.sh ~/.local/share/cinnamon/applets/${APPLET_UUID}/ && chmod +x ~/.local/share/cinnamon/applets/${APPLET_UUID}/vlog_recorder.py ~/.local/share/cinnamon/applets/${APPLET_UUID}/hud_settings_widget.py ~/.local/share/cinnamon/applets/${APPLET_UUID}/record.sh`;

  const fileRows = [
    {
      name: 'vlog_recorder.py',
      role: 'Python3 + GTK3 + Cairo Hauptskript (Live-Vorschau, MKV-Aufnahme, Metadaten & HUD)',
      mode: 'chmod 755',
      size: formatBytes(vlogRecorderPy),
      content: vlogRecorderPy,
    },
    {
      name: 'applet.js',
      role: 'Cinnamon Panel-Applet: bindet das Einstellungsfenster und steuert vlog_recorder.py',
      mode: 'chmod 644',
      size: formatBytes(appletJs),
      content: appletJs,
    },
    {
      name: 'settings-schema.json',
      role: 'Natives Cinnamon-Einstellungsfenster mit Reitern „Aufnahme & Vorschau“ und „HUD“',
      mode: 'chmod 644',
      size: formatBytes(settingsSchemaJson),
      content: settingsSchemaJson,
    },
    {
      name: 'hud_settings_widget.py',
      role: 'Natives GTK-3-Widget für den HUD-Reiter (Checkboxen, „+“-Button & Drag & Drop)',
      mode: 'chmod 755',
      size: formatBytes(hudSettingsWidgetPy),
      content: hudSettingsWidgetPy,
    },
    {
      name: 'record.sh',
      role: 'Schlanker Wrapper (delegiert an vlog_recorder.py für Rückwärtskompatibilität)',
      mode: 'chmod 755',
      size: formatBytes(recordSh),
      content: recordSh,
    },
    {
      name: 'metadata.json',
      role: `Cinnamon Applet-Deskriptor (${APPLET_NAME} v${APPLET_VERSION} · ${APPLET_UUID} · Autor: ${APPLET_AUTHOR})`,
      mode: 'chmod 644',
      size: formatBytes(metadataJson),
      content: metadataJson,
    },
    {
      name: 'install.sh',
      role: 'Automatisches Installationsskript für ~/.local/share/cinnamon/applets/',
      mode: 'chmod 755',
      size: formatBytes(installSh),
      content: installSh,
    },
    {
      name: 'README.txt',
      role: 'Kurzanleitung & Architektur-Übersicht',
      mode: 'chmod 644',
      size: formatBytes(readmeTxt),
      content: readmeTxt,
    },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-1.5 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Export & Installation
        </h1>
        <p className="text-[15px] text-slate-600 leading-relaxed">
          Lade das komplett neu aufgebaute Python3 + GTK3 Cinnamon-Applet als fertiges ZIP-Archiv oder als Einzeldateien herunter.
        </p>
      </div>

      {/* Primary Export Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
            <span>{APPLET_ZIP_FILENAME}</span>
            <span aria-hidden="true">·</span>
            <span>v{APPLET_VERSION}</span>
            <span aria-hidden="true">·</span>
            <span>8 Dateien</span>
            <span aria-hidden="true">·</span>
            <span>Autor: {APPLET_AUTHOR}</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-700 font-medium">
              ~{breakdown.totalOptimizedMs} ms Live-Latenz
            </span>
          </div>
          <h2 className="text-xl font-semibold text-slate-900">
            {APPLET_NAME} v{APPLET_VERSION} als Cinnamon-Applet herunterladen
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Enthält den fertigen Ordner <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">{APPLET_UUID}/</code> mit{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">vlog_recorder.py</code>,{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">applet.js</code>,{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">settings-schema.json</code>,{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">hud_settings_widget.py</code>,{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">record.sh</code>,{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">metadata.json</code> und{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">install.sh</code>.
          </p>
        </div>

        <button
          type="button"
          disabled={downloadingZip}
          onClick={handleZipDownload}
          className="inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          {zipDone ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              ZIP wurde heruntergeladen
            </>
          ) : (
            <>
              <Archive className="w-4 h-4" />
              {downloadingZip ? 'Archiv wird erstellt…' : `${APPLET_ZIP_FILENAME} laden`}
            </>
          )}
        </button>
      </section>

      {/* Individual Files Table */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">01. Einzeldateien herunterladen</h2>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50/70">
                  <th className="py-3 px-5 font-medium">Datei</th>
                  <th className="py-3 px-5 font-medium">Beschreibung</th>
                  <th className="py-3 px-5 font-medium">Rechte</th>
                  <th className="py-3 px-5 font-medium text-right">Größe</th>
                  <th className="py-3 px-5 font-medium text-right">Aktion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {fileRows.map((file) => (
                  <tr key={file.name} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5 font-mono font-medium text-slate-900 whitespace-nowrap">
                      {file.name}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 text-xs sm:text-sm">
                      {file.role}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {file.mode}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs text-slate-500 text-right tabular-nums whitespace-nowrap">
                      {file.size}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => downloadSingleFile(file.name, file.content)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Laden
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Installation Instructions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-slate-500" />
          <h2 className="text-lg font-semibold text-slate-900">02. Installation unter Linux Mint / Cinnamon</h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-900">
                Schnellinstallation nach dem ZIP-Download
              </p>
              <button
                type="button"
                onClick={() => handleCopyCmd('auto', installCommand)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copiedCmd === 'auto' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Kopiert
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Befehl kopieren
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto">
              <code>{installCommand}</code>
            </pre>
          </div>

          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-900">
                Manuelle Aktualisierung der Dateien
              </p>
              <button
                type="button"
                onClick={() => handleCopyCmd('manual', manualCommand)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copiedCmd === 'manual' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Kopiert
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Befehl kopieren
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto">
              <code>{manualCommand}</code>
            </pre>
            <p className="text-xs text-slate-600 leading-relaxed">
              Wichtig: Danach Cinnamon einmal neu laden (<kbd className="px-1.5 py-0.5 text-[11px] font-mono bg-slate-100 border border-slate-300 rounded">Alt</kbd> +{' '}
              <kbd className="px-1.5 py-0.5 text-[11px] font-mono bg-slate-100 border border-slate-300 rounded">F2</kbd>,{' '}
              <code className="text-xs font-mono">r</code> eingeben und bestätigen), damit die neue <code className="text-xs font-mono">applet.js</code> aktiv wird.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
