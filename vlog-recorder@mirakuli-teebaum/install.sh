#!/bin/bash
set -e

APPLET_NAME="Vlog-Recorder"
APPLET_VERSION="0.6.0"
APPLET_AUTHOR="Mirakuli Teebaum"
APPLET_UUID="vlog-recorder@mirakuli-teebaum"
TARGET_DIR="$HOME/.local/share/cinnamon/applets/$APPLET_UUID"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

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

uuid = "vlog-recorder@mirakuli-teebaum"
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
