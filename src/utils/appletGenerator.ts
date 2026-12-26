export const APPLET_NAME = 'Vlog-Recorder';
export const APPLET_VERSION = '0.6.0';
export const APPLET_AUTHOR = 'Mirakuli Teebaum';
export const APPLET_UUID = 'vlog-recorder@mirakuli-teebaum';
export const APPLET_ZIP_FILENAME = `${APPLET_UUID}-v${APPLET_VERSION}.zip`;

export type PreviewEngine = 'gtk3-cairo' | 'ffplay-fallback';
export type OutputFormat = 'mkv' | 'mp4' | 'mov';
export type VideoOrientation = 'landscape' | 'portrait';
export type HudPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'right-center'
  | 'bottom-right'
  | 'bottom-center'
  | 'bottom-left'
  | 'left-center';
export type RecPosition = 'top-left' | 'top-right' | 'bottom-right' | 'bottom-left';
export type HudAudioVisualizer = 'vu-bars' | 'waveform' | 'hybrid' | 'off';
export type HudAudioVizTarget = 'both' | 'preview-only';

export const LINUX_FONT_PRESETS: string[] = [
  'DejaVu Sans Mono',
  'DejaVu Sans',
  'DejaVu Sans Bold',
  'DejaVu Serif',
  'Ubuntu',
  'Ubuntu Bold',
  'Ubuntu Mono',
  'Liberation Sans',
  'Liberation Mono',
  'Liberation Serif',
  'Noto Sans',
  'Noto Mono',
  'Cantarell',
];

export interface HudField {
  enabled: boolean;
  label: string;
  value: string;
}

export interface HudPlaceholderPreset {
  id: string;
  label: string;
  value: string;
  category: 'Aufnahme' | 'System & Hardware' | 'Zeit & Ort';
  description: string;
}

export const HUD_PLACEHOLDER_PRESETS: HudPlaceholderPreset[] = [
  {
    id: 'duration',
    label: 'Laufzeit:',
    value: '{duration}',
    category: 'Aufnahme',
    description: 'Aktuelle Aufnahmedauer im Format MM:SS (bzw. HH:MM:SS)',
  },
  {
    id: 'resolution',
    label: 'Format:',
    value: '{resolution} @ {fps} fps',
    category: 'Aufnahme',
    description: 'Tatsächliche Ausgabeauflösung (inkl. Portrait-Crop) und Bildrate',
  },
  {
    id: 'disk_free',
    label: 'Speicher:',
    value: '{disk_free} frei',
    category: 'Aufnahme',
    description: 'Freier Speicherplatz im Video-Zielordner in GB',
  },
  {
    id: 'host',
    label: 'Host:',
    value: '{host}',
    category: 'System & Hardware',
    description: 'Rechnername (Hostname) der Linux-Workstation',
  },
  {
    id: 'kernel',
    label: 'Kernel:',
    value: '{kernel}',
    category: 'System & Hardware',
    description: 'Aktive Linux-Kernel-Version (z. B. 6.8.0-45-generic)',
  },
  {
    id: 'cpu_temp',
    label: 'CPU-Temp:',
    value: '{cpu_temp}',
    category: 'System & Hardware',
    description: 'Aktuelle Prozessor-Temperatur in °C aus /sys/class/thermal',
  },
  {
    id: 'load',
    label: 'Systemlast:',
    value: '{load}',
    category: 'System & Hardware',
    description: '1-Minuten-Load-Average und RAM-Auslastung',
  },
  {
    id: 'uptime',
    label: 'Uptime:',
    value: '{uptime}',
    category: 'System & Hardware',
    description: 'Laufzeit des Systems seit dem letzten Boot',
  },
  {
    id: 'week',
    label: 'Woche:',
    value: 'KW {week}',
    category: 'Zeit & Ort',
    description: 'Aktuelle ISO-Kalenderwoche (01–53)',
  },
  {
    id: 'topic',
    label: 'Thema:',
    value: 'Vlog-Eintrag',
    category: 'Zeit & Ort',
    description: 'Freier Episoden- oder Projekttitel',
  },
];

export const DEFAULT_HUD_FIELDS: HudField[] = [
  { enabled: true, label: 'Name:', value: '{name}' },
  { enabled: true, label: 'Datum:', value: '{date}' },
  { enabled: true, label: 'Uhrzeit:', value: '{time}' },
  { enabled: true, label: 'OS:', value: '{os}' },
];

export interface OptimizationConfig {
  previewEngine: PreviewEngine;
  previewScale: number;
  mirrorPreview: boolean;
  mirrorRecording: boolean;
  outputFormat: OutputFormat;
  videoOrientation: VideoOrientation;
  cropTop: number;
  cropBottom: number;
  cropLeft: number;
  cropRight: number;
  x264ZeroLatency: boolean;
  atomicOverlay: boolean;
  cleanShutdown: boolean;
  borderlessWindow: boolean;
  alwaysOnTop: boolean;
  draggableWindow: boolean;
  videoDevice: string;
  resolution: '1280x720' | '1920x1080' | '640x480';
  framerate: 30 | 60 | 25;
  videoCrf: number;
  audioSource: string;
  audioSyncOffsetMs: number;
  hudPosition: HudPosition;
  recPosition: RecPosition;
  hudLabelFont: string;
  hudValueFont: string;
  hudFontSize: number;
  hudLineSpacing: number;
  hudBgColor: string;
  hudBgTransparency: number;
  hudLabelColor: string;
  hudValueColor: string;
  hudAudioVisualizer: HudAudioVisualizer;
  hudAudioVizTarget: HudAudioVizTarget;
  hudWaveformSensitivity: number;
  hudFields: HudField[];
  hudShowRecIndicator: boolean;
  hudShowCountdown: boolean;
}

export const DEFAULT_CONFIG: OptimizationConfig = {
  previewEngine: 'gtk3-cairo',
  previewScale: 55,
  mirrorPreview: true,
  mirrorRecording: true,
  outputFormat: 'mkv',
  videoOrientation: 'landscape',
  cropTop: 0,
  cropBottom: 0,
  cropLeft: 0,
  cropRight: 0,
  x264ZeroLatency: true,
  atomicOverlay: true,
  cleanShutdown: true,
  borderlessWindow: true,
  alwaysOnTop: true,
  draggableWindow: true,
  videoDevice: '/dev/video0',
  resolution: '1280x720',
  framerate: 30,
  videoCrf: 23,
  audioSource: 'default',
  audioSyncOffsetMs: 120,
  hudPosition: 'bottom-left',
  recPosition: 'top-left',
  hudLabelFont: 'DejaVu Sans Mono',
  hudValueFont: 'DejaVu Sans Mono',
  hudFontSize: 12,
  hudLineSpacing: 4,
  hudBgColor: '#000000',
  hudBgTransparency: 54,
  hudLabelColor: '#ff6666',
  hudValueColor: '#ffffff',
  hudAudioVisualizer: 'vu-bars',
  hudAudioVizTarget: 'both',
  hudWaveformSensitivity: 220,
  hudFields: DEFAULT_HUD_FIELDS.map((field) => ({ ...field })),
  hudShowRecIndicator: true,
  hudShowCountdown: true,
};

export interface LatencyStage {
  id: string;
  label: string;
  originalMs: number;
  optimizedMs: number;
  cause: string;
}

export interface BottleneckFinding {
  id: string;
  rank: string;
  title: string;
  file: 'vlog_recorder.py' | 'applet.js';
  lines: string;
  severity: 'Kritisch' | 'Hoch' | 'Mittel';
  estimatedSavings: string;
  summary: string;
  technicalCause: string;
  solution: string;
  configKey: keyof OptimizationConfig;
}

export const BOTTLENECK_FINDINGS: BottleneckFinding[] = [
  {
    id: 'gtk3-native-preview',
    rank: '01',
    title: 'Natives Python3 + GTK3 + Cairo Vorschaufenster über direktes MJPEG-Copy',
    file: 'vlog_recorder.py',
    lines: 'Vorschau-Engine',
    severity: 'Kritisch',
    estimatedSavings: '−1.000 bis −1.800 ms · flüssiges Livebild',
    summary:
      'Statt 41,5 MB/s Rawvideo über eine Pipe an ffplay zu drücken, zweigt FFmpeg per -map 0:v -c:v copy die nativen ~60-KB-MJPEG-Frames vor dem Filtergraph ab — Python rendert sie per 1-Slot Drop-Oldest direkt in GTK3 + Cairo.',
    technicalCause:
      'ffplay besitzt eigene Paket-/Bildqueues (VIDEO_PICTURE_QUEUE_SIZE), eine starre Taktung ohne Display-VSync sowie Compositor-Probleme unter Cinnamon/Muffin. Zudem verdoppelte der alte split=2-Filtergraph die CPU-Last durch doppeltes drawtext.',
    solution:
      'Ein 1-Slot Drop-Oldest-Puffer in Python speichert immer nur das allerneueste Webcam-Frame (Decodierung in C über libjpeg-turbo/GdkPixbuf in ~3 ms) und zeichnet gespiegelt mit Vektor-Overlays im VSync-Takt von Cinnamon.',
    configKey: 'previewEngine',
  },
  {
    id: 'native-av-sync-mkv',
    rank: '02',
    title: 'Lippensynchrone Aufnahme (1 FFmpeg-Capture) + absturzsicheres MKV (optionales MP4/MOV-Remux)',
    file: 'vlog_recorder.py',
    lines: 'Aufnahme-Pipeline',
    severity: 'Kritisch',
    estimatedSavings: '100 % lippensynchron & absturzsicher',
    summary:
      'Video (/dev/video0) und Audio (PulseAudio) werden nativ im selben FFmpeg-Prozess synchronisiert und standardmäßig direkt absturzsicher als .mkv gespeichert (Endformat frei wählbar).',
    technicalCause:
      'Werden Video und Audio auf zwei getrennte Prozesse verteilt, führen abweichende Startzeiten und Clock-Epochen zu starkem Bild-/Tonversatz. Gleichzeitig verliert direktes MP4-Schreiben bei hartem Stopp das moov-Atom.',
    solution:
      'Ein einziger FFmpeg-Prozess erfasst v4l2 + pulse nativ synchron in robustes Matroska (.mkv). Bleibt das Endformat .mkv, entfällt jedes Nachbearbeiten; für .mp4/.mov erfolgt beim Stoppen ein verlustfreies Blitz-Remux (-c copy -movflags +faststart).',
    configKey: 'outputFormat',
  },
  {
    id: 'native-cinnamon-window',
    rank: '03',
    title: 'Kein xdotool / xprop / wmctrl mehr nötig — 100 % natives Cinnamon-Fenster',
    file: 'vlog_recorder.py',
    lines: 'Gtk.Window',
    severity: 'Hoch',
    estimatedSavings: 'Keine transparenten Fenster-Glitches',
    summary:
      'Externe X11-Hacks (xdotool + xprop _MOTIF_WM_HINTS) erzeugten Race-Conditions und transparente Fensterrahmen unter Cinnamons Muffin-Compositor.',
    technicalCause:
      'Das nachträgliche Ändern von X11-Fenster-Properties auf einem bereits laufenden SDL2/ffplay-Fenster kollidiert mit Muffin.',
    solution:
      'Natives GTK3-Fenster (auf jedem Linux Mint vorinstalliert) mit win.set_decorated(False), win.set_keep_above(True), eigenem Vektor-Overlay (● REC, 3-2-1-Countdown über time.monotonic()) und direktem Verschieben per Maus.',
    configKey: 'borderlessWindow',
  },
  {
    id: 'atomic-python-overlay',
    rank: '04',
    title: 'Kein verwaister Bash-Loop mehr — atomare Python-Aktualisierung in /dev/shm',
    file: 'vlog_recorder.py',
    lines: 'Overlay-Timer',
    severity: 'Mittel',
    estimatedSavings: 'Halbe Filter-CPU-Last · kein Flackern',
    summary:
      'drawtext läuft nur noch einmal (für die Aufnahme), während Cairo das Vorschau-Overlay direkt zeichnet. Kein Bash-Loop, keine halb geschriebenen Dateien.',
    technicalCause:
      'Die alte Bash while-Schleife schrieb 4× pro Sekunde nicht-atomar nach /tmp und lief nach pkill oft als Zombie weiter.',
    solution:
      'Python erzeugt Labels und Initialwerte synchron vor dem FFmpeg-Start im RAM (/dev/shm) und aktualisiert einmal pro Sekunde per POSIX-atomarem os.replace().',
    configKey: 'atomicOverlay',
  },
  {
    id: 'clean-sigterm-lifecycle',
    rank: '05',
    title: 'Kontrollierter Stopp über SIGTERM an Python statt blindem killall ffmpeg',
    file: 'applet.js',
    lines: '_stopRecording',
    severity: 'Hoch',
    estimatedSavings: 'Geordnetes Beenden & Remuxen',
    summary:
      'applet.js sendet genau ein SIGTERM an vlog_recorder.py; Python schließt das Fenster sofort, beendet FFmpeg sauber per SIGINT und finalisiert die MP4.',
    technicalCause:
      'killall ffmpeg / pkill -f riss Aufnahmeprozesse mitten im Schreiben ab und tötete fremde FFmpeg-Jobs im System.',
    solution:
      'GLib.unix_signal_add() fängt SIGTERM direkt in GTK3 ab, sendet SIGINT an FFmpeg (während stdout sauber bis EOF geleert wird) und führt das verlustfreie MKV→MP4-Remux sauber aus.',
    configKey: 'cleanShutdown',
  },
];

export function calculateLatencyBreakdown(config: OptimizationConfig): {
  stages: LatencyStage[];
  totalOriginalMs: number;
  totalOptimizedMs: number;
  savedMs: number;
  reductionPercent: number;
} {
  const isGtk = config.previewEngine === 'gtk3-cairo';

  const inputOrig = 420;
  const inputOpt = 22;

  const filterOrig = 45;
  const filterOpt = isGtk ? 4 : 15;

  const encoderLockOrig = 620;
  const encoderLockOpt = config.x264ZeroLatency ? 12 : 420;

  const previewOrig = 1050;
  const previewOpt = isGtk ? 10 : 45;

  const stages: LatencyStage[] = [
    {
      id: 'capture',
      label: 'Natives v4l2 + PulseAudio Capture (1 FFmpeg)',
      originalMs: inputOrig,
      optimizedMs: inputOpt,
      cause: 'PULSE_LATENCY_MSEC=20 + v4l2 nobuffer (100 % lippensynchrone Aufnahme)',
    },
    {
      id: 'filter',
      label: 'Vorschau-Decode & Vektor-Overlay',
      originalMs: filterOrig,
      optimizedMs: filterOpt,
      cause: isGtk
        ? 'Direktes -map 0:v -c:v copy (umgeht Filtergraph) + libjpeg-turbo (~3 ms) + Cairo'
        : 'ffplay MJPEG-Decode + drawtext',
    },
    {
      id: 'encoder',
      label: 'x264-Lookahead & Interleaving',
      originalMs: encoderLockOrig,
      optimizedMs: encoderLockOpt,
      cause: config.x264ZeroLatency
        ? '-tune zerolatency + natives A/V-Interleaving (kein Rückstau, lippensynchron)'
        : 'Ohne -tune zerolatency bremst x264-Lookahead die Ausgabe',
    },
    {
      id: 'display',
      label: 'Vorschau-Transport & Anzeige',
      originalMs: previewOrig,
      optimizedMs: previewOpt,
      cause: isGtk
        ? '~60 KB MJPEG-Copy + 1-Slot Drop-Oldest-Puffer + GTK3 auf Cinnamon-VSync'
        : 'ffplay MJPEG-Pipe mit Fast-Drain-Takt',
    },
  ];

  const totalOriginalMs = stages.reduce((acc, s) => acc + s.originalMs, 0);
  const totalOptimizedMs = stages.reduce((acc, s) => acc + s.optimizedMs, 0);
  const savedMs = Math.max(0, totalOriginalMs - totalOptimizedMs);
  const reductionPercent = Math.round((savedMs / totalOriginalMs) * 100);

  return {
    stages,
    totalOriginalMs,
    totalOptimizedMs,
    savedMs,
    reductionPercent,
  };
}

