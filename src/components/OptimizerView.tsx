import { useState } from 'react';
import { ArrowDown, ArrowUp, GripVertical, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  DEFAULT_CONFIG,
  DEFAULT_HUD_FIELDS,
  HUD_PLACEHOLDER_PRESETS,
  HudAudioVisualizer,
  HudAudioVizTarget,
  HudField,
  HudPosition,
  LINUX_FONT_PRESETS,
  OptimizationConfig,
  OutputFormat,
  PreviewEngine,
  RecPosition,
  VideoOrientation,
  calculateLatencyBreakdown,
} from '../utils/appletGenerator';

interface OptimizerViewProps {
  config: OptimizationConfig;
  onChange: (next: OptimizationConfig) => void;
  onNavigateToDiff: () => void;
}

const ENGINE_OPTIONS: {
  id: PreviewEngine;
  title: string;
  latency: string;
  description: string;
  recommended?: boolean;
}[] = [
  {
    id: 'gtk3-cairo',
    title: 'Natives Python3 + GTK3 + Cairo Fenster',
    latency: '~34 ms Gesamt',
    description:
      'Kein ffplay, kein xprop, kein wmctrl: Ein 1-Slot Drop-Oldest-Puffer decodiert MJPEG über libjpeg-turbo in ~3 ms und zeichnet im Cinnamon-VSync-Takt mit Vektor-Overlays.',
    recommended: true,
  },
  {
    id: 'ffplay-fallback',
    title: 'Entkoppelter ffplay-Fallback (MJPEG-Pipe)',
    latency: '~100 ms Gesamt',
    description:
      'Nutzt Python für Aufnahme & Lebenszyklus-Steuerung, delegiert das Vorschaufenster aber per MJPEG-Pipe an ffplay (falls GTK3 nicht genutzt werden soll).',
  },
];

const HUD_POSITION_OPTIONS: { id: HudPosition; label: string; hint: string }[] = [
  { id: 'top-left', label: 'Links oben', hint: 'Obere linke Ecke' },
  { id: 'top-center', label: 'Oben mittig', hint: 'Obere Bildmitte' },
  { id: 'top-right', label: 'Rechts oben', hint: 'Obere rechte Ecke' },
  { id: 'right-center', label: 'Rechts mittig', hint: 'Rechter Rand mittig' },
  { id: 'bottom-right', label: 'Rechts unten', hint: 'Untere rechte Ecke' },
  { id: 'bottom-center', label: 'Unten mittig', hint: 'Untere Bildmitte' },
  { id: 'bottom-left', label: 'Links unten', hint: 'Standard (unten links)' },
  { id: 'left-center', label: 'Links mittig', hint: 'Linker Rand mittig' },
];

const REC_POSITION_OPTIONS: { id: RecPosition; label: string; hint: string }[] = [
  { id: 'top-left', label: 'Links oben', hint: 'Standard (oben links)' },
  { id: 'top-right', label: 'Rechts oben', hint: 'Obere rechte Ecke' },
  { id: 'bottom-right', label: 'Rechts unten', hint: 'Untere rechte Ecke' },
  { id: 'bottom-left', label: 'Links unten', hint: 'Untere linke Ecke' },
];

