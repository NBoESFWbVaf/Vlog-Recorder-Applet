#!/usr/bin/env python3
"""
Natives Cinnamon-Einstellungs-Widget für den Reiter "HUD" (Vlog-Recorder v0.6.0 / vlog-recorder@mirakuli-teebaum — Autor: Mirakuli Teebaum).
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
