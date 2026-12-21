# LôXanh

Mỗi lô rừng, một lý lịch xanh. Sổ nhật ký vật tư theo từng lô cho hộ trồng quế, hồi và các cây trồng khác ở Lào Cai.

Web tĩnh, không cần máy chủ, không cần cài thư viện. Chạy được trên GitHub Pages.

## Các tệp

| Tệp | Nội dung |
|---|---|
| `index.html` | Toàn bộ các trang: Trang chủ, Về chúng tôi, Tài nguyên, Công cụ, Đối tác và tài trợ, Liên hệ |
| `app.js` | Chuyển trang, công cụ tính các-bon, bản đồ và hồ sơ lô, nhập file Excel |
| `parcels.json` | Dữ liệu 10 lô mẫu (ranh lô, chỉ số vệ tinh). Đã bỏ số tờ, số thửa |
| `Mau_nhat_ky_lo_LoXanh.xlsx` | Mẫu Excel nhật ký lô cho hộ và HTX tải về |
| `.nojekyll` | Để GitHub Pages phục vụ tệp nguyên trạng |

## Đưa lên GitHub Pages

1. Vào kho `Gen-Impact` trên GitHub.
2. Nên giữ bản cũ: tạo nhánh `ban-cu` từ nhánh `main` trước khi thay.
3. Ở nhánh `main`, bấm **Add file › Upload files**, kéo cả 5 tệp trên vào (bật hiện tệp ẩn để thấy `.nojekyll`, hoặc tạo tệp rỗng tên `.nojekyll` bằng **Add file › Create new file**).
4. Ghi nội dung commit, bấm **Commit changes**. Tệp `index.html` mới sẽ thay tệp cũ.
5. Vào **Settings › Pages**, chọn Source là **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
6. Chờ 1 đến 2 phút rồi mở https://loctrieu272006-cmd.github.io/Gen-Impact/

Muốn để bản mới ở địa chỉ riêng mà không đụng bản cũ: tạo thư mục `v2` trong kho rồi tải 5 tệp vào đó. Web sẽ ở `.../Gen-Impact/v2/`.

## Chạy thử trên máy

Mở bằng máy chủ tĩnh, không mở trực tiếp tệp `index.html` vì trình duyệt chặn đọc `parcels.json`:

```
python -m http.server 8000
```

rồi vào http://localhost:8000

## Nội dung cần điền trước khi công bố

- `app.js`, dòng `const VIDEO_URL = ''`: dán đường dẫn video giới thiệu (YouTube dạng embed).
- `index.html`, trang Liên hệ: email, số điện thoại, Zalo, Fanpage (đang để chữ màu cam).
- Trang Về chúng tôi: thông tin nhóm, ảnh thật.
- Trang Đối tác và tài trợ: logo đối tác khi đã được đồng ý.

## Dữ liệu và quyền riêng tư

- Nhật ký và lô do hộ khai chỉ lưu trong trình duyệt của máy đang dùng (localStorage). Web không gửi dữ liệu đi đâu.
- File Excel tải lên được đọc ngay trên máy. Cột chủ hộ, số điện thoại, người thực hiện không được lưu.
- Kho GitHub công khai thì mọi tệp trong kho đều công khai. Không đưa dữ liệu thật của hộ (tên, số điện thoại, số tờ, số thửa, file nhật ký) vào kho.
- Bản cũ của `index.html` có số tờ, số thửa của 10 lô mẫu và vẫn nằm trong lịch sử commit. Nếu cần xóa hẳn, tạo kho mới chỉ chứa bản này, hoặc xin phép các hộ.
- Khi chuyển sang lưu trên máy chủ để HTX xem được, cần đăng nhập, phân quyền theo lô và tuân theo Luật Bảo vệ dữ liệu cá nhân 2025 và Nghị định 356/2025/NĐ-CP.

## Nguồn dữ liệu

Ảnh nền bản đồ: Esri World Imagery. Chỉ số lô mẫu: Sentinel-2 (NDVI), Dynamic World, Hansen Global Forest Change. Hệ số phát thải N₂O: IPCC 2019 Refinement, GWP100 theo IPCC AR6.