export function generateVlogRecorderPy(config: OptimizationConfig): string {
  const [widthStr, heightStr] = config.resolution.split('x');
  const width = Number(widthStr);
  const height = Number(heightStr);
  const fps = config.framerate;

  return `#!/usr/bin/env python3
"""
${APPLET_NAME} v${APPLET_VERSION} (Autor: ${APPLET_AUTHOR})
Natives Python3 + GTK3 + Cairo Livebild & 100 % lippensynchrone Aufnahme (1 FFmpeg-Capture)
- Ein einziger FFmpeg-Prozess liest /dev/video0 (v4l2) und PulseAudio nativ synchron -> garantiert lippensynchron!
- Output 1 (Aufnahme): drawtext -> libx264 (-tune zerolatency) + AAC -> absturzsicheres .mkv -> Blitz-Remux zu .mp4
- Output 2 (Live-Vorschau): -map 0:v -c:v copy -f mjpeg (~60 KB/Frame, vor dem Filtergraph!) -> Python 1-Slot Drop-Oldest -> GTK3 + Cairo VSync
Keine externen pip-Pakete erforderlich (nutzt vorinstalliertes python3-gi / GTK3 unter Linux Mint Cinnamon).
"""

import argparse
import array
import glob
import json
import locale
import math
import os
import platform
import pwd
import shutil
import signal
import socket
import subprocess
import sys
import threading
import time
from datetime import datetime

# ---------------------------------------------------------------------------
# Konfiguration (aus dem Applet-Generator / Cinnamon-Einstellungen)
# ---------------------------------------------------------------------------
APPLET_NAME = ${JSON.stringify(APPLET_NAME)}
APPLET_VERSION = ${JSON.stringify(APPLET_VERSION)}
APPLET_AUTHOR = ${JSON.stringify(APPLET_AUTHOR)}
APPLET_UUID = ${JSON.stringify(APPLET_UUID)}
VIDEO_DEVICE = ${JSON.stringify(config.videoDevice)}
VIDEO_WIDTH = ${width}
VIDEO_HEIGHT = ${height}
VIDEO_SIZE = f"{VIDEO_WIDTH}x{VIDEO_HEIGHT}"
# Basis-Decodiergröße für das Livebild (höhere Aufnahme-Auflösungen wie 1920x1080 gelten nur für die Aufnahme!)
PREVIEW_MAX_WIDTH = 1280
PREVIEW_MAX_HEIGHT = 720
PREVIEW_SCALE = ${config.previewScale}  # 25 % .. 150 % Skalierung des Vorschaufensters
MIRROR_PREVIEW = ${config.mirrorPreview ? 'True' : 'False'}
MIRROR_RECORDING = ${config.mirrorRecording ? 'True' : 'False'}
FRAMERATE = ${fps}
AUDIO_SOURCE = ${JSON.stringify(config.audioSource)}
# Audio-Sync-Feinjustierung in Millisekunden (wie in OBS Studio):
#   Positiver Wert (z. B. +120): Ton kommt zu früh -> Ton wird verzögert (typisch bei USB-Webcams)
#   Negativer Wert (z. B. -120): Ton kommt zu spät -> Video wird verzögert (z. B. Bluetooth/DSP-Mikro)
#   0 = keine manuelle Korrektur
AUDIO_SYNC_OFFSET_MS = int(os.environ.get("VLOG_AUDIO_OFFSET_MS", "${config.audioSyncOffsetMs}"))
OUTPUT_FORMAT = ${JSON.stringify(config.outputFormat)}  # "mkv" (Standard), "mp4" oder "mov"
VIDEO_ORIENTATION = ${JSON.stringify(config.videoOrientation)}  # "landscape" (16:9) oder "portrait" (9:16-Crop ohne Drehung)
CROP_TOP = ${config.cropTop}  # 0 % .. 40 % Beschnitt oben
CROP_BOTTOM = ${config.cropBottom}  # 0 % .. 40 % Beschnitt unten
CROP_LEFT = ${config.cropLeft}  # 0 % .. 40 % Beschnitt links
CROP_RIGHT = ${config.cropRight}  # 0 % .. 40 % Beschnitt rechts
VIDEO_CRF = ${config.videoCrf}  # H.264 CRF-Kompression: 10 (fast verlustfrei) .. 23 (Standard) .. 40 (maximale Kompression)
USE_GTK_PREVIEW = ${config.previewEngine === 'gtk3-cairo' ? 'True' : 'False'}
X264_ZEROLATENCY = ${config.x264ZeroLatency ? 'True' : 'False'}
BORDERLESS_WINDOW = ${config.borderlessWindow ? 'True' : 'False'}
ALWAYS_ON_TOP = ${config.alwaysOnTop ? 'True' : 'False'}
DRAGGABLE_WINDOW = ${config.draggableWindow ? 'True' : 'False'}

# HUD-Konfiguration (Position, Farben, Transparenz, Schriftarten für Titel/Wert, Größe, Zeilenabstand, Audio-Visualizer, Felder)
VALID_CORNERS = ("top-left", "top-right", "bottom-right", "bottom-left")
VALID_HUD_POSITIONS = (
    "top-left",
    "top-center",
    "top-right",
    "right-center",
    "bottom-right",
    "bottom-center",
    "bottom-left",
    "left-center",
)
HUD_POSITION = ${JSON.stringify(config.hudPosition)}
REC_POSITION = ${JSON.stringify(config.recPosition)}  # "top-left", "top-right", "bottom-right" oder "bottom-left"
HUD_LABEL_FONT = ${JSON.stringify(config.hudLabelFont)}
HUD_VALUE_FONT = ${JSON.stringify(config.hudValueFont)}
HUD_FONT_SIZE = ${config.hudFontSize}
HUD_LINE_SPACING = ${config.hudLineSpacing}
HUD_BG_COLOR = ${JSON.stringify(config.hudBgColor)}
HUD_BG_TRANSPARENCY = ${config.hudBgTransparency}  # 0 % (deckend) .. 100 % (voll transparent)
HUD_LABEL_COLOR = ${JSON.stringify(config.hudLabelColor)}
HUD_VALUE_COLOR = ${JSON.stringify(config.hudValueColor)}
HUD_AUDIO_VISUALIZER = ${JSON.stringify(config.hudAudioVisualizer)}  # "vu-bars", "waveform", "hybrid" oder "off"
HUD_AUDIO_VIZ_TARGET = ${JSON.stringify(config.hudAudioVizTarget)}  # "both" (Aufnahme & Livebild) oder "preview-only"
HUD_WAVEFORM_SENSITIVITY = ${config.hudWaveformSensitivity}  # 50 % .. 1000 % (Standard: 220 % = 2,2x)
HUD_FIELDS = json.loads(${JSON.stringify(JSON.stringify(config.hudFields))})
HUD_SHOW_REC = ${config.hudShowRecIndicator ? 'True' : 'False'}
HUD_SHOW_COUNTDOWN = ${config.hudShowCountdown ? 'True' : 'False'}

PREVIEW_ONLY_MODE = False
INSTANCE_ID = ""
PARENT_PID = 0

GERMAN_MONTHS = (
    "Januar", "Februar", "März", "April", "Mai", "Juni",
    "Juli", "August", "September", "Oktober", "November", "Dezember",
)

STYLE_TOKENS_BOLD = {"bold", "heavy", "black", "extrabold", "ultrabold", "semibold", "demibold"}
STYLE_TOKENS_ITALIC = {"italic", "oblique", "slanted"}
STYLE_TOKENS_NEUTRAL = {"regular", "normal", "book", "roman", "medium", "light", "thin", "condensed"}

PID_FILE = "/tmp/vlog_recorder.pid"
PREVIEW_PID_FILE = "/tmp/vlog_preview_only.pid"
LOG_FILE = "/tmp/vlog_recorder.log"
TMP_DIR = "/dev/shm" if os.access("/dev/shm", os.W_OK) else "/tmp"
FILE_LABELS = os.path.join(TMP_DIR, "vlog_labels.txt")
FILE_VALUES = os.path.join(TMP_DIR, "vlog_values.txt")
FILE_AUDIO_LABEL = os.path.join(TMP_DIR, "vlog_lbl_audio.txt")


def get_output_geometry(
    video_w: int,
    video_h: int,
    orientation: str,
    crop_top_pct: int | float | None = None,
    crop_bottom_pct: int | float | None = None,
    crop_left_pct: int | float | None = None,
    crop_right_pct: int | float | None = None,
) -> tuple[int, int, int, int]:
    """
    Berechnet Ausgabegröße (out_w, out_h) und Crop-Offset (crop_x, crop_y) im Kamerasensor-Koordinatensystem
    ohne Bilddrehung. Berücksichtigt sowohl Landscape/Portrait als auch den 4-seitigen Einzel-Beschnitt
    (Oben, Unten, Links, Rechts in %). Das HUD wird anschließend innerhalb dieses gecroppten Bereichs
    positioniert und wandert dadurch beim Croppen automatisch mit nach innen.
    """
    if orientation == "portrait":
        base_h = (video_h // 2) * 2
        target_w = int(round((base_h * 9.0 / 16.0) / 2.0)) * 2
        base_w = min((video_w // 2) * 2, max(160, target_w))
        base_x = ((video_w - base_w) // 2) & ~1
        base_y = 0
    else:
        base_w = (video_w // 2) * 2
        base_h = (video_h // 2) * 2
        base_x = 0
        base_y = 0

    ct = CROP_TOP if crop_top_pct is None else crop_top_pct
    cb = CROP_BOTTOM if crop_bottom_pct is None else crop_bottom_pct
    cl = CROP_LEFT if crop_left_pct is None else crop_left_pct
    cr_pct = CROP_RIGHT if crop_right_pct is None else crop_right_pct

    ct = max(0.0, min(40.0, float(ct)))
    cb = max(0.0, min(40.0, float(cb)))
    cl = max(0.0, min(40.0, float(cl)))
    cr_pct = max(0.0, min(40.0, float(cr_pct)))

    left_px = (int(round(base_w * (cl / 100.0))) // 2) * 2
    right_px = (int(round(base_w * (cr_pct / 100.0))) // 2) * 2
    top_px = (int(round(base_h * (ct / 100.0))) // 2) * 2
    bottom_px = (int(round(base_h * (cb / 100.0))) // 2) * 2

    out_w = max(120, ((base_w - left_px - right_px) // 2) * 2)
    out_h = max(120, ((base_h - top_px - bottom_px) // 2) * 2)
    crop_x = min(max(0, video_w - out_w), base_x + left_px) & ~1
    crop_y = min(max(0, video_h - out_h), base_y + top_px) & ~1
    return out_w, out_h, crop_x, crop_y


def get_preview_size(
    video_w: int,
    video_h: int,
    orientation: str = "landscape",
    scale_pct: int | float | None = None,
    crop_top_pct: int | float | None = None,
    crop_bottom_pct: int | float | None = None,
    crop_left_pct: int | float | None = None,
    crop_right_pct: int | float | None = None,
) -> tuple[int, int, int, int]:
    """
    Liefert (window_w, window_h, decode_w, decode_h).
    Höhere Aufnahme-Auflösungen wie 1920x1080 gelten nur für die Aufnahme — die Decodier-Basis bleibt max. 1280x720.
    Die Fenstergröße (window_w, window_h) bildet das gecroppte Seitenverhältnis ab und wird mit PREVIEW_SCALE (25 % .. 150 %) skaliert.
    """
    if video_w <= PREVIEW_MAX_WIDTH and video_h <= PREVIEW_MAX_HEIGHT:
        decode_w, decode_h = video_w, video_h
    else:
        scale = min(PREVIEW_MAX_WIDTH / float(video_w), PREVIEW_MAX_HEIGHT / float(video_h))
        decode_w = max(160, round(video_w * scale))
        decode_h = max(120, round(video_h * scale))

    out_w, out_h, _cx, _cy = get_output_geometry(
        decode_w,
        decode_h,
        orientation,
        crop_top_pct=crop_top_pct,
        crop_bottom_pct=crop_bottom_pct,
        crop_left_pct=crop_left_pct,
        crop_right_pct=crop_right_pct,
    )

    pct = PREVIEW_SCALE if scale_pct is None else scale_pct
    factor = max(0.25, min(1.50, float(pct) / 100.0))
    win_w = max(160, int(round((out_w * factor) / 2.0)) * 2)
    win_h = max(120, int(round((out_h * factor) / 2.0)) * 2)
    return win_w, win_h, decode_w, decode_h


def build_video_title(dt: datetime | None = None) -> str:
    """Erzeugt den Metadaten-Titel: 'Videologaufnahme vom <Tag>. <Monat> <Jahr> um <HH:MM> Uhr'."""
    now = dt or datetime.now()
    month_name = GERMAN_MONTHS[now.month - 1]
    return f"Videologaufnahme vom {now.day}. {month_name} {now.year} um {now.strftime('%H:%M')} Uhr"


def log_msg(text: str) -> None:
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as fh:
            fh.write(f"[{timestamp}] {text}\\n")
    except OSError:
        pass


def init_german_locale() -> None:
    for candidate in ("de_DE.UTF-8", "de_DE.utf8", ""):
        try:
            locale.setlocale(locale.LC_TIME, candidate)
            return
        except locale.Error:
            continue


def get_system_info() -> tuple[str, str]:
    os_name = "Linux"
    try:
        with open("/etc/os-release", "r", encoding="utf-8") as fh:
            for line in fh:
                if line.startswith("PRETTY_NAME="):
                    os_name = line.split("=", 1)[1].strip().strip('"')
                    break
    except OSError:
        pass

    try:
        pw = pwd.getpwuid(os.getuid())
        gecos = (pw.pw_gecos or "").split(",")[0].strip()
        real_name = gecos if gecos else pw.pw_name
    except Exception:
        real_name = os.environ.get("USER", "Benutzer")

    return real_name, os_name


def parse_bool(val, default: bool = True) -> bool:
    if isinstance(val, bool):
        return val
    if isinstance(val, (int, float)):
        return val != 0
    if isinstance(val, str):
        low = val.strip().lower()
        if low in ("false", "0", "no", "off", "nein", ""):
            return False
        if low in ("true", "1", "yes", "on", "ja"):
            return True
    return default


def parse_color_rgb(spec: str, fallback: tuple[int, int, int] = (0, 0, 0)) -> tuple[int, int, int]:
    """
    Parst Hex-Farben ('#ff6666', '#f66', '0xff6666') sowie Cinnamon/GTK-Farbstrings
    ('rgb(255,102,102)', 'rgba(0, 0, 0, 0.5)') zuverlässig in (R, G, B) mit Werten 0..255.
    """
    raw = str(spec or "").strip().lower()
    if not raw:
        return fallback
    if raw.startswith("rgb"):
        inner = raw[raw.find("(") + 1 : raw.rfind(")")] if "(" in raw and ")" in raw else ""
        parts = [p.strip() for p in inner.split(",")]
        if len(parts) >= 3:
            rgb_vals: list[int] = []
            for p in parts[:3]:
                try:
                    if p.endswith("%"):
                        v = round(float(p[:-1]) * 2.55)
                    else:
                        fval = float(p)
                        v = round(fval * 255.0) if (0.0 < fval <= 1.0 and "." in p) else round(fval)
                    rgb_vals.append(max(0, min(255, int(v))))
                except ValueError:
                    return fallback
            return (rgb_vals[0], rgb_vals[1], rgb_vals[2])
    cleaned = raw.lstrip("#")
    if cleaned.startswith("0x"):
        cleaned = cleaned[2:]
    if len(cleaned) == 3 and all(c in "0123456789abcdef" for c in cleaned):
        cleaned = "".join(c * 2 for c in cleaned)
    if len(cleaned) >= 6 and all(c in "0123456789abcdef" for c in cleaned[:6]):
        return (int(cleaned[0:2], 16), int(cleaned[2:4], 16), int(cleaned[4:6], 16))
    return fallback


def rgb_to_cairo(rgb: tuple[int, int, int]) -> tuple[float, float, float]:
    return (rgb[0] / 255.0, rgb[1] / 255.0, rgb[2] / 255.0)


def rgb_to_ffmpeg_hex(rgb: tuple[int, int, int]) -> str:
    return f"0x{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}"


def transparency_to_alpha(transparency_pct: int | float) -> float:
    """Wandelt Transparenz in % (0 % = deckend, 100 % = komplett transparent) in Alpha (1.0 .. 0.0) um."""
    t = max(0.0, min(100.0, float(transparency_pct)))
    return (100.0 - t) / 100.0


def load_cinnamon_instance_settings(instance_id: str = "") -> dict:
    """
    Liest die aktuellste Cinnamon-Instanzkonfiguration direkt von der Festplatte
    (~/.config/cinnamon/spices/${APPLET_UUID}/<instance>.json oder ~/.cinnamon/configs/...).
    Dadurch wirken Änderungen an Schriftarten, Checkboxen und HUD-Feldern SOFORT beim nächsten Klick,
    selbst wenn Cinnamons GJS-Binding noch einen alten Zustand im Speicher hält.
    """
    home = os.path.expanduser("~")
    search_dirs = [
        os.path.join(home, ".config", "cinnamon", "spices", APPLET_UUID),
        os.path.join(home, ".cinnamon", "configs", APPLET_UUID),
    ]
    candidates: list[str] = []
    for base in search_dirs:
        if not os.path.isdir(base):
            continue
        if instance_id:
            exact = os.path.join(base, f"{instance_id}.json")
            if os.path.isfile(exact):
                candidates.append(exact)
        for path in glob.glob(os.path.join(base, "*.json")):
            if path not in candidates:
                candidates.append(path)

    if not candidates:
        return {}

    candidates.sort(key=lambda p: os.path.getmtime(p), reverse=True)
    chosen = candidates[0]
    try:
        with open(chosen, "r", encoding="utf-8") as fh:
            raw = json.load(fh)
        if not isinstance(raw, dict):
            return {}
        extracted: dict = {"__source_file__": chosen}
        for key, entry in raw.items():
            if isinstance(entry, dict) and "value" in entry:
                extracted[key] = entry["value"]
        return extracted
    except Exception as exc:
        log_msg(f"Hinweis: Cinnamon-Settings aus {chosen} konnten nicht gelesen werden: {exc}")
        return {}


def parse_font_spec(spec: str, fallback: str = "DejaVu Sans Mono") -> tuple[str, bool, bool]:
    """Zerlegt einen Pango-/Cinnamon-Schriftart-String (z. B. 'Ubuntu Bold 14' oder 'Sans, 12') in (Familie, fett, kursiv)."""
    raw = str(spec or "").replace(",", " ").strip()
    if not raw:
        raw = fallback
    tokens = raw.split()
    while tokens and tokens[-1].replace(".", "", 1).isdigit():
        tokens.pop()
    is_bold = False
    is_italic = False
    while len(tokens) > 1:
        low = tokens[-1].lower()
        if low in STYLE_TOKENS_BOLD:
            is_bold = True
            tokens.pop()
        elif low in STYLE_TOKENS_ITALIC:
            is_italic = True
            tokens.pop()
        elif low in STYLE_TOKENS_NEUTRAL:
            tokens.pop()
        else:
            break
    family = " ".join(tokens).strip() or fallback
    return family, is_bold, is_italic


def resolve_font_file(spec: str) -> str:
    """Löst eine beliebige System-Schriftart (inkl. Bold/Italic) über Fontconfig zu einer .ttf/.otf-Datei auf."""
    family, is_bold, is_italic = parse_font_spec(spec)
    styles: list[str] = []
    if is_bold and is_italic:
        styles.extend(["Bold Italic", "Bold Oblique"])
    elif is_bold:
        styles.extend(["Bold", "Medium", "DemiBold"])
    elif is_italic:
        styles.extend(["Italic", "Oblique"])

    queries: list[str] = []
    for st in styles:
        queries.append(f"{family}:style={st}")
    fc_flags = family + (":bold" if is_bold else "") + (":italic" if is_italic else "")
    if fc_flags not in queries:
        queries.append(fc_flags)
    if family not in queries:
        queries.append(family)
    queries.append("monospace")

    for query in queries:
        try:
            out = subprocess.check_output(
                ["fc-match", "-f", "%{file}", query],
                text=True,
                stderr=subprocess.DEVNULL,
            ).strip()
            if out and os.path.exists(out):
                return out
        except Exception:
            continue
    return "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"


def find_mono_font() -> str:
    return resolve_font_file("monospace")


def read_cpu_temp_str() -> str:
    for path in sorted(glob.glob("/sys/class/thermal/thermal_zone*/temp")):
        try:
            with open(path, "r", encoding="utf-8") as fh:
                milli = int(fh.read().strip())
            if 10000 <= milli <= 125000:
                return f"{milli / 1000.0:.1f} °C"
        except Exception:
            continue
    return "n/v"


def read_load_str() -> str:
    try:
        load1, _, _ = os.getloadavg()
        return f"{load1:.2f}"
    except Exception:
        return "0.00"


def read_uptime_str() -> str:
    try:
        with open("/proc/uptime", "r", encoding="utf-8") as fh:
            secs = int(float(fh.read().split()[0]))
        hours, rem = divmod(secs, 3600)
        mins = rem // 60
        if hours > 0:
            return f"{hours}h {mins:02d}m"
        return f"{mins}m"
    except Exception:
        return "n/v"


def read_disk_free_str(target_dir: str) -> str:
    try:
        usage = shutil.disk_usage(target_dir if os.path.isdir(target_dir) else os.path.expanduser("~"))
        gb = usage.free / (1024.0 ** 3)
        return f"{gb:.1f} GB"
    except Exception:
        return "n/v"


def format_duration_str(elapsed_sec: float) -> str:
    secs = max(0, int(elapsed_sec))
    hours, rem = divmod(secs, 3600)
    mins, s = divmod(rem, 60)
    if hours > 0:
        return f"{hours:02d}:{mins:02d}:{s:02d}"
    return f"{mins:02d}:{s:02d}"


def write_text_atomic(path: str, content: str) -> None:
    tmp_path = f"{path}.tmp"
    with open(tmp_path, "w", encoding="utf-8") as fh:
        fh.write(content)
    os.replace(tmp_path, path)


def build_hud_rows(
    real_name: str,
    os_name: str,
    start_monotonic: float | None = None,
    output_res: str = "",
    target_dir: str = "",
) -> list[tuple[str, str]]:
    now = datetime.now()
    datum = now.strftime("%a, %d. %B %Y")
    uhrzeit = now.strftime("%H:%M:%S %Z").strip()
    elapsed = (time.monotonic() - start_monotonic) if start_monotonic is not None else 0.0
    replacements = {
        "{name}": real_name,
        "{date}": datum,
        "{time}": uhrzeit,
        "{os}": os_name,
        "{duration}": format_duration_str(elapsed),
        "{resolution}": output_res or f"{VIDEO_WIDTH}x{VIDEO_HEIGHT}",
        "{fps}": str(FRAMERATE),
        "{host}": socket.gethostname(),
        "{kernel}": platform.release(),
        "{cpu_temp}": read_cpu_temp_str(),
        "{load}": read_load_str(),
        "{uptime}": read_uptime_str(),
        "{disk_free}": read_disk_free_str(target_dir or os.path.expanduser("~")),
        "{week}": now.strftime("%V"),
    }
    rows: list[tuple[str, str]] = []
    for item in HUD_FIELDS:
        if not isinstance(item, dict):
            continue
        if not parse_bool(item.get("enabled", True), True):
            continue
        label = str(item.get("label", "")).replace("\\n", " ").strip()
        raw_val = str(item.get("value", "")).replace("\\n", " ")
        val = raw_val
        for token, target in replacements.items():
            if token in val:
                val = val.replace(token, target)
        val = val.strip()
        if label or val:
            rows.append((label, val))
    return rows


class VlogRecorderController:
    def __init__(self, target_path: str) -> None:
        self.target_path = os.path.abspath(target_path)
        self.target_dir = os.path.dirname(self.target_path)
        os.makedirs(self.target_dir, exist_ok=True)

        self.output_format = OUTPUT_FORMAT.lower() if OUTPUT_FORMAT else "mkv"
        self.needs_remux = self.output_format != "mkv"
        # Aufnahme erfolgt IMMER absturzsicher als MKV; bei Endformat "mkv" direkt in die Zieldatei!
        self.record_path = (
            f"{self.target_path}.recording.mkv" if self.needs_remux else self.target_path
        )

        self.output_width, self.output_height, self.crop_x, self.crop_y = get_output_geometry(
            VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_ORIENTATION
        )
        (
            self.preview_width,
            self.preview_height,
            self.decode_width,
            self.decode_height,
        ) = get_preview_size(VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_ORIENTATION)

        self.real_name, self.os_name = get_system_info()
        self.video_title = build_video_title()
        self.mono_font = find_mono_font()
        self.label_font_file = resolve_font_file(HUD_LABEL_FONT)
        self.value_font_file = resolve_font_file(HUD_VALUE_FONT)
        self.hud_row_files: list[tuple[str, str]] = []
        self.start_monotonic = time.monotonic()

        self.stop_event = threading.Event()
        self.shutdown_started = False
        self.shutdown_lock = threading.Lock()

        # 1-Slot Drop-Oldest Mailbox für die Live-Vorschau (garantiert 0 Queue-Aufbau!)
        self.preview_lock = threading.Lock()
        self.preview_event = threading.Event()
        self.latest_jpeg: bytes | None = None

        self.ffmpeg_proc: subprocess.Popen | None = None
        self.ffplay_proc: subprocess.Popen | None = None
        # Logdatei einmal leeren und danach im Append-Modus öffnen, damit FFmpeg-stderr nichts überschreibt
        open(LOG_FILE, "w", encoding="utf-8").close()
        self.log_handle = open(LOG_FILE, "a", encoding="utf-8", buffering=1)

        self.current_hud_rows: list[tuple[str, str]] = []
        self.reader_thread: threading.Thread | None = None
        self.decoder_thread: threading.Thread | None = None
        self.last_settings_mtime: float = 0.0

        # Echtzeit-Audio-Telemetrie für die HUD-Visualisierung (Stereo L/R + Peak-Hold + dB + 64-Sample-Waveform)
        self.audio_lock = threading.Lock()
        self.audio_level_l = 0.0
        self.audio_level_r = 0.0
        self.audio_peak_l = 0.0
        self.audio_peak_r = 0.0
        self.audio_db = -60.0
        self.audio_wave_samples: list[float] = [0.0] * 64
        self.audio_pipe_r: int | None = None
        self.audio_thread: threading.Thread | None = None

        # Alte HUD-Zeilendateien vorab aufräumen, damit abgewählte Zeilen garantiert verschwinden
        for stale in (
            glob.glob(os.path.join(TMP_DIR, "vlog_lbl_*.txt"))
            + glob.glob(os.path.join(TMP_DIR, "vlog_val_*.txt"))
            + [FILE_AUDIO_LABEL]
        ):
            try:
                os.remove(stale)
            except OSError:
                pass

        # Overlay-Dateien synchron vor FFmpeg-Start anlegen (keine Race-Condition!)
        self.refresh_overlay_clock(write_labels=True)

    def reload_live_settings_if_changed(self) -> tuple[bool, bool, bool]:
        """
        Prüft, ob die Cinnamon-Einstellungsdatei auf der Festplatte geändert wurde,
        und übernimmt alle HUD-, Farb-, Transparenz-, Positions-, Crop- und Format-Änderungen
        sofort live für das Vorschaufenster. Liefert (changed, geometry_changed, borderless_changed).
        """
        global VIDEO_ORIENTATION, CROP_TOP, CROP_BOTTOM, CROP_LEFT, CROP_RIGHT
        global PREVIEW_SCALE, MIRROR_PREVIEW, MIRROR_RECORDING, VIDEO_CRF, BORDERLESS_WINDOW
        global HUD_POSITION, REC_POSITION
        global HUD_LABEL_FONT, HUD_VALUE_FONT, HUD_FONT_SIZE, HUD_LINE_SPACING
        global HUD_BG_COLOR, HUD_BG_TRANSPARENCY, HUD_LABEL_COLOR, HUD_VALUE_COLOR
        global HUD_AUDIO_VISUALIZER, HUD_AUDIO_VIZ_TARGET, HUD_WAVEFORM_SENSITIVITY, HUD_FIELDS
        global HUD_SHOW_REC, HUD_SHOW_COUNTDOWN

        home = os.path.expanduser("~")
        search_dirs = [
            os.path.join(home, ".config", "cinnamon", "spices", APPLET_UUID),
            os.path.join(home, ".cinnamon", "configs", APPLET_UUID),
        ]
        candidates: list[str] = []
        for base in search_dirs:
            if not os.path.isdir(base):
                continue
            if INSTANCE_ID:
                exact = os.path.join(base, f"{INSTANCE_ID}.json")
                if os.path.isfile(exact):
                    candidates.append(exact)
            for path in glob.glob(os.path.join(base, "*.json")):
                if path not in candidates:
                    candidates.append(path)
        if not candidates:
            return False, False, False

        try:
            candidates.sort(key=lambda p: os.path.getmtime(p), reverse=True)
            mtime = os.path.getmtime(candidates[0])
        except OSError:
            return False, False, False

        if mtime == self.last_settings_mtime:
            return False, False, False
        self.last_settings_mtime = mtime

        disk = load_cinnamon_instance_settings(INSTANCE_ID)
        if not disk:
            return False, False, False

        old_orient = VIDEO_ORIENTATION
        old_scale = PREVIEW_SCALE
        old_crops = (CROP_TOP, CROP_BOTTOM, CROP_LEFT, CROP_RIGHT)
        old_borderless = BORDERLESS_WINDOW

        if isinstance(disk.get("videoOrientation"), str) and disk["videoOrientation"] in ("landscape", "portrait"):
            VIDEO_ORIENTATION = disk["videoOrientation"]
        if disk.get("cropTop") is not None:
            try:
                CROP_TOP = max(0, min(40, int(float(disk["cropTop"]))))
            except Exception:
                pass
        if disk.get("cropBottom") is not None:
            try:
                CROP_BOTTOM = max(0, min(40, int(float(disk["cropBottom"]))))
            except Exception:
                pass
        if disk.get("cropLeft") is not None:
            try:
                CROP_LEFT = max(0, min(40, int(float(disk["cropLeft"]))))
            except Exception:
                pass
        if disk.get("cropRight") is not None:
            try:
                CROP_RIGHT = max(0, min(40, int(float(disk["cropRight"]))))
            except Exception:
                pass
        if disk.get("previewScale") is not None:
            try:
                PREVIEW_SCALE = max(25, min(150, int(float(disk["previewScale"]))))
            except Exception:
                pass
        if "mirrorPreview" in disk:
            MIRROR_PREVIEW = parse_bool(disk["mirrorPreview"], True)
        if "mirrorRecording" in disk:
            MIRROR_RECORDING = parse_bool(disk["mirrorRecording"], True)
        if "borderlessWindow" in disk:
            BORDERLESS_WINDOW = parse_bool(disk["borderlessWindow"], True)
        if disk.get("videoCrf") is not None:
            try:
                VIDEO_CRF = max(10, min(40, int(float(disk["videoCrf"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudPosition"), str) and disk["hudPosition"] in VALID_HUD_POSITIONS:
            HUD_POSITION = disk["hudPosition"]
        if isinstance(disk.get("recPosition"), str) and disk["recPosition"] in VALID_CORNERS:
            REC_POSITION = disk["recPosition"]
        if isinstance(disk.get("hudLabelFont"), str) and disk["hudLabelFont"].strip():
            HUD_LABEL_FONT = disk["hudLabelFont"].strip()
        if isinstance(disk.get("hudValueFont"), str) and disk["hudValueFont"].strip():
            HUD_VALUE_FONT = disk["hudValueFont"].strip()
        if disk.get("hudFontSize") is not None:
            try:
                HUD_FONT_SIZE = max(8, min(36, int(float(disk["hudFontSize"]))))
            except Exception:
                pass
        if disk.get("hudLineSpacing") is not None:
            try:
                HUD_LINE_SPACING = max(0, min(24, int(float(disk["hudLineSpacing"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudBgColor"), str) and disk["hudBgColor"].strip():
            HUD_BG_COLOR = disk["hudBgColor"].strip()
        if disk.get("hudBgTransparency") is not None:
            try:
                HUD_BG_TRANSPARENCY = max(0, min(100, int(float(disk["hudBgTransparency"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudLabelColor"), str) and disk["hudLabelColor"].strip():
            HUD_LABEL_COLOR = disk["hudLabelColor"].strip()
        if isinstance(disk.get("hudValueColor"), str) and disk["hudValueColor"].strip():
            HUD_VALUE_COLOR = disk["hudValueColor"].strip()
        if isinstance(disk.get("hudAudioVisualizer"), str) and disk["hudAudioVisualizer"] in (
            "vu-bars",
            "waveform",
            "hybrid",
            "off",
        ):
            HUD_AUDIO_VISUALIZER = disk["hudAudioVisualizer"]
        if isinstance(disk.get("hudAudioVizTarget"), str) and disk["hudAudioVizTarget"] in (
            "both",
            "preview-only",
        ):
            HUD_AUDIO_VIZ_TARGET = disk["hudAudioVizTarget"]
        if disk.get("hudWaveformSensitivity") is not None:
            try:
                HUD_WAVEFORM_SENSITIVITY = max(50, min(1000, int(float(disk["hudWaveformSensitivity"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudFields"), list):
            HUD_FIELDS = _normalize_hud_fields_list(disk["hudFields"])
        elif isinstance(disk.get("hudFields"), str) and disk["hudFields"].strip():
            try:
                parsed_disk = json.loads(disk["hudFields"])
                if isinstance(parsed_disk, list):
                    HUD_FIELDS = _normalize_hud_fields_list(parsed_disk)
            except Exception:
                pass
        if "hudShowRecIndicator" in disk:
            HUD_SHOW_REC = parse_bool(disk["hudShowRecIndicator"], True)
        if "hudShowCountdown" in disk:
            HUD_SHOW_COUNTDOWN = parse_bool(disk["hudShowCountdown"], True)

        geom_changed = (
            (VIDEO_ORIENTATION != old_orient)
            or (PREVIEW_SCALE != old_scale)
            or ((CROP_TOP, CROP_BOTTOM, CROP_LEFT, CROP_RIGHT) != old_crops)
        )
        borderless_changed = BORDERLESS_WINDOW != old_borderless
        if geom_changed:
            self.output_width, self.output_height, self.crop_x, self.crop_y = get_output_geometry(
                VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_ORIENTATION
            )
            (
                self.preview_width,
                self.preview_height,
                self.decode_width,
                self.decode_height,
            ) = get_preview_size(VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_ORIENTATION, PREVIEW_SCALE)

        self.refresh_overlay_clock(write_labels=True)
        return True, geom_changed, borderless_changed

    def refresh_overlay_clock(self, write_labels: bool = False) -> list[tuple[str, str]]:
        rows = build_hud_rows(
            self.real_name,
            self.os_name,
            start_monotonic=self.start_monotonic,
            output_res=f"{self.output_width}x{self.output_height}",
            target_dir=self.target_dir,
        )
        self.current_hud_rows = rows
        if not rows:
            self.hud_row_files = []
            return rows
        try:
            row_files: list[tuple[str, str]] = []
            for idx, (label, val) in enumerate(rows):
                lbl_path = os.path.join(TMP_DIR, f"vlog_lbl_{idx}.txt")
                val_path = os.path.join(TMP_DIR, f"vlog_val_{idx}.txt")
                row_files.append((lbl_path, val_path))
                if write_labels or not os.path.exists(lbl_path):
                    write_text_atomic(lbl_path, label)
                write_text_atomic(val_path, val)
            self.hud_row_files = row_files
        except OSError as exc:
            log_msg(f"Overlay-Schreibfehler: {exc}")
        return rows

    def _build_hud_ffmpeg_filters(self) -> tuple[list[str], dict | None]:
        """
        Erzeugt drawbox + zeilenweise drawtext-Filter auf Basis der (ggf. auf Portrait gecroppten)
        Ausgabegröße sowie optional die Ziel-Koordinaten für die eingebrannte Audio-Visualisierung
        (showvolume / showwaves). Durch zeilenweise Y-Positionierung bleiben unterschiedliche
        Schriftarten für Titel und Wert exakt auf einer Linie.
        """
        rows = self.current_hud_rows
        hud_count = len(rows)
        burn_audio_viz = HUD_AUDIO_VISUALIZER != "off" and HUD_AUDIO_VIZ_TARGET == "both"
        if hud_count == 0 and not burn_audio_viz:
            return [], None

        hud_scale = self.output_height / 720.0
        hud_font_px = max(8, round(HUD_FONT_SIZE * hud_scale))
        hud_spacing_px = max(0, round(HUD_LINE_SPACING * hud_scale))
        row_step = hud_font_px + hud_spacing_px
        pad_x = max(4, round(6 * hud_scale))
        pad_y = max(4, round(6 * hud_scale))
        margin_x = round(10 * hud_scale)
        margin_y = round(10 * hud_scale)
        char_w = hud_font_px * 0.62

        max_label_chars = max((len(lbl) for lbl, _ in rows), default=6)
        if burn_audio_viz:
            max_label_chars = max(max_label_chars, len("Audio:"))
        max_val_chars = max((len(val) for _, val in rows), default=12)
        raw_label_w = max(round(48 * hud_scale), round((max_label_chars + 1.5) * char_w))
        min_viz_val_w = round(138 * hud_scale) if burn_audio_viz else round(88 * hud_scale)
        raw_val_w = max(min_viz_val_w, round((max_val_chars + 1.5) * char_w))

        viz_row_h = 0
        if burn_audio_viz:
            if HUD_AUDIO_VISUALIZER == "hybrid":
                viz_row_h = max(24, round(28 * hud_scale))
            elif HUD_AUDIO_VISUALIZER == "waveform":
                viz_row_h = max(16, round(20 * hud_scale))
            else:
                viz_row_h = max(14, round(16 * hud_scale))

        max_block_w = max(120, self.output_width - 2 * margin_x)
        label_col_px = min(raw_label_w, max(44, int(max_block_w * 0.42)))
        box_w = min(max_block_w, label_col_px + raw_val_w + pad_x * 2)

        text_h = ((hud_count - 1) * row_step + round(hud_font_px * 1.18)) if hud_count > 0 else 0
        viz_gap = max(3, round(hud_spacing_px + 2)) if (hud_count > 0 and burn_audio_viz) else 0
        box_h = pad_y * 2 + text_h + viz_gap + viz_row_h

        if HUD_POSITION == "top-left":
            box_x = margin_x
            box_y = margin_y
        elif HUD_POSITION == "top-center":
            box_x = max(margin_x, (self.output_width - box_w) // 2)
            box_y = margin_y
        elif HUD_POSITION == "top-right":
            box_x = max(margin_x, self.output_width - margin_x - box_w)
            box_y = margin_y
        elif HUD_POSITION == "right-center":
            box_x = max(margin_x, self.output_width - margin_x - box_w)
            box_y = max(margin_y, (self.output_height - box_h) // 2)
        elif HUD_POSITION == "bottom-right":
            box_x = max(margin_x, self.output_width - margin_x - box_w)
            box_y = max(margin_y, self.output_height - margin_y - box_h)
        elif HUD_POSITION == "bottom-center":
            box_x = max(margin_x, (self.output_width - box_w) // 2)
            box_y = max(margin_y, self.output_height - margin_y - box_h)
        elif HUD_POSITION == "left-center":
            box_x = margin_x
            box_y = max(margin_y, (self.output_height - box_h) // 2)
        else:
            # Standard: bottom-left ("Links unten")
            box_x = margin_x
            box_y = max(margin_y, self.output_height - margin_y - box_h)

        x_label = box_x + pad_x
        x_val = box_x + pad_x + label_col_px

        bg_hex = rgb_to_ffmpeg_hex(parse_color_rgb(HUD_BG_COLOR, (0, 0, 0)))
        bg_alpha = transparency_to_alpha(HUD_BG_TRANSPARENCY)
        lbl_hex = rgb_to_ffmpeg_hex(parse_color_rgb(HUD_LABEL_COLOR, (255, 102, 102)))
        val_hex = rgb_to_ffmpeg_hex(parse_color_rgb(HUD_VALUE_COLOR, (255, 255, 255)))

        filters: list[str] = []
        if bg_alpha > 0.005:
            filters.append(
                f"drawbox=x={box_x}:y={box_y}:w={box_w}:h={box_h}:color={bg_hex}@{bg_alpha:.2f}:t=fill"
            )
        for idx, (lbl_path, val_path) in enumerate(self.hud_row_files):
            row_y = box_y + pad_y + idx * row_step
            label_text, val_text = rows[idx]
            if label_text:
                filters.append(
                    f"drawtext=fontfile='{self.label_font_file}':textfile='{lbl_path}':"
                    f"fontcolor={lbl_hex}:fontsize={hud_font_px}:x={x_label}:y={row_y}"
                )
            if val_text:
                filters.append(
                    f"drawtext=fontfile='{self.value_font_file}':textfile='{val_path}':reload=1:"
                    f"fontcolor={val_hex}:fontsize={hud_font_px}:"
                    f"shadowcolor=black@0.55:shadowx=1:shadowy=1:x={x_val}:y={row_y}"
                )

        audio_viz_spec = None
        if burn_audio_viz:
            try:
                write_text_atomic(FILE_AUDIO_LABEL, "Audio:")
            except OSError:
                pass
            viz_y = box_y + pad_y + text_h + viz_gap
            viz_lbl_y = viz_y + max(0, (viz_row_h - hud_font_px) // 2)
            filters.append(
                f"drawtext=fontfile='{self.label_font_file}':textfile='{FILE_AUDIO_LABEL}':"
                f"fontcolor={lbl_hex}:fontsize={hud_font_px}:x={x_label}:y={viz_lbl_y}"
            )
            viz_w = max(72, box_x + box_w - pad_x - x_val)
            audio_viz_spec = {
                "x": x_val,
                "y": viz_y,
                "w": viz_w,
                "h": viz_row_h,
                "mode": HUD_AUDIO_VISUALIZER,
            }

        return filters, audio_viz_spec

    def start_pipelines(self) -> None:
        env = os.environ.copy()
        env["PULSE_LATENCY_MSEC"] = "20"

        v_filters: list[str] = []
        if self.output_width != VIDEO_WIDTH or self.output_height != VIDEO_HEIGHT:
            # Portrait-Modus: mittiger 9:16-Beschnitt (Crop) OHNE Drehung — HUD wird danach ins Crop-Bild gezeichnet!
            v_filters.append(
                f"crop={self.output_width}:{self.output_height}:{self.crop_x}:{self.crop_y}"
            )
        if MIRROR_RECORDING:
            # Spiegelt das Kamerabild horizontal VOR den HUD-Filtern (damit Aufnahme & Livebild übereinstimmen
            # und der HUD-Text trotzdem richtig herum lesbar bleibt!)
            v_filters.append("hflip")
        hud_filters, audio_viz_spec = self._build_hud_ffmpeg_filters()
        v_filters.extend(hud_filters)

        audio_map_target = "1:a"
        if audio_viz_spec is not None:
            viz_w = int(audio_viz_spec["w"])
            viz_h = int(audio_viz_spec["h"])
            viz_x = int(audio_viz_spec["x"])
            viz_y = int(audio_viz_spec["y"])
            base_v = f"[0:v]{','.join(v_filters)}[v_hud]" if v_filters else "[0:v]null[v_hud]"
            wf_gain = max(0.5, min(10.0, HUD_WAVEFORM_SENSITIVITY / 100.0))
            if audio_viz_spec["mode"] == "waveform":
                viz_filter = (
                    f"[a_viz]volume={wf_gain:.2f},"
                    f"showwaves=s={viz_w}x{viz_h}:mode=cline:rate={FRAMERATE}:"
                    f"colors=0x34d399|0x38bdf8[aviz]"
                )
            elif audio_viz_spec["mode"] == "hybrid":
                vu_h = max(12, viz_h // 2)
                wf_h = max(8, viz_h - vu_h)
                bar_h = max(4, (vu_h - 2) // 2)
                viz_filter = (
                    f"[a_viz]asplit=2[a_vu][a_wf];"
                    f"[a_vu]showvolume=r={FRAMERATE}:w={viz_w}:h={bar_h}:b=2:f=0.15:"
                    f"t=0:v=0:dm=1:o=h,scale={viz_w}:{vu_h}[aviz_vu];"
                    f"[a_wf]volume={wf_gain:.2f},"
                    f"showwaves=s={viz_w}x{wf_h}:mode=cline:rate={FRAMERATE}:"
                    f"colors=0x34d399|0x38bdf8[aviz_wf];"
                    f"[aviz_vu][aviz_wf]vstack=inputs=2[aviz]"
                )
            else:
                bar_h = max(5, (viz_h - 2) // 2)
                viz_filter = (
                    f"[a_viz]showvolume=r={FRAMERATE}:w={viz_w}:h={bar_h}:b=2:f=0.15:"
                    f"t=0:v=0:dm=1:o=h[aviz]"
                )
            filter_complex = (
                f"{base_v};"
                f"[1:a]asplit=2[a_rec][a_viz];"
                f"{viz_filter};"
                f"[v_hud][aviz]overlay=x={viz_x}:y={viz_y}:format=auto[aufnahme]"
            )
            audio_map_target = "[a_rec]"
        else:
            filter_complex = f"[0:v]{','.join(v_filters)}[aufnahme]" if v_filters else ""

        if not USE_GTK_PREVIEW:
            ffplay_filters: list[str] = []
            if self.output_width != VIDEO_WIDTH or self.output_height != VIDEO_HEIGHT:
                ffplay_filters.append(
                    f"crop={self.output_width}:{self.output_height}:{self.crop_x}:{self.crop_y}"
                )
            if MIRROR_PREVIEW:
                ffplay_filters.append("hflip")
            ffplay_filters.append("format=yuv420p")
            ffplay_filters.extend(hud_filters)
            if HUD_SHOW_REC:
                rec_x_expr = "w-tw-24" if REC_POSITION in ("top-right", "bottom-right") else "24"
                rec_y_expr = "h-th-24" if REC_POSITION in ("bottom-left", "bottom-right") else "24"
                ffplay_filters.append(
                    f"drawtext=fontfile='{self.mono_font}':text='● REC':fontcolor=red:fontsize=18:x={rec_x_expr}:y={rec_y_expr}"
                )
            ffplay_cmd = [
                "ffplay", "-hide_banner", "-loglevel", "warning",
                "-probesize", "131072", "-analyzeduration", "0",
                "-fflags", "nobuffer", "-flags", "low_delay", "-infbuf",
                "-f", "mjpeg", "-framerate", str(FRAMERATE * 2),
                "-autoexit", "-an",
                "-window_title", f"{APPLET_NAME} v{APPLET_VERSION} – Vorschau",
                "-x", str(self.preview_width), "-y", str(self.preview_height),
                "-vf", ",".join(ffplay_filters),
                "-",
            ]
            if BORDERLESS_WINDOW:
                ffplay_cmd.insert(ffplay_cmd.index("-an"), "-noborder")
            self.ffplay_proc = subprocess.Popen(
                ffplay_cmd,
                stdin=subprocess.PIPE,
                stdout=subprocess.DEVNULL,
                stderr=self.log_handle,
                env=env,
            )

        # EINZIGER FFmpeg-Prozess für v4l2 + pulse -> 100 % native Linux A/V-Synchronisation!
        video_offset_args = (
            ["-itsoffset", f"{abs(AUDIO_SYNC_OFFSET_MS) / 1000.0:.3f}"]
            if (AUDIO_SYNC_OFFSET_MS < 0 and not PREVIEW_ONLY_MODE)
            else []
        )
        audio_offset_args = (
            ["-itsoffset", f"{AUDIO_SYNC_OFFSET_MS / 1000.0:.3f}"]
            if (AUDIO_SYNC_OFFSET_MS > 0 and not PREVIEW_ONLY_MODE)
            else []
        )

        ff_cmd = [
            "ffmpeg", "-hide_banner", "-loglevel", "warning", "-y",
            "-probesize", "32768", "-analyzeduration", "0",
            "-fflags", "+nobuffer", "-flags", "+low_delay", "-thread_queue_size", "1024",
            *video_offset_args,
            "-f", "v4l2", "-input_format", "mjpeg",
            "-framerate", str(FRAMERATE), "-video_size", VIDEO_SIZE,
            "-i", VIDEO_DEVICE,
            "-thread_queue_size", "1024",
            *audio_offset_args,
            "-f", "pulse", "-channels", "2", "-i", AUDIO_SOURCE,
        ]

        if not PREVIEW_ONLY_MODE:
            if filter_complex:
                ff_cmd.extend(["-filter_complex", filter_complex, "-map", "[aufnahme]"])
            else:
                ff_cmd.extend(["-map", "0:v"])

            ff_cmd.extend([
                "-c:v", "libx264", "-pix_fmt", "yuv420p",
                "-preset", "ultrafast",
            ])
            if X264_ZEROLATENCY:
                ff_cmd.extend(["-tune", "zerolatency"])
            ff_cmd.extend([
                "-crf", str(VIDEO_CRF), "-g", str(FRAMERATE * 2),
                "-map", audio_map_target, "-c:a", "aac", "-b:a", "128k",
                "-metadata", f"title={self.video_title}",
                "-metadata", f"artist={self.real_name}",
                "-metadata", f"author={self.real_name}",
                "-metadata", f"creator={self.real_name}",
                "-f", "matroska",
                self.record_path,
            ])

        # Output 2 (bzw. Output 1 im Einstellungs-Vorschau-Modus): Unveränderte MJPEG-Kamera-Pakete
        ff_cmd.extend([
            "-map", "0:v", "-c:v", "copy", "-f", "mjpeg",
            "-avioflags", "direct", "-flush_packets", "1", "pipe:1",
        ])

        # Output 3: Echtzeit-Audio-PCM-Pipe für die HUD-Visualisierung im Livebild
        # Im --preview-only Modus immer aktiv, damit ein Umschalten des Audio-Visualizers sofort live wirkt!
        audio_w_fd: int | None = None
        if USE_GTK_PREVIEW and (HUD_AUDIO_VISUALIZER != "off" or PREVIEW_ONLY_MODE):
            try:
                r_fd, w_fd = os.pipe()
                self.audio_pipe_r = r_fd
                audio_w_fd = w_fd
                ff_cmd.extend([
                    "-map", "1:a",
                    "-ar", "16000",
                    "-ac", "2",
                    "-f", "s16le",
                    "-avioflags", "direct",
                    "-flush_packets", "1",
                    f"pipe:{w_fd}",
                ])
            except OSError as exc:
                log_msg(f"Hinweis: Audio-Visualizer-Pipe konnte nicht erstellt werden: {exc}")
                self.audio_pipe_r = None
                audio_w_fd = None

        log_msg(
            f"Starte FFmpeg (Titel: '{self.video_title}', Autor: '{self.real_name}', "
            f"Kamera: {VIDEO_SIZE}@{FRAMERATE}fps, Ausgabe: {self.output_width}x{self.output_height} "
            f"[{VIDEO_ORIENTATION}] -> {self.output_format.upper()}, "
            f"Vorschau: {self.preview_width}x{self.preview_height}, "
            f"HUD: {HUD_POSITION}, Titel-Font: '{HUD_LABEL_FONT}', Wert-Font: '{HUD_VALUE_FONT}', "
            f"Größe: {HUD_FONT_SIZE}px, Zeilenabstand: {HUD_LINE_SPACING}px, "
            f"Audio-Viz: {HUD_AUDIO_VISUALIZER} [{HUD_AUDIO_VIZ_TARGET}, Oszilloskop {HUD_WAVEFORM_SENSITIVITY}%], "
            f"Audio-Offset: {AUDIO_SYNC_OFFSET_MS:+d} ms): "
            + " ".join(ff_cmd)
        )
        # bufsize=0 + os.read() verhindert den 16-KB-BufferedReader-Stau (+33..66 ms pro Frame!)
        popen_kwargs: dict = {
            "stdin": subprocess.DEVNULL,
            "stdout": subprocess.PIPE,
            "stderr": self.log_handle,
            "bufsize": 0,
            "env": env,
        }
        if audio_w_fd is not None:
            popen_kwargs["pass_fds"] = (audio_w_fd,)

        try:
            self.ffmpeg_proc = subprocess.Popen(ff_cmd, **popen_kwargs)
        finally:
            if audio_w_fd is not None:
                try:
                    os.close(audio_w_fd)
                except OSError:
                    pass

        self.reader_thread = threading.Thread(
            target=self._preview_reader_loop, name="mjpeg-preview-reader", daemon=True
        )
        self.reader_thread.start()

        if self.audio_pipe_r is not None:
            self.audio_thread = threading.Thread(
                target=self._audio_reader_loop, name="pcm-audio-viz-reader", daemon=True
            )
            self.audio_thread.start()

    def _preview_reader_loop(self) -> None:
        assert self.ffmpeg_proc is not None and self.ffmpeg_proc.stdout is not None
        stdout_fd = self.ffmpeg_proc.stdout.fileno()
        buf = bytearray()
        first_frame_logged = False

        # Liest per ungepuffertem os.read() direkt aus der Kernel-Pipe — kehrt SOFORT beim Frame-Ende (EOI) zurück!
        while True:
            try:
                chunk = os.read(stdout_fd, 65536)
            except OSError:
                break
            if not chunk:
                break
            if self.stop_event.is_set():
                # Während des Herunterfahrens nur noch lautlos leeren, damit FFmpeg ohne Broken Pipe finalisiert
                continue

            buf.extend(chunk)
            while True:
                soi = buf.find(b"\\xff\\xd8")
                if soi == -1:
                    buf.clear()
                    break
                if soi > 0:
                    del buf[:soi]
                eoi = buf.find(b"\\xff\\xd9", 2)
                if eoi == -1:
                    break

                frame = bytes(buf[: eoi + 2])
                del buf[: eoi + 2]

                if not first_frame_logged:
                    first_frame_logged = True
                    self.start_monotonic = time.monotonic()
                    log_msg(f"Erstes Webcam-Frame empfangen ({len(frame)} Bytes)")

                if USE_GTK_PREVIEW:
                    # 1-Slot Drop-Oldest: überschreibt immer älteres ungerendertes Frame -> 0 Queue-Latenz!
                    with self.preview_lock:
                        self.latest_jpeg = frame
                    self.preview_event.set()
                elif self.ffplay_proc and self.ffplay_proc.stdin:
                    try:
                        self.ffplay_proc.stdin.write(frame)
                        self.ffplay_proc.stdin.flush()
                    except BrokenPipeError:
                        pass

    def _audio_reader_loop(self) -> None:
        """
        Liest den niederfrequenten Stereo-PCM-Stream (16 kHz, s16le, 2 Kanäle) direkt aus
        der Kernel-Pipe und berechnet verzögerungsfrei:
        - Logarithmisch skalierte Stereo-Pegel L/R (-50 dB .. 0 dB -> 0.0 .. 1.0)
        - Peak-Hold-Indikatoren mit sanftem Abfall
        - Aktuellen dBFS-Pegel
        - 64 Waveform-Samples für das Echtzeit-Oszilloskop im HUD
        """
        fd = self.audio_pipe_r
        if fd is None:
            return
        leftover = b""
        while not self.stop_event.is_set():
            try:
                chunk = os.read(fd, 2048)
            except OSError:
                break
            if not chunk:
                break
            data = leftover + chunk
            usable = (len(data) // 4) * 4
            if usable < 4:
                leftover = data
                continue
            leftover = data[usable:]
            samples = array.array("h")
            samples.frombytes(data[:usable])
            if sys.byteorder != "little":
                samples.byteswap()

            n_frames = len(samples) // 2
            if n_frames <= 0:
                continue

            sum_sq_l = 0.0
            sum_sq_r = 0.0
            max_l = 0
            max_r = 0
            for i in range(0, len(samples), 2):
                sl = abs(samples[i])
                sr = abs(samples[i + 1])
                if sl > max_l:
                    max_l = sl
                if sr > max_r:
                    max_r = sr
                sum_sq_l += sl * sl
                sum_sq_r += sr * sr

            rms_l = math.sqrt(sum_sq_l / n_frames) / 32768.0
            rms_r = math.sqrt(sum_sq_r / n_frames) / 32768.0
            pk_l = max_l / 32768.0
            pk_r = max_r / 32768.0

            eff_l = max(pk_l * 0.82, rms_l * 1.35, 1e-6)
            eff_r = max(pk_r * 0.82, rms_r * 1.35, 1e-6)
            db_l = max(-60.0, min(0.0, 20.0 * math.log10(eff_l)))
            db_r = max(-60.0, min(0.0, 20.0 * math.log10(eff_r)))
            norm_l = max(0.0, min(1.0, (db_l + 50.0) / 50.0))
            norm_r = max(0.0, min(1.0, (db_r + 50.0) / 50.0))
            overall_db = max(db_l, db_r)

            step = max(1, n_frames // 16)
            new_wave: list[float] = []
            for j in range(0, n_frames, step):
                idx = j * 2
                mono = (samples[idx] + samples[idx + 1]) / (2.0 * 32768.0)
                new_wave.append(max(-1.0, min(1.0, mono)))
                if len(new_wave) >= 16:
                    break

            with self.audio_lock:
                self.audio_level_l = self.audio_level_l * 0.30 + norm_l * 0.70
                self.audio_level_r = self.audio_level_r * 0.30 + norm_r * 0.70
                self.audio_peak_l = max(self.audio_level_l, self.audio_peak_l - 0.025)
                self.audio_peak_r = max(self.audio_level_r, self.audio_peak_r - 0.025)
                self.audio_db = self.audio_db * 0.35 + overall_db * 0.65
                if new_wave:
                    self.audio_wave_samples = (self.audio_wave_samples + new_wave)[-64:]

    def start_decoder_thread(self, pixbuf_loader_cls, on_ready_callback) -> None:
        def decode_loop() -> None:
            while not self.stop_event.is_set():
                if not self.preview_event.wait(timeout=0.1):
                    continue
                self.preview_event.clear()
                with self.preview_lock:
                    jpeg_bytes = self.latest_jpeg
                    self.latest_jpeg = None
                if not jpeg_bytes:
                    continue
                try:
                    loader = pixbuf_loader_cls.new_with_type("jpeg")
                    if VIDEO_WIDTH > self.decode_width or VIDEO_HEIGHT > self.decode_height:
                        loader.set_size(self.decode_width, self.decode_height)
                    loader.write(jpeg_bytes)
                    loader.close()
                    pixbuf = loader.get_pixbuf()
                    if pixbuf is not None and not self.stop_event.is_set():
                        on_ready_callback(pixbuf)
                except Exception:
                    continue

        self.decoder_thread = threading.Thread(
            target=decode_loop, name="jpeg-decoder", daemon=True
        )
        self.decoder_thread.start()

    def stop_and_finalize(self) -> None:
        with self.shutdown_lock:
            if self.shutdown_started:
                return
            self.shutdown_started = True

        log_msg("Stoppe Aufnahme geordnet...")
        self.stop_event.set()
        self.preview_event.set()

        if self.ffplay_proc:
            if self.ffplay_proc.stdin:
                try:
                    self.ffplay_proc.stdin.close()
                except OSError:
                    pass
            try:
                self.ffplay_proc.terminate()
                self.ffplay_proc.wait(timeout=2)
            except Exception:
                pass

        # 1) FFmpeg sauber per SIGINT beenden (reader_thread leert stdout bis EOF -> kein Broken Pipe!)
        if self.ffmpeg_proc and self.ffmpeg_proc.poll() is None:
            try:
                self.ffmpeg_proc.send_signal(signal.SIGINT)
                self.ffmpeg_proc.wait(timeout=10)
            except subprocess.TimeoutExpired:
                log_msg("Warnung: FFmpeg reagierte nicht rechtzeitig auf SIGINT, sende SIGTERM")
                self.ffmpeg_proc.terminate()
                try:
                    self.ffmpeg_proc.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    self.ffmpeg_proc.kill()

        if self.reader_thread:
            self.reader_thread.join(timeout=3)
        if self.audio_pipe_r is not None:
            try:
                os.close(self.audio_pipe_r)
            except OSError:
                pass
            self.audio_pipe_r = None
        if self.audio_thread:
            self.audio_thread.join(timeout=1)

        # 2) Endformat prüfen: MKV bleibt direkt erhalten; andere Endformate (.mp4/.mov) verlustfrei remuxen
        if not PREVIEW_ONLY_MODE:
            if self.needs_remux and os.path.exists(self.record_path) and os.path.getsize(self.record_path) > 0:
                fmt_upper = self.output_format.upper()
                remux_cmd = [
                    "ffmpeg", "-hide_banner", "-loglevel", "warning", "-y",
                    "-i", self.record_path,
                    "-c", "copy", "-map_metadata", "0",
                ]
                if self.output_format in ("mp4", "mov"):
                    remux_cmd.extend(["-movflags", "+faststart+use_metadata_tags"])
                remux_cmd.append(self.target_path)

                log_msg(f"Remuxe {self.record_path} -> {self.target_path} (verlustfrei, {fmt_upper})")
                remux = subprocess.run(
                    remux_cmd,
                    stdout=subprocess.DEVNULL,
                    stderr=self.log_handle,
                )
                if remux.returncode == 0 and os.path.exists(self.target_path) and os.path.getsize(self.target_path) > 0:
                    try:
                        os.remove(self.record_path)
                        log_msg(f"{fmt_upper} erfolgreich erstellt: {self.target_path} ({os.path.getsize(self.target_path)} Bytes)")
                    except OSError:
                        pass
                else:
                    log_msg(f"Remux fehlgeschlagen (Code {remux.returncode}) — abspielbare MKV-Sicherung bleibt unter {self.record_path}")
            elif os.path.exists(self.target_path) and os.path.getsize(self.target_path) > 0:
                log_msg(f"MKV erfolgreich gespeichert: {self.target_path} ({os.path.getsize(self.target_path)} Bytes)")

        # 3) Temporäre Dateien & PID-Datei aufräumen
        active_pid_file = PREVIEW_PID_FILE if PREVIEW_ONLY_MODE else PID_FILE
        cleanup_paths = [
            FILE_LABELS,
            FILE_VALUES,
            f"{FILE_VALUES}.tmp",
            FILE_AUDIO_LABEL,
            f"{FILE_AUDIO_LABEL}.tmp",
            active_pid_file,
        ]
        for lbl_path, val_path in self.hud_row_files:
            cleanup_paths.extend([lbl_path, f"{lbl_path}.tmp", val_path, f"{val_path}.tmp"])
        for path in cleanup_paths:
            try:
                if os.path.exists(path):
                    os.remove(path)
            except OSError:
                pass

        try:
            self.log_handle.close()
        except OSError:
            pass


def run_with_gtk_preview(controller: VlogRecorderController) -> None:
    import cairo
    import gi

    gi.require_version("Gtk", "3.0")
    gi.require_version("Gdk", "3.0")
    gi.require_version("GdkPixbuf", "2.0")
    gi.require_version("Pango", "1.0")
    gi.require_version("PangoCairo", "1.0")
    from gi.repository import Gdk, GdkPixbuf, GLib, Gtk, Pango, PangoCairo

    class PreviewWindow(Gtk.Window):
        def __init__(self) -> None:
            super().__init__(title=f"{APPLET_NAME} v{APPLET_VERSION} – Vorschau")
            # Frei skalierbares Vorschaufenster (Größe per Einstellungen, Maus-Randziehen oder Mausrad änderbar)
            self.set_resizable(True)
            self.set_size_request(200, 120)
            self.set_default_size(controller.preview_width, controller.preview_height)
            self.resize(controller.preview_width, controller.preview_height)
            if not PREVIEW_ONLY_MODE:
                self.set_position(Gtk.WindowPosition.CENTER)
            self.set_decorated(not BORDERLESS_WINDOW)
            self.set_keep_above(ALWAYS_ON_TOP)
            self.set_app_paintable(True)

            self.current_pixbuf = None
            self.redraw_pending = False
            self._centered_once = False
            self._user_moved = False

            self.drawing_area = Gtk.DrawingArea()
            self.drawing_area.connect("draw", self.on_draw)
            self.add(self.drawing_area)

            self.add_events(
                Gdk.EventMask.BUTTON_PRESS_MASK
                | Gdk.EventMask.POINTER_MOTION_MASK
                | Gdk.EventMask.SCROLL_MASK
            )
            self.connect("button-press-event", self.on_button_press)
            self.connect("motion-notify-event", self.on_motion_notify)
            self.connect("scroll-event", self.on_scroll)

            self.connect("delete-event", self.on_window_close)
            self.connect("map-event", self._on_first_map)
            self._center_on_monitor()
            self.show_all()

        def _center_on_monitor(self) -> None:
            try:
                display = Gdk.Display.get_default()
                if display is None:
                    return
                monitor = None
                try:
                    seat = display.get_default_seat()
                    pointer = seat.get_pointer() if seat else None
                    if pointer is not None:
                        _screen, px, py = pointer.get_position()
                        monitor = display.get_monitor_at_point(px, py)
                except Exception:
                    monitor = None
                if monitor is None:
                    monitor = display.get_primary_monitor()
                if monitor is None and display.get_n_monitors() > 0:
                    monitor = display.get_monitor(0)
                if monitor is None:
                    return

                area = monitor.get_workarea()
                win_w, win_h = self.get_size()
                if win_w <= 1 or win_h <= 1:
                    win_w, win_h = controller.preview_width, controller.preview_height

                if PREVIEW_ONLY_MODE:
                    # Im Einstellungs-Vorschau-Modus rechts auf dem Bildschirm platzieren,
                    # damit sich Einstellungsfenster (links) und Livebild (rechts) nicht überlagern!
                    target_x = area.x + max(16, area.width - win_w - 24)
                    target_y = area.y + max(24, (area.height - win_h) // 2)
                else:
                    target_x = area.x + max(0, (area.width - win_w) // 2)
                    target_y = area.y + max(0, (area.height - win_h) // 2)
                self.move(target_x, target_y)
            except Exception:
                pass

        def _on_first_map(self, _widget, _event) -> bool:
            if not self._centered_once:
                self._centered_once = True
                # Nach dem ersten Mapping durch Muffin nochmals positionieren (wichtig bei rahmenlosen Fenstern)
                GLib.idle_add(self._center_on_monitor_once)
            return False

        def _center_on_monitor_once(self) -> bool:
            if not self._user_moved:
                self._center_on_monitor()
            return False

        def _detect_resize_edge(self, x: float, y: float, w: int, h: int):
            margin = 14
            left = x <= margin
            right = x >= (w - margin)
            top = y <= margin
            bottom = y >= (h - margin)
            if top and left:
                return Gdk.WindowEdge.NORTH_WEST, "nw-resize"
            if top and right:
                return Gdk.WindowEdge.NORTH_EAST, "ne-resize"
            if bottom and left:
                return Gdk.WindowEdge.SOUTH_WEST, "sw-resize"
            if bottom and right:
                return Gdk.WindowEdge.SOUTH_EAST, "se-resize"
            if top:
                return Gdk.WindowEdge.NORTH, "n-resize"
            if bottom:
                return Gdk.WindowEdge.SOUTH, "s-resize"
            if left:
                return Gdk.WindowEdge.WEST, "w-resize"
            if right:
                return Gdk.WindowEdge.EAST, "e-resize"
            return None, None

        def on_motion_notify(self, _widget, event) -> bool:
            gdk_win = self.get_window()
            if gdk_win is None:
                return False
            win_w, win_h = self.get_size()
            _edge, cursor_name = self._detect_resize_edge(event.x, event.y, win_w, win_h)
            try:
                display = self.get_display()
                if cursor_name:
                    cursor = Gdk.Cursor.new_from_name(display, cursor_name)
                    gdk_win.set_cursor(cursor)
                else:
                    gdk_win.set_cursor(None)
            except Exception:
                pass
            return False

        def on_button_press(self, _widget, event) -> bool:
            if event.button == 1:
                win_w, win_h = self.get_size()
                edge, _cursor_name = self._detect_resize_edge(event.x, event.y, win_w, win_h)
                if edge is not None:
                    self._user_moved = True
                    self.begin_resize_drag(
                        edge, event.button, int(event.x_root), int(event.y_root), event.time
                    )
                    return True
                if DRAGGABLE_WINDOW:
                    self._user_moved = True
                    self.begin_move_drag(
                        event.button, int(event.x_root), int(event.y_root), event.time
                    )
                    return True
            return False

        def on_scroll(self, _widget, event) -> bool:
            global PREVIEW_SCALE
            delta = 0
            if event.direction == Gdk.ScrollDirection.UP:
                delta = 5
            elif event.direction == Gdk.ScrollDirection.DOWN:
                delta = -5
            elif event.direction == Gdk.ScrollDirection.SMOOTH:
                _ok, _dx, dy = event.get_scroll_deltas()
                if dy < -0.1:
                    delta = 5
                elif dy > 0.1:
                    delta = -5
            if delta != 0:
                self._user_moved = True
                PREVIEW_SCALE = max(25, min(150, PREVIEW_SCALE + delta))
                (
                    controller.preview_width,
                    controller.preview_height,
                    controller.decode_width,
                    controller.decode_height,
                ) = get_preview_size(VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_ORIENTATION, PREVIEW_SCALE)
                self.resize(controller.preview_width, controller.preview_height)
                self.drawing_area.queue_draw()
                return True
            return False

        def on_window_close(self, _widget, _event) -> bool:
            if PREVIEW_ONLY_MODE:
                self.hide()
                Gtk.main_quit()
                return True
            if not BORDERLESS_WINDOW:
                # Wenn der Fensterrahmen eingeschaltet ist und der Benutzer das Fenster über den
                # Schließen-Knopf ("X") schließt, wird auch die Aufnahme sauber beendet und finalisiert.
                log_msg("Vorschaufenster mit Rahmen über Schließen-Knopf geschlossen -> beende Aufnahme...")
                self.hide()
                Gtk.main_quit()
                return True
            # Ist das Fenster rahmenlos (BORDERLESS_WINDOW=True), wird die Aufnahme ausschließlich
            # wie bisher über das Applet-Icon im Cinnamon-Panel beendet (Schließen-Event ignorieren).
            return True

        def schedule_pixbuf(self, pixbuf) -> None:
            self.current_pixbuf = pixbuf
            if not self.redraw_pending:
                self.redraw_pending = True
                GLib.idle_add(self._flush_redraw)

        def _flush_redraw(self) -> bool:
            self.redraw_pending = False
            if not controller.stop_event.is_set():
                self.drawing_area.queue_draw()
            return False

        def on_clock_tick(self) -> bool:
            if controller.stop_event.is_set():
                return False
            controller.refresh_overlay_clock()
            self.drawing_area.queue_draw()
            return True

        def on_live_settings_poll(self) -> bool:
            if controller.stop_event.is_set():
                return False
            if PARENT_PID > 0 and not os.path.exists(f"/proc/{PARENT_PID}"):
                self.hide()
                Gtk.main_quit()
                return False
            changed, geom_changed, borderless_changed = controller.reload_live_settings_if_changed()
            if borderless_changed:
                self.set_decorated(not BORDERLESS_WINDOW)
            if geom_changed:
                self.resize(controller.preview_width, controller.preview_height)
                if not self._user_moved:
                    GLib.idle_add(self._center_on_monitor_once)
            if changed or HUD_AUDIO_VISUALIZER != "off":
                self.drawing_area.queue_draw()
            return True

        def _build_pango_desc(self, font_spec: str, font_px: float):
            family, is_bold, is_italic = parse_font_spec(font_spec)
            desc = Pango.FontDescription()
            desc.set_family(family)
            desc.set_weight(Pango.Weight.BOLD if is_bold else Pango.Weight.NORMAL)
            desc.set_style(Pango.Style.ITALIC if is_italic else Pango.Style.NORMAL)
            desc.set_absolute_size(max(8.0, font_px) * Pango.SCALE)
            return desc

        def on_draw(self, widget, cr) -> bool:
            alloc = widget.get_allocation()
            w, h = float(alloc.width), float(alloc.height)

            cr.set_source_rgb(0.06, 0.07, 0.09)
            cr.rectangle(0, 0, w, h)
            cr.fill()

            pixbuf = self.current_pixbuf
            if pixbuf is not None:
                pw = float(pixbuf.get_width())
                ph = float(pixbuf.get_height())
                if pw > 0 and ph > 0:
                    # Exakter Ausschnitt (Landscape/Portrait + 4-seitiger Crop Oben/Unten/Links/Rechts)
                    src_crop_w = max(16.0, pw * (controller.output_width / float(VIDEO_WIDTH)))
                    src_crop_h = max(16.0, ph * (controller.output_height / float(VIDEO_HEIGHT)))
                    src_crop_x = max(0.0, min(pw - src_crop_w, pw * (controller.crop_x / float(VIDEO_WIDTH))))
                    src_crop_y = max(0.0, min(ph - src_crop_h, ph * (controller.crop_y / float(VIDEO_HEIGHT))))
                    cr.save()
                    if MIRROR_PREVIEW:
                        # Horizontal gespiegelte Live-Vorschau (hflip) exakt auf den Crop-Bereich
                        cr.translate(w, 0)
                        cr.scale(-(w / src_crop_w), h / src_crop_h)
                    else:
                        # Unverändertes (nicht gespiegeltes) Kamerabild auf den Crop-Bereich
                        cr.scale(w / src_crop_w, h / src_crop_h)
                    Gdk.cairo_set_source_pixbuf(cr, pixbuf, -src_crop_x, -src_crop_y)
                    cr.get_source().set_filter(cairo.FILTER_FAST)
                    cr.paint()
                    cr.restore()
            elif PREVIEW_ONLY_MODE:
                # Dezentes Studio-Raster im Einstellungs-Vorschau-Modus, falls noch kein Kameraframe anliegt
                cr.save()
                cr.set_source_rgba(0.22, 0.28, 0.38, 0.25)
                cr.set_line_width(1.0)
                for gx in range(40, int(w), 40):
                    cr.move_to(gx, 0)
                    cr.line_to(gx, h)
                for gy in range(40, int(h), 40):
                    cr.move_to(0, gy)
                    cr.line_to(w, gy)
                cr.stroke()
                cr.restore()

            # 1) Metadaten-HUD + Echtzeit-Audio-Visualisierung über PangoCairo
            hud_rows = controller.current_hud_rows
            show_audio_viz = HUD_AUDIO_VISUALIZER != "off"
            hud_box_rect: tuple[float, float, float, float] | None = None

            if hud_rows or show_audio_viz:
                cr.save()
                hud_scale = h / 720.0
                font_px = max(8.0, HUD_FONT_SIZE * hud_scale)
                spacing_px = max(0.0, HUD_LINE_SPACING * hud_scale)
                row_step = font_px + spacing_px
                pad_x = max(4.0, 6.0 * hud_scale)
                pad_y = max(4.0, 6.0 * hud_scale)
                margin_x = 10.0 * hud_scale
                margin_y = 10.0 * hud_scale

                lbl_desc = self._build_pango_desc(HUD_LABEL_FONT, font_px)
                val_desc = self._build_pango_desc(HUD_VALUE_FONT, font_px)
                small_desc = self._build_pango_desc(HUD_VALUE_FONT, max(7.5, font_px * 0.78))
                measure_layout = PangoCairo.create_layout(cr)

                max_lbl_w = 48.0
                max_val_w = 148.0 * hud_scale if show_audio_viz else 88.0
                max_row_h = font_px * 1.18
                for lbl, val in hud_rows:
                    if lbl:
                        measure_layout.set_font_description(lbl_desc)
                        measure_layout.set_text(lbl, -1)
                        lw, lh = measure_layout.get_pixel_size()
                        max_lbl_w = max(max_lbl_w, float(lw))
                        max_row_h = max(max_row_h, float(lh))
                    if val:
                        measure_layout.set_font_description(val_desc)
                        measure_layout.set_text(val, -1)
                        vw, vh = measure_layout.get_pixel_size()
                        max_val_w = max(max_val_w, float(vw))
                        max_row_h = max(max_row_h, float(vh))

                if show_audio_viz:
                    measure_layout.set_font_description(lbl_desc)
                    measure_layout.set_text("Audio:", -1)
                    alw, alh = measure_layout.get_pixel_size()
                    max_lbl_w = max(max_lbl_w, float(alw))
                    max_row_h = max(max_row_h, float(alh))

                row_step = max(row_step, max_row_h + spacing_px * 0.5)
                max_block_w = max(120.0, w - 2.0 * margin_x)
                label_col_w = min(
                    max(48.0 * hud_scale, max_lbl_w + 10.0 * hud_scale),
                    max(44.0, max_block_w * 0.42),
                )
                box_w = min(max_block_w, label_col_w + max_val_w + pad_x * 2.0 + 4.0)

                viz_row_h = 0.0
                if show_audio_viz:
                    if HUD_AUDIO_VISUALIZER == "hybrid":
                        viz_row_h = max(24.0, 28.0 * hud_scale)
                    elif HUD_AUDIO_VISUALIZER == "waveform":
                        viz_row_h = max(16.0, 20.0 * hud_scale)
                    else:
                        viz_row_h = max(14.0, 16.0 * hud_scale)

                text_h = ((len(hud_rows) - 1) * row_step + max_row_h) if hud_rows else 0.0
                viz_gap = max(3.0, spacing_px + 2.0) if (hud_rows and show_audio_viz) else 0.0
                box_h = pad_y * 2.0 + text_h + viz_gap + viz_row_h

                if HUD_POSITION == "top-left":
                    box_x = margin_x
                    box_y = margin_y
                elif HUD_POSITION == "top-center":
                    box_x = max(margin_x, (w - box_w) * 0.5)
                    box_y = margin_y
                elif HUD_POSITION == "top-right":
                    box_x = max(margin_x, w - margin_x - box_w)
                    box_y = margin_y
                elif HUD_POSITION == "right-center":
                    box_x = max(margin_x, w - margin_x - box_w)
                    box_y = max(margin_y, (h - box_h) * 0.5)
                elif HUD_POSITION == "bottom-right":
                    box_x = max(margin_x, w - margin_x - box_w)
                    box_y = max(margin_y, h - margin_y - box_h)
                elif HUD_POSITION == "bottom-center":
                    box_x = max(margin_x, (w - box_w) * 0.5)
                    box_y = max(margin_y, h - margin_y - box_h)
                elif HUD_POSITION == "left-center":
                    box_x = margin_x
                    box_y = max(margin_y, (h - box_h) * 0.5)
                else:
                    # Standard: bottom-left ("Links unten")
                    box_x = margin_x
                    box_y = max(margin_y, h - margin_y - box_h)

                hud_box_rect = (box_x, box_y, box_w, box_h)
                label_x = box_x + pad_x
                val_x = box_x + pad_x + label_col_w

                bg_r, bg_g, bg_b = rgb_to_cairo(parse_color_rgb(HUD_BG_COLOR, (0, 0, 0)))
                bg_alpha = transparency_to_alpha(HUD_BG_TRANSPARENCY)
                lbl_r, lbl_g, lbl_b = rgb_to_cairo(parse_color_rgb(HUD_LABEL_COLOR, (255, 102, 102)))
                val_r, val_g, val_b = rgb_to_cairo(parse_color_rgb(HUD_VALUE_COLOR, (255, 255, 255)))

                if bg_alpha > 0.005:
                    cr.set_source_rgba(bg_r, bg_g, bg_b, bg_alpha)
                    cr.rectangle(box_x, box_y, box_w, box_h)
                    cr.fill()

                for idx, (label, val) in enumerate(hud_rows):
                    row_top_y = box_y + pad_y + idx * row_step
                    if label:
                        lbl_layout = PangoCairo.create_layout(cr)
                        lbl_layout.set_font_description(lbl_desc)
                        lbl_layout.set_text(label, -1)
                        cr.set_source_rgb(lbl_r, lbl_g, lbl_b)
                        cr.move_to(label_x, row_top_y)
                        PangoCairo.show_layout(cr, lbl_layout)

                    if val:
                        val_layout = PangoCairo.create_layout(cr)
                        val_layout.set_font_description(val_desc)
                        val_layout.set_text(val, -1)
                        cr.set_source_rgba(0.0, 0.0, 0.0, 0.55)
                        cr.move_to(val_x + 1.0, row_top_y + 1.0)
                        PangoCairo.show_layout(cr, val_layout)
                        cr.set_source_rgb(val_r, val_g, val_b)
                        cr.move_to(val_x, row_top_y)
                        PangoCairo.show_layout(cr, val_layout)

                if show_audio_viz:
                    with controller.audio_lock:
                        lvl_l = controller.audio_level_l
                        lvl_r = controller.audio_level_r
                        pk_l = controller.audio_peak_l
                        pk_r = controller.audio_peak_r
                        cur_db = controller.audio_db
                        wave_pts = list(controller.audio_wave_samples)

                    viz_top = box_y + pad_y + text_h + viz_gap
                    albl_layout = PangoCairo.create_layout(cr)
                    albl_layout.set_font_description(lbl_desc)
                    albl_layout.set_text("Audio:", -1)
                    _, alh = albl_layout.get_pixel_size()
                    cr.set_source_rgb(lbl_r, lbl_g, lbl_b)
                    cr.move_to(label_x, viz_top + max(0.0, (viz_row_h - float(alh)) * 0.5))
                    PangoCairo.show_layout(cr, albl_layout)

                    viz_w = max(72.0, box_x + box_w - pad_x - val_x)

                    if HUD_AUDIO_VISUALIZER in ("vu-bars", "hybrid"):
                        vu_h = viz_row_h if HUD_AUDIO_VISUALIZER == "vu-bars" else max(12.0, viz_row_h * 0.50)
                        db_layout = PangoCairo.create_layout(cr)
                        db_layout.set_font_description(small_desc)
                        db_txt = f"{cur_db:+.0f}dB" if cur_db > -58.0 else "-∞dB"
                        db_layout.set_text(db_txt, -1)
                        db_w, db_h = db_layout.get_pixel_size()

                        meter_w = max(48.0, viz_w - float(db_w) - 6.0)
                        bar_h = max(4.0, (vu_h - 2.0) * 0.5)
                        segments = 20
                        seg_gap = 1.5
                        seg_w = max(1.5, (meter_w - (segments - 1) * seg_gap) / float(segments))

                        for ch_idx, (lvl, pk) in enumerate(((lvl_l, pk_l), (lvl_r, pk_r))):
                            cy = viz_top + ch_idx * (bar_h + 2.0)
                            active_segs = int(round(lvl * segments))
                            peak_seg = min(segments - 1, max(0, int(round(pk * segments)) - 1))

                            for s in range(segments):
                                sx = val_x + s * (seg_w + seg_gap)
                                frac = (s + 1) / float(segments)
                                if frac <= 0.72:
                                    r_c, g_c, b_c = (0.20, 0.83, 0.60)  # Grün (-50..-14 dB)
                                elif frac <= 0.90:
                                    r_c, g_c, b_c = (0.98, 0.75, 0.14)  # Gelb (-14..-5 dB)
                                else:
                                    r_c, g_c, b_c = (0.96, 0.25, 0.37)  # Rot (-5..0 dB)

                                if s < active_segs:
                                    cr.set_source_rgba(r_c, g_c, b_c, 0.95)
                                else:
                                    cr.set_source_rgba(r_c, g_c, b_c, 0.20)
                                cr.rectangle(sx, cy, seg_w, bar_h)
                                cr.fill()

                            if pk > 0.03:
                                px = val_x + peak_seg * (seg_w + seg_gap)
                                cr.set_source_rgba(1.0, 1.0, 1.0, 0.92)
                                cr.rectangle(px, cy, max(1.5, seg_w * 0.45), bar_h)
                                cr.fill()

                        cr.set_source_rgb(val_r, val_g, val_b)
                        cr.move_to(val_x + meter_w + 5.0, viz_top + max(0.0, (vu_h - float(db_h)) * 0.5))
                        PangoCairo.show_layout(cr, db_layout)

                    if HUD_AUDIO_VISUALIZER in ("waveform", "hybrid"):
                        if HUD_AUDIO_VISUALIZER == "hybrid":
                            wf_top = viz_top + max(12.0, viz_row_h * 0.52) + 2.0
                            wf_h = max(8.0, viz_row_h - (wf_top - viz_top))
                        else:
                            wf_top = viz_top
                            wf_h = viz_row_h

                        cr.set_source_rgba(0.05, 0.08, 0.14, 0.65)
                        cr.rectangle(val_x, wf_top, viz_w, wf_h)
                        cr.fill()

                        mid_y = wf_top + wf_h * 0.5
                        cr.set_source_rgba(0.35, 0.45, 0.60, 0.35)
                        cr.set_line_width(1.0)
                        cr.move_to(val_x, mid_y)
                        cr.line_to(val_x + viz_w, mid_y)
                        cr.stroke()

                        if len(wave_pts) > 1:
                            cr.set_source_rgba(0.22, 0.82, 0.78, 0.95)
                            cr.set_line_width(1.5)
                            n_pts = len(wave_pts)
                            wf_gain = max(0.5, min(10.0, HUD_WAVEFORM_SENSITIVITY / 100.0))
                            for i, sample in enumerate(wave_pts):
                                scaled_sample = max(-1.0, min(1.0, sample * wf_gain))
                                px = val_x + (i / float(n_pts - 1)) * viz_w
                                py = mid_y - scaled_sample * (wf_h * 0.44)
                                if i == 0:
                                    cr.move_to(px, py)
                                else:
                                    cr.line_to(px, py)
                            cr.stroke()

                cr.restore()

            # 2) ● REC Anzeige an variabler Position (Links oben, Rechts oben, Rechts unten, Links unten)
            if HUD_SHOW_REC:
                cr.save()
                rec_text = "● VORSCHAU" if PREVIEW_ONLY_MODE else "● REC"
                cr.select_font_face("monospace", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
                cr.set_font_size(18)
                ext = cr.text_extents(rec_text)
                pad_edge_x = 16.0 if VIDEO_ORIENTATION == "portrait" else 24.0
                pad_edge_y = 18.0 if VIDEO_ORIENTATION == "portrait" else 24.0

                if REC_POSITION in ("top-right", "bottom-right"):
                    rec_x = max(pad_edge_x, w - pad_edge_x - ext.width)
                else:
                    rec_x = pad_edge_x

                if REC_POSITION in ("bottom-left", "bottom-right"):
                    rec_y = h - pad_edge_y
                    if hud_box_rect is not None and HUD_POSITION == REC_POSITION:
                        rec_y = max(ext.height + 12.0, hud_box_rect[1] - 12.0)
                else:
                    rec_y = pad_edge_y + ext.height
                    if hud_box_rect is not None and HUD_POSITION == REC_POSITION:
                        rec_y = min(h - 12.0, hud_box_rect[1] + hud_box_rect[3] + ext.height + 12.0)

                cr.set_source_rgba(0.0, 0.0, 0.0, 0.45)
                cr.move_to(rec_x + 1.0, rec_y + 1.0)
                cr.show_text(rec_text)
                cr.set_source_rgb(0.95, 0.16, 0.16)
                cr.move_to(rec_x, rec_y)
                cr.show_text(rec_text)
                cr.restore()

            # 3) Echtzeit-Countdown (3, 2, 1 in exakt 3,0 Sekunden)
            if HUD_SHOW_COUNTDOWN and not PREVIEW_ONLY_MODE:
                elapsed = time.monotonic() - controller.start_monotonic
                if 0.0 <= elapsed < 3.0:
                    count_text = str(max(1, int(4.0 - elapsed)))
                    cr.save()
                    cr.select_font_face("DejaVu Sans", cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
                    cr.set_font_size(min(160.0, max(72.0, w * 0.34)))
                    ext = cr.text_extents(count_text)
                    box_x = (w - ext.width) / 2.0 - 36.0
                    box_y = (h - ext.height) / 2.0 - 36.0
                    cr.set_source_rgba(0.0, 0.0, 0.0, 0.6)
                    cr.rectangle(box_x, box_y, ext.width + 72.0, ext.height + 72.0)
                    cr.fill()
                    cr.set_source_rgb(1.0, 1.0, 1.0)
                    cr.move_to(
                        (w - ext.width) / 2.0 - ext.x_bearing,
                        (h - ext.height) / 2.0 - ext.y_bearing,
                    )
                    cr.show_text(count_text)
                    cr.restore()

            return False

    win = PreviewWindow()
    controller.start_decoder_thread(GdkPixbuf.PixbufLoader, win.schedule_pixbuf)
    controller.start_pipelines()

    GLib.timeout_add(1000, win.on_clock_tick)
    GLib.timeout_add(120, win.on_live_settings_poll)

    def handle_unix_stop() -> bool:
        win.hide()
        Gtk.main_quit()
        return False

    GLib.unix_signal_add(GLib.PRIORITY_HIGH, signal.SIGTERM, handle_unix_stop)
    GLib.unix_signal_add(GLib.PRIORITY_HIGH, signal.SIGINT, handle_unix_stop)

    try:
        Gtk.main()
    finally:
        controller.stop_and_finalize()


def run_headless_fallback(controller: VlogRecorderController) -> None:
    def handle_sig(_signum, _frame) -> None:
        controller.stop_event.set()

    signal.signal(signal.SIGTERM, handle_sig)
    signal.signal(signal.SIGINT, handle_sig)

    controller.start_pipelines()
    try:
        while not controller.stop_event.is_set():
            controller.refresh_overlay_clock()
            if controller.ffmpeg_proc and controller.ffmpeg_proc.poll() is not None:
                break
            time.sleep(1.0)
    finally:
        controller.stop_and_finalize()


def parse_cli_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=f"{APPLET_NAME} v{APPLET_VERSION} – Autor: {APPLET_AUTHOR} (Python3 + GTK3 + FFmpeg)"
    )
    parser.add_argument(
        "--version",
        action="version",
        version=f"{APPLET_NAME} {APPLET_VERSION} (Autor: {APPLET_AUTHOR})",
    )
    parser.add_argument(
        "target_path",
        nargs="?",
        default="/tmp/vlog_preview_dummy.mkv",
        help="Zielpfad der fertigen Videoaufnahme (optional bei --preview-only)",
    )
    parser.add_argument(
        "--preview-only",
        action="store_true",
        help="Startet nur das Live-Vorschaufenster ohne Aufnahme (für Echtzeit-Einstellungsvorschau)",
    )
    parser.add_argument(
        "--parent-pid",
        type=int,
        default=0,
        help="Eltern-PID (z. B. Cinnamon-Einstellungsfenster); beendet die Vorschau beim Schließen automatisch",
    )
    parser.add_argument("--instance-id", default="", help="Cinnamon Applet Instance-ID zum direkten Lesen der JSON-Settings")
    parser.add_argument("--video-device", default=VIDEO_DEVICE)
    parser.add_argument("--resolution", default=VIDEO_SIZE)
    parser.add_argument(
        "--video-orientation",
        choices=("landscape", "portrait"),
        default=VIDEO_ORIENTATION,
    )
    parser.add_argument("--crop-top", type=int, default=CROP_TOP)
    parser.add_argument("--crop-bottom", type=int, default=CROP_BOTTOM)
    parser.add_argument("--crop-left", type=int, default=CROP_LEFT)
    parser.add_argument("--crop-right", type=int, default=CROP_RIGHT)
    parser.add_argument("--framerate", type=int, default=FRAMERATE)
    parser.add_argument("--audio-source", default=AUDIO_SOURCE)
    parser.add_argument("--audio-offset-ms", type=int, default=AUDIO_SYNC_OFFSET_MS)
    parser.add_argument("--output-format", choices=("mkv", "mp4", "mov"), default=OUTPUT_FORMAT)
    parser.add_argument(
        "--preview-engine",
        choices=("gtk3-cairo", "ffplay-fallback"),
        default="gtk3-cairo" if USE_GTK_PREVIEW else "ffplay-fallback",
    )
    parser.add_argument("--preview-scale", type=int, default=PREVIEW_SCALE)
    parser.add_argument("--mirror-preview", choices=("0", "1"), default="1" if MIRROR_PREVIEW else "0")
    parser.add_argument("--mirror-recording", choices=("0", "1"), default="1" if MIRROR_RECORDING else "0")
    parser.add_argument("--video-crf", type=int, default=VIDEO_CRF)
    parser.add_argument("--x264-zerolatency", choices=("0", "1"), default="1" if X264_ZEROLATENCY else "0")
    parser.add_argument("--borderless", choices=("0", "1"), default="1" if BORDERLESS_WINDOW else "0")
    parser.add_argument("--always-on-top", choices=("0", "1"), default="1" if ALWAYS_ON_TOP else "0")
    parser.add_argument("--draggable", choices=("0", "1"), default="1" if DRAGGABLE_WINDOW else "0")
    parser.add_argument(
        "--hud-position",
        choices=VALID_HUD_POSITIONS,
        default=HUD_POSITION,
    )
    parser.add_argument(
        "--rec-position",
        choices=VALID_CORNERS,
        default=REC_POSITION,
    )
    parser.add_argument("--hud-label-font", default=HUD_LABEL_FONT)
    parser.add_argument("--hud-value-font", default=HUD_VALUE_FONT)
    parser.add_argument("--hud-font-size", type=int, default=HUD_FONT_SIZE)
    parser.add_argument("--hud-line-spacing", type=int, default=HUD_LINE_SPACING)
    parser.add_argument("--hud-bg-color", default=HUD_BG_COLOR)
    parser.add_argument("--hud-bg-transparency", type=int, default=HUD_BG_TRANSPARENCY)
    parser.add_argument("--hud-label-color", default=HUD_LABEL_COLOR)
    parser.add_argument("--hud-value-color", default=HUD_VALUE_COLOR)
    parser.add_argument(
        "--hud-audio-visualizer",
        choices=("vu-bars", "waveform", "hybrid", "off"),
        default=HUD_AUDIO_VISUALIZER,
    )
    parser.add_argument(
        "--hud-audio-viz-target",
        choices=("both", "preview-only"),
        default=HUD_AUDIO_VIZ_TARGET,
    )
    parser.add_argument(
        "--hud-waveform-sensitivity",
        type=int,
        default=HUD_WAVEFORM_SENSITIVITY,
    )
    parser.add_argument("--hud-fields-json", default="")
    parser.add_argument("--hud-rec", choices=("0", "1"), default="1" if HUD_SHOW_REC else "0")
    parser.add_argument("--hud-countdown", choices=("0", "1"), default="1" if HUD_SHOW_COUNTDOWN else "0")
    return parser.parse_args(argv)


def _normalize_hud_fields_list(parsed: list) -> list[dict]:
    return [
        {
            "enabled": parse_bool(entry.get("enabled", True), True),
            "label": str(entry.get("label", "")),
            "value": str(entry.get("value", "")),
        }
        for entry in parsed
        if isinstance(entry, dict)
    ]


def apply_runtime_settings(args: argparse.Namespace) -> None:
    global VIDEO_DEVICE, VIDEO_WIDTH, VIDEO_HEIGHT, VIDEO_SIZE, VIDEO_ORIENTATION, FRAMERATE
    global CROP_TOP, CROP_BOTTOM, CROP_LEFT, CROP_RIGHT
    global PREVIEW_SCALE, MIRROR_PREVIEW, MIRROR_RECORDING, VIDEO_CRF
    global AUDIO_SOURCE, AUDIO_SYNC_OFFSET_MS, OUTPUT_FORMAT, USE_GTK_PREVIEW
    global X264_ZEROLATENCY, BORDERLESS_WINDOW, ALWAYS_ON_TOP, DRAGGABLE_WINDOW
    global HUD_POSITION, REC_POSITION, HUD_LABEL_FONT, HUD_VALUE_FONT, HUD_FONT_SIZE, HUD_LINE_SPACING
    global HUD_BG_COLOR, HUD_BG_TRANSPARENCY, HUD_LABEL_COLOR, HUD_VALUE_COLOR
    global HUD_AUDIO_VISUALIZER, HUD_AUDIO_VIZ_TARGET, HUD_WAVEFORM_SENSITIVITY, HUD_FIELDS, HUD_SHOW_REC, HUD_SHOW_COUNTDOWN
    global PREVIEW_ONLY_MODE, INSTANCE_ID, PARENT_PID

    PREVIEW_ONLY_MODE = bool(getattr(args, "preview_only", False))
    INSTANCE_ID = str(getattr(args, "instance_id", "") or "").strip()
    PARENT_PID = int(getattr(args, "parent_pid", 0) or 0)

    VIDEO_DEVICE = (args.video_device or "/dev/video0").strip()
    if "x" in args.resolution:
        parts = args.resolution.lower().split("x", 1)
        try:
            w, h = int(parts[0]), int(parts[1])
            if 160 <= w <= 3840 and 120 <= h <= 2160:
                VIDEO_WIDTH, VIDEO_HEIGHT = w, h
                VIDEO_SIZE = f"{VIDEO_WIDTH}x{VIDEO_HEIGHT}"
        except ValueError:
            pass
    VIDEO_ORIENTATION = args.video_orientation if args.video_orientation in ("landscape", "portrait") else "landscape"
    CROP_TOP = max(0, min(40, int(getattr(args, "crop_top", CROP_TOP))))
    CROP_BOTTOM = max(0, min(40, int(getattr(args, "crop_bottom", CROP_BOTTOM))))
    CROP_LEFT = max(0, min(40, int(getattr(args, "crop_left", CROP_LEFT))))
    CROP_RIGHT = max(0, min(40, int(getattr(args, "crop_right", CROP_RIGHT))))
    if 10 <= args.framerate <= 120:
        FRAMERATE = args.framerate
    PREVIEW_SCALE = max(25, min(150, int(getattr(args, "preview_scale", PREVIEW_SCALE))))
    MIRROR_PREVIEW = getattr(args, "mirror_preview", "1") == "1"
    MIRROR_RECORDING = getattr(args, "mirror_recording", "1") == "1"
    VIDEO_CRF = max(10, min(40, int(getattr(args, "video_crf", VIDEO_CRF))))
    AUDIO_SOURCE = (args.audio_source or "default").strip()
    AUDIO_SYNC_OFFSET_MS = max(-2000, min(2000, int(args.audio_offset_ms)))
    OUTPUT_FORMAT = args.output_format
    USE_GTK_PREVIEW = args.preview_engine == "gtk3-cairo"
    X264_ZEROLATENCY = args.x264_zerolatency == "1"
    BORDERLESS_WINDOW = args.borderless == "1"
    ALWAYS_ON_TOP = args.always_on_top == "1"
    DRAGGABLE_WINDOW = args.draggable == "1"
    HUD_POSITION = args.hud_position if args.hud_position in VALID_HUD_POSITIONS else "bottom-left"
    REC_POSITION = args.rec_position if args.rec_position in VALID_CORNERS else "top-left"
    HUD_LABEL_FONT = (args.hud_label_font or "DejaVu Sans Mono").strip()
    HUD_VALUE_FONT = (args.hud_value_font or "DejaVu Sans Mono").strip()
    HUD_FONT_SIZE = max(8, min(36, int(args.hud_font_size)))
    HUD_LINE_SPACING = max(0, min(24, int(args.hud_line_spacing)))
    HUD_BG_COLOR = (args.hud_bg_color or "#000000").strip()
    HUD_BG_TRANSPARENCY = max(0, min(100, int(args.hud_bg_transparency)))
    HUD_LABEL_COLOR = (args.hud_label_color or "#ff6666").strip()
    HUD_VALUE_COLOR = (args.hud_value_color or "#ffffff").strip()
    HUD_AUDIO_VISUALIZER = (
        args.hud_audio_visualizer
        if args.hud_audio_visualizer in ("vu-bars", "waveform", "hybrid", "off")
        else "vu-bars"
    )
    HUD_AUDIO_VIZ_TARGET = (
        args.hud_audio_viz_target
        if args.hud_audio_viz_target in ("both", "preview-only")
        else "both"
    )
    HUD_WAVEFORM_SENSITIVITY = max(
        50, min(1000, int(getattr(args, "hud_waveform_sensitivity", HUD_WAVEFORM_SENSITIVITY)))
    )
    if args.hud_fields_json:
        try:
            parsed = json.loads(args.hud_fields_json)
            if isinstance(parsed, list):
                HUD_FIELDS = _normalize_hud_fields_list(parsed)
        except Exception:
            pass
    HUD_SHOW_REC = args.hud_rec == "1"
    HUD_SHOW_COUNTDOWN = args.hud_countdown == "1"

    # Lese die JSON-Einstellungsdatei direkt von der Festplatte, damit Änderungen im Einstellungsfenster
    # garantiert ohne GJS-Cache-Verzögerung übernommen werden!
    disk = load_cinnamon_instance_settings(INSTANCE_ID)
    if disk:
        if disk.get("cropTop") is not None:
            try:
                CROP_TOP = max(0, min(40, int(float(disk["cropTop"]))))
            except Exception:
                pass
        if disk.get("cropBottom") is not None:
            try:
                CROP_BOTTOM = max(0, min(40, int(float(disk["cropBottom"]))))
            except Exception:
                pass
        if disk.get("cropLeft") is not None:
            try:
                CROP_LEFT = max(0, min(40, int(float(disk["cropLeft"]))))
            except Exception:
                pass
        if disk.get("cropRight") is not None:
            try:
                CROP_RIGHT = max(0, min(40, int(float(disk["cropRight"]))))
            except Exception:
                pass
        if disk.get("previewScale") is not None:
            try:
                PREVIEW_SCALE = max(25, min(150, int(float(disk["previewScale"]))))
            except Exception:
                pass
        if "mirrorPreview" in disk:
            MIRROR_PREVIEW = parse_bool(disk["mirrorPreview"], True)
        if "mirrorRecording" in disk:
            MIRROR_RECORDING = parse_bool(disk["mirrorRecording"], True)
        if "borderlessWindow" in disk:
            BORDERLESS_WINDOW = parse_bool(disk["borderlessWindow"], True)
        if disk.get("videoCrf") is not None:
            try:
                VIDEO_CRF = max(10, min(40, int(float(disk["videoCrf"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudPosition"), str) and disk["hudPosition"] in VALID_HUD_POSITIONS:
            HUD_POSITION = disk["hudPosition"]
        if isinstance(disk.get("recPosition"), str) and disk["recPosition"] in VALID_CORNERS:
            REC_POSITION = disk["recPosition"]
        if isinstance(disk.get("hudLabelFont"), str) and disk["hudLabelFont"].strip():
            HUD_LABEL_FONT = disk["hudLabelFont"].strip()
        if isinstance(disk.get("hudValueFont"), str) and disk["hudValueFont"].strip():
            HUD_VALUE_FONT = disk["hudValueFont"].strip()
        if disk.get("hudFontSize") is not None:
            try:
                HUD_FONT_SIZE = max(8, min(36, int(float(disk["hudFontSize"]))))
            except Exception:
                pass
        if disk.get("hudLineSpacing") is not None:
            try:
                HUD_LINE_SPACING = max(0, min(24, int(float(disk["hudLineSpacing"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudBgColor"), str) and disk["hudBgColor"].strip():
            HUD_BG_COLOR = disk["hudBgColor"].strip()
        if disk.get("hudBgTransparency") is not None:
            try:
                HUD_BG_TRANSPARENCY = max(0, min(100, int(float(disk["hudBgTransparency"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudLabelColor"), str) and disk["hudLabelColor"].strip():
            HUD_LABEL_COLOR = disk["hudLabelColor"].strip()
        if isinstance(disk.get("hudValueColor"), str) and disk["hudValueColor"].strip():
            HUD_VALUE_COLOR = disk["hudValueColor"].strip()
        if isinstance(disk.get("hudAudioVisualizer"), str) and disk["hudAudioVisualizer"] in (
            "vu-bars",
            "waveform",
            "hybrid",
            "off",
        ):
            HUD_AUDIO_VISUALIZER = disk["hudAudioVisualizer"]
        if isinstance(disk.get("hudAudioVizTarget"), str) and disk["hudAudioVizTarget"] in (
            "both",
            "preview-only",
        ):
            HUD_AUDIO_VIZ_TARGET = disk["hudAudioVizTarget"]
        if disk.get("hudWaveformSensitivity") is not None:
            try:
                HUD_WAVEFORM_SENSITIVITY = max(50, min(1000, int(float(disk["hudWaveformSensitivity"]))))
            except Exception:
                pass
        if isinstance(disk.get("hudFields"), list):
            HUD_FIELDS = _normalize_hud_fields_list(disk["hudFields"])
        elif isinstance(disk.get("hudFields"), str) and disk["hudFields"].strip():
            try:
                parsed_disk = json.loads(disk["hudFields"])
                if isinstance(parsed_disk, list):
                    HUD_FIELDS = _normalize_hud_fields_list(parsed_disk)
            except Exception:
                pass
        if "hudShowRecIndicator" in disk:
            HUD_SHOW_REC = parse_bool(disk["hudShowRecIndicator"], True)
        if "hudShowCountdown" in disk:
            HUD_SHOW_COUNTDOWN = parse_bool(disk["hudShowCountdown"], True)
        if isinstance(disk.get("videoOrientation"), str) and disk["videoOrientation"] in (
            "landscape",
            "portrait",
        ):
            VIDEO_ORIENTATION = disk["videoOrientation"]


def _stop_preview_only_if_running() -> None:
    if not os.path.isfile(PREVIEW_PID_FILE):
        return
    try:
        with open(PREVIEW_PID_FILE, "r", encoding="utf-8") as fh:
            old_pid = int(fh.read().strip())
        if old_pid > 0 and old_pid != os.getpid():
            os.kill(old_pid, signal.SIGTERM)
            for _ in range(12):
                if not os.path.exists(f"/proc/{old_pid}"):
                    break
                time.sleep(0.05)
    except Exception:
        pass
    try:
        os.remove(PREVIEW_PID_FILE)
    except OSError:
        pass


def main() -> int:
    args = parse_cli_args(sys.argv[1:])
    apply_runtime_settings(args)

    if not PREVIEW_ONLY_MODE and (not args.target_path or not str(args.target_path).strip()):
        print("Verwendung: vlog_recorder.py <zielpfad.mkv> [Optionen]", file=sys.stderr)
        return 1

    # Falls eine Einstellungs-Vorschau (--preview-only) offen ist, diese beenden, damit /dev/video0 frei ist
    _stop_preview_only_if_running()

    os.environ.setdefault("DISPLAY", ":0")
    init_german_locale()

    active_pid_file = PREVIEW_PID_FILE if PREVIEW_ONLY_MODE else PID_FILE
    with open(active_pid_file, "w", encoding="utf-8") as fh:
        fh.write(str(os.getpid()))

    controller = VlogRecorderController(args.target_path)

    if USE_GTK_PREVIEW or PREVIEW_ONLY_MODE:
        try:
            run_with_gtk_preview(controller)
        except ImportError as exc:
            log_msg(f"GTK3/Cairo nicht gefunden ({exc}), weiche auf Fallback aus.")
            if not PREVIEW_ONLY_MODE:
                run_headless_fallback(controller)
    else:
        run_headless_fallback(controller)

    return 0


if __name__ == "__main__":
    sys.exit(main())
`;
}

