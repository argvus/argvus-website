---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: bessere virtuelle Maschinen, funktionierender Autostart und Korrekturen"
description: "ARGVUS 0.1.1 nutzt die 3D-Beschleunigung virtueller Maschinen, startet Ihre Autostart-Anwendungen bei der Anmeldung und behebt Fehler bei Anmeldebildschirm, Hintergrundbild, Avatar und Übersetzungen."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** ist verfügbar. Es ist eine Wartungsversion, die aus einer Überprüfung aller ARGVUS-Projekte hervorgegangen ist, mit Schwerpunkt auf virtuellen Maschinen. Sie aktualisiert 50 Pakete.

Führen Sie zum Aktualisieren Folgendes aus:

```sh
sudo pacman -Syu
```

Melden Sie sich danach ab und wieder an, damit die Sitzung mit der neuen Version startet.

## Virtuelle Maschinen

- **Die 3D-Beschleunigung wird jetzt genutzt.** Bisher wurden Anwendungen in einer virtuellen Maschine immer von der CPU gezeichnet, selbst wenn diese 3D-Beschleunigung bot. ARGVUS prüft jetzt das Grafikgerät und verwendet die CPU nur, wenn keine Beschleunigung vorhanden ist.
- **Sie können den Renderer wählen.** Setzen Sie `ARGVUS_VM_RENDERING` in `/etc/environment` auf `software` oder `hardware`, falls die automatische Auswahl bei Ihnen nicht funktioniert.
- **Das Hintergrundbild erscheint auch ohne 3D-Beschleunigung.** In solchen virtuellen Maschinen konnte es fehlen.
- **Die Bildschirmaufnahme nennt den Grund.** Die Aufnahme benötigt eine GPU. Fehlt sie, weist ARGVUS jetzt darauf hin und schlägt vor, die 3D-Beschleunigung einzuschalten.
- **Die VirtualBox-Gastwerkzeuge starten mit der Sitzung**, wenn sie installiert sind. `argvus-desktop` schlägt außerdem die Gastpakete anderer Hypervisoren vor.

Wir haben diese Änderungen in QEMU/KVM getestet, mit und ohne 3D-Beschleunigung. VirtualBox, VMware und Hyper-V wurden noch nicht getestet; Rückmeldungen sind willkommen. Lesen Sie den [Leitfaden zu virtuellen Maschinen](https://argvus.orbitbits.com/de/docs/user-guide/virtual-machines/).

## Autostart

Die Seite **Autostart** der Einstellungszentrale ist jetzt wirksam: Die Anwendungen, die Sie dort aktivieren, starten bei der Anmeldung. Vom System mitgelieferte Anwendungen bleiben ausgeschaltet, bis Sie sie aktivieren. So startet nichts Neues ohne Ihre Entscheidung.

## Korrekturen

- **Anmeldebildschirm:** Die Desktop-Portale starten auf dem Anmeldebildschirm nicht mehr und stürzen dort auch nicht mehr ab.
- **Hintergrundbild:** Wenn das Programm für das Hintergrundbild mit einem Fehler endet, übernimmt ein anderes.
- **Kontrollzentrum:** Die Avatar-Schaltfläche öffnet die Dateiauswahl und hängt nicht mehr von `kdialog` ab. Ihre Meldungen erscheinen nicht mehr in allen Sprachen auf Portugiesisch.
- **Startbildschirm:** Eine Aktualisierung behält das von Ihnen gewählte Plymouth-Thema bei, statt zum ARGVUS-Thema zurückzukehren.
- **ARGVUS AI:** Beschädigte Übersetzungen wurden repariert, und das Codex-Symbol wird wieder angezeigt.

## Paketversionen

Alle folgenden Pakete haben jetzt die Version **0.1.1**, außer `argvus-boot-splash`, das wegen seiner eigenen Versionsgeschichte die Version **0.1.4** hat.

| Pakete | Was sich geändert hat |
| --- | --- |
| `argvus` | Erkennung virtueller Maschinen, Autostart, Hinweis bei der Aufnahme und Korrektur des Anmeldebildschirms |
| `argvus-session` | 3D-Beschleunigung, Autostart, VirtualBox-Gastwerkzeuge und Ersatz für das Hintergrundbild |
| `argvus-hyprland`, `argvus-appearance` | Grafik und Hintergrundbild in virtuellen Maschinen |
| `argvus-shell` | Avatar-Schaltfläche und ihre Meldungen |
| `argvus-ai` | Übersetzungen und Codex-Symbol |
| `argvus-boot-splash` (0.1.4) | Behält Ihr Plymouth-Thema bei Aktualisierungen bei |
| `argvus-desktop` | Schlägt die Gastpakete jedes Hypervisors vor |
| `argvus-display` | Korrektur bei der Umwandlung der Monitoreinstellungen |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Mit dem gemeinsamen Code von ARGVUS 0.1.1 neu gebaut |
| `argvus-wallpapers` und 31 Themen | Pflege der Paketierung, ohne sichtbare Änderung |

Die übrigen ARGVUS-Pakete haben sich nicht geändert und bleiben bei Version 0.1.0.

Haben Sie ein Problem gefunden? Melden Sie es im [ARGVUS-Repository](https://github.com/argvus/argvus/issues). Vielen Dank, dass Sie ARGVUS verwenden.
