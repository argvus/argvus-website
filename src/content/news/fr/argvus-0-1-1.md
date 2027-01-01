---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1 : de meilleures machines virtuelles, un démarrage automatique fonctionnel et des corrections"
description: "ARGVUS 0.1.1 utilise l’accélération 3D des machines virtuelles, ouvre vos applications de démarrage automatique à la connexion et corrige l’écran de connexion, le fond d’écran, l’avatar et les traductions."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** est disponible. Il s’agit d’une version de maintenance, issue d’une revue de tous les projets ARGVUS, axée sur les machines virtuelles. Elle met à jour 50 paquets.

Pour mettre à jour, exécutez :

```sh
sudo pacman -Syu
```

Déconnectez-vous ensuite, puis reconnectez-vous, afin que la session démarre avec la nouvelle version.

## Machines virtuelles

- **L’accélération 3D est désormais utilisée.** Jusqu’ici, les applications d’une machine virtuelle étaient toujours dessinées par le processeur, même lorsque celle-ci proposait l’accélération 3D. ARGVUS vérifie maintenant le périphérique graphique et n’utilise le processeur qu’en l’absence d’accélération.
- **Vous pouvez choisir le moteur de rendu.** Définissez `ARGVUS_VM_RENDERING` sur `software` ou `hardware` dans `/etc/environment` si le choix automatique ne vous convient pas.
- **Le fond d’écran s’affiche sans accélération 3D.** Il pouvait être absent dans ces machines virtuelles.
- **L’enregistrement d’écran explique le problème.** L’enregistrement nécessite un GPU. En son absence, ARGVUS le signale désormais et suggère d’activer l’accélération 3D.
- **Les outils invités de VirtualBox démarrent avec la session** lorsqu’ils sont installés. `argvus-desktop` suggère aussi les paquets invités d’autres hyperviseurs.

Nous avons testé ces changements dans QEMU/KVM, avec et sans accélération 3D. VirtualBox, VMware et Hyper-V n’ont pas encore été testés : vos retours sont les bienvenus. Consultez le [guide des machines virtuelles](https://argvus.orbitbits.com/fr/docs/user-guide/virtual-machines/).

## Démarrage automatique

La page **Démarrage automatique** du Centre de contrôle a maintenant un effet : les applications que vous y activez s’ouvrent à la connexion. Les applications fournies par le système restent désactivées tant que vous ne les activez pas ; rien de nouveau ne s’ouvre donc sans votre choix.

## Corrections

- **Écran de connexion :** les portails du bureau ne démarrent plus, et ne plantent plus, sur l’écran de connexion.
- **Fond d’écran :** si le programme de fond d’écran s’arrête sur une erreur, un autre prend sa place.
- **Panneau de commandes :** le bouton de l’avatar ouvre le sélecteur de fichiers et ne dépend plus de `kdialog`. Ses messages n’apparaissent plus en portugais dans toutes les langues.
- **Écran de démarrage :** une mise à jour conserve le thème Plymouth que vous avez choisi, au lieu de revenir à celui d’ARGVUS.
- **ARGVUS AI :** les traductions endommagées ont été réparées et l’icône de Codex s’affiche de nouveau.

## Versions des paquets

Tous les paquets ci-dessous sont désormais en version **0.1.1**, sauf `argvus-boot-splash`, qui est en **0.1.4** en raison de son propre historique de versions.

| Paquets | Ce qui a changé |
| --- | --- |
| `argvus` | Détection des machines virtuelles, démarrage automatique, message de l’enregistrement et correction de l’écran de connexion |
| `argvus-session` | Accélération 3D, démarrage automatique, outils invités de VirtualBox et solution de repli pour le fond d’écran |
| `argvus-hyprland`, `argvus-appearance` | Graphismes et fond d’écran dans les machines virtuelles |
| `argvus-shell` | Bouton de l’avatar et ses messages |
| `argvus-ai` | Traductions et icône de Codex |
| `argvus-boot-splash` (0.1.4) | Conserve votre thème Plymouth lors des mises à jour |
| `argvus-desktop` | Suggère les paquets invités de chaque hyperviseur |
| `argvus-display` | Correction dans la conversion des réglages des moniteurs |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Recompilés avec le code partagé d’ARGVUS 0.1.1 |
| `argvus-wallpapers` et 31 thèmes | Maintenance de l’empaquetage, sans changement visuel |

Les autres paquets d’ARGVUS n’ont pas changé et restent en version 0.1.0.

Vous avez rencontré un problème ? Signalez-le dans le [dépôt ARGVUS](https://github.com/argvus/argvus/issues). Merci d’utiliser ARGVUS.
