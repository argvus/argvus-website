---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: máquinas virtuais melhores, autostart funcionando e correções"
description: "O ARGVUS 0.1.1 usa a aceleração 3D das máquinas virtuais, abre seus aplicativos de autostart no login e corrige a tela de login, o papel de parede, o avatar e as traduções."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

O **ARGVUS 0.1.1** está disponível. É uma versão de manutenção, resultado de uma revisão de todos os projetos do ARGVUS, com foco em máquinas virtuais. Ela atualiza 50 pacotes.

Para atualizar, execute:

```sh
sudo pacman -Syu
```

Depois, saia da sessão e entre de novo, para que ela inicie com a nova versão.

## Máquinas virtuais

- **A aceleração 3D agora é usada.** Até aqui, os aplicativos em uma máquina virtual eram sempre desenhados pela CPU, mesmo quando ela oferecia aceleração 3D. Agora o ARGVUS verifica o dispositivo gráfico e só usa a CPU quando não há aceleração.
- **Você pode escolher o renderizador.** Defina `ARGVUS_VM_RENDERING` como `software` ou `hardware` em `/etc/environment` se a escolha automática não funcionar para você.
- **O papel de parede aparece sem aceleração 3D.** Ele podia não aparecer nessas máquinas virtuais.
- **A gravação de tela explica o problema.** A gravação precisa de uma GPU. Sem ela, o ARGVUS agora avisa e sugere ativar a aceleração 3D.
- **As ferramentas de convidado do VirtualBox iniciam com a sessão** quando estão instaladas. O `argvus-desktop` também sugere os pacotes de convidado de outros hipervisores.

Testamos essas mudanças no QEMU/KVM, com e sem aceleração 3D. VirtualBox, VMware e Hyper-V ainda não foram testados, então relatos são bem-vindos. Veja o [guia de máquinas virtuais](https://argvus.orbitbits.com/pt/docs/user-guide/virtual-machines/).

## Inicialização automática

A página **Inicialização automática** do Control Center agora tem efeito: os aplicativos que você ativa nela abrem no login. Os aplicativos que vêm do sistema ficam desligados até você ativá-los, então nada novo abre sem a sua escolha.

## Correções

- **Tela de login:** os portais do desktop não iniciam mais, nem travam, na tela de login.
- **Papel de parede:** se o programa de papel de parede parar com um erro, outro assume o lugar dele.
- **Painel de Controle:** o botão do avatar abre o seletor de arquivos e não depende mais do `kdialog`. As mensagens dele não aparecem mais em português em todos os idiomas.
- **Tela de inicialização:** uma atualização mantém o tema do Plymouth que você escolheu, em vez de voltar para o do ARGVUS.
- **ARGVUS AI:** traduções danificadas foram corrigidas, e o ícone do Codex voltou a aparecer.

## Versões dos pacotes

Todos os pacotes abaixo estão agora na versão **0.1.1**, exceto o `argvus-boot-splash`, que está na **0.1.4** por causa do seu próprio histórico de versões.

| Pacotes | O que mudou |
| --- | --- |
| `argvus` | Detecção de máquinas virtuais, autostart, mensagem da gravação e correção da tela de login |
| `argvus-session` | Aceleração 3D, autostart, ferramentas de convidado do VirtualBox e reserva do papel de parede |
| `argvus-hyprland`, `argvus-appearance` | Gráficos e papel de parede em máquinas virtuais |
| `argvus-shell` | Botão do avatar e suas mensagens |
| `argvus-ai` | Traduções e ícone do Codex |
| `argvus-boot-splash` (0.1.4) | Mantém o seu tema do Plymouth nas atualizações |
| `argvus-desktop` | Sugere os pacotes de convidado de cada hipervisor |
| `argvus-display` | Correção na conversão das configurações de monitores |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Recompilados com o código compartilhado do ARGVUS 0.1.1 |
| `argvus-wallpapers` e 31 temas | Manutenção do empacotamento, sem mudança visual |

Os outros pacotes do ARGVUS não mudaram e continuam na versão 0.1.0.

Encontrou um problema? Conte para nós no [repositório do ARGVUS](https://github.com/argvus/argvus/issues). Obrigado por usar o ARGVUS.