export function generateHudSettingsWidgetPy(): string {
  return `#!/usr/bin/env python3
"""
Natives Cinnamon-Einstellungs-Widget für den Reiter "HUD" (${APPLET_NAME} v${APPLET_VERSION} / ${APPLET_UUID} — Autor: ${APPLET_AUTHOR}).
Funktionen:
- Optimiert das Cinnamon-Einstellungsfenster beim Öffnen automatisch:
  * Kompakte Zeilenabstände zwischen allen Einstellungspositionen
  * Vertikale Scrollbarkeit (Gtk.ScrolledWindow) für alle Reiter, damit nichts abgeschnitten wird
  * Nebeneinander-Positionierung: Einstellungsfenster links, skalierbares Livebild rechts (keine Überlagerung!)
- Öffnet automatisch das Echtzeit-Livebild-Vorschaufenster (--preview-only), sobald die
  Cinnamon-Einstellungen geöffnet werden (sofern keine Aufnahme läuft)
- Checkbox pro Zeile (einzeln aktivier-/deaktivierbar, sofortige synchrone Speicherung)
- Plus-Schaltfläche (+) zum Hinzufügen eigener HUD-Felder & Vorlagen-Schnellwahl
- Drag & Drop (Gtk.TreeView.set_reorderable(True)) zum Ändern der Reihenfolge
- Direktes Bearbeiten von Bezeichnung & Inhalt per Doppelklick
"""

import os
import subprocess
import gi

gi.require_version("Gdk", "3.0")
gi.require_version("Gtk", "3.0")
gi.require_version("Pango", "1.0")
from gi.repository import Gdk, GLib, Gtk, Pango

try:
    from JsonSettingsWidgets import SettingsPage, SettingsSection, SettingsWidget
except ImportError:
    try:
        from xapp.SettingsWidgets import SettingsPage, SettingsSection, SettingsWidget
    except ImportError:
        from SettingsWidgets import SettingsPage, SettingsSection, SettingsWidget

PID_FILE = "/tmp/vlog_recorder.pid"
PREVIEW_PID_FILE = "/tmp/vlog_preview_only.pid"

DEFAULT_HUD_FIELDS = [
    {"enabled": True, "label": "Name:", "value": "{name}"},
    {"enabled": True, "label": "Datum:", "value": "{date}"},
    {"enabled": True, "label": "Uhrzeit:", "value": "{time}"},
    {"enabled": True, "label": "OS:", "value": "{os}"},
]

HUD_SUGGESTION_PRESETS = [
    ("Laufzeit:", "{duration}", "Aufnahmedauer (MM:SS)"),
    ("Format:", "{resolution} @ {fps} fps", "Auflösung & Bildrate"),
    ("Speicher:", "{disk_free} frei", "Freier Speicherplatz im Zielordner"),
    ("Host:", "{host}", "Rechnername (Hostname)"),
    ("Kernel:", "{kernel}", "Linux-Kernel-Version"),
    ("CPU-Temp:", "{cpu_temp}", "Prozessor-Temperatur in °C"),
    ("Systemlast:", "{load}", "1-Minuten-Load-Average"),
    ("Uptime:", "{uptime}", "System-Laufzeit seit Boot"),
    ("Woche:", "KW {week}", "Aktuelle ISO-Kalenderwoche"),
    ("Thema:", "Vlog-Notiz", "Freier Episoden-/Projekttitel"),
]


def _parse_bool(val, default=True):
    if isinstance(val, bool):
        return val
    if isinstance(val, (int, float)):
        return val != 0
    if isinstance(val, str):
        low = val.strip().lower()
        if low in ("false", "0", "no", "off", "nein", ""):
            return False
        if low in ("true", "1", "yes", "on", "ja"):
            return True
    return default


def _is_pid_running(pid_file):
    try:
        if os.path.isfile(pid_file):
            with open(pid_file, "r", encoding="utf-8") as fh:
                pid = int(fh.read().strip())
            if pid > 0 and os.path.exists(f"/proc/{pid}"):
                return True
    except Exception:
        pass
    return False


class HudFieldsWidget(SettingsWidget):
    def __init__(self, *args):
        super().__init__()
        if len(args) >= 3:
            info, key, settings = args[0], args[1], args[2]
        elif len(args) == 2:
            info, key, settings = {}, args[0], args[1]
        elif len(args) == 1:
            info, key, settings = {}, "hudFields", args[0]
        else:
            info, key, settings = {}, "hudFields", None
        self.info = info if isinstance(info, dict) else {}
        self.key = str(key or "hudFields")
        self.settings = settings
        self._updating_model = False
        self._save_scheduled = False

        self.set_orientation(Gtk.Orientation.VERTICAL)
        self.set_spacing(4)
        self.set_margin_top(2)
        self.set_margin_bottom(2)

        # Kompakte Kopfzeile: Live-Vorschau-Hinweis + Platzhalter-Kurzübersicht + Button
        preview_bar = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=6)
        preview_lbl = Gtk.Label()
        preview_lbl.set_markup(
            "<small><b>Drag &amp; Drop</b> zum Sortieren, <b>Doppelklick</b> zum Bearbeiten. "
            "Platzhalter: <tt>{name}</tt> <tt>{date}</tt> <tt>{time}</tt> <tt>{os}</tt> "
            "<tt>{duration}</tt> <tt>{resolution}</tt> <tt>{fps}</tt> <tt>{cpu_temp}</tt> <tt>{disk_free}</tt></small>"
        )
        preview_lbl.set_xalign(0.0)
        preview_lbl.set_line_wrap(True)
        preview_bar.pack_start(preview_lbl, True, True, 0)

        btn_preview = Gtk.Button(label="Live-Vorschau öffnen")
        btn_preview.set_tooltip_text("Öffnet das skalierbare Livebild-Vorschaufenster erneut, falls es geschlossen wurde")
        btn_preview.connect("clicked", lambda _b: self._ensure_live_preview_running(force=True))
        preview_bar.pack_end(btn_preview, False, False, 0)
        self.pack_start(preview_bar, False, False, 0)

        # ListStore: [enabled (bool), label (str), value (str)]
        self.store = Gtk.ListStore(bool, str, str)
        self.treeview = Gtk.TreeView(model=self.store)
        self.treeview.set_headers_visible(True)
        self.treeview.set_reorderable(True)
        self.treeview.set_enable_search(False)

        # Spalte 1: Checkbox (Aktiv)
        toggle_renderer = Gtk.CellRendererToggle()
        toggle_renderer.set_activatable(True)
        toggle_renderer.connect("toggled", self._on_toggled)
        col_enabled = Gtk.TreeViewColumn("Aktiv", toggle_renderer, active=0)
        col_enabled.set_fixed_width(52)
        self.treeview.append_column(col_enabled)

        # Spalte 2: Bezeichnung (editierbar)
        label_renderer = Gtk.CellRendererText()
        label_renderer.set_property("editable", True)
        label_renderer.connect("edited", self._on_label_edited)
        col_label = Gtk.TreeViewColumn("Bezeichnung", label_renderer, text=1)
        col_label.set_min_width(120)
        col_label.set_resizable(True)
        self.treeview.append_column(col_label)

        # Spalte 3: Inhalt / Platzhalter (editierbar)
        value_renderer = Gtk.CellRendererText()
        value_renderer.set_property("editable", True)
        value_renderer.connect("edited", self._on_value_edited)
        col_value = Gtk.TreeViewColumn("Inhalt / Platzhalter", value_renderer, text=2)
        col_value.set_expand(True)
        col_value.set_resizable(True)
        self.treeview.append_column(col_value)

        scrolled = Gtk.ScrolledWindow()
        scrolled.set_shadow_type(Gtk.ShadowType.IN)
        scrolled.set_policy(Gtk.PolicyType.AUTOMATIC, Gtk.PolicyType.AUTOMATIC)
        scrolled.set_min_content_height(220)
        scrolled.add(self.treeview)
        self.pack_start(scrolled, True, True, 0)

        # Aktionsleiste: + Feld hinzufügen, - Entfernen, Hoch/Runter, Standard
        toolbar = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=4)

        btn_add = Gtk.Button()
        add_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=4)
        add_box.pack_start(
            Gtk.Image.new_from_icon_name("list-add-symbolic", Gtk.IconSize.BUTTON), False, False, 0
        )
        add_box.pack_start(Gtk.Label(label="Feld hinzufügen"), False, False, 0)
        btn_add.add(add_box)
        btn_add.set_tooltip_text("Neues eigenes HUD-Feld oder Vorlage hinzufügen")
        btn_add.connect("clicked", self._on_add_clicked)
        toolbar.pack_start(btn_add, False, False, 0)

        btn_remove = Gtk.Button.new_from_icon_name("list-remove-symbolic", Gtk.IconSize.BUTTON)
        btn_remove.set_tooltip_text("Ausgewähltes Feld entfernen")
        btn_remove.connect("clicked", self._on_remove_clicked)
        toolbar.pack_start(btn_remove, False, False, 0)

        btn_up = Gtk.Button.new_from_icon_name("go-up-symbolic", Gtk.IconSize.BUTTON)
        btn_up.set_tooltip_text("Zeile nach oben verschieben (alternativ zu Drag & Drop)")
        btn_up.connect("clicked", lambda _b: self._move_selected(-1))
        toolbar.pack_start(btn_up, False, False, 0)

        btn_down = Gtk.Button.new_from_icon_name("go-down-symbolic", Gtk.IconSize.BUTTON)
        btn_down.set_tooltip_text("Zeile nach unten verschieben (alternativ zu Drag & Drop)")
        btn_down.connect("clicked", lambda _b: self._move_selected(1))
        toolbar.pack_start(btn_down, False, False, 0)

        btn_reset = Gtk.Button(label="Standard")
        btn_reset.set_tooltip_text("Standard-HUD-Zeilen wiederherstellen")
        btn_reset.connect("clicked", self._on_reset_clicked)
        toolbar.pack_end(btn_reset, False, False, 0)

        self.pack_start(toolbar, False, False, 0)

        # Drag & Drop feuert row-inserted + row-deleted -> per idle_add gesammelt speichern
        self.store.connect("row-inserted", self._schedule_save)
        self.store.connect("row-deleted", self._schedule_save)
        self.store.connect("row-changed", self._schedule_save)

        self._load_from_settings()
        if hasattr(self.settings, "listen"):
            self.settings.listen(self.key, self._on_external_setting_changed)

        self.show_all()
        # 1) Einstellungsfenster kompakt & vertikal scrollbar machen + links positionieren
        GLib.idle_add(self._optimize_cinnamon_settings_window)
        # 2) Automatisch das Livebild-Vorschaufenster (rechts auf dem Bildschirm) starten
        GLib.idle_add(self._ensure_live_preview_running)

    def _optimize_cinnamon_settings_window(self):
        """
        Behebt die Cinnamon-xlet-settings-Schwächen direkt im GTK3-Widgetbaum:
        1. Reduziert zu große Abstände zwischen einzelnen Einstellungszeilen und Sektionen
        2. Bettet jeden Einstellungs-Reiter in ein Gtk.ScrolledWindow ein, damit auch bei
           vielen Optionen immer vertikal gescrollt werden kann
        3. Positioniert das Einstellungsfenster auf der linken Bildschirmhälfte, damit es sich
           nicht mit dem Live-Vorschaufenster (rechts) überlagert.
        """
        try:
            toplevel = self.get_toplevel()
            if not isinstance(toplevel, Gtk.Window):
                return False
            if getattr(toplevel, "_vlog_layout_optimized", False):
                return False
            toplevel._vlog_layout_optimized = True

            # Kompaktes CSS für das Einstellungsfenster
            try:
                css_provider = Gtk.CssProvider()
                css_provider.load_from_data(
                    b"""
                    .settings-box { margin: 2px 6px; padding: 2px; }
                    frame { margin-top: 2px; margin-bottom: 2px; padding: 0px; }
                    list row, listbox row { padding: 2px 6px; min-height: 24px; }
                    """
                )
                screen = Gdk.Screen.get_default()
                if screen is not None:
                    Gtk.StyleContext.add_provider_for_screen(
                        screen, css_provider, Gtk.STYLE_PROVIDER_PRIORITY_APPLICATION
                    )
            except Exception:
                pass

            def _find_stacks(widget, found):
                if isinstance(widget, (Gtk.Stack, Gtk.Notebook)):
                    found.append(widget)
                elif isinstance(widget, Gtk.Container):
                    for child in widget.get_children():
                        _find_stacks(child, found)

            def _tighten_spacing(widget):
                if widget is self or widget is self.treeview:
                    return
                try:
                    if widget.get_margin_top() > 4:
                        widget.set_margin_top(2)
                    if widget.get_margin_bottom() > 4:
                        widget.set_margin_bottom(2)
                except Exception:
                    pass
                if isinstance(widget, Gtk.Box):
                    try:
                        if widget.get_spacing() > 5:
                            widget.set_spacing(4)
                    except Exception:
                        pass
                if isinstance(widget, Gtk.Container):
                    for child in widget.get_children():
                        _tighten_spacing(child)

            _tighten_spacing(toplevel)

            stacks = []
            _find_stacks(toplevel, stacks)
            for stack in stacks:
                for page in list(stack.get_children()):
                    if isinstance(page, Gtk.ScrolledWindow):
                        page.set_policy(Gtk.PolicyType.NEVER, Gtk.PolicyType.AUTOMATIC)
                        if hasattr(page, "set_propagate_natural_height"):
                            page.set_propagate_natural_height(False)
                        page.set_min_content_height(320)
                    elif isinstance(page, Gtk.Box):
                        children = list(page.get_children())
                        if len(children) == 1 and isinstance(children[0], Gtk.ScrolledWindow):
                            sc = children[0]
                            sc.set_policy(Gtk.PolicyType.NEVER, Gtk.PolicyType.AUTOMATIC)
                            if hasattr(sc, "set_propagate_natural_height"):
                                sc.set_propagate_natural_height(False)
                            sc.set_min_content_height(320)
                            continue
                        scroller = Gtk.ScrolledWindow()
                        scroller.set_policy(Gtk.PolicyType.NEVER, Gtk.PolicyType.AUTOMATIC)
                        if hasattr(scroller, "set_propagate_natural_height"):
                            scroller.set_propagate_natural_height(False)
                        scroller.set_min_content_height(320)

                        inner_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=4)
                        inner_box.set_margin_start(6)
                        inner_box.set_margin_end(6)
                        inner_box.set_margin_top(4)
                        inner_box.set_margin_bottom(8)
                        for child in children:
                            page.remove(child)
                            inner_box.pack_start(child, False, False, 0)
                        scroller.add(inner_box)
                        page.pack_start(scroller, True, True, 0)
                        scroller.show_all()

            # Fenstergröße begrenzen, skalierbar machen und auf der linken Bildschirmseite platzieren
            toplevel.set_resizable(True)
            display = Gdk.Display.get_default()
            if display is not None:
                monitor = display.get_primary_monitor()
                if monitor is None and display.get_n_monitors() > 0:
                    monitor = display.get_monitor(0)
                if monitor is not None:
                    area = monitor.get_workarea()
                    win_w = min(720, max(540, int(area.width * 0.48)))
                    win_h = min(620, max(440, area.height - 90))
                    toplevel.resize(win_w, win_h)
                    target_x = area.x + 24
                    target_y = area.y + max(24, (area.height - win_h) // 2)
                    toplevel.move(target_x, target_y)
        except Exception:
            pass
        return False

    def _resolve_instance_id(self):
        for attr in ("instance_id", "instanceId"):
            val = getattr(self.settings, attr, None)
            if val is not None and str(val).strip():
                return str(val).strip()
        for attr in ("filepath", "file_path", "path"):
            p = getattr(self.settings, attr, None)
            if isinstance(p, str) and p.endswith(".json"):
                return os.path.splitext(os.path.basename(p))[0]
        return ""

    def _ensure_live_preview_running(self, force=False):
        try:
            # Wenn bereits eine echte Aufnahme läuft, zeigt deren Vorschaufenster ohnehin alle Änderungen live
            if _is_pid_running(PID_FILE):
                return False
            if not force and _is_pid_running(PREVIEW_PID_FILE):
                return False
            script_dir = os.path.dirname(os.path.abspath(__file__))
            recorder_script = os.path.join(script_dir, "vlog_recorder.py")
            if not os.path.isfile(recorder_script):
                return False
            cmd = [
                "python3",
                recorder_script,
                "--preview-only",
                "--parent-pid",
                str(os.getpid()),
            ]
            inst_id = self._resolve_instance_id()
            if inst_id:
                cmd.extend(["--instance-id", inst_id])
            subprocess.Popen(
                cmd,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                start_new_session=True,
            )
        except Exception:
            pass
        return False

    def _normalize_rows(self, raw_value):
        if not isinstance(raw_value, list):
            return [dict(item) for item in DEFAULT_HUD_FIELDS]
        normalized = []
        for entry in raw_value:
            if isinstance(entry, dict):
                normalized.append(
                    {
                        "enabled": _parse_bool(entry.get("enabled", True), True),
                        "label": str(entry.get("label", "")),
                        "value": str(entry.get("value", "")),
                    }
                )
        return normalized

    def _load_from_settings(self):
        self._updating_model = True
        try:
            self.store.clear()
            rows = self._normalize_rows(self.settings.get_value(self.key))
            for row in rows:
                self.store.append([bool(row["enabled"]), row["label"], row["value"]])
        finally:
            self._updating_model = False

    def _on_external_setting_changed(self, *_args):
        current = self._collect_rows()
        incoming = self._normalize_rows(self.settings.get_value(self.key))
        if current != incoming:
            self._load_from_settings()

    def _collect_rows(self):
        rows = []
        tree_iter = self.store.get_iter_first()
        while tree_iter is not None:
            enabled_val = self.store.get_value(tree_iter, 0)
            label_val = self.store.get_value(tree_iter, 1)
            value_val = self.store.get_value(tree_iter, 2)
            rows.append(
                {
                    "enabled": _parse_bool(enabled_val, True),
                    "label": str(label_val or ""),
                    "value": str(value_val or ""),
                }
            )
            tree_iter = self.store.iter_next(tree_iter)
        return rows

    def _save_now(self):
        if not self._updating_model:
            self.settings.set_value(self.key, self._collect_rows())

    def _schedule_save(self, *_args):
        if self._updating_model or self._save_scheduled:
            return
        self._save_scheduled = True
        GLib.idle_add(self._flush_save)

    def _flush_save(self):
        self._save_scheduled = False
        self._save_now()
        return False

    def _on_toggled(self, _renderer, path):
        tree_iter = self.store.get_iter(path)
        if tree_iter is not None:
            current = bool(self.store.get_value(tree_iter, 0))
            self.store.set_value(tree_iter, 0, not current)
            self._save_now()

    def _on_label_edited(self, _renderer, path, new_text):
        tree_iter = self.store.get_iter(path)
        if tree_iter is not None:
            self.store.set_value(tree_iter, 1, (new_text or "").strip())
            self._save_now()

    def _on_value_edited(self, _renderer, path, new_text):
        tree_iter = self.store.get_iter(path)
        if tree_iter is not None:
            self.store.set_value(tree_iter, 2, (new_text or "").strip())
            self._save_now()

    def _on_add_clicked(self, _button):
        parent = self.get_toplevel()
        dialog = Gtk.Dialog(
            title="Eigenes HUD-Feld hinzufügen",
            transient_for=parent if isinstance(parent, Gtk.Window) else None,
            flags=Gtk.DialogFlags.MODAL | Gtk.DialogFlags.DESTROY_WITH_PARENT,
        )
        dialog.add_button("Abbrechen", Gtk.ResponseType.CANCEL)
        ok_btn = dialog.add_button("Hinzufügen", Gtk.ResponseType.OK)
        ok_btn.get_style_context().add_class("suggested-action")
        dialog.set_default_response(Gtk.ResponseType.OK)

        area = dialog.get_content_area()
        area.set_spacing(10)
        area.set_margin_start(14)
        area.set_margin_end(14)
        area.set_margin_top(12)
        area.set_margin_bottom(12)

        grid = Gtk.Grid(column_spacing=10, row_spacing=8)

        lbl_preset = Gtk.Label(label="Vorlage (optional):")
        lbl_preset.set_xalign(0.0)
        combo_preset = Gtk.ComboBoxText()
        combo_preset.append_text("— Eigene Eingabe —")
        for p_label, p_val, p_desc in HUD_SUGGESTION_PRESETS:
            combo_preset.append_text(f"{p_label} {p_val}  ({p_desc})")
        combo_preset.set_active(0)

        lbl_name = Gtk.Label(label="Bezeichnung:")
        lbl_name.set_xalign(0.0)
        entry_label = Gtk.Entry()
        entry_label.set_placeholder_text("z. B. Laufzeit: oder CPU-Temp:")
        entry_label.set_activates_default(True)

        lbl_val = Gtk.Label(label="Inhalt:")
        lbl_val.set_xalign(0.0)
        entry_value = Gtk.Entry()
        entry_value.set_placeholder_text("z. B. {duration} oder {cpu_temp}")
        entry_value.set_activates_default(True)

        def on_preset_changed(combo):
            idx = combo.get_active()
            if idx is not None and 1 <= idx <= len(HUD_SUGGESTION_PRESETS):
                p_lbl, p_val, _ = HUD_SUGGESTION_PRESETS[idx - 1]
                entry_label.set_text(p_lbl)
                entry_value.set_text(p_val)

        combo_preset.connect("changed", on_preset_changed)

        grid.attach(lbl_preset, 0, 0, 1, 1)
        grid.attach(combo_preset, 1, 0, 1, 1)
        grid.attach(lbl_name, 0, 1, 1, 1)
        grid.attach(entry_label, 1, 1, 1, 1)
        grid.attach(lbl_val, 0, 2, 1, 1)
        grid.attach(entry_value, 1, 2, 1, 1)
        area.pack_start(grid, True, True, 0)

        tip = Gtk.Label()
        tip.set_markup(
            "<small>Platzhalter: <tt>{name}</tt>, <tt>{date}</tt>, <tt>{time}</tt>, <tt>{os}</tt>, "
            "<tt>{duration}</tt>, <tt>{resolution}</tt>, <tt>{fps}</tt>, <tt>{host}</tt>, "
            "<tt>{kernel}</tt>, <tt>{cpu_temp}</tt>, <tt>{load}</tt>, <tt>{disk_free}</tt>, "
            "<tt>{uptime}</tt>, <tt>{week}</tt></small>"
        )
        tip.set_xalign(0.0)
        tip.set_line_wrap(True)
        area.pack_start(tip, False, False, 0)

        dialog.show_all()
        response = dialog.run()
        new_label = entry_label.get_text().strip()
        new_value = entry_value.get_text().strip()
        dialog.destroy()

        if response == Gtk.ResponseType.OK and (new_label or new_value):
            if new_label and not new_label.endswith(":"):
                new_label = f"{new_label}:"
            self.store.append([True, new_label, new_value])
            self._save_now()

    def _on_remove_clicked(self, _button):
        selection = self.treeview.get_selection()
        model, tree_iter = selection.get_selected()
        if tree_iter is not None:
            model.remove(tree_iter)
            self._save_now()

    def _move_selected(self, delta):
        selection = self.treeview.get_selection()
        model, tree_iter = selection.get_selected()
        if tree_iter is None:
            return
        idx = model.get_path(tree_iter).get_indices()[0]
        target_idx = idx + delta
        if 0 <= target_idx < len(model):
            target_iter = model.get_iter(Gtk.TreePath.new_from_indices([target_idx]))
            model.swap(tree_iter, target_iter)
            self._save_now()

    def _on_reset_clicked(self, _button):
        self.settings.set_value(self.key, [dict(item) for item in DEFAULT_HUD_FIELDS])
        self._load_from_settings()


class HudFieldsPage(SettingsPage):
    """
    Cinnamon Custom-SettingsPage für den HUD-Felder-Editor.
    Wird in settings-schema.json unter layout['page-hud'] (type: 'custom') geladen,
    während der Daten-Key 'hudFields' top-level den offiziellen Typ 'generic' nutzt
    (verhindert 'Invalid setting type custom' in Cinnamons js/ui/settings.js).
    """

    def __init__(self, *args):
        super().__init__()
        info = {}
        settings = None
        for arg in args:
            if hasattr(arg, "get_value") and hasattr(arg, "set_value"):
                settings = arg
            elif isinstance(arg, dict):
                info = arg
        if settings is None and args:
            settings = args[-1]

        self.info = info
        self.settings = settings
        self.hud_widget = HudFieldsWidget(info, "hudFields", settings)
        try:
            section = self.add_section("HUD-Felder (Checkbox, Drag & Drop & eigene Felder)")
            section.add_row(self.hud_widget)
        except Exception:
            self.pack_start(self.hud_widget, True, True, 0)
        self.show_all()


class HudFontFamilyWidget(SettingsWidget):
    """Natives GTK-3-Schriftart-Auswahlfeld (kompatibel mit allen Cinnamon-Versionen)."""

    def __init__(self, info, key, settings):
        super().__init__()
        self.info = info
        self.key = key
        self.settings = settings
        self._syncing = False

        self.set_orientation(Gtk.Orientation.HORIZONTAL)
        self.set_spacing(12)

        desc = info.get("description", "Schriftart") if isinstance(info, dict) else "Schriftart"
        label = Gtk.Label(label=desc)
        label.set_xalign(0.0)
        self.pack_start(label, True, True, 0)

        self.font_button = Gtk.FontButton()
        self.font_button.set_use_font(True)
        self.font_button.set_use_size(False)
        self.font_button.set_show_size(False)
        if isinstance(info, dict) and info.get("tooltip"):
            self.font_button.set_tooltip_text(str(info["tooltip"]))

        self._load_value()
        self.font_button.connect("font-set", self._on_font_set)
        if hasattr(self.settings, "listen"):
            self.settings.listen(self.key, self._on_external_changed)

        self.pack_end(self.font_button, False, False, 0)
        self.show_all()

    def _strip_size(self, font_str):
        raw = str(font_str or "").replace(",", " ").strip()
        if not raw:
            return "DejaVu Sans Mono"
        try:
            desc = Pango.FontDescription.from_string(raw)
            desc.unset_fields(Pango.FontMask.SIZE)
            cleaned = desc.to_string().strip()
            return cleaned if cleaned else "DejaVu Sans Mono"
        except Exception:
            tokens = raw.split()
            while tokens and tokens[-1].replace(".", "", 1).isdigit():
                tokens.pop()
            return " ".join(tokens).strip() or "DejaVu Sans Mono"

    def _load_value(self):
        self._syncing = True
        try:
            val = self._strip_size(self.settings.get_value(self.key))
            self.font_button.set_font(f"{val} 11")
        finally:
            self._syncing = False

    def _on_external_changed(self, *_args):
        if not self._syncing:
            self._load_value()

    def _on_font_set(self, button):
        if self._syncing:
            return
        try:
            raw_font = button.get_font()
        except Exception:
            raw_font = ""
        cleaned = self._strip_size(raw_font)
        self.settings.set_value(self.key, cleaned or "DejaVu Sans Mono")
`;
}

