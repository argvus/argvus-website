---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: mejores máquinas virtuales, inicio automático operativo y correcciones"
description: "ARGVUS 0.1.1 usa la aceleración 3D de las máquinas virtuales, abre tus aplicaciones de inicio automático al iniciar sesión y corrige la pantalla de inicio de sesión, el fondo de pantalla, el avatar y las traducciones."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** ya está disponible. Es una versión de mantenimiento, fruto de una revisión de todos los proyectos de ARGVUS, centrada en las máquinas virtuales. Actualiza 50 paquetes.

Para actualizar, ejecuta:

```sh
sudo pacman -Syu
```

Después, cierra la sesión y vuelve a iniciarla para que arranque con la nueva versión.

## Máquinas virtuales

- **Ahora se usa la aceleración 3D.** Hasta ahora, la CPU dibujaba siempre las aplicaciones en una máquina virtual, aunque esta ofreciera aceleración 3D. ARGVUS comprueba ahora el dispositivo gráfico y solo usa la CPU cuando no hay aceleración.
- **Puedes elegir el renderizador.** Define `ARGVUS_VM_RENDERING` como `software` o `hardware` en `/etc/environment` si la elección automática no te funciona.
- **El fondo de pantalla aparece sin aceleración 3D.** Podía faltar en esas máquinas virtuales.
- **La grabación de pantalla explica el problema.** La grabación necesita una GPU. Sin ella, ARGVUS ahora lo indica y sugiere activar la aceleración 3D.
- **Las herramientas de invitado de VirtualBox se inician con la sesión** cuando están instaladas. `argvus-desktop` también sugiere los paquetes de invitado de otros hipervisores.

Hemos probado estos cambios en QEMU/KVM, con y sin aceleración 3D. VirtualBox, VMware y Hyper-V aún no se han probado, así que tus comentarios son bienvenidos. Consulta la [guía de máquinas virtuales](https://argvus.orbitbits.com/es/docs/user-guide/virtual-machines/).

## Inicio automático

La página **Inicio automático** del Centro de control ahora surte efecto: las aplicaciones que actives en ella se abren al iniciar sesión. Las aplicaciones que vienen del sistema permanecen desactivadas hasta que las actives, así que nada nuevo se abre sin que lo elijas.

## Correcciones

- **Pantalla de inicio de sesión:** los portales del escritorio ya no se inician, ni fallan, en la pantalla de inicio de sesión.
- **Fondo de pantalla:** si el programa del fondo de pantalla se detiene por un error, otro ocupa su lugar.
- **Panel de control:** el botón del avatar abre el selector de archivos y ya no depende de `kdialog`. Sus mensajes ya no aparecen en portugués en todos los idiomas.
- **Pantalla de arranque:** una actualización conserva el tema de Plymouth que elegiste, en lugar de volver al de ARGVUS.
- **ARGVUS AI:** se han reparado las traducciones dañadas y el icono de Codex vuelve a aparecer.

## Versiones de los paquetes

Todos los paquetes siguientes están ahora en la versión **0.1.1**, excepto `argvus-boot-splash`, que está en la **0.1.4** por su propio historial de versiones.

| Paquetes | Qué ha cambiado |
| --- | --- |
| `argvus` | Detección de máquinas virtuales, inicio automático, mensaje de la grabación y corrección de la pantalla de inicio de sesión |
| `argvus-session` | Aceleración 3D, inicio automático, herramientas de invitado de VirtualBox y alternativa para el fondo de pantalla |
| `argvus-hyprland`, `argvus-appearance` | Gráficos y fondo de pantalla en máquinas virtuales |
| `argvus-shell` | Botón del avatar y sus mensajes |
| `argvus-ai` | Traducciones e icono de Codex |
| `argvus-boot-splash` (0.1.4) | Conserva tu tema de Plymouth en las actualizaciones |
| `argvus-desktop` | Sugiere los paquetes de invitado de cada hipervisor |
| `argvus-display` | Corrección en la conversión de los ajustes de los monitores |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Recompilados con el código compartido de ARGVUS 0.1.1 |
| `argvus-wallpapers` y 31 temas | Mantenimiento del empaquetado, sin cambios visuales |

Los demás paquetes de ARGVUS no han cambiado y siguen en la versión 0.1.0.

¿Has encontrado un problema? Cuéntanoslo en el [repositorio de ARGVUS](https://github.com/argvus/argvus/issues). Gracias por usar ARGVUS.
