---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: better virtual machines, working autostart and fixes"
description: "ARGVUS 0.1.1 uses the 3D acceleration of virtual machines, starts your autostart applications at login and fixes the login screen, wallpaper, avatar and translations."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** is available. It is a maintenance release that came out of a review of every ARGVUS project, with a focus on virtual machines. It updates 50 packages.

To update, run:

```sh
sudo pacman -Syu
```

Then log out and log in again, so that the session starts with the new version.

## Virtual machines

- **3D acceleration is now used.** Until now, applications in a virtual machine were always drawn by the CPU, even when the virtual machine offered 3D acceleration. ARGVUS now checks the graphics device and uses the CPU only when there is no acceleration.
- **You can choose the renderer.** Set `ARGVUS_VM_RENDERING` to `software` or `hardware` in `/etc/environment` if the automatic choice does not work for you.
- **The wallpaper appears without 3D acceleration.** It could be missing in those virtual machines.
- **Screen recording explains itself.** Recording needs a GPU. Without one, ARGVUS now says so and suggests turning on 3D acceleration.
- **VirtualBox guest tools start with the session** when they are installed. `argvus-desktop` also suggests the guest packages of other hypervisors.

We tested these changes in QEMU/KVM, with and without 3D acceleration. VirtualBox, VMware and Hyper-V have not been tested yet, so reports are welcome. See the [virtual machines guide](https://argvus.orbitbits.com/docs/user-guide/virtual-machines/).

## Autostart applications

The **Autostart** page of the Control Center now has an effect: the applications you enable there start when you log in. Applications that come from the system stay off until you enable them, so nothing new starts without your choice.

## Fixes

- **Login screen:** the desktop portals no longer start, and crash, at the login screen.
- **Wallpaper:** if the wallpaper program stops with an error, another one takes its place.
- **Control Panel:** the avatar button opens the file dialog and no longer depends on `kdialog`. Its messages no longer appear in Portuguese in every language.
- **Boot splash:** an update keeps the Plymouth theme you chose, instead of going back to the ARGVUS one.
- **ARGVUS AI:** damaged translations were repaired, and the Codex icon appears again.

## Package versions

Every package below is now at version **0.1.1**, except `argvus-boot-splash`, which is at **0.1.4** because of its own version history.

| Packages | What changed |
| --- | --- |
| `argvus` | Virtual machine detection, autostart, recording message and login screen fix |
| `argvus-session` | 3D acceleration, autostart, VirtualBox guest tools and wallpaper fallback |
| `argvus-hyprland`, `argvus-appearance` | Graphics and wallpaper in virtual machines |
| `argvus-shell` | Avatar button and its messages |
| `argvus-ai` | Translations and Codex icon |
| `argvus-boot-splash` (0.1.4) | Keeps your Plymouth theme on updates |
| `argvus-desktop` | Suggests the guest packages of each hypervisor |
| `argvus-display` | Fix in the conversion of monitor settings |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Rebuilt with the shared code of ARGVUS 0.1.1 |
| `argvus-wallpapers` and 31 themes | Packaging maintenance, with no visual change |

The other ARGVUS packages did not change and stay at 0.1.0.

Found a problem? Tell us in the [ARGVUS repository](https://github.com/argvus/argvus/issues). Thank you for using ARGVUS.
