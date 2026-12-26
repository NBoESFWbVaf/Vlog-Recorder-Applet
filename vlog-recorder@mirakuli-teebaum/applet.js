const Applet = imports.ui.applet;
const Settings = imports.ui.settings;
const Util = imports.misc.util;
const GLib = imports.gi.GLib;

const APPLET_NAME = "Vlog-Recorder";
const APPLET_VERSION = "0.6.0";
const APPLET_AUTHOR = "Mirakuli Teebaum";
const APPLET_UUID = "vlog-recorder@mirakuli-teebaum";
const PID_FILE = "/tmp/vlog_recorder.pid";
const DEFAULT_HUD_FIELDS = [{"enabled":true,"label":"Name:","value":"{name}"},{"enabled":true,"label":"Datum:","value":"{date}"},{"enabled":true,"label":"Uhrzeit:","value":"{time}"},{"enabled":true,"label":"OS:","value":"{os}"}];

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
                dir = decodeURIComponent(dir.replace(/^file:\/\//, ""));
            }
        }
        if (dir.startsWith("~/")) {
            dir = GLib.get_home_dir() + dir.slice(1);
        }
        dir = dir.replace(/\/+$/, "");
        return dir || (GLib.get_home_dir() + "/Videos");
    },

    _resolveOutputFormat: function() {
        let fmt = String(this._getSetting("outputFormat", "mkv")).toLowerCase();
        if (fmt === "mkv" || fmt === "mp4" || fmt === "mov") {
            return fmt;
        }
        return "mkv";
    },

    _resolveVideoOrientation: function() {
        let orient = String(this._getSetting("videoOrientation", "landscape")).toLowerCase();
        return orient === "portrait" ? "portrait" : "landscape";
    },

    _resolveHudPosition: function() {
        let pos = String(this._getSetting("hudPosition", "bottom-left"));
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
        let pos = String(this._getSetting("recPosition", "top-left"));
        if (pos === "top-left" || pos === "top-right" || pos === "bottom-right" || pos === "bottom-left") {
            return pos;
        }
        return "top-left";
    },

    _resolveHudAudioVisualizer: function() {
        let viz = String(this._getSetting("hudAudioVisualizer", "vu-bars"));
        if (viz === "vu-bars" || viz === "waveform" || viz === "hybrid" || viz === "off") {
            return viz;
        }
        return "vu-bars";
    },

    _resolveHudAudioVizTarget: function() {
        let tgt = String(this._getSetting("hudAudioVizTarget", "both"));
        return tgt === "preview-only" ? "preview-only" : "both";
    },

    _stopRecording: function() {
        this.isRecording = false;
        this.set_applet_icon_name("camera-web");
        this.set_applet_tooltip(APPLET_NAME + " v" + APPLET_VERSION + ": Aufnahme starten (Rechtsklick -> Einrichten für Einstellungen)");

        // Sendet genau ein sauberes SIGTERM an vlog_recorder.py.
        // Python schließt das GTK-Fenster sofort, finalisiert die MKV-Aufnahme per SIGINT
        // und remuxt sie nur dann, wenn in den Einstellungen ein anderes Endformat gewählt wurde.
        let stopCmd = `bash -c 'if [ -f "${PID_FILE}" ]; then kill -TERM "$(cat "${PID_FILE}")" 2>/dev/null; else pkill -TERM -f "vlog-recorder@mirakuli-teebaum/vlog_recorder.py"; fi'`;
        Util.spawnCommandLine(stopCmd);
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
            let fontSize = Math.round(Number(this._getSetting("hudFontSize", 12)));
            if (!Number.isFinite(fontSize) || fontSize < 8 || fontSize > 36) {
                fontSize = 12;
            }
            let lineSpacing = Math.round(Number(this._getSetting("hudLineSpacing", 4)));
            if (!Number.isFinite(lineSpacing) || lineSpacing < 0 || lineSpacing > 24) {
                lineSpacing = 4;
            }
            let bgTransparency = Math.round(Number(this._getSetting("hudBgTransparency", 54)));
            if (!Number.isFinite(bgTransparency) || bgTransparency < 0 || bgTransparency > 100) {
                bgTransparency = 54;
            }
            let previewScale = Math.round(Number(this._getSetting("previewScale", 55)));
            if (!Number.isFinite(previewScale) || previewScale < 25 || previewScale > 150) {
                previewScale = 55;
            }
            let videoCrf = Math.round(Number(this._getSetting("videoCrf", 23)));
            if (!Number.isFinite(videoCrf) || videoCrf < 10 || videoCrf > 40) {
                videoCrf = 23;
            }
            let cropTop = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropTop", 0)) || 0)));
            let cropBottom = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropBottom", 0)) || 0)));
            let cropLeft = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropLeft", 0)) || 0)));
            let cropRight = Math.max(0, Math.min(40, Math.round(Number(this._getSetting("cropRight", 0)) || 0)));
            let waveformSensitivity = Math.round(Number(this._getSetting("hudWaveformSensitivity", 220)));
            if (!Number.isFinite(waveformSensitivity) || waveformSensitivity < 50 || waveformSensitivity > 1000) {
                waveformSensitivity = 220;
            }

            let scriptPath = this.appletPath + "/vlog_recorder.py";
            let argv = [
                "python3",
                scriptPath,
                targetPath,
                "--instance-id", this.instanceId,
                "--video-device", String(this._getSetting("videoDevice", "/dev/video0")),
                "--resolution", String(this._getSetting("resolution", "1280x720")),
                "--video-orientation", this._resolveVideoOrientation(),
                "--crop-top", String(cropTop),
                "--crop-bottom", String(cropBottom),
                "--crop-left", String(cropLeft),
                "--crop-right", String(cropRight),
                "--framerate", String(this._getSetting("framerate", 30)),
                "--preview-scale", String(previewScale),
                "--mirror-preview", this._getSetting("mirrorPreview", true) !== false ? "1" : "0",
                "--mirror-recording", this._getSetting("mirrorRecording", true) !== false ? "1" : "0",
                "--video-crf", String(videoCrf),
                "--audio-source", String(this._getSetting("audioSource", "default")),
                "--audio-offset-ms", String(Math.round(Number(this._getSetting("audioSyncOffsetMs", 120)) || 0)),
                "--output-format", ext,
                "--preview-engine", String(this._getSetting("previewEngine", "gtk3-cairo")),
                "--x264-zerolatency", this._getSetting("x264ZeroLatency", true) ? "1" : "0",
                "--borderless", this._getSetting("borderlessWindow", true) ? "1" : "0",
                "--always-on-top", this._getSetting("alwaysOnTop", true) ? "1" : "0",
                "--draggable", this._getSetting("draggableWindow", true) ? "1" : "0",
                "--hud-position", this._resolveHudPosition(),
                "--rec-position", this._resolveRecPosition(),
                "--hud-bg-color", String(this._getSetting("hudBgColor", "#000000")),
                "--hud-bg-transparency", String(bgTransparency),
                "--hud-label-color", String(this._getSetting("hudLabelColor", "#ff6666")),
                "--hud-value-color", String(this._getSetting("hudValueColor", "#ffffff")),
                "--hud-label-font", String(this._getSetting("hudLabelFont", "DejaVu Sans Mono")),
                "--hud-value-font", String(this._getSetting("hudValueFont", "DejaVu Sans Mono")),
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
