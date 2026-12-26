const Applet = imports.ui.applet;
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
            Util.spawnCommandLine(`"${scriptPath}" "${targetPath}"`);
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
