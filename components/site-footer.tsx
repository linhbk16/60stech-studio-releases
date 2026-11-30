import Image from "next/image";
import { site } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <a className="brand" href="/" aria-label="DayO, trang chủ">
            <Image className="brand-mark" src="/dayo-brand.png" width={40} height={40} alt="" />
            <span>{site.name}</span>
          </a>
          <p>Dùng giáo án của thầy cô để tạo slide và video bài giảng.</p>
        </div>

        <nav className="footer-links" aria-label="Khám phá DayO">
          <h2>Khám phá</h2>
          <a href="/">Trang chủ</a>
          <a href="/about/">Giới thiệu</a>
          <a href="/download/#questions-title">Câu hỏi thường gặp</a>
        </nav>

        <section className="footer-action" aria-labelledby="footer-download">
          <h2 id="footer-download">Bắt đầu với một giáo án</h2>
          <p>Nạp giáo án, nhập yêu cầu và để AI dựng bản nháp cho lớp mình.</p>
          <a className="button button-light" href="/download/">
            Ứng dụng DayO <span aria-hidden="true">↗</span>
          </a>
        </section>
      </div>

      <div className="shell footer-bottom">
        <small>© {site.name}</small>
        <a href="/#workflow-title">Quy trình soạn bài <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}