export function generateRecordSh(): string {
  return `#!/bin/bash
# Kompatibilitäts-Wrapper: delegiert direkt an das neue Python-Skript vlog_recorder.py
SCRIPT_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"
exec python3 "$SCRIPT_DIR/vlog_recorder.py" "$@"
`;
}

export function generateSettingsSchemaJson(config: OptimizationConfig): string {
  const schema = {
    layout: {
      type: 'layout',
      pages: ['page-general', 'page-hud', 'page-hud-style'],
      'page-general': {
        type: 'page',
        title: 'Aufnahme & Vorschau',
        sections: ['section-capture', 'section-window', 'section-recording'],
      },
      'page-hud': {
        type: 'custom',
        title: 'HUD-Felder',
        file: 'hud_settings_widget.py',
        widget: 'HudFieldsPage',
      },
      'page-hud-style': {
        type: 'page',
        title: 'HUD-Position, Design & Audio',
        sections: ['section-hud-layout', 'section-hud-colors', 'section-hud-typography', 'section-hud-audio'],
      },
      'section-capture': {
        type: 'section',
        title: 'Kamera, Bildbeschnitt (Crop), Spiegelung & Audio',
        keys: [
          'videoDevice',
          'resolution',
          'videoOrientation',
          'cropTop',
          'cropBottom',
          'cropLeft',
          'cropRight',
          'framerate',
          'mirrorPreview',
          'mirrorRecording',
          'audioSource',
          'audioSyncOffsetMs',
        ],
      },
      'section-window': {
        type: 'section',
        title: 'Vorschaufenster & Skalierung',
        keys: [
          'previewScale',
          'previewEngine',
          'borderlessWindow',
          'alwaysOnTop',
          'draggableWindow',
        ],
      },
      'section-recording': {
        type: 'section',
        title: 'Aufnahme, Kompression & Endformat',
        keys: ['outputFormat', 'videoCrf', 'outputDir', 'x264ZeroLatency'],
      },
      'section-hud-layout': {
        type: 'section',
        title: 'Position von HUD, REC & Countdown',
        keys: ['hudPosition', 'recPosition', 'hudShowRecIndicator', 'hudShowCountdown'],
      },
      'section-hud-colors': {
        type: 'section',
        title: 'Farben & Hintergrund-Transparenz',
        keys: ['hudBgColor', 'hudBgTransparency', 'hudLabelColor', 'hudValueColor'],
      },
      'section-hud-typography': {
        type: 'section',
        title: 'Schriftart, Größe & Zeilenabstand',
        keys: ['hudLabelFont', 'hudValueFont', 'hudFontSize', 'hudLineSpacing'],
      },
      'section-hud-audio': {
        type: 'section',
        title: 'Audio-Visualisierung im HUD',
        keys: ['hudAudioVisualizer', 'hudWaveformSensitivity', 'hudAudioVizTarget'],
      },
    },
    videoDevice: {
      type: 'entry',
      default: config.videoDevice,
      description: 'Webcam-Gerät (v4l2)',
      tooltip: 'Pfad zur Kamera unter Linux, standardmäßig /dev/video0',
    },
    resolution: {
      type: 'combobox',
      default: config.resolution,
      description: 'Aufnahme-Auflösung',
      options: {
        '1280x720 (720p)': '1280x720',
        '1920x1080 (1080p Full-HD)': '1920x1080',
        '640x480 (480p)': '640x480',
      },
      tooltip:
        'Gilt für die Aufnahme — die Größe des Vorschaufensters wird separat über „Größe des Vorschaufensters“ gesteuert',
    },
    videoOrientation: {
      type: 'combobox',
      default: config.videoOrientation,
      description: 'Bildformat (Landscape / Portrait-Crop)',
      options: {
        'Landscape (16:9 – Querformat, Standard)': 'landscape',
        'Portrait (9:16 – Hochformat, Beschnitt ohne Drehung)': 'portrait',
      },
      tooltip:
        'Im Portrait-Modus wird das Kamerabild ohne Drehung mittig auf 9:16 beschnitten (Crop). Zusätzlich können alle vier Seiten darunter einzeln beschnitten werden.',
    },
    cropTop: {
      type: 'spinbutton',
      default: config.cropTop,
      min: 0,
      max: 40,
      step: 1,
      units: '%',
      description: 'Bildbeschnitt Oben (vertikaler Crop oben)',
      tooltip:
        'Schneidet das Aufnahmefenster vom oberen Rand her um 0 % bis 40 % zu. Das HUD verschiebt sich mit dem Beschnitt automatisch nach innen.',
    },
    cropBottom: {
      type: 'spinbutton',
      default: config.cropBottom,
      min: 0,
      max: 40,
      step: 1,
      units: '%',
      description: 'Bildbeschnitt Unten (vertikaler Crop unten)',
      tooltip:
        'Schneidet das Aufnahmefenster vom unteren Rand her um 0 % bis 40 % zu. Das HUD verschiebt sich mit dem Beschnitt automatisch nach innen.',
    },
    cropLeft: {
      type: 'spinbutton',
      default: config.cropLeft,
      min: 0,
      max: 40,
      step: 1,
      units: '%',
      description: 'Bildbeschnitt Links (horizontaler Crop links)',
      tooltip:
        'Schneidet das Aufnahmefenster vom linken Rand her um 0 % bis 40 % zu. Das HUD verschiebt sich mit dem Beschnitt automatisch nach innen.',
    },
    cropRight: {
      type: 'spinbutton',
      default: config.cropRight,
      min: 0,
      max: 40,
      step: 1,
      units: '%',
      description: 'Bildbeschnitt Rechts (horizontaler Crop rechts)',
      tooltip:
        'Schneidet das Aufnahmefenster vom rechten Rand her um 0 % bis 40 % zu. Das HUD verschiebt sich mit dem Beschnitt automatisch nach innen.',
    },
    framerate: {
      type: 'combobox',
      default: config.framerate,
      description: 'Bildrate (fps)',
      options: {
        '30 fps': 30,
        '60 fps': 60,
        '25 fps': 25,
      },
      tooltip: '60 fps halbiert die Kamera-Belichtungszeit, sofern Deine Webcam 60 fps in MJPEG unterstützt',
    },
    mirrorPreview: {
      type: 'switch',
      default: config.mirrorPreview,
      description: 'Livebild horizontal spiegeln (Spiegel-Modus)',
      tooltip: 'Spiegelt das Kamerabild im Vorschaufenster horizontal wie in einem echten Spiegel',
    },
    mirrorRecording: {
      type: 'switch',
      default: config.mirrorRecording,
      description: 'Aufnahme horizontal spiegeln (wie im Livebild)',
      tooltip:
        'Spiegelt das Kamerabild auch in der aufgenommenen Videodatei horizontal, damit nichts seitenverkehrt zur Vorschau ist. Das eingebrannte HUD bleibt dabei richtig herum lesbar.',
    },
    audioSource: {
      type: 'entry',
      default: config.audioSource,
      description: 'PulseAudio-Quelle',
      tooltip: 'PulseAudio/PipeWire-Eingang, standardmäßig "default"',
    },
    audioSyncOffsetMs: {
      type: 'spinbutton',
      default: config.audioSyncOffsetMs,
      min: -500,
      max: 500,
      step: 10,
      units: 'ms',
      description: 'Audio-Sync-Offset (Aufnahme)',
      tooltip:
        'Feinjustierung wie in OBS Studio: Positiv (+120 ms) wenn der Ton zu früh kommt (typisch bei USB-Webcams), negativ (−120 ms) wenn der Ton zu spät kommt, 0 = aus',
    },
    outputFormat: {
      type: 'combobox',
      default: config.outputFormat,
      description: 'Endformat der Aufnahme',
      options: {
        'Matroska (.mkv) – Standard (absturzsicher, kein Remux)': 'mkv',
        'MP4 (.mp4) – Verlustfreies Remux (+faststart)': 'mp4',
        'QuickTime (.mov) – Verlustfreies Remux (+faststart)': 'mov',
      },
      tooltip:
        'Die Aufnahme erfolgt immer absturzsicher als MKV. Bei Standard-Einstellung MKV bleibt die Datei direkt erhalten; bei MP4/MOV wird beim Stoppen verlustfrei remuxt.',
    },
    videoCrf: {
      type: 'scale',
      default: config.videoCrf,
      min: 10,
      max: 40,
      step: 1,
      description: 'Video-Kompression (H.264 CRF-Faktor: kleiner = höhere Qualität, größer = kleinere Datei)',
      tooltip:
        'Steuert die H.264-Kompression (Constant Rate Factor): 10–17 = nahezu verlustfrei (große Datei), 18–20 = sehr hohe Qualität, 23 = Standard (ausgewogen), 28–32 = starke Kompression (kleine Datei), 35–40 = maximale Kompression.',
    },
    outputDir: {
      type: 'filechooser',
      default: '',
      'select-dir': true,
      description: 'Zielordner für Videos (leer = ~/Videos)',
      tooltip: 'Leer lassen für den Standardordner ~/Videos',
    },
    x264ZeroLatency: {
      type: 'switch',
      default: config.x264ZeroLatency,
      description: 'x264 Zero-Latency Preset (-tune zerolatency)',
      tooltip: 'Verhindert Encoder-Rückstau beim Aufnehmen und Stoppen',
    },
    previewScale: {
      type: 'spinbutton',
      default: config.previewScale,
      min: 25,
      max: 150,
      step: 5,
      units: '%',
      description: 'Größe des Vorschaufensters (Skalierung)',
      tooltip:
        'Legt die Fenstergröße des Livebilds in % der 720p-Basis fest (z. B. 50 % = 640×360, 55 % = 704×396, 75 % = 960×540, 100 % = 1280×720). Das Vorschaufenster kann außerdem jederzeit direkt mit der Maus am Fensterrand gezogen oder per Mausrad skaliert werden.',
    },
    previewEngine: {
      type: 'combobox',
      default: config.previewEngine,
      description: 'Vorschau-Engine',
      options: {
        'Natives GTK 3 + Cairo Fenster (Empfohlen)': 'gtk3-cairo',
        'ffplay MJPEG-Fallback': 'ffplay-fallback',
      },
      tooltip: 'Natives GTK3-Fenster läuft direkt im Cinnamon-VSync ohne ffplay-Puffer',
    },
    borderlessWindow: {
      type: 'switch',
      default: config.borderlessWindow,
      description: 'Rahmenloses Vorschaufenster (Aus = mit Fensterrahmen & Schließen-Knopf beendet Aufnahme)',
      tooltip:
        'Ein: Rahmenloses Vorschaufenster (Aufnahme wird nur über das Applet-Icon beendet). Aus: Vorschaufenster mit Titelleiste — ein Klick auf den Fensterknopf „Schließen“ (X) beendet ebenfalls sofort sauber die Aufnahme.',
    },
    alwaysOnTop: {
      type: 'switch',
      default: config.alwaysOnTop,
      description: 'Vorschau immer im Vordergrund halten',
      tooltip: 'Hält das Livebild über allen anderen Fenstern',
    },
    draggableWindow: {
      type: 'switch',
      default: config.draggableWindow,
      description: 'Rahmenloses Fenster per Maus verschiebbar',
      tooltip: 'Ziehe das Vorschaufenster in der Mitte mit gedrückter linker Maustaste (oder skaliere es am Rand / per Mausrad)',
    },
    hudPosition: {
      type: 'combobox',
      default: config.hudPosition,
      description: 'Position des HUD (Aufnahme & Livebild)',
      options: {
        'Links oben': 'top-left',
        'Oben mittig': 'top-center',
        'Rechts oben': 'top-right',
        'Rechts mittig': 'right-center',
        'Rechts unten': 'bottom-right',
        'Unten mittig': 'bottom-center',
        'Links unten': 'bottom-left',
        'Links mittig': 'left-center',
      },
      tooltip: 'Legt fest, an welcher Position (Ecken oder Seitenmitten) das HUD sowohl im Livebild als auch in der Aufnahme erscheint',
    },
    recPosition: {
      type: 'combobox',
      default: config.recPosition,
      description: 'Position der „● REC“-Anzeige (Livebild)',
      options: {
        'Links oben': 'top-left',
        'Rechts oben': 'top-right',
        'Rechts unten': 'bottom-right',
        'Links unten': 'bottom-left',
      },
      tooltip:
        'Legt fest, in welcher Ecke die rote „● REC“-Aufnahmeanzeige im Livebild erscheint. Liegen HUD und REC in derselben Ecke, weicht das HUD automatisch nach innen aus.',
    },
    hudBgColor: {
      type: 'colorchooser',
      default: config.hudBgColor,
      description: 'Hintergrundfarbe des HUD',
      tooltip: 'Farbe der abgerundeten HUD-Hintergrundbox (in Aufnahme und Livebild)',
    },
    hudBgTransparency: {
      type: 'spinbutton',
      default: config.hudBgTransparency,
      min: 0,
      max: 100,
      step: 5,
      units: '%',
      description: 'Transparenz des HUD-Hintergrunds',
      tooltip: '0 % = komplett deckend (undurchsichtig), 54 % = Standard-Halbtransparenz, 100 % = komplett unsichtbarer Hintergrund',
    },
    hudLabelColor: {
      type: 'colorchooser',
      default: config.hudLabelColor,
      description: 'Schriftfarbe der Bezeichner (Titel)',
      tooltip: 'Schriftfarbe für die linke Spalte des HUD (z. B. „Name:“, „Datum:“, „Uhrzeit:“)',
    },
    hudValueColor: {
      type: 'colorchooser',
      default: config.hudValueColor,
      description: 'Schriftfarbe der Werte',
      tooltip: 'Schriftfarbe für die rechte Spalte des HUD (z. B. Benutzername, aktuelles Datum, Uhrzeit)',
    },
    hudLabelFont: {
      type: 'fontchooser',
      default: config.hudLabelFont,
      description: 'Schriftart für Titel (Bezeichnung)',
      tooltip:
        'Wählt eine beliebige installierte Schriftart für die linke Titel-Spalte des HUD (z. B. „Name:“, „Datum:“). Die Größe im Dialog wird ignoriert; es gilt der Regler „Schriftgröße des HUD“ darunter.',
    },
    hudValueFont: {
      type: 'fontchooser',
      default: config.hudValueFont,
      description: 'Schriftart für Werte',
      tooltip:
        'Wählt eine beliebige installierte Schriftart für die rechte Werte-Spalte des HUD. Die Größe im Dialog wird ignoriert; es gilt der Regler „Schriftgröße des HUD“ darunter.',
    },
    hudFontSize: {
      type: 'spinbutton',
      default: config.hudFontSize,
      min: 8,
      max: 36,
      step: 1,
      units: 'px',
      description: 'Schriftgröße des HUD',
      tooltip: 'Schriftgröße in Pixeln (Basis 720p; wird bei 1080p-Aufnahmen automatisch proportional skaliert)',
    },
    hudLineSpacing: {
      type: 'spinbutton',
      default: config.hudLineSpacing,
      min: 0,
      max: 24,
      step: 1,
      units: 'px',
      description: 'Zeilenabstand des HUD',
      tooltip: 'Zusätzlicher vertikaler Abstand zwischen den einzelnen HUD-Zeilen in Pixeln',
    },
    hudAudioVisualizer: {
      type: 'combobox',
      default: config.hudAudioVisualizer,
      description: 'Visuelle Audio-Darstellung im HUD',
      options: {
        'Stereo-VU-Pegelbalken (L/R LED + Peak-Hold & dB)': 'vu-bars',
        'Echtzeit-Oszilloskop / Audio-Waveform': 'waveform',
        'Kombiniert: Stereo-VU-Pegel + Echtzeit-Waveform': 'hybrid',
        'Ausgeschaltet (Keine Audio-Visualisierung)': 'off',
      },
      tooltip:
        'Zeigt im unteren Bereich des HUD-Blocks eine Live-Visualisierung des Mikrofonpegels (bewegt sich automatisch mit der HUD-Position und dem Portrait-Crop).',
    },
    hudWaveformSensitivity: {
      type: 'scale',
      default: config.hudWaveformSensitivity,
      min: 50,
      max: 1000,
      step: 10,
      description: 'Empfindlichkeit des Echtzeit-Oszilloskops (% Verstärkung)',
      tooltip:
        'Regelt die Ausschlag-Empfindlichkeit des Oszilloskops in Livebild & Aufnahme (50 % = gedämpft für laute Mikrofone, 220 % = Standard, 400–1000 % = hohe Empfindlichkeit für leise Mikrofone). Die Lautstärke der aufgenommenen Tonspur bleibt unverändert.',
    },
    hudAudioVizTarget: {
      type: 'combobox',
      default: config.hudAudioVizTarget,
      description: 'Anzeigeort der Audio-Visualisierung',
      options: {
        'Aufnahme & Livebild (in Video einbrennen)': 'both',
        'Nur im Livebild anzeigen (Aufnahme ohne Audio-Grafik)': 'preview-only',
      },
      tooltip:
        'Legt fest, ob die Audio-Visualisierung auch direkt in die Videodatei eingebrannt oder nur zur Kontrolle im Livebild angezeigt wird.',
    },
    hudFields: {
      type: 'generic',
      default: config.hudFields,
      description: 'HUD-Felder',
    },
    hudShowRecIndicator: {
      type: 'checkbox',
      default: config.hudShowRecIndicator,
      description: '„● REC“-Anzeige im Livebild',
      tooltip: 'Zeigt die rote Aufnahme-Anzeige in der gewählten Ecke im Livebild (nicht in der Videodatei)',
    },
    hudShowCountdown: {
      type: 'checkbox',
      default: config.hudShowCountdown,
      description: '3-2-1-Startcountdown im Livebild',
      tooltip: 'Zeigt beim Aufnahmestart den 3-Sekunden-Countdown mittig im Livebild',
    },
  };

  return JSON.stringify(schema, null, 4) + '\n';
}

