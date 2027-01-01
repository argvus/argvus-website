---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: melhores máquinas virtuais, arranque automático funcional e correções"
description: "O ARGVUS 0.1.1 usa a aceleração 3D das máquinas virtuais, abre as suas aplicações de início automático ao iniciar sessão e corrige o ecrã de início de sessão, o papel de parede, o avatar e as traduções."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

O **ARGVUS 0.1.1** está disponível. É uma versão de manutenção, resultado de uma revisão de todos os projetos do ARGVUS, com foco nas máquinas virtuais. Atualiza 50 pacotes.

Para atualizar, execute:

```sh
sudo pacman -Syu
```

Depois, termine a sessão e volte a iniciá-la, para que arranque com a nova versão.

## Máquinas virtuais

- **A aceleração 3D passa a ser usada.** Até agora, as aplicações numa máquina virtual eram sempre desenhadas pela CPU, mesmo quando a máquina virtual oferecia aceleração 3D. O ARGVUS verifica agora o dispositivo gráfico e só usa a CPU quando não há aceleração.
- **Pode escolher o renderizador.** Defina `ARGVUS_VM_RENDERING` como `software` ou `hardware` em `/etc/environment` se a escolha automática não funcionar no seu caso.
- **O papel de parede aparece sem aceleração 3D.** Podia não aparecer nessas máquinas virtuais.
- **A gravação de ecrã explica o problema.** A gravação precisa de uma GPU. Sem ela, o ARGVUS avisa agora e sugere ativar a aceleração 3D.
- **As ferramentas de convidado do VirtualBox arrancam com a sessão** quando estão instaladas. O `argvus-desktop` também sugere os pacotes de convidado de outros hipervisores.

Testámos estas alterações no QEMU/KVM, com e sem aceleração 3D. O VirtualBox, o VMware e o Hyper-V ainda não foram testados, por isso os relatos são bem-vindos. Consulte o [guia de máquinas virtuais](https://argvus.orbitbits.com/pt-pt/docs/user-guide/virtual-machines/).

## Início automático

A página **Início automático** do Centro de Controlo passa a ter efeito: as aplicações que ativar nela abrem quando inicia sessão. As aplicações que vêm do sistema ficam desligadas até as ativar, por isso nada de novo abre sem a sua escolha.

## Correções

- **Ecrã de início de sessão:** os portais do ambiente de trabalho já não arrancam, nem falham, no ecrã de início de sessão.
- **Papel de parede:** se o programa do papel de parede parar com um erro, outro toma o seu lugar.
- **Painel de Controlo:** o botão do avatar abre o seletor de ficheiros e já não depende do `kdialog`. As suas mensagens já não aparecem em português em todos os idiomas.
- **Ecrã de arranque:** uma atualização mantém o tema do Plymouth que escolheu, em vez de voltar ao do ARGVUS.
- **ARGVUS AI:** as traduções danificadas foram reparadas e o ícone do Codex volta a aparecer.

## Versões dos pacotes

Todos os pacotes abaixo estão agora na versão **0.1.1**, exceto o `argvus-boot-splash`, que está na **0.1.4** devido ao seu próprio histórico de versões.

| Pacotes | O que mudou |
| --- | --- |
| `argvus` | Deteção de máquinas virtuais, início automático, mensagem da gravação e correção do ecrã de início de sessão |
| `argvus-session` | Aceleração 3D, início automático, ferramentas de convidado do VirtualBox e alternativa para o papel de parede |
| `argvus-hyprland`, `argvus-appearance` | Gráficos e papel de parede em máquinas virtuais |
| `argvus-shell` | Botão do avatar e as suas mensagens |
| `argvus-ai` | Traduções e ícone do Codex |
| `argvus-boot-splash` (0.1.4) | Mantém o seu tema do Plymouth nas atualizações |
| `argvus-desktop` | Sugere os pacotes de convidado de cada hipervisor |
| `argvus-display` | Correção na conversão das definições dos monitores |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Recompilados com o código partilhado do ARGVUS 0.1.1 |
| `argvus-wallpapers` e 31 temas | Manutenção do empacotamento, sem alteração visual |

Os outros pacotes do ARGVUS não mudaram e continuam na versão 0.1.0.

Encontrou um problema? Conte-nos no [repositório do ARGVUS](https://github.com/argvus/argvus/issues). Obrigado por usar o ARGVUS.
