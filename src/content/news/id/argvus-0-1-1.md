---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: mesin virtual lebih baik, mulai otomatis berfungsi, dan perbaikan"
description: "ARGVUS 0.1.1 memakai akselerasi 3D mesin virtual, menjalankan aplikasi mulai otomatis saat Anda masuk, serta memperbaiki layar masuk, wallpaper, avatar, dan terjemahan."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** sudah tersedia. Ini adalah rilis pemeliharaan hasil peninjauan semua proyek ARGVUS, dengan fokus pada mesin virtual. Rilis ini memperbarui 50 paket.

Untuk memperbarui, jalankan:

```sh
sudo pacman -Syu
```

Setelah itu, keluar lalu masuk lagi agar sesi dimulai dengan versi baru.

## Mesin virtual

- **Akselerasi 3D kini digunakan.** Sebelumnya, aplikasi di mesin virtual selalu digambar oleh CPU, meskipun mesin virtual menyediakan akselerasi 3D. Kini ARGVUS memeriksa perangkat grafis dan hanya memakai CPU jika tidak ada akselerasi.
- **Anda dapat memilih perender.** Atur `ARGVUS_VM_RENDERING` ke `software` atau `hardware` di `/etc/environment` jika pilihan otomatis tidak cocok untuk Anda.
- **Wallpaper muncul tanpa akselerasi 3D.** Sebelumnya wallpaper bisa tidak muncul di mesin virtual seperti itu.
- **Perekaman layar menjelaskan penyebabnya.** Perekaman memerlukan GPU. Jika tidak ada, ARGVUS kini memberi tahu dan menyarankan untuk mengaktifkan akselerasi 3D.
- **Alat tamu VirtualBox dimulai bersama sesi** jika terpasang. `argvus-desktop` juga menyarankan paket tamu untuk hypervisor lain.

Kami menguji perubahan ini di QEMU/KVM, dengan dan tanpa akselerasi 3D. VirtualBox, VMware, dan Hyper-V belum diuji, jadi laporan Anda sangat kami harapkan. Lihat [panduan mesin virtual](https://argvus.orbitbits.com/id/docs/user-guide/virtual-machines/).

## Mulai otomatis

Halaman **Mulai otomatis** di Pusat Kontrol kini berfungsi: aplikasi yang Anda aktifkan di sana berjalan saat Anda masuk. Aplikasi bawaan sistem tetap nonaktif sampai Anda mengaktifkannya, jadi tidak ada hal baru yang berjalan tanpa pilihan Anda.

## Perbaikan

- **Layar masuk:** portal desktop tidak lagi dimulai, maupun mengalami crash, di layar masuk.
- **Wallpaper:** jika program wallpaper berhenti karena kesalahan, program lain menggantikannya.
- **Panel Kontrol:** tombol avatar membuka pemilih berkas dan tidak lagi bergantung pada `kdialog`. Pesannya tidak lagi muncul dalam bahasa Portugis di semua bahasa.
- **Layar boot:** pembaruan mempertahankan tema Plymouth pilihan Anda, bukan kembali ke tema ARGVUS.
- **ARGVUS AI:** terjemahan yang rusak telah diperbaiki dan ikon Codex muncul kembali.

## Versi paket

Semua paket di bawah ini kini berada di versi **0.1.1**, kecuali `argvus-boot-splash`, yang berada di versi **0.1.4** karena riwayat versinya sendiri.

| Paket | Yang berubah |
| --- | --- |
| `argvus` | Deteksi mesin virtual, mulai otomatis, pesan perekaman, dan perbaikan layar masuk |
| `argvus-session` | Akselerasi 3D, mulai otomatis, alat tamu VirtualBox, dan cadangan wallpaper |
| `argvus-hyprland`, `argvus-appearance` | Grafis dan wallpaper di mesin virtual |
| `argvus-shell` | Tombol avatar dan pesannya |
| `argvus-ai` | Terjemahan dan ikon Codex |
| `argvus-boot-splash` (0.1.4) | Mempertahankan tema Plymouth Anda saat pembaruan |
| `argvus-desktop` | Menyarankan paket tamu untuk setiap hypervisor |
| `argvus-display` | Perbaikan konversi pengaturan monitor |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Dibangun ulang dengan kode bersama ARGVUS 0.1.1 |
| `argvus-wallpapers` dan 31 tema | Pemeliharaan pemaketan, tanpa perubahan tampilan |

Paket ARGVUS lainnya tidak berubah dan tetap di versi 0.1.0.

Menemukan masalah? Beri tahu kami di [repositori ARGVUS](https://github.com/argvus/argvus/issues). Terima kasih telah menggunakan ARGVUS.
