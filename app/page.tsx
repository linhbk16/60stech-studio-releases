import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { site } from "../lib/site";
import "./home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: "Dùng giáo án của thầy cô để dựng bài giảng có slide, tranh, trò chơi và linh vật lồng tiếng với DayO.",
};

const features = [
  {
    title: "Tranh minh họa theo bài",
    description: "Diễn giải khái niệm bằng hình ảnh và ví dụ bám sát bài dạy.",
  },
  {
    title: "Trò chơi ôn tập",
    description: "Đưa câu hỏi tương tác vào bài để học sinh vừa học vừa kiểm tra kiến thức.",
  },
  {
    title: "Linh vật nói",
    description: "Thêm một nhân vật có giọng nói để giới thiệu nội dung hoặc dẫn dắt hoạt động.",
  },
  {
    title: "Xuất bài để sử dụng",
    description: "Dùng slide trên lớp, chia sẻ video hoặc đưa bài tương tác lên hệ thống học tập hỗ trợ SCORM.",
    formats: ["PPTX", "MP4", "SCORM"],
  },
];

const questions = [
  {
    question: "Cần chuẩn bị gì để tạo bài giảng?",
    answer: "Thầy cô có thể nạp giáo án Word, PDF hoặc ảnh chụp. Sau đó nhập lớp, mục tiêu bài học và những phần muốn AI minh họa hoặc tạo hoạt động.",
  },
  {
    question: "Tôi có thể sửa lại bài AI tạo ra không?",
    answer: "Có. Thầy cô xem từng slide trong DayO, chỉnh nội dung và kiểm tra cách trình chiếu trước khi xuất bài.",
  },
  {
    question: "Tôi nên chọn PPTX, MP4 hay SCORM?",
    answer: "Chọn PPTX để trình chiếu hoặc chỉnh trong PowerPoint, MP4 để chia sẻ video, và SCORM để đưa bài tương tác lên hệ thống học tập tương thích.",
  },
  {
    question: "Tôi có thể tải ứng dụng trên điện thoại không?",
    answer: "Thầy cô có thể xem website và video demo trên điện thoại. Để tải và cài DayO, hãy mở trang tải trên máy tính Windows 64-bit.",
  },
];

function hasMedia(name: string) {
  return existsSync(join(process.cwd(), "public", name));
}

