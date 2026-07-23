# Trường Phúc & Hồng Hạnh — Wedding Website

Trang thiệp cưới tĩnh của Trường Phúc và Hồng Hạnh, được xuất bản tại:

https://wedding.happy.id.vn/

## Nội dung

- Hành trình của cô dâu và chú rể
- Album ảnh cưới
- Thông tin hôn lễ nhà gái và nhà trai
- Bản đồ, số điện thoại và lời chúc từ người thân
- Nhạc nền và video kỷ niệm

## Công nghệ

Trang web sử dụng HTML, CSS và JavaScript thuần, cùng một số thư viện giao diện đặt trong `assets/`. Dữ liệu lời chúc được đọc từ `data.json`.

## Chạy tại máy

Do trang web gọi `fetch('data.json')`, hãy chạy bằng một HTTP server thay vì mở trực tiếp file `index.html`.

Ví dụ với Python:

```bash
python -m http.server 8080
```

Sau đó mở `http://localhost:8080/`.

## Triển khai

`script.sh` sao chép các file ở thư mục gốc vào `/var/www/wedding` và gán quyền sở hữu cho người dùng `caddy`. Thư mục `assets/` phải có sẵn hoặc được đồng bộ riêng trên máy chủ.

Sau khi cập nhật nội dung SEO:

1. Triển khai `index.html`, `robots.txt`, `sitemap.xml` và `llms.txt`.
2. Gửi lại `https://wedding.happy.id.vn/sitemap.xml` trong Google Search Console.
3. Kiểm tra dữ liệu có cấu trúc bằng Google Rich Results Test.
4. Làm mới cache chia sẻ bằng Facebook Sharing Debugger.

## SEO và GEO

- `index.html`: metadata, Open Graph, Twitter Card và Schema.org Event.
- `robots.txt`: hướng dẫn crawler và khai báo sitemap.
- `sitemap.xml`: URL chính tắc để công cụ tìm kiếm khám phá trang.
- `llms.txt`: bản tóm tắt có cấu trúc dành cho hệ thống AI và công cụ trả lời.

`robots.txt` và `llms.txt` là tín hiệu hỗ trợ khám phá, không bảo đảm thứ hạng hoặc việc nội dung được trích dẫn.

## Noted
Designed and developed by [Ngọc Quỳnh Phạm](https://ngocquynhpham.github.io/).

