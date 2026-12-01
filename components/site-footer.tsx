import { Brand } from "./logo";
import { site } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <Brand />
          <p>Gửi giáo án, Dayo dựng bài giảng có tranh, trò chơi, linh vật biết nói và giáo án Word cho thầy cô.</p>
        </div>
        <nav className="footer-links" aria-label="Khám phá Dayo">
          <h2>Khám phá</h2>
          <a href="/#tinh-nang">Tính năng</a>
          <a href="/#bang-gia">Bảng giá</a>
          <a href="/#hoi-dap">Câu hỏi thường gặp</a>
          <a href="/about/">Giới thiệu</a>
        </nav>
        <div className="footer-links">
          <h2>Liên hệ</h2>
          <a href={site.zaloUrl}>Zalo 0378 757 198</a>
          <a href="/download/">Tải Dayo cho Windows</a>
          <a href={site.windowsRelease.releaseUrl}>Các bản phát hành</a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <small>© 2026 {site.name}. Làm cho giáo viên Mầm non và Tiểu học Việt Nam.</small>
      </div>
    </footer>
  );
}
