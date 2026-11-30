import type { Metadata } from "next";
import { WindowsDownload } from "./windows-download";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "Tải DayO",
  description: "Tải ứng dụng DayO cho máy tính Windows 64-bit.",
  alternates: { canonical: "/download/" },
};

export default function DownloadPage() {
  return (
    <main id="main-content">
      <section className="inner-hero shell" aria-labelledby="download-title">
        <div>
          <p className="eyebrow">Ứng dụng cho máy tính</p>
          <h1 id="download-title">Tải <em>{site.name}</em></h1>
          <p className="lead">Nạp giáo án và giao yêu cầu để AI dựng bài giảng theo cách thầy cô muốn dạy.</p>
        </div>
        <div className="download-card" data-reveal>
          <div className="windows-mark" aria-hidden="true"><span /><span /><span /><span /></div>
          <h2>Windows 64-bit</h2>
          <WindowsDownload />
        </div>
      </section>

      <section className="workflow" aria-labelledby="install-title">
        <div className="shell about-details" data-reveal>
          <h2 id="install-title">Cài đặt và bắt đầu</h2>
          <ol className="install-steps">
            <li><strong>Tải bộ cài.</strong> Trên máy tính Windows, bấm nút tải và chờ file lưu xong.</li>
            <li><strong>Chạy file .exe.</strong> Mở file vừa tải và làm theo hướng dẫn trên màn hình.</li>
            <li><strong>Mở DayO.</strong> Nạp giáo án rồi nhập yêu cầu cho bài giảng.</li>
          </ol>
        </div>
      </section>

      <section className="shell section-space about-details" aria-labelledby="questions-title" data-reveal>
        <h2 id="questions-title">Câu hỏi thường gặp</h2>
        <div className="faq">
          <details>
            <summary>Tải app có cần tài khoản GitHub không?</summary>
            <p>Bản phát hành công khai trên GitHub. Thầy cô có thể tải mà không cần đăng nhập.</p>
          </details>
          <details>
            <summary>Tôi có thể xem website trên điện thoại không?</summary>
            <p>Có. Bạn có thể xem quy trình và lưu lại link trang này trên điện thoại. Ứng dụng dành cho máy tính Windows.</p>
          </details>
        </div>
      </section>
    </main>
  );
}
