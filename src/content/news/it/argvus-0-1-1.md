---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: macchine virtuali migliori, avvio automatico funzionante e correzioni"
description: "ARGVUS 0.1.1 usa l’accelerazione 3D delle macchine virtuali, apre le applicazioni in avvio automatico all’accesso e corregge la schermata di accesso, lo sfondo, l’avatar e le traduzioni."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** è disponibile. È una versione di manutenzione, nata da una revisione di tutti i progetti di ARGVUS, con particolare attenzione alle macchine virtuali. Aggiorna 50 pacchetti.

Per aggiornare, esegui:

```sh
sudo pacman -Syu
```

Poi esci dalla sessione e accedi di nuovo, in modo che si avvii con la nuova versione.

## Macchine virtuali

- **Ora viene usata l’accelerazione 3D.** Finora le applicazioni in una macchina virtuale erano sempre disegnate dalla CPU, anche quando la macchina virtuale offriva l’accelerazione 3D. Ora ARGVUS controlla il dispositivo grafico e usa la CPU solo quando l’accelerazione manca.
- **Puoi scegliere il renderer.** Imposta `ARGVUS_VM_RENDERING` su `software` o `hardware` in `/etc/environment` se la scelta automatica non funziona nel tuo caso.
- **Lo sfondo appare anche senza accelerazione 3D.** In quelle macchine virtuali poteva mancare.
- **La registrazione dello schermo spiega il problema.** La registrazione richiede una GPU. Se manca, ora ARGVUS lo segnala e suggerisce di attivare l’accelerazione 3D.
- **Gli strumenti guest di VirtualBox si avviano con la sessione** quando sono installati. `argvus-desktop` suggerisce anche i pacchetti guest di altri hypervisor.

Abbiamo provato queste modifiche in QEMU/KVM, con e senza accelerazione 3D. VirtualBox, VMware e Hyper-V non sono ancora stati provati, quindi le segnalazioni sono benvenute. Consulta la [guida alle macchine virtuali](https://argvus.orbitbits.com/it/docs/user-guide/virtual-machines/).

## Avvio automatico

La pagina **Avvio automatico** del Centro di controllo ora ha effetto: le applicazioni che attivi lì si aprono all’accesso. Le applicazioni fornite dal sistema restano disattivate finché non le attivi, quindi nulla di nuovo si apre senza la tua scelta.

## Correzioni

- **Schermata di accesso:** i portali del desktop non si avviano più, e non vanno più in crash, nella schermata di accesso.
- **Sfondo:** se il programma dello sfondo si interrompe per un errore, un altro prende il suo posto.
- **Pannello di controllo:** il pulsante dell’avatar apre il selettore di file e non dipende più da `kdialog`. I suoi messaggi non appaiono più in portoghese in tutte le lingue.
- **Schermata di avvio:** un aggiornamento mantiene il tema Plymouth che hai scelto, invece di tornare a quello di ARGVUS.
- **ARGVUS AI:** le traduzioni danneggiate sono state riparate e l’icona di Codex è di nuovo visibile.

## Versioni dei pacchetti

Tutti i pacchetti elencati sono ora alla versione **0.1.1**, tranne `argvus-boot-splash`, che è alla **0.1.4** per via della propria cronologia delle versioni.

| Pacchetti | Cosa è cambiato |
| --- | --- |
| `argvus` | Rilevamento delle macchine virtuali, avvio automatico, messaggio della registrazione e correzione della schermata di accesso |
| `argvus-session` | Accelerazione 3D, avvio automatico, strumenti guest di VirtualBox e alternativa per lo sfondo |
| `argvus-hyprland`, `argvus-appearance` | Grafica e sfondo nelle macchine virtuali |
| `argvus-shell` | Pulsante dell’avatar e relativi messaggi |
| `argvus-ai` | Traduzioni e icona di Codex |
| `argvus-boot-splash` (0.1.4) | Mantiene il tuo tema Plymouth durante gli aggiornamenti |
| `argvus-desktop` | Suggerisce i pacchetti guest di ogni hypervisor |
| `argvus-display` | Correzione nella conversione delle impostazioni dei monitor |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Ricompilati con il codice condiviso di ARGVUS 0.1.1 |
| `argvus-wallpapers` e 31 temi | Manutenzione della pacchettizzazione, senza modifiche visive |

Gli altri pacchetti di ARGVUS non sono cambiati e restano alla versione 0.1.0.

Hai trovato un problema? Segnalalo nel [repository di ARGVUS](https://github.com/argvus/argvus/issues). Grazie per usare ARGVUS.