export function generateAppletJs(config: OptimizationConfig): string {
  const stopBlock = config.cleanShutdown
    ? `        // Sendet genau ein sauberes SIGTERM an vlog_recorder.py.
        // Python schließt das GTK-Fenster sofort, finalisiert die MKV-Aufnahme per SIGINT
        // und remuxt sie nur dann, wenn in den Einstellungen ein anderes Endformat gewählt wurde.
        let stopCmd = \`bash -c 'if [ -f "\${PID_FILE}" ]; then kill -TERM "$(cat "\${PID_FILE}")" 2>/dev/null; else pkill -TERM -f "${APPLET_UUID}/vlog_recorder.py"; fi'\`;
        Util.spawnCommandLine(stopCmd);`
    : `        Util.spawnCommandLine("pkill -TERM -f vlog_recorder.py");`;

  return `const Applet = imports.ui.applet;
const Settings = imports.ui.settings;
const Util = imports.misc.util;
const GLib = imports.gi.GLib;

const APPLET_NAME = ${JSON.stringify(APPLET_NAME)};
const APPLET_VERSION = ${JSON.stringify(APPLET_VERSION)};
const APPLET_AUTHOR = ${JSON.stringify(APPLET_AUTHOR)};
const APPLET_UUID = ${JSON.stringify(APPLET_UUID)};
const PID_FILE = "/tmp/vlog_recorder.pid";
const DEFAULT_HUD_FIELDS = ${JSON.stringify(config.hudFields)};

function VlogRecorderApplet(metadata, orientation, panel_height, instance_id) {
    this._init(metadata, orientation, panel_height, instance_id);
}

VlogRecorderApplet.prototype = {
    __proto__: Applet.IconApplet.prototype,

    _init: function(metadata, orientation, panel_height, instance_id) {
        Applet.IconApplet.prototype._init.call(this, orientation, panel_height, instance_id);
        this.isRecording = false;
        this.instanceId = String(instance_id || "");
        this.appletPath = metadata && metadata.path
            ? metadata.path
            : GLib.get_home_dir() + "/.local/share/cinnamon/applets/" + APPLET_UUID;

        // Natives Cinnamon-Einstellungsfenster (Rechtsklick auf das Applet -> "Einrichten...")
        this.settings = new Settings.AppletSettings(this, APPLET_UUID, instance_id);
        this.settings.bind("videoDevice", "videoDevice", null);
        this.settings.bind("resolution", "resolution", null);
        this.settings.bind("videoOrientation", "videoOrientation", null);
        this.settings.bind("cropTop", "cropTop", null);
        this.settings.bind("cropBottom", "cropBottom", null);
        this.settings.bind("cropLeft", "cropLeft", null);
        this.settings.bind("cropRight", "cropRight", null);
        this.settings.bind("framerate", "framerate", null);
        this.settings.bind("mirrorPreview", "mirrorPreview", null);
        this.settings.bind("mirrorRecording", "mirrorRecording", null);
        this.settings.bind("audioSource", "audioSource", null);
        this.settings.bind("audioSyncOffsetMs", "audioSyncOffsetMs", null);
        this.settings.bind("outputFormat", "outputFormat", null);
        this.settings.bind("videoCrf", "videoCrf", null);
        this.settings.bind("outputDir", "outputDir", null);
        this.settings.bind("x264ZeroLatency", "x264ZeroLatency", null);
        this.settings.bind("previewScale", "previewScale", null);
        this.settings.bind("previewEngine", "previewEngine", null);
        this.settings.bind("borderlessWindow", "borderlessWindow", null);
        this.settings.bind("alwaysOnTop", "alwaysOnTop", null);
        this.settings.bind("draggableWindow", "draggableWindow", null);
        this.settings.bind("hudPosition", "hudPosition", null);
        this.settings.bind("recPosition", "recPosition", null);
        this.settings.bind("hudBgColor", "hudBgColor", null);
        this.settings.bind("hudBgTransparency", "hudBgTransparency", null);
        this.settings.bind("hudLabelColor", "hudLabelColor", null);
        this.settings.bind("hudValueColor", "hudValueColor", null);
        this.settings.bind("hudLabelFont", "hudLabelFont", null);
        this.settings.bind("hudValueFont", "hudValueFont", null);
        this.settings.bind("hudFontSize", "hudFontSize", null);
        this.settings.bind("hudLineSpacing", "hudLineSpacing", null);
        this.settings.bind("hudAudioVisualizer", "hudAudioVisualizer", null);
        this.settings.bind("hudWaveformSensitivity", "hudWaveformSensitivity", null);
        this.settings.bind("hudAudioVizTarget", "hudAudioVizTarget", null);
        this.settings.bind("hudFields", "hudFields", null);
        this.settings.bind("hudShowRecIndicator", "hudShowRecIndicator", null);
        this.settings.bind("hudShowCountdown", "hudShowCountdown", null);

        this.set_applet_icon_name("camera-web");
        this.set_applet_tooltip(APPLET_NAME + " v" + APPLET_VERSION + ": Aufnahme starten (Rechtsklick -> Einrichten für Einstellungen)");
    },

    _getSetting: function(key, fallback) {
        if (this.settings && typeof this.settings.getValue === "function") {
            try {
                let val = this.settings.getValue(key);
                if (val !== undefined && val !== null) {
                    return val;
                }
            } catch (e) {}
        }
        return this[key] !== undefined && this[key] !== null ? this[key] : fallback;
    },

    _resolveOutputDir: function() {
        let dir = String(this._getSetting("outputDir", "") || "").trim();
        if (!dir) {
            return GLib.get_home_dir() + "/Videos";
        }
        if (dir.startsWith("file://")) {
            try {
                let [path] = GLib.filename_from_uri(dir);
                if (path) {
                    dir = path;
                }
            } catch (e) {
                dir = decodeURIComponent(dir.replace(/^file:\\/\\//, ""));
            }
        }
        if (dir.startsWith("~/")) {
            dir = GLib.get_home_dir() + dir.slice(1);
        }
        dir = dir.replace(/\\/+$/, "");
        return dir || (GLib.get_home_dir() + "/Videos");
    },

    _resolveOutputFormat: function() {
        let fmt = String(this._getSetting("outputFormat", ${JSON.stringify(config.outputFormat)})).toLowerCase();
        if (fmt === "mkv" || fmt === "mp4" || fmt === "mov") {
            return fmt;
        }
        return "mkv";
    },

    _resolveVideoOrientation: function() {
        let orient = String(this._getSetting("videoOrientation", ${JSON.stringify(config.videoOrientation)})).toLowerCase();
        return orient === "portrait" ? "portrait" : "landscape";
    },

    _resolveHudPosition: function() {
        let pos = String(this._getSetting("hudPosition", ${JSON.stringify(config.hudPosition)}));
        let valid = [
            "top-left", "top-center", "top-right", "right-center",
            "bottom-right", "bottom-center", "bottom-left", "left-center"
        ];
        if (valid.indexOf(pos) !== -1) {
            return pos;
        }
        return "bottom-left";
    },

    _resolveRecPosition: function() {
        let pos = String(this._getSetting("recPosition", ${JSON.stringify(config.recPosition)}));
        if (pos === "top-left" || pos === "top-right" || pos === "bottom-right" || pos === "bottom-left") {
            return pos;
        }
        return "top-left";
    },

    _resolveHudAudioVisualizer: function() {
        let viz = String(this._getSetting("hudAudioVisualizer", ${JSON.stringify(config.hudAudioVisualizer)}));
        if (viz === "vu-bars" || viz === "waveform" || viz === "hybrid" || viz === "off") {
            return viz;
        }
        return "vu-bars";
    },

    _resolveHudAudioVizTarget: function() {
        let tgt = String(this._getSetting("hudAudioVizTarget", ${JSON.stringify(config.hudAudioVizTarget)}));
        return tgt === "preview-only" ? "preview-only" : "both";
    },

    _stopRecording: function() {
        this.isRecording = false;
        this.set_applet_icon_name("camera-web");
        this.set_applet_tooltip(APPLET_NAME + " v" + APPLET_VERSION + ": Aufnahme starten (Rechtsklick -> Einrichten für Einstellungen)");

${stopBlock}
    },

    on_applet_clicked: function() {
        if (!this.isRecording) {
            this.isRecording = true;
            this.set_applet_icon_name("media-record");
            this.set_applet_tooltip(APPLET_NAME + " v" + APPLET_VERSION + ": AUFNAHME LÄUFT... (Klicken zum Stoppen)");

            let videosDir = this._resolveOutputDir();
            GLib.mkdir_with_parents(videosDir, parseInt("0755", 8));

            let ext = this._resolveOutputFormat();
            let date = new Date();
            let yyyy = date.getFullYear();
            let mm = String(date.getMonth() + 1).padStart(2, '0');
            let dd = String(date.getDate()).padStart(2, '0');
            let hh = String(date.getHours()).padStart(2, '0');
            let ii = String(date.getMinutes()).padStart(2, '0');
            let ss = String(date.getSeconds()).padStart(2, '0');
            let targetPath = videosDir + "/Vlog_" + yyyy + "-" + mm + "-" + dd + "_" + hh + "-" + ii + "-" + ss + "." + ext;

            let rawFields = this._getSetting("hudFields", DEFAULT_HUD_FIELDS);
            let hudFields = Array.isArray(rawFields) ? rawFields : DEFAULT_HUD_FIELDS;
            let fontSize = Math.round(Number(this._getSetting("hudFontSize", ${config.hudFontSize})));
            if (!Number.isFinite(fontSize) || fontSize < 8 || fontSize > 36) {
                fontSize = ${config.hudFontSize};
            }
            let lineSpacing = Math.round(Number(this._getSetting("hudLineSpacing", ${config.hudLineSpacing})));
            if (!Number.isFinite(lineSpacing) || lineSpacing < 0 || lineSpacing > 24) {
                lineSpacing = ${config.hudLineSpacing};
            }
            let bgTransparency = Math.round(Number(this._getSetting("hudBgTransparency", ${config.hudBgTransparency})));
            if (!Number.isFinite(bgTransparency) || bgTransparency < 0 || bgTransparency > 100) {
                bgTransparency = ${config.hudBgTransparency};
            }
            let previewScale = Math.round(Number(this._getSetting("previewScale", ${config.previewScale})));
            if (!Number.isFinite(previewScale) || previewScale < 25 || previewScale > 150) {
                previewScale = ${config.previewScale};
            }
            let videoCrf = Math.round(Number(this._getSetting("videoCrf", ${config.videoCrf})));
            if (!Number.isFinite(videoCrf) || videoCrf < 10 || videoCrf > 40) {
                videoCrf = ${config.videoCrf};
            }
            let cropTop = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropTop", ${config.cropTop})) || 0)));
            let cropBottom = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropBottom", ${config.cropBottom})) || 0)));
            let cropLeft = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropLeft", ${config.cropLeft})) || 0)));
            let cropRight = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropRight", ${config.cropRight})) || 0)));
            let waveformSensitivity = Math.round(Number(this._getSetting("hudWaveformSensitivity", ${config.hudWaveformSensitivity})));
            if (!Number.isFinite(waveformSensitivity) || waveformSensitivity < 50 || waveformSensitivity > 1000) {
                waveformSensitivity = ${config.hudWaveformSensitivity};
            }

            let scriptPath = this.appletPath + "/vlog_recorder.py";
            let argv = [
                "python3",
                scriptPath,
                targetPath,
                "--instance-id", this.instanceId,
                "--video-device", String(this._getSetting("videoDevice", ${JSON.stringify(config.videoDevice)})),
                "--resolution", String(this._getSetting("resolution", ${JSON.stringify(config.resolution)})),
                "--video-orientation", this._resolveVideoOrientation(),
                "--crop-top", String(cropTop),
                "--crop-bottom", String(cropBottom),
                "--crop-left", String(cropLeft),
                "--crop-right", String(cropRight),
                "--framerate", String(this._getSetting("framerate", ${config.framerate})),
                "--preview-scale", String(previewScale),
                "--mirror-preview", this._getSetting("mirrorPreview", true) !== false ? "1" : "0",
                "--mirror-recording", this._getSetting("mirrorRecording", true) !== false ? "1" : "0",
                "--video-crf", String(videoCrf),
                "--audio-source", String(this._getSetting("audioSource", ${JSON.stringify(config.audioSource)})),
                "--audio-offset-ms", String(Math.round(Number(this._getSetting("audioSyncOffsetMs", ${config.audioSyncOffsetMs})) || 0)),
                "--output-format", ext,
                "--preview-engine", String(this._getSetting("previewEngine", ${JSON.stringify(config.previewEngine)})),
                "--x264-zerolatency", this._getSetting("x264ZeroLatency", true) ? "1" : "0",
                "--borderless", this._getSetting("borderlessWindow", true) ? "1" : "0",
                "--always-on-top", this._getSetting("alwaysOnTop", true) ? "1" : "0",
                "--draggable", this._getSetting("draggableWindow", true) ? "1" : "0",
                "--hud-position", this._resolveHudPosition(),
                "--rec-position", this._resolveRecPosition(),
                "--hud-bg-color", String(this._getSetting("hudBgColor", ${JSON.stringify(config.hudBgColor)})),
                "--hud-bg-transparency", String(bgTransparency),
                "--hud-label-color", String(this._getSetting("hudLabelColor", ${JSON.stringify(config.hudLabelColor)})),
                "--hud-value-color", String(this._getSetting("hudValueColor", ${JSON.stringify(config.hudValueColor)})),
                "--hud-label-font", String(this._getSetting("hudLabelFont", ${JSON.stringify(config.hudLabelFont)})),
                "--hud-value-font", String(this._getSetting("hudValueFont", ${JSON.stringify(config.hudValueFont)})),
                "--hud-font-size", String(fontSize),
                "--hud-line-spacing", String(lineSpacing),
                "--hud-audio-visualizer", this._resolveHudAudioVisualizer(),
                "--hud-waveform-sensitivity", String(waveformSensitivity),
                "--hud-audio-viz-target", this._resolveHudAudioVizTarget(),
                "--hud-fields-json", JSON.stringify(hudFields),
                "--hud-rec", this._getSetting("hudShowRecIndicator", true) !== false ? "1" : "0",
                "--hud-countdown", this._getSetting("hudShowCountdown", true) !== false ? "1" : "0"
            ];
            // Startet vlog_recorder.py mit Exit-Callback: Wird das Vorschaufenster (bei eingeschaltetem
            // Fensterrahmen) über den Fensterknopf "Schließen" (X) geschlossen, beendet Python die Aufnahme
            // und das Applet setzt sein Panel-Icon automatisch wieder auf "camera-web" zurück!
            Util.spawn_async(argv, () => {
                if (this.isRecording) {
                    this.isRecording = false;
                    this.set_applet_icon_name("camera-web");
                    this.set_applet_tooltip(APPLET_NAME + " v" + APPLET_VERSION + ": Aufnahme starten (Rechtsklick -> Einrichten für Einstellungen)");
                }
            });
        } else {
            this._stopRecording();
        }
    },

    on_applet_removed_from_panel: function() {
        if (this.isRecording) {
            this._stopRecording();
        }
        if (this.settings) {
            this.settings.finalize();
        }
    }
};

function main(metadata, orientation, panel_height, instance_id) {
    return new VlogRecorderApplet(metadata, orientation, panel_height, instance_id);
}
`;
}

