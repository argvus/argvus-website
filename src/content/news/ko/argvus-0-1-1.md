---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: 가상 머신 개선, 자동 시작 작동 및 여러 수정"
description: "ARGVUS 0.1.1은 가상 머신의 3D 가속을 사용하고, 로그인할 때 자동 시작 애플리케이션을 실행하며, 로그인 화면, 배경화면, 아바타, 번역 문제를 수정합니다."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1**이 출시되었습니다. 모든 ARGVUS 프로젝트를 점검한 결과로 나온 유지 보수 릴리스이며, 가상 머신에 중점을 두었습니다. 50개 패키지를 업데이트합니다.

업데이트하려면 다음을 실행하세요.

```sh
sudo pacman -Syu
```

그런 다음 로그아웃했다가 다시 로그인하면 세션이 새 버전으로 시작됩니다.

## 가상 머신

- **이제 3D 가속을 사용합니다.** 지금까지는 가상 머신이 3D 가속을 제공하더라도 그 안의 애플리케이션을 항상 CPU가 그렸습니다. 이제 ARGVUS는 그래픽 장치를 확인하고 가속이 없을 때만 CPU를 사용합니다.
- **렌더러를 선택할 수 있습니다.** 자동 선택이 맞지 않으면 `/etc/environment`에서 `ARGVUS_VM_RENDERING`을 `software` 또는 `hardware`로 설정하세요.
- **3D 가속이 없어도 배경화면이 표시됩니다.** 이전에는 이러한 가상 머신에서 배경화면이 보이지 않을 수 있었습니다.
- **화면 녹화가 원인을 알려 줍니다.** 녹화에는 GPU가 필요합니다. GPU가 없으면 이제 ARGVUS가 이를 알리고 3D 가속을 켜도록 제안합니다.
- **VirtualBox 게스트 도구가 세션과 함께 시작됩니다**(설치된 경우). `argvus-desktop`은 다른 하이퍼바이저의 게스트 패키지도 제안합니다.

이 변경 사항은 QEMU/KVM에서 3D 가속이 있는 경우와 없는 경우 모두 테스트했습니다. VirtualBox, VMware, Hyper-V는 아직 테스트하지 않았으므로 의견을 환영합니다. [가상 머신 가이드](https://argvus.orbitbits.com/ko/docs/user-guide/virtual-machines/)를 참고하세요.

## 자동 시작

이제 제어 센터의 **자동 시작** 페이지가 실제로 작동합니다. 이 페이지에서 켠 애플리케이션은 로그인할 때 시작됩니다. 시스템에서 제공하는 애플리케이션은 직접 켜기 전까지 꺼져 있으므로, 선택하지 않은 새 애플리케이션이 시작되는 일은 없습니다.

## 수정 사항

- **로그인 화면:** 데스크톱 포털이 더 이상 로그인 화면에서 시작되거나 충돌하지 않습니다.
- **배경화면:** 배경화면 프로그램이 오류로 중지되면 다른 프로그램이 대신합니다.
- **제어 패널:** 아바타 버튼이 파일 선택 창을 열며 더 이상 `kdialog`에 의존하지 않습니다. 메시지가 모든 언어에서 포르투갈어로 표시되던 문제도 해결되었습니다.
- **부팅 화면:** 업데이트 후에도 ARGVUS 테마로 돌아가지 않고 선택한 Plymouth 테마가 유지됩니다.
- **ARGVUS AI:** 손상된 번역을 복구했으며 Codex 아이콘이 다시 표시됩니다.

## 패키지 버전

아래의 모든 패키지는 이제 **0.1.1** 버전입니다. 단, `argvus-boot-splash`는 자체 버전 이력 때문에 **0.1.4**입니다.

| 패키지 | 변경 내용 |
| --- | --- |
| `argvus` | 가상 머신 감지, 자동 시작, 녹화 메시지 및 로그인 화면 수정 |
| `argvus-session` | 3D 가속, 자동 시작, VirtualBox 게스트 도구 및 배경화면 대체 수단 |
| `argvus-hyprland`, `argvus-appearance` | 가상 머신의 그래픽과 배경화면 |
| `argvus-shell` | 아바타 버튼과 메시지 |
| `argvus-ai` | 번역 및 Codex 아이콘 |
| `argvus-boot-splash` (0.1.4) | 업데이트 시 Plymouth 테마 유지 |
| `argvus-desktop` | 각 하이퍼바이저의 게스트 패키지 제안 |
| `argvus-display` | 모니터 설정 변환 수정 |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | ARGVUS 0.1.1의 공유 코드로 다시 빌드 |
| `argvus-wallpapers` 및 테마 31개 | 패키징 유지 보수, 시각적 변화 없음 |

다른 ARGVUS 패키지는 변경되지 않았으며 0.1.0 버전을 유지합니다.

문제를 발견하셨나요? [ARGVUS 저장소](https://github.com/argvus/argvus/issues)에 알려 주세요. ARGVUS를 사용해 주셔서 감사합니다.
