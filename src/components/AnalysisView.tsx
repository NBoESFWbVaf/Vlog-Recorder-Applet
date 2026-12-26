import { ArrowRight, Check, FileCode, SlidersHorizontal } from 'lucide-react';
import {
  BOTTLENECK_FINDINGS,
  OptimizationConfig,
  calculateLatencyBreakdown,
} from '../utils/appletGenerator';

interface AnalysisViewProps {
  config: OptimizationConfig;
  onNavigate: (
    tab: 'analysis' | 'optimizer' | 'diff' | 'export',
    file?: 'vlog_recorder.py' | 'applet.js'
  ) => void;
}

export function AnalysisView({ config, onNavigate }: AnalysisViewProps) {
  const breakdown = calculateLatencyBreakdown(config);
  const maxStageMs = Math.max(...breakdown.stages.map((s) => Math.max(s.originalMs, s.optimizedMs)));

  const isFindingAddressed = (key: keyof OptimizationConfig): boolean => {
    if (key === 'previewEngine') {
      return config.previewEngine === 'gtk3-cairo';
    }
    return Boolean(config[key]);
  };

  return (
    <div className="space-y-10">
      {/* Header & Executive KPI Row */}
      <section className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Latenz-Diagnose der Live-Vorschau
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600">
            Die Auswertung von <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">record.sh</code> und{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">applet.js</code> zeigt fünf konkrete Ursachen für das
            Verzögerungsproblem sowie einen kritischen Fehler beim Beenden der Aufnahme.
          </p>
        </div>

        {/* 4-column unboxed metric strip inside a single-elevation surface */}
        <div className="bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-5 space-y-1">
            <p className="text-xs text-slate-500">Original-Pipeline (geschätzt)</p>
            <p className="text-2xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
              ~{breakdown.totalOriginalMs} ms
            </p>
            <p className="text-xs text-slate-500">ca. {(breakdown.totalOriginalMs / 1000).toFixed(2).replace('.', ',')} s sichtbares Delay</p>
          </div>
          <div className="p-5 space-y-1">
            <p className="text-xs text-slate-500">Optimierte Pipeline</p>
            <p className="text-2xl font-semibold tracking-tight text-emerald-700 font-mono tabular-nums">
              ~{breakdown.totalOptimizedMs} ms
            </p>
            <p className="text-xs text-slate-500">
              {breakdown.totalOptimizedMs <= 90 ? 'ca. 2 Frames (Echtzeit-Gefühl)' : 'Reduzierte Pipe-Verzögerung'}
            </p>
          </div>
          <div className="p-5 space-y-1">
            <p className="text-xs text-slate-500">Latenz-Reduktion</p>
            <p className="text-2xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
              −{breakdown.reductionPercent} %
            </p>
            <p className="text-xs text-slate-500 font-mono tabular-nums">
              −{breakdown.savedMs} ms eingespart
            </p>
          </div>
          <div className="p-5 space-y-1">
            <p className="text-xs text-slate-500">Erkannte Engpässe</p>
            <p className="text-2xl font-semibold tracking-tight text-slate-900 font-mono tabular-nums">
              {BOTTLENECK_FINDINGS.length} / {BOTTLENECK_FINDINGS.length}
            </p>
            <p className="text-xs text-slate-500">4× Latenz · 1× MP4-Sicherheit</p>
          </div>
        </div>
      </section>

      {/* Stage-by-Stage Latency Breakdown */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              01. Pipeline-Latenz pro Verarbeitungsstufe
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Vergleich der geschätzten Pufferzeiten zwischen dem bisherigen Skript und Deiner aktuellen Konfiguration.
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs text-slate-600 shrink-0">
            <span className="flex items-center gap-2">
              <span className="inline-block w-3 h-2 rounded-xs bg-slate-300" aria-hidden="true" />
              Original
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block w-3 h-2 rounded-xs bg-emerald-600" aria-hidden="true" />
              Optimiert
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {breakdown.stages.map((stage) => {
            const origWidth = Math.max(2, Math.round((stage.originalMs / maxStageMs) * 100));
            const optWidth = Math.max(2, Math.round((stage.optimizedMs / maxStageMs) * 100));
            const delta = stage.originalMs - stage.optimizedMs;

            return (
              <div key={stage.id} className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div className="lg:col-span-4 space-y-0.5">
                  <p className="text-sm font-medium text-slate-900">{stage.label}</p>
                  <p className="text-xs text-slate-500">{stage.cause}</p>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-slate-100 rounded-xs overflow-hidden">
                      <div
                        className="h-full bg-slate-300 transition-all duration-200"
                        style={{ width: `${origWidth}%` }}
                      />
                    </div>
                    <span className="w-16 text-right text-xs font-mono tabular-nums text-slate-500">
                      {stage.originalMs} ms
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-slate-100 rounded-xs overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 transition-all duration-200"
                        style={{ width: `${optWidth}%` }}
                      />
                    </div>
                    <span className="w-16 text-right text-xs font-mono tabular-nums font-medium text-emerald-700">
                      {stage.optimizedMs} ms
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <span
                    className={`text-xs font-mono tabular-nums font-medium ${
                      delta > 0 ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    {delta > 0 ? `−${delta} ms` : 'Unverändert'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Root-Cause Audit */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              02. Detaillierte Ursachenanalyse & Änderungsvorschläge
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Warum das bisherige <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">-fflags nobuffer+fastseek -vf setpts=0</code> das Delay nicht beheben konnte.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('optimizer')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
          >
            <SlidersHorizontal className="w-4 h-4 text-slate-600" />
            Optionen anpassen
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {BOTTLENECK_FINDINGS.map((finding) => {
            const active = isFindingAddressed(finding.configKey);
            const severityClass =
              finding.severity === 'Kritisch'
                ? 'text-red-700'
                : finding.severity === 'Hoch'
                  ? 'text-amber-700'
                  : 'text-slate-600';

            return (
              <article key={finding.id} className="p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900">{finding.rank}</span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-medium ${severityClass}`}>{finding.severity}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-slate-700">{finding.file}</span>
                      <span aria-hidden="true">·</span>
                      <span>{finding.lines}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-emerald-700 font-medium">
                        {finding.estimatedSavings}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">{finding.title}</h3>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 text-xs">
                    {active ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium whitespace-nowrap">
                        <Check className="w-3.5 h-3.5" />
                        Im Export behoben
                      </span>
                    ) : (
                      <span className="text-amber-700 font-medium whitespace-nowrap">
                        Derzeit deaktiviert
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onNavigate('diff', finding.file)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileCode className="w-3.5 h-3.5" />
                      Diff prüfen
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1 text-sm leading-relaxed">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">Technische Ursache im Original</p>
                    <p className="text-slate-700">{finding.technicalCause}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-slate-500">Vorgeschlagene Lösung</p>
                    <p className="text-slate-900">{finding.solution}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom Action Footer */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2 border-t border-slate-200">
        <p className="text-sm text-slate-600">
          Alle fünf Korrekturen sind standardmäßig aktiviert und direkt im Code-Diff sowie im ZIP-Export enthalten.
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('diff', 'vlog_recorder.py')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            Code-Änderungen ansehen
          </button>
          <button
            type="button"
            onClick={() => onNavigate('export')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            Zum Export
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