export function generateMetadataJson(): string {
  return `{
    "uuid": ${JSON.stringify(APPLET_UUID)},
    "name": ${JSON.stringify(APPLET_NAME)},
    "version": ${JSON.stringify(APPLET_VERSION)},
    "author": ${JSON.stringify(APPLET_AUTHOR)},
    "description": "Startet und stoppt die Webcam-Aufnahme für Vlogs mit einem Klick (Python3 + GTK3 Echtzeit-Vorschau & HUD-Einstellungsdialog)",
    "icon": "camera-web"
}
`;
}

export function generateInstallSh(): string {
  return `#!/bin/bash
set -e

APPLET_NAME=${JSON.stringify(APPLET_NAME)}
APPLET_VERSION=${JSON.stringify(APPLET_VERSION)}
APPLET_AUTHOR=${JSON.stringify(APPLET_AUTHOR)}
APPLET_UUID=${JSON.stringify(APPLET_UUID)}
TARGET_DIR="$HOME/.local/share/cinnamon/applets/$APPLET_UUID"
SCRIPT_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"

echo "Installiere $APPLET_NAME v$APPLET_VERSION (Autor: $APPLET_AUTHOR) nach: $TARGET_DIR"
mkdir -p "$TARGET_DIR"

cp "$SCRIPT_DIR/applet.js" "$TARGET_DIR/applet.js"
cp "$SCRIPT_DIR/metadata.json" "$TARGET_DIR/metadata.json"
cp "$SCRIPT_DIR/settings-schema.json" "$TARGET_DIR/settings-schema.json"
cp "$SCRIPT_DIR/hud_settings_widget.py" "$TARGET_DIR/hud_settings_widget.py"
cp "$SCRIPT_DIR/vlog_recorder.py" "$TARGET_DIR/vlog_recorder.py"
cp "$SCRIPT_DIR/record.sh" "$TARGET_DIR/record.sh"
chmod +x "$TARGET_DIR/vlog_recorder.py" "$TARGET_DIR/record.sh" "$TARGET_DIR/hud_settings_widget.py"

# Vorhandene Cinnamon-Instanzkonfigurationen mit neuem Schema & Layout abgleichen
# (migriert u.a. hudFields von type:'custom' -> type:'generic' & aktualisiert layout/Optionen)
python3 - <<'PY'
import glob, json, os

uuid = ${JSON.stringify(APPLET_UUID)}
home = os.path.expanduser("~")
schema_path = os.path.join(home, ".local", "share", "cinnamon", "applets", uuid, "settings-schema.json")
if os.path.isfile(schema_path):
    with open(schema_path, "r", encoding="utf-8") as fh:
        schema = json.load(fh)
    cfg_dirs = [
        os.path.join(home, ".config", "cinnamon", "spices", uuid),
        os.path.join(home, ".cinnamon", "configs", uuid),
    ]
    for d in cfg_dirs:
        if not os.path.isdir(d):
            continue
        for p in glob.glob(os.path.join(d, "*.json")):
            try:
                with open(p, "r", encoding="utf-8") as fh:
                    data = json.load(fh)
                if not isinstance(data, dict):
                    continue
                changed = False
                if "layout" in schema and data.get("layout") != schema["layout"]:
                    data["layout"] = schema["layout"]
                    changed = True
                for key, s_entry in schema.items():
                    if key == "layout" or not isinstance(s_entry, dict):
                        continue
                    if key not in data or not isinstance(data.get(key), dict):
                        new_entry = dict(s_entry)
                        new_entry["value"] = s_entry.get("default")
                        data[key] = new_entry
                        changed = True
                    else:
                        cur_val = data[key].get("value", s_entry.get("default"))
                        expected = dict(s_entry)
                        expected["value"] = cur_val
                        if data[key] != expected:
                            data[key] = expected
                            changed = True
                if changed:
                    with open(p, "w", encoding="utf-8") as fh:
                        json.dump(data, fh, indent=4, ensure_ascii=False)
                    print(f"Cinnamon-Instanzkonfiguration aktualisiert: {p}")
            except Exception as e:
                print(f"Hinweis bei {p}: {e}")
PY

echo "Installation abgeschlossen."
echo "Wichtig: Cinnamon-Einstellungsfenster schließen (falls offen) und Cinnamon neu laden (Alt+F2 -> 'r' eingeben -> Enter)."
`;
}

