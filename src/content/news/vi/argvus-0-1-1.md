---
author:
  name: "William C. Canin"
  link: "https://williamcanin.github.io"
title: "ARGVUS 0.1.1: máy ảo tốt hơn, tự động khởi chạy hoạt động và các bản sửa lỗi"
description: "ARGVUS 0.1.1 sử dụng tăng tốc 3D của máy ảo, mở các ứng dụng tự động khởi chạy khi đăng nhập và sửa lỗi màn hình đăng nhập, hình nền, ảnh đại diện và bản dịch."
date: 2027-01-01T17:30:00-03:00
tags: ["ARGVUS", "release", "0.1.1"]
---

**ARGVUS 0.1.1** đã có mặt. Đây là bản phát hành bảo trì, kết quả của việc rà soát mọi dự án ARGVUS, tập trung vào máy ảo. Bản này cập nhật 50 gói.

Để cập nhật, hãy chạy:

```sh
sudo pacman -Syu
```

Sau đó, đăng xuất rồi đăng nhập lại để phiên làm việc khởi động với phiên bản mới.

## Máy ảo

- **Tăng tốc 3D nay đã được sử dụng.** Trước đây, ứng dụng trong máy ảo luôn do CPU vẽ, ngay cả khi máy ảo có tăng tốc 3D. Giờ đây ARGVUS kiểm tra thiết bị đồ họa và chỉ dùng CPU khi không có tăng tốc.
- **Bạn có thể chọn trình kết xuất.** Đặt `ARGVUS_VM_RENDERING` thành `software` hoặc `hardware` trong `/etc/environment` nếu lựa chọn tự động không phù hợp với bạn.
- **Hình nền hiển thị cả khi không có tăng tốc 3D.** Trước đây hình nền có thể không xuất hiện trong những máy ảo đó.
- **Tính năng ghi màn hình giải thích nguyên nhân.** Việc ghi cần có GPU. Nếu không có, ARGVUS nay sẽ thông báo và gợi ý bật tăng tốc 3D.
- **Công cụ máy khách của VirtualBox khởi động cùng phiên làm việc** khi đã được cài đặt. `argvus-desktop` cũng gợi ý các gói máy khách của những trình ảo hóa khác.

Chúng tôi đã thử nghiệm các thay đổi này trong QEMU/KVM, có và không có tăng tốc 3D. VirtualBox, VMware và Hyper-V chưa được thử nghiệm, vì vậy chúng tôi rất mong nhận được phản hồi. Xem [hướng dẫn về máy ảo](https://argvus.orbitbits.com/vi/docs/user-guide/virtual-machines/).

## Tự động khởi chạy

Trang **Tự động khởi chạy** của Trung tâm điều khiển nay đã có tác dụng: các ứng dụng bạn bật tại đó sẽ mở khi đăng nhập. Các ứng dụng đi kèm hệ thống vẫn tắt cho đến khi bạn bật, nên không có gì mới tự mở nếu bạn không chọn.

## Sửa lỗi

- **Màn hình đăng nhập:** các cổng của màn hình nền không còn khởi động hay gặp sự cố ở màn hình đăng nhập.
- **Hình nền:** nếu chương trình hình nền dừng vì lỗi, một chương trình khác sẽ thay thế.
- **Bảng điều khiển:** nút ảnh đại diện mở hộp chọn tệp và không còn phụ thuộc vào `kdialog`. Các thông báo của nút không còn hiện bằng tiếng Bồ Đào Nha trong mọi ngôn ngữ.
- **Màn hình khởi động:** bản cập nhật giữ nguyên chủ đề Plymouth bạn đã chọn thay vì quay lại chủ đề của ARGVUS.
- **ARGVUS AI:** các bản dịch bị hỏng đã được sửa và biểu tượng Codex hiển thị trở lại.

## Phiên bản các gói

Tất cả các gói dưới đây nay ở phiên bản **0.1.1**, ngoại trừ `argvus-boot-splash`, ở phiên bản **0.1.4** do có lịch sử phiên bản riêng.

| Gói | Nội dung thay đổi |
| --- | --- |
| `argvus` | Phát hiện máy ảo, tự động khởi chạy, thông báo khi ghi và sửa lỗi màn hình đăng nhập |
| `argvus-session` | Tăng tốc 3D, tự động khởi chạy, công cụ máy khách của VirtualBox và phương án dự phòng cho hình nền |
| `argvus-hyprland`, `argvus-appearance` | Đồ họa và hình nền trong máy ảo |
| `argvus-shell` | Nút ảnh đại diện và các thông báo của nút |
| `argvus-ai` | Bản dịch và biểu tượng Codex |
| `argvus-boot-splash` (0.1.4) | Giữ chủ đề Plymouth của bạn khi cập nhật |
| `argvus-desktop` | Gợi ý các gói máy khách của từng trình ảo hóa |
| `argvus-display` | Sửa lỗi chuyển đổi thiết lập màn hình |
| `argvus-backup`, `argvus-connect`, `argvus-ferret`, `argvus-files`, `argvus-firewall`, `argvus-game-snake`, `argvus-todo`, `argvus-viewer`, `argvus-wellness` | Được dựng lại với mã dùng chung của ARGVUS 0.1.1 |
| `argvus-wallpapers` và 31 chủ đề | Bảo trì việc đóng gói, không thay đổi giao diện |

Các gói ARGVUS khác không thay đổi và vẫn ở phiên bản 0.1.0.

Bạn gặp vấn đề? Hãy cho chúng tôi biết trong [kho mã ARGVUS](https://github.com/argvus/argvus/issues). Cảm ơn bạn đã sử dụng ARGVUS.
