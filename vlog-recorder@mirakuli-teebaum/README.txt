VLOG-RECORDER v0.6.0 — PYTHON 3 + GTK 3 EDITION (vlog-recorder@mirakuli-teebaum)
Autor: Mirakuli Teebaum
========================================================================

ARCHITEKTUR & VORTEILE
----------------------
- Version & Autor:    Vlog-Recorder v0.6.0 · Autor: Mirakuli Teebaum
- Einstellungsfenster: Kompakte Zeilenabstände, 100 % vertikal scrollbar (Gtk.ScrolledWindow) & Nebeneinander-Ansicht mit dem Livebild
- Vorschau-Skalierung: Frei einstellbare Größe (55 % Standard) + direkt am Fensterrand per Maus ziehbar & per Mausrad skalierbar
- Fensterrahmen-Modus: Ist der Rahmen eingeschaltet, beendet ein Klick auf den Fensterknopf „Schließen“ (X) auch die Aufnahme; ohne Rahmen wie bisher über das Applet-Icon
- Spiegelung (hflip): Livebild horizontal spiegeln (Ein) & Aufnahme horizontal spiegeln (Ein, HUD bleibt richtig herum lesbar)
- Bildformat & Crop:  Landscape (16:9-Querformat) + 4-seitiger Einzel-Crop (Oben 0%, Unten 0%, Links 0%, Rechts 0% — HUD wandert automatisch mit)
- HUD- & REC-Position: HUD: Links unten (8 Positionen: Ecken & Seitenmitten) | REC: Links oben
- HUD-Farben:       Hintergrund: #000000 (54 % Transparenz) | Titel: #ff6666 | Werte: #ffffff
- HUD-Editor:       Eigene Felder per "+"-Button, Reihenfolge per Drag & Drop
- HUD-Typografie:   Titel-Schrift: DejaVu Sans Mono, Wert-Schrift: DejaVu Sans Mono, Größe: 12 px, Zeilenabstand: 4 px
- HUD-Audio-Pegel:  vu-bars (Aufnahme & Livebild, Oszilloskop-Empfindlichkeit: 220 %)
- Video-Metadaten:  Titel "Videologaufnahme vom <Tag>. <Monat> <Jahr> um <HH:MM> Uhr" + realer Benutzername als Künstler/Autor/Ersteller
- Live-Vorschau:    Natives Python3 + GTK3 + Cairo Fenster (frei skalierbar)
- Aufnahme & Format: Absturzsichere MKV-Aufnahme — Endformat: .mkv (direkt ohne Remux)
- Video-Kompression: H.264 CRF 23 (per Schieberegler von CRF 10 bis CRF 40 einstellbar)
- Audio-Sync-Offset: +120 ms (direkt im Cinnamon-Einstellungsfenster änderbar)
- Live-Transport:   bufsize=0 + os.read() + -avioflags direct (kein Pipe-Pufferstau)
- Geschätzte Latenz: ca. 48 ms (statt ca. 2135 ms)
- Keine pip-Pakete nötig (nutzt vorinstalliertes python3-gi / GTK3 von Linux Mint Cinnamon)
- Diagnose-Log:     /tmp/vlog_recorder.log

INSTALLATION UNTER LINUX MINT / CINNAMON
----------------------------------------
Option A (Automatisch via Skript):
  1. ZIP-Archiv entpacken (vlog-recorder@mirakuli-teebaum-v0.6.0.zip)
  2. Im entpackten Ordner "vlog-recorder@mirakuli-teebaum/" ausführen:
     chmod +x install.sh && ./install.sh
  3. Cinnamon neu laden: Alt+F2 -> "r" -> Enter
  4. Applet „Vlog-Recorder“ in den Cinnamon-Applets zum Panel hinzufügen.
     Rechtsklick auf das Kamera-Symbol im Panel -> "Einrichten..." öffnet die Einstellungen inkl. HUD-Reiter.

Option B (Manuell):
  1. applet.js, metadata.json, settings-schema.json, hud_settings_widget.py, vlog_recorder.py und record.sh kopieren nach:
     ~/.local/share/cinnamon/applets/vlog-recorder@mirakuli-teebaum/
  2. Rechte setzen:
     chmod +x ~/.local/share/cinnamon/applets/vlog-recorder@mirakuli-teebaum/vlog_recorder.py
     chmod +x ~/.local/share/cinnamon/applets/vlog-recorder@mirakuli-teebaum/hud_settings_widget.py
     chmod +x ~/.local/share/cinnamon/applets/vlog-recorder@mirakuli-teebaum/record.sh
  3. Cinnamon neu laden: Alt+F2 -> "r" -> Enter