export function generateReadmeTxt(config: OptimizationConfig): string {
  const breakdown = calculateLatencyBreakdown(config);
  const posLabels: Record<HudPosition, string> = {
    'top-left': 'Links oben',
    'top-center': 'Oben mittig',
    'top-right': 'Rechts oben',
    'right-center': 'Rechts mittig',
    'bottom-right': 'Rechts unten',
    'bottom-center': 'Unten mittig',
    'bottom-left': 'Links unten',
    'left-center': 'Links mittig',
  };

  return `${APPLET_NAME.toUpperCase()} v${APPLET_VERSION} — PYTHON 3 + GTK 3 EDITION (${APPLET_UUID})
Autor: ${APPLET_AUTHOR}
========================================================================

ARCHITEKTUR & VORTEILE
----------------------
- Version & Autor:    ${APPLET_NAME} v${APPLET_VERSION} · Autor: ${APPLET_AUTHOR}
- Einstellungsfenster: Kompakte Zeilenabstände, 100 % vertikal scrollbar (Gtk.ScrolledWindow) & Nebeneinander-Ansicht mit dem Livebild
- Vorschau-Skalierung: Frei einstellbare Größe (${config.previewScale} % Standard) + direkt am Fensterrand per Maus ziehbar & per Mausrad skalierbar
- Fensterrahmen-Modus: Ist der Rahmen eingeschaltet, beendet ein Klick auf den Fensterknopf „Schließen“ (X) auch die Aufnahme; ohne Rahmen wie bisher über das Applet-Icon
- Spiegelung (hflip): Livebild horizontal spiegeln (${config.mirrorPreview ? 'Ein' : 'Aus'}) & Aufnahme horizontal spiegeln (${config.mirrorRecording ? 'Ein, HUD bleibt richtig herum lesbar' : 'Aus'})
- Bildformat & Crop:  ${config.videoOrientation === 'portrait' ? 'Portrait (9:16-Crop ohne Drehung)' : 'Landscape (16:9-Querformat)'} + 4-seitiger Einzel-Crop (Oben ${config.cropTop}%, Unten ${config.cropBottom}%, Links ${config.cropLeft}%, Rechts ${config.cropRight}% — HUD wandert automatisch mit)
- HUD- & REC-Position: HUD: ${posLabels[config.hudPosition]} (8 Positionen: Ecken & Seitenmitten) | REC: ${posLabels[config.recPosition]}
- HUD-Farben:       Hintergrund: ${config.hudBgColor} (${config.hudBgTransparency} % Transparenz) | Titel: ${config.hudLabelColor} | Werte: ${config.hudValueColor}
- HUD-Editor:       Eigene Felder per "+"-Button, Reihenfolge per Drag & Drop
- HUD-Typografie:   Titel-Schrift: ${config.hudLabelFont}, Wert-Schrift: ${config.hudValueFont}, Größe: ${config.hudFontSize} px, Zeilenabstand: ${config.hudLineSpacing} px
- HUD-Audio-Pegel:  ${config.hudAudioVisualizer === 'off' ? 'Ausgeschaltet' : `${config.hudAudioVisualizer} (${config.hudAudioVizTarget === 'both' ? 'Aufnahme & Livebild' : 'Nur im Livebild'}, Oszilloskop-Empfindlichkeit: ${config.hudWaveformSensitivity} %)`}
- Video-Metadaten:  Titel "Videologaufnahme vom <Tag>. <Monat> <Jahr> um <HH:MM> Uhr" + realer Benutzername als Künstler/Autor/Ersteller
- Live-Vorschau:    ${config.previewEngine === 'gtk3-cairo' ? 'Natives Python3 + GTK3 + Cairo Fenster (frei skalierbar)' : 'ffplay MJPEG-Fallback'}
- Aufnahme & Format: Absturzsichere MKV-Aufnahme — Endformat: .${config.outputFormat} (${config.outputFormat === 'mkv' ? 'direkt ohne Remux' : 'verlustfreies Blitz-Remux'})
- Video-Kompression: H.264 CRF ${config.videoCrf} (per Schieberegler von CRF 10 bis CRF 40 einstellbar)
- Audio-Sync-Offset: ${config.audioSyncOffsetMs >= 0 ? '+' : ''}${config.audioSyncOffsetMs} ms (direkt im Cinnamon-Einstellungsfenster änderbar)
- Live-Transport:   bufsize=0 + os.read() + -avioflags direct (kein Pipe-Pufferstau)
- Geschätzte Latenz: ca. ${breakdown.totalOptimizedMs} ms (statt ca. ${breakdown.totalOriginalMs} ms)
- Keine pip-Pakete nötig (nutzt vorinstalliertes python3-gi / GTK3 von Linux Mint Cinnamon)
- Diagnose-Log:     /tmp/vlog_recorder.log

INSTALLATION UNTER LINUX MINT / CINNAMON
----------------------------------------
Option A (Automatisch via Skript):
  1. ZIP-Archiv entpacken (${APPLET_ZIP_FILENAME})
  2. Im entpackten Ordner "${APPLET_UUID}/" ausführen:
     chmod +x install.sh && ./install.sh
  3. Cinnamon neu laden: Alt+F2 -> "r" -> Enter
  4. Applet „${APPLET_NAME}“ in den Cinnamon-Applets zum Panel hinzufügen.
     Rechtsklick auf das Kamera-Symbol im Panel -> "Einrichten..." öffnet die Einstellungen inkl. HUD-Reiter.

Option B (Manuell):
  1. applet.js, metadata.json, settings-schema.json, hud_settings_widget.py, vlog_recorder.py und record.sh kopieren nach:
     ~/.local/share/cinnamon/applets/${APPLET_UUID}/
  2. Rechte setzen:
     chmod +x ~/.local/share/cinnamon/applets/${APPLET_UUID}/vlog_recorder.py
     chmod +x ~/.local/share/cinnamon/applets/${APPLET_UUID}/hud_settings_widget.py
     chmod +x ~/.local/share/cinnamon/applets/${APPLET_UUID}/record.sh
  3. Cinnamon neu laden: Alt+F2 -> "r" -> Enter
`;
}



