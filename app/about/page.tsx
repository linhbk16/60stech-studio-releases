import type { Metadata } from "next";
import Image from "next/image";
import teacher from "../../public/teacher-preparing.jpg";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Tìm hiểu cách nạp giáo án và yêu cầu AI trong DayO dựng slide PowerPoint hoặc video bài giảng có lồng tiếng.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="inner-hero about-hero shell" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">Về DayO</p>
          <h1 id="about-title">Bài giảng bắt đầu <em>từ giáo án của thầy cô.</em></h1>
          <p className="lead">
            DayO giúp thầy cô tự làm bài giảng bằng AI. Nạp giáo án, mô tả cách muốn dạy
            và chọn slide PowerPoint hoặc video có lồng tiếng tùy nhu cầu.
          </p>
          <aside className="editorial-note" aria-label="Cách DayO hỗ trợ giáo viên">
            <span className="note-rule" aria-hidden="true" />
            <p>AI dựng bản nháp từ giáo án và yêu cầu của thầy cô. Thầy cô xem lại, chỉnh nội dung rồi dùng cho lớp mình.</p>
          </aside>
        </div>
        <figure className="hero-photo">
          <Image
            src={teacher}
            alt="Giáo viên đang xem lại giáo án bên cạnh máy tính"
            sizes="(max-width: 900px) 100vw, 50vw"
            preload
          />
          <figcaption>Ảnh minh họa chuẩn bị bài</figcaption>
        </figure>
      </section>

      <section className="workflow" aria-labelledby="approach-title">
        <div className="shell about-details" data-reveal>
          <h2 id="approach-title">Từ yêu cầu đến bài giảng</h2>
          <div className="detail-list">
            <article>
              <h3>Nói cho AI biết bài cần gì</h3>
              <p>Ví dụ: “Từ giáo án này, làm 8 slide cho lớp 4 về vòng tuần hoàn của nước. Dùng sơ đồ và thêm 2 câu hỏi.”</p>
            </article>
            <article>
              <h3>Xem lại slide trước giờ dạy</h3>
              <p>Chọn đầu ra PowerPoint để chỉnh cách diễn đạt, xem hình minh họa và trình chiếu cho học sinh.</p>
            </article>
            <article>
              <h3>Thêm lời lồng tiếng cho video</h3>
              <p>Chọn đầu ra video để học sinh xem lại. Khi cần lồng tiếng, ghi rõ trong yêu cầu và nghe lại bản dựng trước khi chia sẻ.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="shell section-space" aria-labelledby="about-download">
        <div className="cta-panel" data-reveal>
          <div>
            <h2 id="about-download">Tự chuẩn bị bài cho lớp mình</h2>
            <p>Bắt đầu với giáo án cho buổi học tiếp theo và yêu cầu AI dựng bản nháp.</p>
          </div>
          <a className="button button-light" href="/download/">Ứng dụng DayO <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}