function hexToRgba(hexInput: string, transparencyPercent: number): string {
  const cleaned = (hexInput || '#000000').trim().replace(/^#/, '');
  let r = 0;
  let g = 0;
  let b = 0;
  if (cleaned.length === 3) {
    r = parseInt(cleaned[0] + cleaned[0], 16) || 0;
    g = parseInt(cleaned[1] + cleaned[1], 16) || 0;
    b = parseInt(cleaned[2] + cleaned[2], 16) || 0;
  } else if (cleaned.length >= 6) {
    r = parseInt(cleaned.slice(0, 2), 16) || 0;
    g = parseInt(cleaned.slice(2, 4), 16) || 0;
    b = parseInt(cleaned.slice(4, 6), 16) || 0;
  }
  const clampedTrans = Math.max(0, Math.min(100, Number(transparencyPercent) || 0));
  const alpha = Math.max(0, Math.min(1, (100 - clampedTrans) / 100));
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
}

function resolvePreviewPlaceholder(raw: string, config: OptimizationConfig): string {
  return (raw || '')
    .replace(/\{name\}/g, 'Tux Creator')
    .replace(/\{user\}/g, 'tux')
    .replace(/\{date\}/g, '21.11.2026')
    .replace(/\{time\}/g, '07:16:00')
    .replace(/\{os\}/g, 'Linux Mint 22')
    .replace(/\{duration\}/g, '00:42')
    .replace(/\{resolution\}/g, config.resolution)
    .replace(/\{fps\}/g, String(config.framerate))
    .replace(/\{host\}/g, 'tux-desk')
    .replace(/\{kernel\}/g, '6.8.0-48-generic')
    .replace(/\{cpu_temp\}/g, '46°C')
    .replace(/\{load\}/g, '0.42')
    .replace(/\{disk_free\}/g, '184.2 GB')
    .replace(/\{uptime\}/g, '3h 18m')
    .replace(/\{week\}/g, '47');
}

const HUD_AUDIO_VIZ_OPTIONS: {
  id: HudAudioVisualizer;
  label: string;
  hint: string;
}[] = [
  {
    id: 'vu-bars',
    label: 'Stereo-VU-Pegelbalken (L/R)',
    hint: '20-Segment LED-Balken + Peak-Hold & dB',
  },
  {
    id: 'waveform',
    label: 'Echtzeit-Waveform',
    hint: 'Live-Oszilloskop der Mikrofon-Wellenform',
  },
  {
    id: 'hybrid',
    label: 'Kombiniert (VU + Waveform)',
    hint: 'Stereo-Pegelbalken oben + Oszilloskop darunter',
  },
  {
    id: 'off',
    label: 'Ausgeschaltet',
    hint: 'Keine Audio-Grafik im HUD',
  },
];

const HUD_AUDIO_TARGET_OPTIONS: {
  id: HudAudioVizTarget;
  label: string;
  hint: string;
}[] = [
  {
    id: 'both',
    label: 'Aufnahme & Livebild',
    hint: 'Brennt den Audio-Visualizer auch direkt in das Video ein',
  },
  {
    id: 'preview-only',
    label: 'Nur im Livebild',
    hint: 'Dient zur Mikrofon-Kontrolle, Aufnahme bleibt ohne Audio-Grafik',
  },
];

export function OptimizerView({ config, onChange, onNavigateToDiff }: OptimizerViewProps) {
  const breakdown = calculateLatencyBreakdown(config);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [newFieldLabel, setNewFieldLabel] = useState('');
  const [newFieldValue, setNewFieldValue] = useState('');

  const toggle = (key: keyof OptimizationConfig) => {
    onChange({
      ...config,
      [key]: !config[key],
    });
  };

  const updateHudFields = (nextFields: HudField[]) => {
    onChange({
      ...config,
      hudFields: nextFields,
    });
  };

  const handleFieldChange = (index: number, patch: Partial<HudField>) => {
    const next = config.hudFields.map((field, i) =>
      i === index ? { ...field, ...patch } : field
    );
    updateHudFields(next);
  };

  const handleRemoveField = (index: number) => {
    updateHudFields(config.hudFields.filter((_, i) => i !== index));
  };

  const handleMoveField = (fromIndex: number, toIndex: number) => {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= config.hudFields.length ||
      toIndex >= config.hudFields.length
    ) {
      return;
    }
    const next = [...config.hudFields];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    updateHudFields(next);
  };

  const handleAddField = () => {
    const rawLabel = newFieldLabel.trim();
    const rawValue = newFieldValue.trim();
    if (!rawLabel && !rawValue) return;
    const formattedLabel = rawLabel ? (rawLabel.endsWith(':') ? rawLabel : `${rawLabel}:`) : '';
    updateHudFields([
      ...config.hudFields,
      { enabled: true, label: formattedLabel, value: rawValue },
    ]);
    setNewFieldLabel('');
    setNewFieldValue('');
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Python-Architektur konfigurieren
          </h1>
          <p className="text-[15px] text-slate-600 leading-relaxed">
            Jede Änderung aktualisiert <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">vlog_recorder.py</code> und{' '}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">applet.js</code> in Echtzeit. Keine zusätzlichen pip-Pakete erforderlich.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onChange({
              ...DEFAULT_CONFIG,
              hudFields: DEFAULT_HUD_FIELDS.map((field) => ({ ...field })),
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4 text-slate-500" />
          Empfohlene Werte wiederherstellen
        </button>
      </div>

      {/* Live Impact Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <div>
            <span className="text-slate-500">Geschätzte Live-Latenz: </span>
            <span className="font-mono tabular-nums font-semibold text-emerald-700">
              ~{breakdown.totalOptimizedMs} ms
            </span>
          </div>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
          <div>
            <span className="text-slate-500">Vorher (Bash + NUT): </span>
            <span className="font-mono tabular-nums text-slate-700">~{breakdown.totalOriginalMs} ms</span>
          </div>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
          <div>
            <span className="text-slate-500">Ersparnis: </span>
            <span className="font-mono tabular-nums font-medium text-slate-900">
              −{breakdown.savedMs} ms (−{breakdown.reductionPercent} %)
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onNavigateToDiff}
          className="text-sm font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700 whitespace-nowrap shrink-0"
        >
          Resultierenden Code prüfen
        </button>
      </div>

      {/* Section 1: Preview Engine */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">01. Vorschau-Engine</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Komplett entkoppelt von Audio und H.264-Aufnahme — die Live-Vorschau rendert immer nur das allerneueste Kamera-Frame.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {ENGINE_OPTIONS.map((option) => {
            const selected = config.previewEngine === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChange({ ...config, previewEngine: option.id })}
                className={`text-left p-5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  selected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-sm font-semibold">{option.title}</span>
                  <span
                    className={`text-xs font-mono tabular-nums shrink-0 ${
                      selected ? 'text-emerald-300' : 'text-emerald-700'
                    }`}
                  >
                    {option.latency}
                  </span>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    selected ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {option.description}
                </p>
                {option.recommended && (
                  <p
                    className={`text-xs font-medium mt-2.5 ${
                      selected ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    Empfohlene Standard-Option für Linux Mint / Cinnamon
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Recording & Window Options */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">02. Aufnahme-Sicherheit & Fensterverhalten</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Garantiert abspielbare MP4-Dateien und native Cinnamon-Fenstersteuerung ohne X11-Workarounds.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {[
            {
              key: 'x264ZeroLatency' as const,
              title: 'x264 Zero-Latency Preset',
              meta: 'Minimale Encoder-Verzögerung · vlog_recorder.py',
              description:
                'Aktiviert -tune zerolatency für libx264, damit der Aufnahme-Subprozess beim Beenden kaum noch Frames im Encoder-Puffer halten muss.',
            },
            {
              key: 'atomicOverlay' as const,
              title: 'Atomare RAM-Overlay-Updates (/dev/shm)',
              meta: 'os.replace() · kein Flackern',
              description:
                'Schreibt die Text-Overlays für die Aufnahme atomar im RAM-Dateisystem und aktualisiert die Live-Vorschau gleichzeitig direkt in Cairo.',
            },
            {
              key: 'cleanShutdown' as const,
              title: 'Kontrollierter Lebenszyklus via SIGTERM an Python',
              meta: 'GLib.unix_signal_add · applet.js + vlog_recorder.py',
              description:
                'applet.js sendet genau ein SIGTERM an vlog_recorder.py; Python schließt das Vorschaufenster sofort, beendet FFmpeg sauber per SIGINT und remuxt die fertige MP4.',
            },
            {
              key: 'borderlessWindow' as const,
              title: 'Rahmenloses GTK3-Vorschaufenster (Aus = Schließen-Knopf beendet Aufnahme)',
              meta: 'win.set_decorated(!borderless) · delete-event',
              description:
                'Ein: Rahmenloses Vorschaufenster (Aufnahme wird über das Applet-Icon beendet). Aus: Mit Fensterrahmen — ein Klick auf den Fensterknopf „Schließen“ (X) beendet auch die Aufnahme sauber und setzt das Applet-Icon zurück.',
            },
            {
              key: 'alwaysOnTop' as const,
              title: 'Vorschau immer im Vordergrund halten',
              meta: 'win.set_keep_above(True)',
              description:
                'Fixiert das GTK3-Vorschaufenster nativ über allen anderen Fenstern ohne wmctrl.',
            },
            {
              key: 'draggableWindow' as const,
              title: 'Rahmenloses Fenster verschiebbar & frei skalierbar',
              meta: 'begin_move_drag() · begin_resize_drag() · Mausrad',
              description:
                'Ziehen in der Mitte verschiebt die Vorschau; Ziehen am 14px-Rand/Ecken oder Drehen am Mausrad skaliert das Vorschaufenster stufenlos.',
            },
            {
              key: 'mirrorPreview' as const,
              title: 'Livebild horizontal spiegeln (Selfie-Spiegelansicht)',
              meta: 'Cairo cr.scale(-1, 1) · live umschaltbar',
              description:
                'Spiegelt das Kamerabild im GTK3-Vorschaufenster horizontal wie ein Spiegel, während alle HUD-Texte und die REC-Anzeige seitenrichtig lesbar bleiben.',
            },
            {
              key: 'mirrorRecording' as const,
              title: 'Aufnahme horizontal spiegeln (identisch zum Livebild)',
              meta: 'FFmpeg hflip vor HUD-Overlay',
              description:
                'Wendet den FFmpeg-Filter hflip vor dem Einbrennen des HUDs an — das aufgenommene Video ist damit exakt wie das Livebild orientiert (nicht mehr seitenverkehrt), und das HUD bleibt normal lesbar.',
            },
          ].map((item) => {
            const checked = Boolean(config[item.key]);
            return (
              <div
                key={item.key}
                className="p-5 flex items-start justify-between gap-6 hover:bg-slate-50/70 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">{item.title}</span>
                    <span className="text-xs text-slate-500 font-mono">{item.meta}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 max-w-2xl">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  aria-label={item.title}
                  onClick={() => toggle(item.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                    checked ? 'bg-slate-900' : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                      checked ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Hardware & Capture Parameters */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">03. Kamera- & Audio-Parameter</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Vorbelegt mit Deinen exakten Kamera- und Audio-Werten.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="video-device" className="block text-xs font-medium text-slate-700">
              Webcam-Gerät (v4l2)
            </label>
            <input
              id="video-device"
              type="text"
              value={config.videoDevice}
              onChange={(e) => onChange({ ...config, videoDevice: e.target.value || '/dev/video0' })}
              className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="resolution" className="block text-xs font-medium text-slate-700">
              Aufnahme-Auflösung
            </label>
            <select
              id="resolution"
              value={config.resolution}
              onChange={(e) =>
                onChange({
                  ...config,
                  resolution: e.target.value as OptimizationConfig['resolution'],
                })
              }
              className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
            >
              <option value="1280x720">1280x720 (720p)</option>
              <option value="1920x1080">1920x1080 (Live bleibt 1280x720)</option>
              <option value="640x480">640x480 (480p)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="framerate" className="block text-xs font-medium text-slate-700">
              Bildrate (fps)
            </label>
            <select
              id="framerate"
              value={config.framerate}
              onChange={(e) =>
                onChange({
                  ...config,
                  framerate: Number(e.target.value) as OptimizationConfig['framerate'],
                })
              }
              className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
            >
              <option value={30}>30 fps</option>
              <option value={60}>60 fps</option>
              <option value={25}>25 fps</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="audio-source" className="block text-xs font-medium text-slate-700">
              PulseAudio-Quelle
            </label>
            <input
              id="audio-source"
              type="text"
              value={config.audioSource}
              onChange={(e) => onChange({ ...config, audioSource: e.target.value || 'default' })}
              className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-4 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-slate-700">
                Bildformat (Landscape / Portrait-Crop ohne Drehung)
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    {
                      id: 'landscape' as VideoOrientation,
                      label: 'Landscape (16:9)',
                      sub: 'Volles Querformat',
                    },
                    {
                      id: 'portrait' as VideoOrientation,
                      label: 'Portrait (9:16 Crop)',
                      sub: 'Beschnitt, HUD innen',
                    },
                  ]
                ).map((item) => {
                  const selected = config.videoOrientation === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChange({ ...config, videoOrientation: item.id })}
                      className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                        selected
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-900 border-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{item.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          selected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {item.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="output-format" className="block text-xs font-medium text-slate-700">
                Standard-Endformat (auch direkt in Cinnamon änderbar)
              </label>
              <select
                id="output-format"
                value={config.outputFormat}
                onChange={(e) =>
                  onChange({
                    ...config,
                    outputFormat: e.target.value as OutputFormat,
                  })
                }
                className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
              >
                <option value="mkv">Matroska (.mkv) – Standard, kein Remux</option>
                <option value="mp4">MP4 (.mp4) – Verlustfreies Remux (+faststart)</option>
                <option value="mov">QuickTime (.mov) – Verlustfreies Remux (+faststart)</option>
              </select>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Im Portrait-Modus wird das Bild ohne Drehung mittig auf 9:16 beschnitten; das HUD rückt automatisch in den Crop-Bereich.
              </p>
            </div>
          </div>

          {/* 4-Sided Individual Crop Controls (Top, Bottom, Left, Right) */}
          <div className="sm:col-span-2 lg:col-span-4 pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="block text-sm font-semibold text-slate-900">
                  4-seitiger Bildbeschnitt / Crop (Oben, Unten, Links, Rechts einzeln einstellbar)
                </span>
                <p className="text-xs text-slate-600 mt-0.5">
                  Schneidet das Aufnahmefenster vertikal und horizontal pro Seite um 0 % bis 40 % zu (kombinierbar mit Landscape &amp; Portrait). Das HUD verschiebt sich mit dem Beschnitt automatisch nach innen.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono tabular-nums font-semibold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md">
                  Effektive Aufnahme:{' '}
                  {(() => {
                    const [rawW, rawH] = config.resolution.split('x').map(Number);
                    const baseH = Math.floor(rawH / 2) * 2;
                    const baseW =
                      config.videoOrientation === 'portrait'
                        ? Math.min(Math.floor(rawW / 2) * 2, Math.max(160, Math.round((baseH * 9) / 16 / 2) * 2))
                        : Math.floor(rawW / 2) * 2;
                    const lPx = Math.floor(Math.round(baseW * (config.cropLeft / 100)) / 2) * 2;
                    const rPx = Math.floor(Math.round(baseW * (config.cropRight / 100)) / 2) * 2;
                    const tPx = Math.floor(Math.round(baseH * (config.cropTop / 100)) / 2) * 2;
                    const bPx = Math.floor(Math.round(baseH * (config.cropBottom / 100)) / 2) * 2;
                    const outW = Math.max(120, Math.floor((baseW - lPx - rPx) / 2) * 2);
                    const outH = Math.max(120, Math.floor((baseH - tPx - bPx) / 2) * 2);
                    return `${outW}×${outH} px`;
                  })()}
                </span>
                {(config.cropTop > 0 || config.cropBottom > 0 || config.cropLeft > 0 || config.cropRight > 0) && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...config,
                        cropTop: 0,
                        cropBottom: 0,
                        cropLeft: 0,
                        cropRight: 0,
                      })
                    }
                    className="text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4"
                  >
                    Crop zurücksetzen
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(
                [
                  { key: 'cropTop' as const, label: 'Oben (Vertikal)', id: 'crop-top' },
                  { key: 'cropBottom' as const, label: 'Unten (Vertikal)', id: 'crop-bottom' },
                  { key: 'cropLeft' as const, label: 'Links (Horizontal)', id: 'crop-left' },
                  { key: 'cropRight' as const, label: 'Rechts (Horizontal)', id: 'crop-right' },
                ]
              ).map((side) => (
                <div key={side.key} className="p-3 rounded-lg border border-slate-200 bg-slate-50/60 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor={side.id} className="text-xs font-medium text-slate-700">
                      {side.label}
                    </label>
                    <span className="text-xs font-mono tabular-nums font-semibold text-slate-900">
                      {config[side.key]} %
                    </span>
                  </div>
                  <input
                    id={side.id}
                    type="range"
                    min={0}
                    max={40}
                    step={1}
                    value={config[side.key]}
                    onChange={(e) =>
                      onChange({ ...config, [side.key]: Number(e.target.value) })
                    }
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>0%</span>
                    <span>20%</span>
                    <span>40%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Preview Window Scale & Mirroring Controls */}
          <div className="sm:col-span-2 lg:col-span-4 pt-4 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <label htmlFor="preview-scale" className="block text-sm font-semibold text-slate-900">
                    Größe des Vorschaufensters (Skalierung: 25 % – 150 %)
                  </label>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Verhindert Überlappung mit dem Cinnamon-Einstellungsfenster (Einstellungen links, Vorschau rechts). Zusätzlich jederzeit per Maus am Fensterrand oder Mausrad skalierbar.
                  </p>
                </div>
                <span className="text-sm font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                  {config.previewScale} % ({(() => {
                    const baseW = config.resolution === '640x480' ? 640 : 1280;
                    const baseH = config.resolution === '640x480' ? 480 : 720;
                    const cropW = config.videoOrientation === 'portrait' ? Math.floor((baseH * 9) / 16 / 2) * 2 : baseW;
                    const w = Math.max(180, Math.round((cropW * config.previewScale) / 100));
                    const h = Math.max(180, Math.round((baseH * config.previewScale) / 100));
                    return `${w}×${h} px`;
                  })()})
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <input
                  id="preview-scale"
                  type="range"
                  min={25}
                  max={150}
                  step={5}
                  value={config.previewScale}
                  onChange={(e) =>
                    onChange({ ...config, previewScale: Number(e.target.value) })
                  }
                  className="w-full accent-slate-900 cursor-pointer"
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  {[40, 55, 75, 100].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChange({ ...config, previewScale: preset })}
                      className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md border transition-colors ${
                        config.previewScale === preset
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {preset}%
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 hover:border-slate-300 cursor-pointer bg-slate-50/60">
                <input
                  type="checkbox"
                  checked={config.mirrorPreview}
                  onChange={() => toggle('mirrorPreview')}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
                />
                <span className="space-y-0.5">
                  <span className="block text-xs font-semibold text-slate-900">
                    Livebild spiegeln
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    Horizontale Spiegelung in der Vorschau
                  </span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 hover:border-slate-300 cursor-pointer bg-slate-50/60">
                <input
                  type="checkbox"
                  checked={config.mirrorRecording}
                  onChange={() => toggle('mirrorRecording')}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
                />
                <span className="space-y-0.5">
                  <span className="block text-xs font-semibold text-slate-900">
                    Aufnahme spiegeln
                  </span>
                  <span className="block text-[11px] text-slate-500">
                    FFmpeg hflip vor HUD (HUD bleibt lesbar)
                  </span>
                </span>
              </label>
            </div>
          </div>

          {/* Video Compression Slider (H.264 CRF) */}
          <div className="sm:col-span-2 lg:col-span-4 pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <label htmlFor="video-crf" className="block text-sm font-semibold text-slate-900">
                  Video-Kompression (H.264 CRF-Regler: 10 – 40)
                </label>
                <p className="text-xs text-slate-600 mt-0.5">
                  Steuert den H.264 Constant Rate Factor (<code className="bg-slate-100 px-1 py-0.5 rounded">-crf</code>): Kleinerer Wert = höhere Bildqualität (größere Datei), größerer Wert = stärkere Kompression (kleinere Datei).
                </p>
              </div>
              <span className="text-sm font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                CRF {config.videoCrf} ·{' '}
                {config.videoCrf <= 16
                  ? 'Nahezu verlustfrei'
                  : config.videoCrf <= 20
                    ? 'Sehr hohe Qualität'
                    : config.videoCrf <= 25
                      ? 'Ausgewogen (Standard)'
                      : config.videoCrf <= 31
                        ? 'Hohe Kompression (kleine Datei)'
                        : 'Maximale Kompression'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-full space-y-1">
                <input
                  id="video-crf"
                  type="range"
                  min={10}
                  max={40}
                  step={1}
                  value={config.videoCrf}
                  onChange={(e) =>
                    onChange({ ...config, videoCrf: Number(e.target.value) })
                  }
                  className="w-full accent-slate-900 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>CRF 10 (höchste Qualität)</span>
                  <span>CRF 23 (Standard)</span>
                  <span>CRF 40 (stärkste Kompression)</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {[
                  { crf: 16, label: '16 (Top)' },
                  { crf: 20, label: '20 (Hoch)' },
                  { crf: 23, label: '23 (Std)' },
                  { crf: 28, label: '28 (Kompakt)' },
                  { crf: 34, label: '34 (Mini)' },
                ].map((preset) => (
                  <button
                    key={preset.crf}
                    type="button"
                    onClick={() => onChange({ ...config, videoCrf: preset.crf })}
                    className={`px-2.5 py-1.5 text-xs font-mono tabular-nums rounded-md border transition-colors ${
                      config.videoCrf === preset.crf
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-4 pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <label htmlFor="audio-sync-offset" className="block text-sm font-semibold text-slate-900">
                  Audio-Sync-Offset für die Aufnahme (wie in OBS Studio)
                </label>
                <p className="text-xs text-slate-600 mt-0.5">
                  Kompensiert die Hardware-Belichtungs-/ISP-Latenz der USB-Webcam. Positiv (+): Ton kommt zu früh (wird verzögert). Negativ (−): Ton kommt zu spät.
                </p>
              </div>
              <span className="text-sm font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                {config.audioSyncOffsetMs > 0 ? `+${config.audioSyncOffsetMs}` : config.audioSyncOffsetMs} ms
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <input
                id="audio-sync-offset"
                type="range"
                min={-400}
                max={400}
                step={10}
                value={config.audioSyncOffsetMs}
                onChange={(e) =>
                  onChange({ ...config, audioSyncOffsetMs: Number(e.target.value) })
                }
                className="w-full accent-slate-900 cursor-pointer"
              />
              <div className="flex items-center gap-1.5 shrink-0">
                {[-150, 0, 120, 150, 200].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onChange({ ...config, audioSyncOffsetMs: preset })}
                    className={`px-2.5 py-1.5 text-xs font-mono tabular-nums rounded-md border transition-colors ${
                      config.audioSyncOffsetMs === preset
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {preset > 0 ? `+${preset}` : preset} ms
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: HUD Lines & Position (mirrors Cinnamon HUD Tab) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            04. HUD-Standardwerte (eigener Reiter im Cinnamon-Dialog)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Position, eigene Felder (<span className="font-medium text-slate-800">+</span>), Checkboxen und{' '}
            <span className="font-medium text-slate-800">Drag &amp; Drop</span>-Reihenfolge werden sowohl hier als auch nativ im Cinnamon-Reiter{' '}
            <span className="font-medium text-slate-800">HUD</span> unterstützt.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          {/* Interactive Real-Time Preview Monitor */}
          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-sm font-semibold text-slate-900">
                  Echtzeit-Live-Vorschau (automatisch aktiv beim Öffnen der Einstellungen)
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  Unter Cinnamon öffnet sich beim Aufruf von „Einrichten…“ sofort das echte GTK3-Kamerafenster (<code className="bg-slate-100 px-1 py-0.5 rounded">--preview-only</code>) und übernimmt jede Änderung ohne Neustart live.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md shrink-0">
                Live-Reload (120 ms Takt)
              </span>
            </div>

            <div className="bg-slate-900 rounded-xl p-4 sm:p-6 border border-slate-800 flex flex-col items-center justify-center">
              <div
                className={`relative overflow-hidden rounded-lg border border-slate-700/80 shadow-inner bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 transition-all duration-200 ${
                  config.videoOrientation === 'portrait'
                    ? 'w-[240px] sm:w-[270px] h-[380px]'
                    : 'w-full max-w-[640px] h-[300px] sm:h-[340px]'
                }`}
              >
                {/* Simulated Camera Scene Grid & Center Subject */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 50% 42%, rgba(148, 163, 184, 0.35), transparent 65%), linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 32px 32px, 32px 32px',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center space-y-1 opacity-45">
                    <div className="text-xs font-mono uppercase tracking-widest text-slate-300">
                      {config.videoOrientation === 'portrait'
                        ? '9:16 Portrait-Crop (ohne Drehung)'
                        : `16:9 Livebild (${config.resolution})`}
                    </div>
                    <div className="text-[11px] font-mono text-slate-300">
                      {config.videoDevice} · {config.framerate} fps · Vorschau {config.previewScale} %
                    </div>
                    {(config.cropTop > 0 ||
                      config.cropBottom > 0 ||
                      config.cropLeft > 0 ||
                      config.cropRight > 0) && (
                      <div className="text-[11px] font-mono text-amber-300">
                        4-Seiten-Crop aktiv: Oben {config.cropTop}% · Unten {config.cropBottom}% · Links {config.cropLeft}% · Rechts {config.cropRight}% (HUD innen)
                      </div>
                    )}
                    <div className="text-[11px] font-mono text-emerald-300">
                      Livebild: {config.mirrorPreview ? 'gespiegelt (↔)' : 'ungespiegelt'} · Aufnahme: {config.mirrorRecording ? 'gespiegelt (↔)' : 'ungespiegelt'}
                    </div>
                  </div>
                </div>

                {/* REC Indicator in chosen corner */}
                {config.hudShowRecIndicator && (
                  <div
                    className={`absolute z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/55 border border-white/10 backdrop-blur-[1px] transition-all duration-150 ${
                      config.recPosition === 'top-left'
                        ? 'top-3 left-3'
                        : config.recPosition === 'top-right'
                          ? 'top-3 right-3'
                          : config.recPosition === 'bottom-right'
                            ? 'bottom-3 right-3'
                            : 'bottom-3 left-3'
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[11px] font-bold tracking-wider text-white font-sans">
                      REC
                    </span>
                  </div>
                )}

                {/* HUD Overlay Box in chosen position (8 positions: 4 corners + 4 edge centers) */}
                {(() => {
                  const activeFields = config.hudFields.filter((f) => f.enabled);
                  const hasAudio = config.hudAudioVisualizer !== 'off';
                  if (activeFields.length === 0 && !hasAudio) {
                    return null;
                  }
                  const sameCornerAsRec =
                    config.hudShowRecIndicator && config.hudPosition === config.recPosition;
                  const scaledFontPx = Math.max(9, Math.min(22, Math.round(config.hudFontSize * 0.95)));
                  const scaledGapPx = Math.max(0, Math.min(16, Math.round(config.hudLineSpacing * 0.85)));

                  const cornerPositionStyle: React.CSSProperties = {};
                  if (config.hudPosition === 'top-left') {
                    cornerPositionStyle.top = sameCornerAsRec ? '44px' : '12px';
                    cornerPositionStyle.left = '12px';
                  } else if (config.hudPosition === 'top-center') {
                    cornerPositionStyle.top = '12px';
                    cornerPositionStyle.left = '50%';
                    cornerPositionStyle.transform = 'translateX(-50%)';
                  } else if (config.hudPosition === 'top-right') {
                    cornerPositionStyle.top = sameCornerAsRec ? '44px' : '12px';
                    cornerPositionStyle.right = '12px';
                  } else if (config.hudPosition === 'right-center') {
                    cornerPositionStyle.top = '50%';
                    cornerPositionStyle.right = '12px';
                    cornerPositionStyle.transform = 'translateY(-50%)';
                  } else if (config.hudPosition === 'bottom-right') {
                    cornerPositionStyle.bottom = sameCornerAsRec ? '44px' : '12px';
                    cornerPositionStyle.right = '12px';
                  } else if (config.hudPosition === 'bottom-center') {
                    cornerPositionStyle.bottom = '12px';
                    cornerPositionStyle.left = '50%';
                    cornerPositionStyle.transform = 'translateX(-50%)';
                  } else if (config.hudPosition === 'left-center') {
                    cornerPositionStyle.top = '50%';
                    cornerPositionStyle.left = '12px';
                    cornerPositionStyle.transform = 'translateY(-50%)';
                  } else {
                    cornerPositionStyle.bottom = sameCornerAsRec ? '44px' : '12px';
                    cornerPositionStyle.left = '12px';
                  }

                  return (
                    <div
                      className="absolute z-10 rounded-md px-3 py-2 transition-all duration-150 max-w-[90%]"
                      style={{
                        ...cornerPositionStyle,
                        backgroundColor: hexToRgba(config.hudBgColor, config.hudBgTransparency),
                      }}
                    >
                      <div
                        className="flex flex-col"
                        style={{
                          rowGap: `${scaledGapPx}px`,
                          fontSize: `${scaledFontPx}px`,
                          lineHeight: 1.25,
                        }}
                      >
                        {activeFields.map((field, idx) => (
                          <div key={idx} className="flex items-baseline gap-2.5 whitespace-nowrap">
                            <span
                              className="font-semibold shrink-0"
                              style={{
                                color: config.hudLabelColor || '#ff6666',
                                fontFamily: `"${config.hudLabelFont}", monospace`,
                              }}
                            >
                              {field.label}
                            </span>
                            <span
                              className="truncate"
                              style={{
                                color: config.hudValueColor || '#ffffff',
                                fontFamily: `"${config.hudValueFont}", monospace`,
                              }}
                            >
                              {resolvePreviewPlaceholder(field.value, config)}
                            </span>
                          </div>
                        ))}

                        {hasAudio && (
                          <div className="flex items-center gap-2.5 pt-0.5">
                            <span
                              className="font-semibold shrink-0"
                              style={{
                                color: config.hudLabelColor || '#ff6666',
                                fontFamily: `"${config.hudLabelFont}", monospace`,
                              }}
                            >
                              Audio:
                            </span>
                            <div className="flex-1 min-w-[130px] space-y-1">
                              {(config.hudAudioVisualizer === 'vu-bars' ||
                                config.hudAudioVisualizer === 'hybrid') && (
                                <div className="flex items-center gap-1.5">
                                  <div className="flex-1 space-y-0.5">
                                    {[0.76, 0.65].map((lvl, ch) => (
                                      <div key={ch} className="grid grid-cols-16 gap-[1.5px] h-1.5">
                                        {Array.from({ length: 16 }).map((_, seg) => {
                                          const frac = (seg + 1) / 16;
                                          const active = frac <= lvl;
                                          const isPeak = seg === 13;
                                          const segColor =
                                            frac <= 0.72
                                              ? active
                                                ? 'bg-emerald-400'
                                                : 'bg-emerald-950/70'
                                              : frac <= 0.9
                                                ? active
                                                  ? 'bg-amber-400'
                                                  : 'bg-amber-950/70'
                                                : active
                                                  ? 'bg-rose-500'
                                                  : 'bg-rose-950/70';
                                          return (
                                            <span
                                              key={seg}
                                              className={`block rounded-[1px] ${
                                                isPeak ? 'bg-white' : segColor
                                              }`}
                                            />
                                          );
                                        })}
                                      </div>
                                    ))}
                                  </div>
                                  <span
                                    className="text-[10px] tabular-nums shrink-0"
                                    style={{
                                      color: config.hudValueColor || '#ffffff',
                                      fontFamily: `"${config.hudValueFont}", monospace`,
                                    }}
                                  >
                                    -9dB
                                  </span>
                                </div>
                              )}
                              {(config.hudAudioVisualizer === 'waveform' ||
                                config.hudAudioVisualizer === 'hybrid') && (
                                <div className="h-4 bg-black/40 rounded border border-white/10 flex items-center px-1 overflow-hidden">
                                  <svg
                                    viewBox="0 0 160 24"
                                    className="w-full h-3.5 stroke-teal-400 fill-none"
                                    strokeWidth="1.8"
                                  >
                                    <polyline
                                      points={[
                                        0, -0.14, 0.14, -0.32, 0.28, -0.38, 0.38, -0.19, 0.19,
                                        -0.32, 0.32, -0.14, 0.14, -0.36, 0.28, -0.1, 0,
                                      ]
                                        .map((v, idx, arr) => {
                                          const x = (idx / (arr.length - 1)) * 160;
                                          const gain = config.hudWaveformSensitivity / 100;
                                          const clamped = Math.max(-1, Math.min(1, v * gain));
                                          const y = 12 + clamped * 10.5;
                                          return `${x.toFixed(1)},${y.toFixed(1)}`;
                                        })
                                        .join(' ')}
                                    />
                                  </svg>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* HUD Position & REC Position (All 4 Corners) */}
          <div className="pt-5 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-sm font-semibold text-slate-900">HUD-Position im Bild</span>
                <span className="text-xs text-slate-500">Aufnahme &amp; Livebild (alle 4 Ecken)</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {HUD_POSITION_OPTIONS.map((pos) => {
                  const selected = config.hudPosition === pos.id;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => onChange({ ...config, hudPosition: pos.id })}
                      className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                        selected
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="block text-sm font-medium">{pos.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          selected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pos.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-sm font-semibold text-slate-900">
                  Position der „● REC“-Anzeige
                </span>
                <span className="text-xs text-slate-500">
                  Livebild (Kollisionsschutz bei gleicher Ecke)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {REC_POSITION_OPTIONS.map((pos) => {
                  const selected = config.recPosition === pos.id;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => onChange({ ...config, recPosition: pos.id })}
                      className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                        selected
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span className="block text-sm font-medium">{pos.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          selected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {pos.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* HUD Colors & Background Transparency */}
          <div className="pt-5 border-t border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-sm font-semibold text-slate-900">
                HUD-Farben &amp; Hintergrund-Transparenz
              </span>
              <span className="text-xs text-slate-500">
                Gilt synchron für das Cairo-Livebild und die FFmpeg-Videoaufnahme
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Background Color */}
              <div className="space-y-1.5">
                <label htmlFor="hud-bg-color" className="block text-xs font-medium text-slate-700">
                  Hintergrundfarbe
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="hud-bg-color"
                    type="color"
                    value={config.hudBgColor}
                    onChange={(e) => onChange({ ...config, hudBgColor: e.target.value })}
                    className="h-10 w-12 p-1 bg-white border border-slate-300 rounded-lg cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={config.hudBgColor}
                    onChange={(e) => onChange({ ...config, hudBgColor: e.target.value })}
                    aria-label="Hintergrundfarbe Hex"
                    className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              {/* Background Transparency (0% = opaque, 100% = transparent) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="hud-bg-transparency"
                    className="block text-xs font-medium text-slate-700"
                  >
                    Hintergrund-Transparenz
                  </label>
                  <span className="text-xs font-mono tabular-nums font-semibold text-slate-900">
                    {config.hudBgTransparency} %
                  </span>
                </div>
                <input
                  id="hud-bg-transparency"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={config.hudBgTransparency}
                  onChange={(e) =>
                    onChange({ ...config, hudBgTransparency: Number(e.target.value) })
                  }
                  className="w-full accent-slate-900 cursor-pointer mt-2"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>0% (deckend)</span>
                  <span>100% (unsichtbar)</span>
                </div>
              </div>

              {/* Label Text Color */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hud-label-color"
                  className="block text-xs font-medium text-slate-700"
                >
                  Schriftfarbe Bezeichner (Titel)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="hud-label-color"
                    type="color"
                    value={config.hudLabelColor}
                    onChange={(e) => onChange({ ...config, hudLabelColor: e.target.value })}
                    className="h-10 w-12 p-1 bg-white border border-slate-300 rounded-lg cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={config.hudLabelColor}
                    onChange={(e) => onChange({ ...config, hudLabelColor: e.target.value })}
                    aria-label="Schriftfarbe Bezeichner Hex"
                    className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              {/* Value Text Color */}
              <div className="space-y-1.5">
                <label
                  htmlFor="hud-value-color"
                  className="block text-xs font-medium text-slate-700"
                >
                  Schriftfarbe Werte
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="hud-value-color"
                    type="color"
                    value={config.hudValueColor}
                    onChange={(e) => onChange({ ...config, hudValueColor: e.target.value })}
                    className="h-10 w-12 p-1 bg-white border border-slate-300 rounded-lg cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={config.hudValueColor}
                    onChange={(e) => onChange({ ...config, hudValueColor: e.target.value })}
                    aria-label="Schriftfarbe Werte Hex"
                    className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* HUD Typography: Separate Label & Value Font, Font Size & Line Spacing */}
          <div className="pt-5 border-t border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-sm font-semibold text-slate-900">
                Schriftart, Schriftgröße &amp; Zeilenabstand
              </span>
              <span className="text-xs text-slate-500">
                In Cinnamon direkt per nativem GTK-Schriftauswahl-Dialog wählbar
              </span>
            </div>

            <datalist id="linux-font-presets">
              {LINUX_FONT_PRESETS.map((fontName) => (
                <option key={fontName} value={fontName} />
              ))}
            </datalist>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="hud-label-font" className="block text-xs font-medium text-slate-700">
                  Schriftart für Titel (Bezeichnung, z. B. „Name:“)
                </label>
                <input
                  id="hud-label-font"
                  type="text"
                  list="linux-font-presets"
                  value={config.hudLabelFont}
                  onChange={(e) =>
                    onChange({ ...config, hudLabelFont: e.target.value })
                  }
                  placeholder="z. B. DejaVu Sans Mono oder Ubuntu Bold"
                  className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="hud-value-font" className="block text-xs font-medium text-slate-700">
                  Schriftart für Werte (rechte Spalte)
                </label>
                <input
                  id="hud-value-font"
                  type="text"
                  list="linux-font-presets"
                  value={config.hudValueFont}
                  onChange={(e) =>
                    onChange({ ...config, hudValueFont: e.target.value })
                  }
                  placeholder="z. B. DejaVu Sans Mono oder Liberation Sans"
                  className="w-full h-10 px-3 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="hud-font-size" className="block text-xs font-medium text-slate-700">
                    Schriftgröße des HUD (Basis 720p)
                  </label>
                  <span className="text-xs font-mono tabular-nums font-semibold text-slate-900">
                    {config.hudFontSize} px
                  </span>
                </div>
                <input
                  id="hud-font-size"
                  type="range"
                  min={8}
                  max={36}
                  step={1}
                  value={config.hudFontSize}
                  onChange={(e) =>
                    onChange({ ...config, hudFontSize: Number(e.target.value) })
                  }
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="hud-line-spacing" className="block text-xs font-medium text-slate-700">
                    Zeilenabstand des HUD
                  </label>
                  <span className="text-xs font-mono tabular-nums font-semibold text-slate-900">
                    {config.hudLineSpacing} px
                  </span>
                </div>
                <input
                  id="hud-line-spacing"
                  type="range"
                  min={0}
                  max={24}
                  step={1}
                  value={config.hudLineSpacing}
                  onChange={(e) =>
                    onChange({ ...config, hudLineSpacing: Number(e.target.value) })
                  }
                  className="w-full accent-slate-900 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* HUD Real-Time Audio Visualization */}
          <div className="pt-5 border-t border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <span className="text-sm font-semibold text-slate-900">
                  Visuelle Audio-Darstellung im HUD (Echtzeit-Mikrofonpegel)
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  Integriert sich als unterste Zeile („Audio:“) in die HUD-Box und wandert bei Positionswechsel sowie im Portrait-Crop automatisch mit.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                0 ms Zusatzlatenz (16 kHz PCM-Pipe + FFmpeg filter_complex)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {HUD_AUDIO_VIZ_OPTIONS.map((opt) => {
                const selected = config.hudAudioVisualizer === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...config, hudAudioVisualizer: opt.id })}
                    className={`text-left px-3.5 py-3 rounded-lg border transition-colors ${
                      selected
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{opt.label}</span>
                    <span
                      className={`block text-[11px] mt-0.5 leading-snug ${
                        selected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </button>
                );
              })}
            </div>

            {config.hudAudioVisualizer !== 'off' && (
              <div className="space-y-4 pt-1">
                {(config.hudAudioVisualizer === 'waveform' ||
                  config.hudAudioVisualizer === 'hybrid') && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <label
                          htmlFor="hud-waveform-sensitivity"
                          className="text-xs font-semibold text-slate-900"
                        >
                          Empfindlichkeit des Echtzeit-Oszilloskops
                        </label>
                        <p className="text-[11px] text-slate-500">
                          Steuert die Ausschlag-Verstärkung der Wellenform in Livebild &amp; Aufnahme (die aufgenommene Tonspur bleibt unverändert).
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums text-slate-900 bg-white border border-slate-200 px-2.5 py-1 rounded-md">
                        {config.hudWaveformSensitivity} % ({(config.hudWaveformSensitivity / 100).toFixed(1).replace('.', ',')}×)
                      </span>
                    </div>
                    <input
                      id="hud-waveform-sensitivity"
                      type="range"
                      min={50}
                      max={1000}
                      step={10}
                      value={config.hudWaveformSensitivity}
                      onChange={(e) =>
                        onChange({
                          ...config,
                          hudWaveformSensitivity: Number(e.target.value),
                        })
                      }
                      className="w-full accent-slate-900 cursor-pointer"
                    />
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>50 % (gedämpft)</span>
                      <span>220 % (Standard)</span>
                      <span>500 % (leise Mikros)</span>
                      <span>1000 % (max.)</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {HUD_AUDIO_TARGET_OPTIONS.map((target) => {
                      const selected = config.hudAudioVizTarget === target.id;
                      return (
                        <button
                          key={target.id}
                          type="button"
                          onClick={() => onChange({ ...config, hudAudioVizTarget: target.id })}
                          className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors ${
                            selected
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <span className="block text-xs font-semibold">{target.label}</span>
                          <span
                            className={`block text-[11px] mt-0.5 leading-snug ${
                              selected ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {target.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Visual Preview of the HUD Audio Row */}
                  <div className="lg:col-span-5 bg-slate-950/90 text-white rounded-lg px-4 py-3 border border-slate-800 font-mono text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>HUD-Vorschau ({config.hudPosition})</span>
                      <span>
                        {config.hudAudioVizTarget === 'both'
                          ? 'Aufnahme + Livebild'
                          : 'Nur Livebild'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 pt-0.5">
                      <span className="text-[#ff6666] font-semibold shrink-0">Audio:</span>
                      <div className="flex-1 space-y-1.5">
                        {(config.hudAudioVisualizer === 'vu-bars' ||
                          config.hudAudioVisualizer === 'hybrid') && (
                          <div className="flex items-center gap-2">
                            <div className="flex-1 space-y-1">
                              {[0.78, 0.68].map((lvl, ch) => (
                                <div key={ch} className="grid grid-cols-20 gap-[2px] h-1.5">
                                  {Array.from({ length: 20 }).map((_, idx) => {
                                    const frac = (idx + 1) / 20;
                                    const active = frac <= lvl;
                                    const isPeak = idx === 16;
                                    const colorClass =
                                      frac <= 0.72
                                        ? active
                                          ? 'bg-emerald-400'
                                          : 'bg-emerald-950'
                                        : frac <= 0.9
                                          ? active
                                            ? 'bg-amber-400'
                                            : 'bg-amber-950'
                                          : active
                                            ? 'bg-rose-500'
                                            : 'bg-rose-950';
                                    return (
                                      <span
                                        key={idx}
                                        className={`block rounded-[1px] ${
                                          isPeak ? 'bg-white' : colorClass
                                        }`}
                                      />
                                    );
                                  })}
                                </div>
                              ))}
                            </div>
                            <span className="text-[11px] text-slate-200 tabular-nums shrink-0">
                              -9dB
                            </span>
                          </div>
                        )}
                        {(config.hudAudioVisualizer === 'waveform' ||
                          config.hudAudioVisualizer === 'hybrid') && (
                          <div className="h-5 bg-slate-900/90 rounded border border-slate-800 flex items-center px-1 overflow-hidden">
                            <svg
                              viewBox="0 0 160 24"
                              className="w-full h-4 stroke-teal-400 fill-none"
                              strokeWidth="1.6"
                            >
                              <line
                                x1="0"
                                y1="12"
                                x2="160"
                                y2="12"
                                className="stroke-slate-700"
                                strokeWidth="0.8"
                              />
                              <polyline
                                points={[
                                  0, -0.09, 0.14, -0.27, 0.27, -0.36, 0.36, -0.18, 0.18, -0.32,
                                  0.32, -0.14, 0.14, -0.41, 0.41, -0.23, 0.18, -0.14, 0.09, -0.05,
                                  0,
                                ]
                                  .map((v, idx, arr) => {
                                    const x = (idx / (arr.length - 1)) * 160;
                                    const gain = config.hudWaveformSensitivity / 100;
                                    const clamped = Math.max(-1, Math.min(1, v * gain));
                                    const y = 12 + clamped * 10.5;
                                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                                  })
                                  .join(' ')}
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* HUD Fields with Drag & Drop + Add Field */}
          <div className="pt-5 border-t border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-sm font-semibold text-slate-900">
                  HUD-Zeilen (Reihenfolge per Drag &amp; Drop)
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  Verfügbare Platzhalter:{' '}
                  {[
                    '{name}',
                    '{date}',
                    '{time}',
                    '{os}',
                    '{duration}',
                    '{resolution}',
                    '{fps}',
                    '{host}',
                    '{kernel}',
                    '{cpu_temp}',
                    '{load}',
                    '{disk_free}',
                    '{uptime}',
                    '{week}',
                  ].map((tok) => (
                    <code
                      key={tok}
                      className="bg-slate-100 px-1 py-0.5 rounded text-slate-700 mr-1"
                    >
                      {tok}
                    </code>
                  ))}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateHudFields(DEFAULT_HUD_FIELDS.map((field) => ({ ...field })))
                }
                className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 whitespace-nowrap self-start sm:self-center"
              >
                Standard-Felder laden
              </button>
            </div>

            <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
              {config.hudFields.length === 0 ? (
                <div className="p-4 text-xs text-slate-500 text-center">
                  Keine HUD-Felder vorhanden. Füge unten über „+ Feld hinzufügen“ eine Zeile hinzu.
                </div>
              ) : (
                config.hudFields.map((field, index) => {
                  const isDragged = dragIndex === index;
                  const isDropTarget =
                    dragOverIndex === index && dragIndex !== null && dragIndex !== index;
                  return (
                    <div
                      key={`${index}-${field.label}`}
                      draggable
                      onDragStart={(e) => {
                        setDragIndex(index);
                        e.dataTransfer.effectAllowed = 'move';
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (dragOverIndex !== index) {
                          setDragOverIndex(index);
                        }
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (dragIndex !== null && dragIndex !== index) {
                          handleMoveField(dragIndex, index);
                        }
                        setDragIndex(null);
                        setDragOverIndex(null);
                      }}
                      onDragEnd={() => {
                        setDragIndex(null);
                        setDragOverIndex(null);
                      }}
                      className={`p-3 flex flex-wrap sm:flex-nowrap items-center gap-2.5 bg-white transition-colors ${
                        isDragged ? 'opacity-50 bg-slate-50' : ''
                      } ${isDropTarget ? 'ring-2 ring-inset ring-slate-900 bg-slate-50' : ''}`}
                    >
                      <span
                        title="Zum Sortieren ziehen"
                        className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600 shrink-0"
                      >
                        <GripVertical className="w-4 h-4" />
                      </span>

                      <input
                        type="checkbox"
                        checked={field.enabled}
                        aria-label={`HUD-Zeile ${field.label || index + 1} aktivieren`}
                        onChange={(e) => handleFieldChange(index, { enabled: e.target.checked })}
                        className="h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer shrink-0"
                      />

                      <input
                        type="text"
                        value={field.label}
                        onChange={(e) => handleFieldChange(index, { label: e.target.value })}
                        placeholder="Bezeichnung:"
                        aria-label="Bezeichnung"
                        className="w-28 sm:w-36 h-9 px-2.5 text-xs font-mono text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-slate-900"
                      />

                      <input
                        type="text"
                        value={field.value}
                        onChange={(e) => handleFieldChange(index, { value: e.target.value })}
                        placeholder="Inhalt oder Platzhalter"
                        aria-label="Inhalt oder Platzhalter"
                        className="flex-1 min-w-[160px] h-9 px-2.5 text-xs font-mono text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-slate-900"
                      />

                      <div className="flex items-center gap-1 shrink-0 ml-auto">
                        <button
                          type="button"
                          onClick={() => handleMoveField(index, index - 1)}
                          disabled={index === 0}
                          title="Nach oben"
                          aria-label="Zeile nach oben verschieben"
                          className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveField(index, index + 1)}
                          disabled={index === config.hudFields.length - 1}
                          title="Nach unten"
                          aria-label="Zeile nach unten verschieben"
                          className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveField(index)}
                          title="Feld entfernen"
                          aria-label="Feld entfernen"
                          className="p-1.5 rounded border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Add Custom Field Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <input
                type="text"
                value={newFieldLabel}
                onChange={(e) => setNewFieldLabel(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddField();
                  }
                }}
                placeholder="Neues Feld (z. B. Laufzeit: oder CPU-Temp:)"
                aria-label="Neue HUD-Bezeichnung"
                className="sm:w-56 h-9 px-3 text-xs font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900"
              />
              <input
                type="text"
                value={newFieldValue}
                onChange={(e) => setNewFieldValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddField();
                  }
                }}
                placeholder="Text oder Platzhalter (z. B. {duration} oder {cpu_temp})"
                aria-label="Neuer HUD-Inhalt"
                className="flex-1 h-9 px-3 text-xs font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900"
              />
              <button
                type="button"
                onClick={handleAddField}
                disabled={!newFieldLabel.trim() && !newFieldValue.trim()}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Feld hinzufügen
              </button>
            </div>

            {/* Suggested HUD Presets (1-Click Add) */}
            <div className="pt-3 space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-xs font-semibold text-slate-800">
                  Empfohlene HUD-Erweiterungen (1-Klick-Hinzufügen · auch im Cinnamon „+“-Dialog als Vorlage wählbar)
                </span>
                <span className="text-[11px] text-slate-500">
                  Live-Aktualisierung im Sekundentakt
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {HUD_PLACEHOLDER_PRESETS.map((preset) => {
                  const alreadyAdded = config.hudFields.some(
                    (f) => f.label === preset.label && f.value === preset.value
                  );
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        if (!alreadyAdded) {
                          updateHudFields([
                            ...config.hudFields,
                            { enabled: true, label: preset.label, value: preset.value },
                          ]);
                        }
                      }}
                      disabled={alreadyAdded}
                      className="text-left p-2.5 rounded-lg border border-slate-200 hover:border-slate-400 bg-slate-50/60 hover:bg-white disabled:opacity-50 disabled:cursor-default transition-colors flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-900 truncate">
                          <span className="font-semibold">{preset.label}</span>
                          <span className="text-slate-600 truncate">{preset.value}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {preset.description}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-slate-700 shrink-0">
                        {alreadyAdded ? 'Aktiv' : '+'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Preview-only HUD Indicators */}
          <div className="pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { key: 'hudShowRecIndicator' as const, label: '„● REC“-Anzeige', hint: 'Nur Livebild' },
              { key: 'hudShowCountdown' as const, label: '3-2-1-Startcountdown', hint: 'Nur Livebild' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-start gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-slate-300 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={Boolean(config[item.key])}
                  onChange={() => toggle(item.key)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
                />
                <span className="space-y-0.5">
                  <span className="block text-sm font-medium text-slate-900">{item.label}</span>
                  <span className="block text-xs text-slate-500">{item.hint}</span>
                </span>
              </label>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