export default function HomePage() {
  const hasDemo = hasMedia("dayo-demo.mp4");
  const hasCaptions = hasMedia("dayo-demo.vi.vtt");
  const screens = [
    { src: "dayo-input.webp", title: "Nạp giáo án và nhập yêu cầu", alt: "Màn hình tạo bài giảng mới với vùng chọn giáo án và ô yêu cầu" },
    { src: "dayo-library.webp", width: 1800, height: 1055, title: "Tìm bài giảng đã lưu", alt: "Thư viện bài giảng DayO với các bài tiếng Anh lớp 5 đã lưu" },
    { src: "dayo-editor.webp", title: "Xem và chỉnh từng slide", alt: "Màn hình chỉnh sửa bài giảng với danh sách slide và vùng xem bài" },
    { src: "dayo-preview.webp", title: "Xem bài trước khi lên lớp", alt: "Slide Music, Arts and Hobbies hiển thị trong DayO" },
  ].filter((screen) => hasMedia(screen.src));

  return (
    <main id="main-content" className="dayo-home">
      <section className="dayo-hero" aria-labelledby="home-title">
        <div className="shell dayo-hero-grid">
          <div className="dayo-hero-copy">
            <h1 id="home-title">Soạn bài đến tối mà <em>slide vẫn chưa xong?</em></h1>
            <p className="lead">
              Nạp giáo án của thầy cô và mô tả cách muốn dạy. DayO dựng bài giảng để
              thầy cô xem, chỉnh sửa và xuất slide hoặc video ngay trong app.
            </p>
            <div className="actions dayo-hero-actions">
              <a className="button button-light" href="/download/">Tải DayO</a>
              <a className="button dayo-zalo" href={site.zaloUrl}>Liên hệ Zalo</a>
            </div>
          </div>
          <a className="dayo-hero-media" href={hasDemo ? "#demo-title" : "#screens-title"}>
            <Image src="/dayo-editor.webp" width={1280} height={720} sizes="(max-width: 850px) 94vw, 56vw" alt="Một bài giảng tiếng Anh lớp 5 mở trong trình chỉnh sửa DayO" preload />
            <span className="dayo-watch">{hasDemo && <span className="dayo-play" aria-hidden="true" />}{hasDemo ? "Xem video demo" : "Xem màn hình DayO"}</span>
          </a>
        </div>
      </section>

      {hasDemo && (
        <section className="shell section-space dayo-section" aria-labelledby="demo-title">
          <div className="dayo-section-heading" data-reveal>
            <h2 id="demo-title">Xem DayO trên màn hình thật</h2>
            <p>Xem màn hình nạp giáo án và cách thầy cô xem bài giảng đã dựng trong DayO.</p>
          </div>
          <figure className="dayo-demo" data-reveal>
            <video
              controls
              playsInline
              preload="none"
              poster="/dayo-editor.webp"
              aria-label="Video demo quay màn hình ứng dụng DayO"
            >
              <source src="/dayo-demo.mp4" type="video/mp4" />
              {hasCaptions && <track kind="captions" src="/dayo-demo.vi.vtt" srcLang="vi" label="Tiếng Việt" />}
              <a href="/dayo-demo.mp4">Mở video demo</a>
            </video>
            <figcaption>Video quay trực tiếp trong DayO, sử dụng một bài giảng tiếng Anh lớp 5 đã dựng.</figcaption>
          </figure>
        </section>
      )}

      <section className="dayo-band" aria-labelledby="workflow-title">
        <div className="shell section-space dayo-section">
          <div className="dayo-section-heading" data-reveal>
            <h2 id="workflow-title">Từ giáo án đến bài giảng hoàn chỉnh</h2>
            <p>Một ví dụ cho tiết Tiếng Anh lớp 5 về âm nhạc, nghệ thuật và sở thích.</p>
          </div>
          <div className="dayo-comparison" data-reveal>
            <article className="dayo-compare-card dayo-lesson-notes">
              <h3>Trước · Giáo án</h3>
              <p className="dayo-compare-title">Music, Arts and Hobbies</p>
              <p>Yêu cầu minh họa cho tiết học</p>
              <ul>
                <li>Ôn từ vựng về âm nhạc và nghệ thuật.</li>
                <li>Cho học sinh luyện hỏi đáp về sở thích theo cặp.</li>
                <li>Kết thúc bằng câu hỏi củng cố kiến thức.</li>
              </ul>
            </article>
            <figure className="dayo-compare-card dayo-result">
              <h3>Sau · Bài giảng trong DayO</h3>
              <Image src="/dayo-preview.webp" width={1280} height={720} sizes="(max-width: 700px) 94vw, 58vw" alt="Bài giảng Music, Arts and Hobbies hiển thị trong DayO" />
              <figcaption>Một slide trong bài giảng đã dựng. Thầy cô có thể xem và chỉnh từng slide trong DayO.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="shell section-space dayo-section" aria-labelledby="screens-title">
        <div className="dayo-section-heading" data-reveal>
          <h2 id="screens-title">Các màn hình trong DayO</h2>
        </div>
        <div className="dayo-screens" data-reveal>
          {screens.map((screen) => (
            <figure key={screen.src}>
              <a href={"/" + screen.src} aria-label={screen.title + " (mở ảnh lớn)"}>
                <Image src={"/" + screen.src} width={screen.width ?? 1280} height={screen.height ?? 720} sizes="(max-width: 700px) 94vw, 33vw" alt={screen.alt} />
              </a>
              <figcaption>{screen.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="dayo-band" aria-labelledby="features-title">
        <div className="shell section-space dayo-section">
          <div className="dayo-section-heading" data-reveal>
            <h2 id="features-title">Tính năng chính</h2>
          </div>
          <ul className="dayo-features">
            {features.map((feature) => (
              <li key={feature.title} data-reveal>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                {feature.formats && (
                  <ul className="dayo-tags" aria-label="Định dạng xuất">
                    {feature.formats.map((format) => <li key={format}>{format}</li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell section-space dayo-faq" aria-labelledby="questions-title">
        <div className="dayo-section-heading" data-reveal>
          <h2 id="questions-title">Câu hỏi thường gặp</h2>
        </div>
        <div className="faq">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
