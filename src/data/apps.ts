export interface AppItem {
  id: string;
  name: string;
  subdomain: string;
  url: string;
  status: 'ONLINE / PRODUCTION' | 'ONLINE / ENTERPRISE' | 'AVAILABLE / DESKTOP' | 'IN ACTIVE DEV';
  statusColor: 'secondary' | 'primary' | 'tertiary' | 'amber';
  frameworkBadge: string;
  description: string;
  features: {
    label: string;
    value: string;
  }[];
  ctaText: string;
  metricsText: string;
  isExternal: boolean;
  previewImage: string;
  previewAlt: string;
  featured?: boolean;
}

export const APPS_DATA: AppItem[] = [
  {
    id: 'chitieu',
    name: 'Quản Lý Chi Tiêu (Chitieu App)',
    subdomain: 'chitieu.devchuong.io.vn',
    url: 'https://chitieu.devchuong.io.vn',
    status: 'ONLINE / PRODUCTION',
    statusColor: 'secondary',
    frameworkBadge: 'NEXT.JS 15 + PWA',
    description: 'Nền tảng quản lý tài chính cá nhân & gia đình chuyên sâu, hỗ trợ đa tài khoản ngân hàng, đồng bộ hóa IndexedDB ngoại tuyến, phân loại ngân sách tự động và biểu đồ phân tích dòng tiền.',
    features: [
      { label: 'Local-First', value: 'IndexedDB + Offline Sync' },
      { label: 'Analytics', value: 'Trực quan hóa dòng tiền' },
      { label: 'Export Data', value: 'Xuất CSV / Excel / Backup' }
    ],
    ctaText: 'Truy cập chitieu.devchuong.io.vn',
    metricsText: 'TỐC ĐỘ PHẢN HỒI < 5MS • 100% OFFLINE-READY',
    isExternal: true,
    previewImage: '/previews/chitieu.jpg',
    previewAlt: 'Ảnh chụp màn hình ứng dụng Quản Lý Chi Tiêu (chitieu.devchuong.io.vn)'
  },
  {
    id: 'eams',
    name: 'EAMS - Quản Lý Thiết Bị & Vật Tư',
    subdomain: 'eams.devchuong.io.vn',
    url: 'https://eams.devchuong.io.vn',
    status: 'ONLINE / ENTERPRISE',
    statusColor: 'primary',
    frameworkBadge: 'REACT 19 + TS',
    description: 'Hệ thống Quản lý Vòng đời Tài sản Doanh nghiệp (Enterprise Asset Management System), điều phối lệnh bảo trì phòng ngừa, kiểm kê tài sản bằng mã QR/Barcode và nhật ký kiểm toán bất biến.',
    features: [
      { label: 'Asset Ledger', value: 'Quản lý vòng đời phần cứng' },
      { label: 'Work Orders', value: 'Quy trình bảo trì tự động' },
      { label: 'Governance', value: 'Phân quyền RBAC & Audit Log' }
    ],
    ctaText: 'Truy cập eams.devchuong.io.vn',
    metricsText: 'POSTGRESQL + RPC BACKEND • ENTERPRISE SLA',
    isExternal: true,
    previewImage: '/previews/eams.jpg',
    previewAlt: 'Ảnh chụp màn hình hệ thống EAMS Quản Lý Thiết Bị & Vật Tư (eams.devchuong.io.vn)'
  },
  {
    id: 'thiep-code',
    name: 'Thiệp Code - Thiệp Chúc Mừng Tương Tác',
    subdomain: 'thiep.devchuong.io.vn',
    url: 'https://thiep.devchuong.io.vn',
    status: 'ONLINE / PRODUCTION',
    statusColor: 'secondary',
    frameworkBadge: 'NEXT.JS 15 + CANVAS 2D',
    description: 'Nền tảng tạo và gửi thiệp chúc mừng tương tác bằng code (Giáng Sinh, Năm Mới, kỷ niệm) với hiệu ứng Canvas 2D 60fps, hộp nhạc Web Audio API không bản quyền, album ảnh trái tim và Admin Studio bảo mật tạo link riêng tư & mã QR.',
    features: [
      { label: 'Interactive 60fps', value: 'Canvas 2D + Web Audio API' },
      { label: 'Admin Studio', value: 'Live Preview 9:16 + Mã QR' },
      { label: 'Hybrid Storage', value: 'Local Git + Vercel Blob 0đ' }
    ],
    ctaText: 'Truy cập thiep.devchuong.io.vn',
    metricsText: '3 MẪU THIỆP TƯƠNG TÁC • 0Đ VERCEL + CLOUDFLARE',
    isExternal: true,
    previewImage: '/previews/thiep-code.jpg',
    previewAlt: 'Ảnh chụp màn hình nền tảng Thiệp Code tương tác (thiep.devchuong.io.vn)'
  },
  {
    id: 'dichvu',
    name: 'Web Mini 24h - Dịch Vụ Web & Menu QR',
    subdomain: 'dichvu.devchuong.io.vn',
    url: 'https://dichvu.devchuong.io.vn',
    status: 'ONLINE / PRODUCTION',
    statusColor: 'secondary',
    frameworkBadge: 'VITE + REACT 18 + TW',
    description: 'Cổng dịch vụ triển khai nhanh Web Mini, Menu QR tại bàn và Trang Giới Thiệu chuẩn điện thoại cho quán cà phê, tiệm spa và cửa hàng nhỏ. Tối ưu tốc độ mở trên Zalo/mobile, kèm bộ mẫu trực quan và bảng giá trọn gói minh bạch.',
    features: [
      { label: 'Fast Delivery', value: 'Bàn giao mẫu trong 24h' },
      { label: 'Mobile-First', value: 'Menu QR & Nút Zalo 1 chạm' },
      { label: 'Zero Overhead', value: 'Static CDN 0đ + Bảo mật WAF' }
    ],
    ctaText: 'Truy cập dichvu.devchuong.io.vn',
    metricsText: 'MOBILE-FIRST SME PORTAL • 0Đ VERCEL + CLOUDFLARE',
    isExternal: true,
    previewImage: '/previews/dichvu.jpg',
    previewAlt: 'Ảnh chụp màn hình cổng dịch vụ Web Mini 24h và Menu QR (dichvu.devchuong.io.vn)'
  },
  {
    id: 'com',
    name: 'Quản Lý Cơm & Quỹ Phòng BDSC',
    subdomain: 'com.devchuong.io.vn',
    url: 'https://com.devchuong.io.vn',
    status: 'ONLINE / PRODUCTION',
    statusColor: 'secondary',
    frameworkBadge: 'NEXT.JS 15 + NEON',
    description: 'Ứng dụng PWA quản lý suất ăn hằng ngày và sổ mua đồ chung cho 24 nhân sự nội bộ phòng BDSC. Hỗ trợ tự đặt/cắt cơm trước 09:00, bảng chấm cơm 31 ngày, xuất Excel/PNG Zalo, đối chiếu quỹ 2 vế và mã VietQR tự động.',
    features: [
      { label: 'Meal Matrix', value: 'Bảng chấm cơm 31 ngày & Excel' },
      { label: 'Shared Fund', value: 'Đối chiếu 2 vế & VietQR tự động' },
      { label: 'Cloud Native', value: 'Neon Postgres + Vercel Blob 0đ' }
    ],
    ctaText: 'Truy cập com.devchuong.io.vn',
    metricsText: 'PWA NỘI BỘ 24 NHÂN SỰ • NEON + VERCEL BLOB 0Đ',
    isExternal: true,
    previewImage: '/previews/com.jpg',
    previewAlt: 'Ảnh chụp màn hình ứng dụng Quản Lý Cơm & Quỹ Phòng BDSC (com.devchuong.io.vn)'
  },
  {
    id: 'mac-cleaner',
    name: 'Mac Disk Cleaner Pro 🍏',
    subdomain: 'Tiện ích macOS Portable',
    url: '#contact',
    status: 'AVAILABLE / DESKTOP',
    statusColor: 'secondary',
    frameworkBadge: 'PYTHON 3 + APFS ENGINE',
    description: 'Ứng dụng dọn dẹp và tối ưu dung lượng ổ cứng an toàn dành cho MacBook. Thiết kế Zero-dependency không cần cài đặt, đo đạc phân vùng APFS thời gian thực, dọn sạch rác Developer Caches (NPM, Brew, Pip, Crash logs) an toàn tuyệt đối cho dữ liệu cá nhân.',
    features: [
      { label: 'Zero-Dependency', value: 'Chạy trực tiếp native macOS' },
      { label: 'APFS Realtime', value: 'Đo dung lượng chuẩn xác' },
      { label: 'Safe Clean', value: 'Bảo vệ dữ liệu & mật khẩu' }
    ],
    ctaText: 'Liên hệ nhận bộ cài / Tài liệu',
    metricsText: 'PRIVATE REPO • PORTABLE 1-CLICK (THEO YÊU CẦU)',
    isExternal: false,
    previewImage: '/previews/mac-cleaner.jpg',
    previewAlt: 'Giao diện minh họa ứng dụng Mac Disk Cleaner Pro theo dõi APFS và dọn cache'
  },
  {
    id: 'pinyin-tones',
    name: 'Pinyin Tones Pro (v1.1.0)',
    subdomain: 'Tiện ích macOS & iPadOS',
    url: '#contact',
    status: 'AVAILABLE / DESKTOP',
    statusColor: 'tertiary',
    frameworkBadge: 'SWIFT 5.9 + SWIFTUI',
    description: 'Bộ gõ và chuyển đổi thanh điệu Pinyin chuẩn 416 âm tiết siêu tốc (< 0.003ms) cho macOS Menu Bar & iPadOS Keyboard. Chạy song song mượt mà với EVKey, tự khởi động qua SMAppService, tích hợp Control Panel 5 tab, Shorthand & App Blacklist.',
    features: [
      { label: 'Performance', value: 'Daemon siêu nhẹ 12.4MB RAM' },
      { label: 'Coexistence', value: 'Chạy song song EVKey + SMAppService' },
      { label: 'Lexicon', value: 'Whitelist 416 âm tiết & Shorthand' }
    ],
    ctaText: 'Liên hệ nhận bộ cài / Tài liệu',
    metricsText: 'PRIVATE REPO • MACOS 13+ & IPADOS 16+ (THEO YÊU CẦU)',
    isExternal: false,
    previewImage: '/previews/pinyin-tones.jpg',
    previewAlt: 'Giao diện minh họa ứng dụng Pinyin Tones Pro v1.1.0 trên macOS'
  },
  {
    id: 'ai-labs',
    name: 'AI Automation Labs & MCP',
    subdomain: 'ai.devchuong.io.vn',
    url: '#matrix',
    status: 'IN ACTIVE DEV',
    statusColor: 'amber',
    frameworkBadge: 'PYTHON + MCP + RAG',
    description: 'Phòng thí nghiệm nghiên cứu các workflow tự động hóa với Agentic AI, triển khai các server Model Context Protocol (MCP) tùy biến và quy trình Vibe Coding tối ưu hóa năng suất kỹ thuật.',
    features: [
      { label: 'Protocol', value: 'Model Context Protocol (MCP)' },
      { label: 'Tooling', value: 'LangGraph Orchestration' },
      { label: 'Pipelines', value: 'Vibe-Coding Automations' }
    ],
    ctaText: 'Xem Lộ trình & Nghiên cứu',
    metricsText: 'AGENTIC TOOLING EXPERIMENTS',
    isExternal: false,
    previewImage: '/previews/ai-labs.jpg',
    previewAlt: 'Sơ đồ kiến trúc AI Automation Labs & MCP Orchestrator'
  }
];
