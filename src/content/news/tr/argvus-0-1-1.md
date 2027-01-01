---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: daha iyi sanal makineler, çalışan otomatik başlatma ve düzeltmeler"
description: "ARGVUS 0.1.1 sanal makinelerin 3B hızlandırmasını kullanır, otomatik başlatma uygulamalarınızı oturum açılışında başlatır ve oturum açma ekranı, duvar kâğıdı, avatar ve çevirilerdeki sorunları düzeltir."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** yayımlandı. Tüm ARGVUS projelerinin gözden geçirilmesiyle ortaya çıkan, sanal makinelere odaklanan bir bakım sürümüdür. 50 paketi günceller.

Güncellemek için şunu çalıştırın:

```sh
sudo pacman -Syu
```

Ardından oturumu kapatıp yeniden açın; böylece oturum yeni sürümle başlar.

## Sanal makineler

- **3B hızlandırma artık kullanılıyor.** Şimdiye kadar sanal makinedeki uygulamalar, sanal makine 3B hızlandırma sunsa bile her zaman CPU tarafından çiziliyordu. ARGVUS artık grafik aygıtını denetliyor ve CPU’yu yalnızca hızlandırma yoksa kullanıyor.
- **İşleyiciyi seçebilirsiniz.** Otomatik seçim sizde çalışmazsa `/etc/environment` dosyasında `ARGVUS_VM_RENDERING` değerini `software` veya `hardware` olarak ayarlayın.
- **Duvar kâğıdı 3B hızlandırma olmadan da görünüyor.** Bu tür sanal makinelerde görünmeyebiliyordu.
- **Ekran kaydı nedeni açıklıyor.** Kayıt için GPU gerekir. GPU yoksa ARGVUS artık bunu bildiriyor ve 3B hızlandırmayı açmanızı öneriyor.
- **VirtualBox konuk araçları oturumla birlikte başlıyor** (kuruluysa). `argvus-desktop` diğer hipervizörlerin konuk paketlerini de önerir.

Bu değişiklikleri QEMU/KVM’de, 3B hızlandırmayla ve hızlandırma olmadan test ettik. VirtualBox, VMware ve Hyper-V henüz test edilmedi; geri bildirimlerinizi bekliyoruz. [Sanal makine kılavuzuna](https://argvus.orbitbits.com/tr/docs/user-guide/virtual-machines/) bakın.

## Otomatik başlatma

Kontrol Merkezi’ndeki **Otomatik başlatma** sayfası artık etkili: burada etkinleştirdiğiniz uygulamalar oturum açtığınızda başlar. Sistemle gelen uygulamalar siz etkinleştirene kadar kapalı kalır; bu nedenle seçiminiz olmadan yeni bir şey başlamaz.

## Düzeltmeler

- **Oturum açma ekranı:** masaüstü portalları artık oturum açma ekranında başlamıyor ve çökmüyor.
- **Duvar kâğıdı:** duvar kâğıdı programı bir hatayla durursa yerini başka bir program alıyor.
- **Kontrol Paneli:** avatar düğmesi dosya seçiciyi açıyor ve artık `kdialog` paketine bağlı değil. İletileri artık tüm dillerde Portekizce görünmüyor.
- **Açılış ekranı:** güncelleme, ARGVUS temasına dönmek yerine seçtiğiniz Plymouth temasını koruyor.
- **ARGVUS AI:** bozuk çeviriler onarıldı ve Codex simgesi yeniden görünüyor.

## Paket sürümleri

Aşağıdaki tüm paketler artık **0.1.1** sürümünde; yalnızca `argvus-boot-splash`, kendi sürüm geçmişi nedeniyle **0.1.4** sürümünde.

| Paketler | Neler değişti |
| --- | --- |
| `argvus` | Sanal makine algılama, otomatik başlatma, kayıt iletisi ve oturum açma ekranı düzeltmesi |
| `argvus-session` | 3B hızlandırma, otomatik başlatma, VirtualBox konuk araçları ve duvar kâğıdı yedeği |
| `argvus-hyprland`, `argvus-appearance` | Sanal makinelerde grafikler ve duvar kâğıdı |
| `argvus-shell` | Avatar düğmesi ve iletileri |
| `argvus-ai` | Çeviriler ve Codex simgesi |
| `argvus-boot-splash` (0.1.4) | Güncellemelerde Plymouth temanızı korur |
| `argvus-desktop` | Her hipervizörün konuk paketlerini önerir |
| `argvus-display` | Monitör ayarlarının dönüştürülmesinde düzeltme |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | ARGVUS 0.1.1’in ortak koduyla yeniden derlendi |
| `argvus-wallpapers` ve 31 tema | Paketleme bakımı, görsel değişiklik yok |

Diğer ARGVUS paketleri değişmedi ve 0.1.0 sürümünde kalıyor.

Bir sorun mu buldunuz? [ARGVUS deposunda](https://github.com/argvus/argvus/issues) bize bildirin. ARGVUS’u kullandığınız için teşekkür ederiz.
