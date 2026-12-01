import type { Metadata } from "next";
import { WindowsDownload } from "./windows-download";
import { site } from "../../lib/site";

export const metadata: Metadata = {
  title: "Tải Dayo",
  description: "Tải ứng dụng Dayo cho máy tính Windows 10/11 64-bit.",
  alternates: { canonical: "/download/" },
};

export default function DownloadPage() {
  return (
    <main id="main-content">
      <section className="inner-hero shell" aria-labelledby="download-title">
        <div>
          <p className="eyebrow">Ứng dụng cho máy tính</p>
          <h1 id="download-title">Tải <em>{site.name}</em> về máy</h1>
          <p className="lead">Tải miễn phí. Cài xong, gửi giáo án hoặc gõ tên bài để Dayo dựng bài giảng đầu tiên.</p>
          <img className="download-shot" src="/media/slide-rung-chuong.webp" alt="Trò chơi Rung chuông vàng chia đội làm bằng Dayo" width={1600} height={900} />
        </div>
        <div className="download-card">
          <div className="windows-mark" aria-hidden="true"><span /><span /><span /><span /></div>
          <h2>Windows 10/11 · 64-bit</h2>
          <p className="version">Luôn là bản mới nhất. Cập nhật thì tải lại và cài đè, bài cũ giữ nguyên.</p>
          <WindowsDownload />
          <a className="text-link" href={site.zaloUrl}>Cần giúp cài đặt? Nhắn Zalo</a>
        </div>
      </section>

      <section className="workflow" aria-labelledby="install-title">
        <div className="shell about-details">
          <h2 id="install-title">Cài đặt và bắt đầu</h2>
          <ol className="install-steps">
            <li><strong>Tải bộ cài.</strong> Bấm nút tải, chờ file <code>Dayo-setup.exe</code> lưu xong.</li>
            <li><strong>Chạy file vừa tải.</strong> Nếu Windows hiện “Windows protected your PC”, bấm <em>More info</em> rồi <em>Run anyway</em>.</li>
            <li><strong>Đăng nhập bằng Google.</strong> Nhắn Zalo để được hướng dẫn và nạp credit.</li>
            <li><strong>Tạo bài đầu tiên.</strong> Bấm “Tạo bài giảng mới”, gửi giáo án hoặc gõ tên bài.</li>
          </ol>
        </div>
      </section>

      <section className="shell section-space about-details" aria-labelledby="questions-title">
        <h2 id="questions-title">Câu hỏi khi cài đặt</h2>
        <div className="faq">
          <details>
            <summary>Tải có cần tài khoản GitHub không?</summary>
            <p>Không cần. Bộ cài để công khai, bấm là tải.</p>
          </details>
          <details>
            <summary>Tôi đang xem trên điện thoại thì sao?</summary>
            <p>Dayo chạy trên máy tính Windows. Thầy cô lưu link dayo.com.vn/download rồi mở trên máy tính để tải.</p>
          </details>
          <details>
            <summary>Máy Mac dùng được không?</summary>
            <p>Hiện chưa có bản cho Mac. Bên em sẽ báo khi có.</p>
          </details>
        </div>
      </section>
    </main>
  );
}
