# CURRENT SPRINT: SPRINT 1 - FOUNDATION & CORE ECOSYSTEM HUB (UPDATED)

## 1. Sprint Goal
Triển khai Landing Page & Central Portal Hub hoàn chỉnh cho tên miền `devchuong.io.vn`, tích hợp thiết kế chuẩn thương mại từ Google Stitch MCP, đảm bảo mô hình Decoupled Architecture, Uptime 99.9%, $0 base cost và tối ưu cho hồ sơ năng lực / tuyển dụng.

## 2. Tasks Status
- [x] **TASK-01: Google Stitch MCP Architecture & Design Tokens**: Khởi tạo project `8043355730025899365` trên Stitch, sinh giao diện `Obsidian Telemetry` (`f5a407f984da48ea95bf92162adc3d33`) và trích xuất design tokens.
- [x] **TASK-02: Scaffolding & Workspace Governance**: Khởi tạo Git repo, cấu hình `.workspace/` (`AI_STATE.json`, `CURRENT_SPRINT.md`, `ROADMAP.md`).
- [x] **TASK-03: Component Architecture & Data Model**: Hoàn thiện toàn bộ các components (`Navbar`, `Hero`, `AppHub`, `ArchitectureShowcase`, `CaseStudies`, `TechMatrix`, `ContactSection`, `Footer`).
- [x] **TASK-04: Static Build Verification & Performance QA**: Build thành công trong 1.08s, bundle gzip < 70KB, 0 warning/error.
- [x] **TASK-05: GitHub Repository Synchronization**: Đã tạo và push mã nguồn lên repo `devChuong/devchuong.io.vn` (nhánh `main`).
- [x] **TASK-06: Vercel Project Linking & Production Deployment**: Project `landing-page-devchuong` kích hoạt thành công.
- [x] **TASK-07: Cloudflare DNS & Flexible SSL**: Kết nối domain `devchuong.io.vn` và `www.devchuong.io.vn` qua Cloudflare Edge Proxy, bảo mật HTTPS thành công.
- [x] **TASK-08: Add Mac Disk Cleaner Pro**: Bổ sung sản phẩm Native Desktop "Mac Disk Cleaner Pro 🍏" vào Hệ sinh thái sản phẩm cốt lõi (5/5 nodes).
- [x] **TASK-09: Live Hotline Beacon, Direct Calling, Zalo & WhatsApp Integration**: Bổ sung số điện thoại `+84914999783` (hiển thị `0914.999.783`), hiệu ứng beacon live radar pulse, nút gọi điện thoại nhanh `tel:`, nút chat Zalo và WhatsApp vào Footer và ContactSection.
- [x] **TASK-10: Add Thiệp Code (thiep.devchuong.io.vn)**: Bổ sung subdomain sản phẩm tương tác "Thiệp Code" vào Hệ sinh thái Ứng dụng Thực tế (6/6 nodes) và cân đối bố cục lưới 2 cột.
- [x] **TASK-11: Live Contact Form API Integration (Vercel Serverless Function + Resend)**: Tạo `api/contact.ts` gọi Resend REST API bằng native `fetch` (0 dependency mới), kèm validation, escape HTML, honeypot chống spam, ưu tiên `CF-Connecting-IP`; nâng cấp `ContactSection.tsx` xử lý loading/success/error và a11y; cập nhật `tsconfig.json`, `.gitignore`, `.env.example`.
- [x] **TASK-12: Commercial & UI/UX Polish Audit Fixes (Bước 1)**:
  - Tạo `public/og-preview.png` (1200×630) + bổ sung đầy đủ meta `og:image:*` và `twitter:image` trong `index.html`.
  - Sửa bố cục `Navbar.tsx` không gãy dòng ở `1280px` (chuyển uptime pill lên `2xl`, thêm `whitespace-nowrap shrink-0`, `min-w-0` trên brand).
  - Sửa tràn nút `Gọi ngay` ở `Footer.tsx` trên mobile `390px` (`sm:grid-cols-2 lg:grid-cols-4`, `min-w-0`, `shrink-0 whitespace-nowrap`) và sửa typo `text-10px` -> `text-[10px]` ở `Hero.tsx`.
  - Tạo trang CV / Spec Sheet chuẩn in A4 (`public/ho-so-nang-luc.html`), nối đúng 2 nút *Hồ sơ / Resume* và *Xem / Tải Hồ sơ Năng lực (PDF)*.
  - Bổ sung 6 ảnh preview sản phẩm (`public/previews/*.jpg`, chụp thật 3 subdomain live + mockup 2 app macOS & AI Labs) vào `AppHub.tsx` và chuyển 2 app private repo (`mac-cleaner`, `pinyin-tones`) về `#contact` với nhãn *Liên hệ nhận bộ cài / Tài liệu*.
  - Kiểm thử `npm run build` + Browser QA tại `1280×800` và `390×844` (0 lỗi console, 0 tràn ngang, HTTP 200 toàn bộ assets).
- [x] **TASK-13: Add dichvu.devchuong.io.vn to Ecosystem Hub (7/7 Balanced Grid)**:
  - Chụp ảnh thật `public/previews/dichvu.jpg` (`960×600`) từ `https://dichvu.devchuong.io.vn/`.
  - Bổ sung thẻ **Web Mini 24h - Dịch Vụ Web & Menu QR** vào `src/data/apps.ts` (đủ 4/4 subdomain web live ở 2 hàng trên) và bật `featured: true` cho `ai-labs`.
  - Nâng cấp `src/components/AppHub.tsx` hiển thị bố cục ngang 2 cột (`lg:grid-cols-12`) cho thẻ `featured` để cân đối lưới 7 thẻ (`2 + 2 + 2 + 1 full-width`).
  - Đồng bộ `public/ho-so-nang-luc.html` và push production lên `https://devchuong.io.vn`.
