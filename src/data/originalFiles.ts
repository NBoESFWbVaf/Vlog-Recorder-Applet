export const ORIGINAL_APPLET_JS = `const Applet = imports.ui.applet;
const Util = imports.misc.util;
const GLib = imports.gi.GLib;

function VlogRecorderApplet(orientation, panel_height, instance_id) {
    this._init(orientation, panel_height, instance_id);
}

VlogRecorderApplet.prototype = {
    __proto__: Applet.IconApplet.prototype,

    _init: function(orientation, panel_height, instance_id) {
        Applet.IconApplet.prototype._init.call(this, orientation, panel_height, instance_id);
        this.isRecording = false;
        this.set_applet_icon_name("camera-web");
        this.set_applet_tooltip("Vlog Aufnahme starten");
    },

    on_applet_clicked: function() {
        if (!this.isRecording) {
            this.isRecording = true;
            this.set_applet_icon_name("media-record");
            this.set_applet_tooltip("Vlog AUFNAHME LÄUFT... (Klicken zum Stoppen)");

            let date = new Date();
            let yyyy = date.getFullYear();
            let mm = String(date.getMonth() + 1).padStart(2, '0');
            let dd = String(date.getDate()).padStart(2, '0');
            let hh = String(date.getHours()).padStart(2, '0');
            let ii = String(date.getMinutes()).padStart(2, '0');
            let targetPath = GLib.get_home_dir() + "/Videos/Vlog_" + yyyy + "-" + mm + "-" + dd + "_" + hh + "-" + ii + ".mp4";

            let scriptPath = GLib.get_home_dir() + "/.local/share/cinnamon/applets/vlog-recorder@creator/record.sh";
            Util.spawnCommandLine(\`"\${scriptPath}" "\${targetPath}"\`);
        } else {
            this.isRecording = false;
            this.set_applet_icon_name("camera-web");
            this.set_applet_tooltip("Vlog Aufnahme starten");
            
            // Schließt radikal alle mit dem Skript gestarteten ffmpeg- und ffplay-Instanzen
            Util.spawnCommandLine("pkill -f record.sh");
            Util.spawnCommandLine("killall ffplay");
            Util.spawnCommandLine("killall ffmpeg");
        }
    }
};

function main(metadata, orientation, panel_height, instance_id) {
    return new VlogRecorderApplet(orientation, panel_height, instance_id);
}
`;

export const ORIGINAL_METADATA_JSON = `{
    "uuid": "vlog-recorder@creator",
    "name": "Vlog Recorder",
    "description": "Startet und stoppt die Webcam-Aufnahme für Vlogs mit einem Klick",
    "icon": "camera-web"
}
`;

export const ORIGINAL_RECORD_SH = `#!/bin/bash
TARGET_PATH="$1"

export DISPLAY=:0

# 1. Den absoluten Pfad zur systemweiten Standard-Mono-Schriftart ermitteln
MONO_FONT=$(fc-match -f "%{file}" monospace)

# 2. Zwei separate temporäre Textdateien definieren
FILE_LABELS="/tmp/vlog_labels.txt"
FILE_VALUES="/tmp/vlog_values.txt"

# 3. Systemnamen auslesen
OS_NAME=$(cat /etc/os-release | grep "PRETTY_NAME" | cut -d= -f2 | tr -d '"')

# 4. Den ECHTEN Vor- und Nachnamen des Benutzers aus dem System auslesen
REAL_NAME=$(getent passwd "$USER" | cut -d: -f5 | cut -d, -f1)
if [ -z "$REAL_NAME" ]; then
    REAL_NAME=$USER
fi

# 5. Hintergrund-Schleife für die Textaktualisierung
(
  export LC_TIME=de_DE.UTF-8
  while true; do
    AKTUELLES_DATUM=$(date +"%a, %d. %B %Y")
    AKTUELL_UHRZEIT=$(date +"%H:%M:%S %Z")
    
    echo -e "Name:\\nDatum:\\nUhrzeit:\\nOS:" > "$FILE_LABELS"
    
    echo -e "$REAL_NAME" > "$FILE_VALUES"
    echo -e "$AKTUELLES_DATUM" >> "$FILE_VALUES"
    echo -e "$AKTUELL_UHRZEIT" >> "$FILE_VALUES"
    echo -e "$OS_NAME" >> "$FILE_VALUES"
    sleep 1
  done
) &
LOOP_PID=$!

# 6. Hintergrund-Wächter: Wartet auf das Fenster, entzieht ihm die Knöpfe und fixiert es
(
  for i in {1..50}; do
    WID=$(xdotool search --name "Vlog-Vorschau" 2>/dev/null | head -n 1)
    if [ ! -z "$WID" ]; then
      xprop -id "$WID" -f _MOTIF_WM_HINTS 32c -set _MOTIF_WM_HINTS "0x2, 0x0, 0x0, 0x0, 0x0"
      wmctrl -i -r "$WID" -b add,above
      break
    fi
    sleep 0.1
  done
) &

# 7. Der hochoptimierte ffmpeg-Aufruf mit Deinen exakten Einstellungen.
# TUNING IN DER LETZTEN ZEILE: "-fflags nobuffer+fastseek -vf setpts=0" drückt die Latenz der Pipe auf 0ms!

ffmpeg -y -thread_queue_size 1024 -f v4l2 -framerate 30 -video_size 1280x720 -input_format mjpeg -i /dev/video0 \\
  -thread_queue_size 1024 -f pulse -i default \\
  -filter_complex "[0:v]split=2[cam1][cam2]; \\
  [cam1]drawtext=fontfile='$MONO_FONT':textfile='$FILE_LABELS':fontcolor=0xff6666:fontsize=11:box=1:boxcolor=black@0.4:boxborderw=4:x=10:y=h-65,\\
  drawtext=fontfile='$MONO_FONT':textfile='$FILE_VALUES':reload=1:fontcolor=white:fontsize=11:x=70:y=h-65[aufnahme]; \\
  [cam2]hflip[vorspiegel]; \\
  [vorspiegel]drawtext=fontfile='$MONO_FONT':textfile='$FILE_LABELS':fontcolor=0xff6666:fontsize=11:box=1:boxcolor=black@0.4:boxborderw=4:x=10:y=h-65,\\
  drawtext=fontfile='$MONO_FONT':textfile='$FILE_VALUES':reload=1:fontcolor=white:fontsize=11:x=70:y=h-65,\\
  drawtext=fontfile='$MONO_FONT':text='● REC':fontcolor=red:fontsize=18:x=30:y=30,\\
  drawtext=fontfile=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf:text='%{eif\\:4-t\\:d}':fontcolor=white:fontsize=160:box=1:boxcolor=black@0.6:boxborderw=40:x=(w-text_w)/2:y=(h-text_h)/2:enable='lt(t,3)'[vorschau]" \\
  -map "[aufnahme]" -c:v libx264 -pix_fmt yuv420p -preset ultrafast -map 1:a -c:a aac "$TARGET_PATH" \\
  -map "[vorschau]" -c:v rawvideo -pix_fmt yuv420p -f nut - | \\
  ffplay -probesize 32 -analyzeduration 0 -fflags nobuffer+fastseek -flags low_delay -framedrop -an -window_title "Vlog-Vorschau" -x 1280 -y 720 -vf "setpts=0" -

# Aufräumen nach dem Beenden
kill $LOOP_PID
rm -f "$FILE_LABELS"
rm -f "$FILE_VALUES"
`;
