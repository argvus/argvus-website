---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1：虚拟机体验改进、自动启动生效及多项修复"
description: "ARGVUS 0.1.1 使用虚拟机的 3D 加速，在登录时启动您设置的自动启动应用，并修复了登录界面、壁纸、头像和翻译问题。"
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** 现已发布。这是一个维护版本，源于对所有 ARGVUS 项目的全面检查，重点是虚拟机。本次更新涉及 50 个软件包。

要更新，请运行：

```sh
sudo pacman -Syu
```

然后注销并重新登录，使会话以新版本启动。

## 虚拟机

- **现在会使用 3D 加速。** 此前，即使虚拟机提供 3D 加速，其中的应用也始终由 CPU 绘制。现在 ARGVUS 会检查图形设备，仅在没有加速时才使用 CPU。
- **您可以选择渲染方式。** 如果自动选择不适合您，请在 `/etc/environment` 中将 `ARGVUS_VM_RENDERING` 设为 `software` 或 `hardware`。
- **没有 3D 加速时也能显示壁纸。** 此前，壁纸在这类虚拟机中可能不显示。
- **屏幕录制会说明原因。** 录制需要 GPU。如果没有 GPU，ARGVUS 现在会给出提示，并建议开启 3D 加速。
- **VirtualBox 客户机工具会随会话启动**（前提是已安装）。`argvus-desktop` 还会建议安装其他虚拟机管理程序的客户机软件包。

我们已在 QEMU/KVM 中测试了这些更改，包括有和没有 3D 加速的情况。VirtualBox、VMware 和 Hyper-V 尚未测试，欢迎反馈。请参阅[虚拟机指南](https://argvus.orbitbits.com/zh-cn/docs/user-guide/virtual-machines/)。

## 自动启动

控制中心的**自动启动**页面现在已经生效：您在其中启用的应用会在登录时启动。系统自带的应用在您启用之前保持关闭，因此不会有新应用在未经您选择的情况下启动。

## 修复

- **登录界面：** 桌面门户不再在登录界面启动，也不再因此崩溃。
- **壁纸：** 如果壁纸程序因错误停止，另一个程序会接替它。
- **控制面板：** 头像按钮会打开文件选择器，不再依赖 `kdialog`。其消息也不再在所有语言中都显示为葡萄牙语。
- **启动画面：** 更新会保留您选择的 Plymouth 主题，而不是恢复为 ARGVUS 主题。
- **ARGVUS AI：** 已修复损坏的翻译，Codex 图标也重新显示。

## 软件包版本

下列所有软件包现在均为 **0.1.1** 版本，只有 `argvus-boot-splash` 因其自身的版本历史而为 **0.1.4**。

| 软件包 | 更改内容 |
| --- | --- |
| `argvus` | 虚拟机检测、自动启动、录制提示和登录界面修复 |
| `argvus-session` | 3D 加速、自动启动、VirtualBox 客户机工具和壁纸后备方案 |
| `argvus-hyprland`, `argvus-appearance` | 虚拟机中的图形和壁纸 |
| `argvus-shell` | 头像按钮及其消息 |
| `argvus-ai` | 翻译和 Codex 图标 |
| `argvus-boot-splash` (0.1.4) | 更新时保留您的 Plymouth 主题 |
| `argvus-desktop` | 建议各虚拟机管理程序的客户机软件包 |
| `argvus-display` | 修复显示器设置的转换 |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | 使用 ARGVUS 0.1.1 的共享代码重新构建 |
| `argvus-wallpapers` 和 31 个主题 | 打包维护，无外观变化 |

其他 ARGVUS 软件包没有变化，仍为 0.1.0 版本。

发现问题了吗？请在 [ARGVUS 仓库](https://github.com/argvus/argvus/issues)中告诉我们。感谢您使用 ARGVUS。
