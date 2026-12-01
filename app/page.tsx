import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { site } from "../lib/site";
import "./home.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  description: "Gửi giáo án hoặc gõ tên bài, Dayo dựng bài giảng điện tử có tranh, trò chơi, linh vật biết nói, giáo án Word và xuất PowerPoint, MP4, SCORM.",
};

const media = (name: string) => `/media/${name}.webp`;

const ribbon = [
  { src: "slide-ocean-s03", alt: "Trò chơi Khám phá ba vùng biển" },
  { src: "slide-space-s04", alt: "Trò chơi Trạm 7 cộng để bay tiếp" },
  { src: "slide-bunny-s11", alt: "Slide đặt tính cộng có nhớ" },
  { src: "slide-robot-s03", alt: "Slide làm quen các khối lệnh lập trình" },
  { src: "slide-bird-s05", alt: "Slide làm quen chim vàng anh" },
  { src: "slide-plant-s06", alt: "Slide các bộ phận của cây có chú thích" },
  { src: "slide-rung-chuong", alt: "Trò chơi Rung chuông vàng chia đội" },
  { src: "slide-math-s14", alt: "Slide chú ý phần nhớ trong phép nhân" },
  { src: "slide-egg-s01", alt: "Bìa trò chơi Bí mật của những quả trứng" },
  { src: "slide-bird-s13", alt: "Bản đồ hành trình tìm hiểu chim" },
];

const steps = [
  {
    src: "app-create",
    title: "Gửi giáo án hoặc gõ tên bài",
    text: "Chọn cấp học, kiểu bài (dạy mới, ôn tập, trò chơi), giọng đọc. Gửi file Word, PDF, ảnh chụp giáo án, hoặc chỉ cần gõ tên bài.",
  },
  {
    src: "app-outline",
    title: "AI hỏi lại, lập dàn ý cho thầy cô duyệt",
    text: "Dayo đọc giáo án, hỏi những chỗ chưa rõ rồi lập dàn ý từng slide. Thầy cô sửa, thêm, bớt trước khi dựng.",
  },
  {
    src: "app-editor-game",
    title: "Dựng slide, sửa bằng cách nhắn tin",
    text: "Tranh, trò chơi, lời dẫn được dựng tự động. Muốn đổi gì cứ nhắn trợ lý: “thêm hoạt động nhóm”, “trò chơi chia 3 đội”.",
  },
];

const afterSlides = [
  { src: "slide-plant-s01", alt: "Bìa bài Các bộ phận của thực vật" },
  { src: "slide-plant-s06", alt: "Cây có những bộ phận nào, có chú thích" },
  { src: "slide-plant-s07", alt: "Rễ giúp cây sống và đứng vững" },
  { src: "slide-plant-s16", alt: "Câu hỏi đúng hay sai về thân cây" },
  { src: "slide-plant-s18", alt: "Câu hỏi chọn bộ phận của cây" },
  { src: "slide-plant-s24", alt: "Cô giáo áo dài củng cố bài" },
];

const looks = [
  { src: "slide-ocean-s01", title: "Giải cứu đại dương", meta: "TNXH 3 · trò chơi ôn tập" },
  { src: "slide-space-s01", title: "Du hành vũ trụ", meta: "Toán 3 · 10 trạm câu hỏi" },
  { src: "slide-robot-s01", title: "Robot lạc đường", meta: "Tin học 3 · lập trình nhí" },
  { src: "slide-bunny-s01", title: "Phép cộng có nhớ", meta: "Toán 2 · 25 slide" },
  { src: "slide-bird-s01", title: "Các loài chim quanh em", meta: "TNXH 2 · 24 slide" },
  { src: "slide-math-s01", title: "Nhân có nhớ", meta: "Toán 3 · 25 slide" },
];

const packages = [
  { pay: "100.000đ", bonus: "", get: "100.000" },
  { pay: "200.000đ", bonus: "+10%", get: "220.000" },
  { pay: "500.000đ", bonus: "+20%", get: "600.000", best: true },
  { pay: "1.000.000đ", bonus: "+25%", get: "1.250.000" },
  { pay: "2.000.000đ", bonus: "+30%", get: "2.600.000" },
];

const questions = [
  {
    q: "Tôi không rành máy tính, có dùng được không?",
    a: "Được ạ. Thầy cô chỉ cần gửi giáo án hoặc gõ tên bài rồi bấm Bắt đầu. Muốn sửa gì thì nhắn bằng lời như nhắn tin cho đồng nghiệp. Bên em hướng dẫn 1:1 qua Zalo khi thầy cô mới dùng.",
  },
  {
    q: "Cần chuẩn bị gì để tạo một bài?",
    a: "Giáo án Word, PDF hoặc ảnh chụp đều được. Không có giáo án thì gõ tên bài (ví dụ: “Toán 2, phép cộng có nhớ trong phạm vi 100”), Dayo bám theo SGK chương trình GDPT 2018.",
  },
  {
    q: "Một bài hết bao nhiêu tiền?",
    a: "Dayo tính theo credit (1 credit = 1đ), nạp theo gói ở mục Bảng giá. Chi phí tùy số slide, trò chơi và có giọng đọc hay không. App luôn báo trước số credit trước khi tạo, không trừ ngầm.",
  },
  {
    q: "Tôi có sửa được bài AI làm không?",
    a: "Có. Mở bài, chọn slide và nhắn trợ lý: đổi chữ, thêm câu hỏi, đổi màu, làm lại trò chơi… Dàn ý cũng duyệt và sửa được trước khi dựng.",
  },
  {
    q: "Trình chiếu trên lớp bằng gì?",
    a: "Trình chiếu ngay trong Dayo (bấm được trò chơi, có lời dẫn), hoặc xuất PowerPoint (.pptx) giữ hiệu ứng bấm, xuất video MP4 cho học sinh xem lại, hoặc gói SCORM nộp K12Online và hồ sơ thi e-learning.",
  },
  {
    q: "Có giáo án Word kèm theo không?",
    a: "Có. Dayo xuất kế hoạch bài dạy theo mẫu CV 2345, khớp từng slide, cùng phiếu học tập A4 có đáp án.",
  },
  {
    q: "Dayo chạy trên máy nào?",
    a: "Máy tính Windows 10/11 bản 64-bit, cần có mạng khi tạo bài. Hiện chưa có bản Mac và điện thoại.",
  },
  {
    q: "Cập nhật bản mới thế nào? Bài cũ có mất không?",
    a: "Tải bộ cài mới ở trang này rồi chạy là xong, các bài đã làm giữ nguyên.",
  },
];

function hasMedia(name: string) {
  return existsSync(join(process.cwd(), "public", name));
}

function Shot({ src, alt, className, eager, large }: { src: string; alt: string; className?: string; eager?: boolean; large?: boolean }) {
  return (
    <img
      className={className}
      src={media(large ? src : `${src}-sm`)}
      srcSet={large ? `${media(`${src}-sm`)} 720w, ${media(src)} 1600w` : undefined}
      sizes={large ? "(max-width: 980px) 92vw, 640px" : undefined}
      alt={alt}
      width={1600}
      height={900}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

const appSizes: Record<string, [number, number]> = {
  "app-create": [1130, 500],
  "app-outline": [1210, 605],
  "app-editor-game": [1250, 700],
  "app-editor": [1250, 700],
};

function AppWindow({ src, alt }: { src: string; alt: string }) {
  const [width, height] = appSizes[src];
  return (
    <div className="app-window">
      <div className="app-bar" aria-hidden="true"><span /><span /><span /><b>Dayo</b></div>
      <img src={media(src)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </div>
  );
}

export default function HomePage() {
  const hasDemo = hasMedia("dayo-demo.mp4");

  return (
    <main id="main-content" className="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="dot" aria-hidden="true" />Cho giáo viên Mầm non và Tiểu học</p>
            <h1 id="hero-title">
              Thức khuya làm slide?
              <span className="hl">Gửi giáo án, Dayo dựng cả bài.</span>
            </h1>
            <p className="lead">
              Slide có tranh vẽ riêng, trò chơi bấm được, linh vật biết nói, kèm giáo án Word và phiếu học tập.
              Thầy cô xem lại, nhắn để sửa, rồi lên lớp.
            </p>
            <div className="actions">
              <a className="button button-orange button-big" href="/download/">
                Tải Dayo miễn phí <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-ghost button-big" href={site.zaloUrl}>Nhắn Zalo tư vấn</a>
            </div>
            <ul className="hero-facts" aria-label="Thông tin nhanh">
              <li><strong>Mầm non · Tiểu học</strong> bám SGK GDPT 2018</li>
              <li><strong>PPTX · MP4 · SCORM</strong> xuất một nút bấm</li>
              <li><strong>Windows</strong> 10/11</li>
            </ul>
          </div>

          <div className="hero-stage" aria-label="Slide thật làm bằng Dayo">
            <figure className="stage-main">
              <Shot src="slide-ocean-s01" alt="Bìa bài Giải cứu đại dương với cá heo và tàu ngầm" eager large />
            </figure>
            <figure className="stage-card stage-a">
              <Shot src="slide-space-s04" alt="Trò chơi trắc nghiệm Trạm 7 trong bài Du hành vũ trụ" eager />
              <figcaption className="sticker sticker-orange">Trò chơi bấm được</figcaption>
            </figure>
            <figure className="stage-card stage-b">
              <Shot src="slide-plant-s06" alt="Slide các bộ phận của cây có chú thích" eager />
              <figcaption className="sticker sticker-blue">Tranh vẽ riêng cho bài</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="ribbon" aria-label="Một số slide thầy cô đã làm bằng Dayo">
        <div className="ribbon-track">
          {[...ribbon, ...ribbon].map((slide, index) => (
            <Shot key={index} src={slide.src} alt={index < ribbon.length ? slide.alt : ""} />
          ))}
        </div>
      </section>

      <section className="section shell" id="cach-lam" aria-labelledby="steps-title">
        <header className="section-head" data-reveal>
          <p className="kicker">3 bước</p>
          <h2 id="steps-title">Từ giáo án đến bài giảng, thầy cô chỉ cần duyệt</h2>
        </header>
        {hasDemo && (
          <figure className="demo" data-reveal>
            <video controls playsInline preload="none" poster={media("app-editor-game")} aria-label="Video hướng dẫn dùng Dayo">
              <source src="/dayo-demo.mp4" type="video/mp4" />
            </video>
          </figure>
        )}
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.src} className="step" data-reveal>
              <AppWindow src={step.src} alt={`Màn hình Dayo: ${step.title}`} />
              <div className="step-copy">
                <span className="step-no" aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="band band-paper" aria-labelledby="before-title">
        <div className="section shell">
          <header className="section-head" data-reveal>
            <p className="kicker">Trước và sau</p>
            <h2 id="before-title">Một trang giáo án thành 25 slide sinh động</h2>
            <p>Bài thật: Tự nhiên và Xã hội lớp 3, “Các bộ phận của thực vật”.</p>
          </header>
          <div className="before-after" data-reveal>
            <figure className="before">
              <img src={media("giao-an")} alt="Trang đầu kế hoạch bài dạy Các bộ phận của thực vật" width={794} height={1280} loading="lazy" />
              <figcaption><b>Trước</b> Giáo án của cô</figcaption>
            </figure>
            <div className="arrow" aria-hidden="true">
              <svg viewBox="0 0 120 60"><path d="M4 40 C 40 4, 80 4, 108 30" /><path d="M96 18 L110 31 L92 38" /></svg>
            </div>
            <figure className="after">
              <div className="after-grid">
                {afterSlides.map((slide) => <Shot key={slide.src} src={slide.src} alt={slide.alt} />)}
              </div>
              <figcaption><b>Sau</b> Bài giảng Dayo dựng: tranh, sơ đồ, câu hỏi, cô giáo dẫn bài</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section shell" id="tinh-nang" aria-labelledby="features-title">
        <header className="section-head" data-reveal>
          <p className="kicker">Tính năng chính</p>
          <h2 id="features-title">Đủ mọi thứ cho một tiết dạy</h2>
        </header>
        <div className="bento">
          <article className="tile tile-wide" data-reveal>
            <Shot src="slide-bird-s05" alt="Tranh chim vàng anh có chú thích đặc điểm" large />
            <div className="tile-copy">
              <h3>Tranh minh họa vẽ riêng cho từng bài</h3>
              <p>Nhân vật dẫn chuyện xuyên suốt, tranh đúng nội dung, sơ đồ và chú thích vẽ chính xác, không phải ảnh mạng ghép vào.</p>
            </div>
          </article>
          <article className="tile" data-reveal>
            <Shot src="slide-robot-s04" alt="Trò chơi lập trình robot trên lưới ô vuông" />
            <div className="tile-copy">
              <h3>Trò chơi bấm được</h3>
              <p>Rung chuông vàng, lật thẻ, hành trình, chia đội tính điểm, có nhạc và tiếng. AI tự chơi thử trước khi giao.</p>
            </div>
          </article>
          <article className="tile" data-reveal>
            <Shot src="slide-plant-s02" alt="Cô giáo mặc áo dài đứng chào lớp trong sân trường" />
            <div className="tile-copy">
              <h3>Linh vật và cô giáo biết nói</h3>
              <p>Giọng đọc tiếng Việt dẫn từng bước, câu hỏi trò chơi được đọc to cho các con chưa đọc thạo. Có video nhân vật nói.</p>
            </div>
          </article>
          <article className="tile tile-doc" data-reveal>
            <img src={media("giao-an")} alt="Kế hoạch bài dạy theo mẫu CV 2345" width={794} height={1280} loading="lazy" />
            <div className="tile-copy">
              <h3>Giáo án Word theo CV 2345</h3>
              <p>Kế hoạch bài dạy khớp từng slide, kèm phiếu học tập A4 có đáp án.</p>
            </div>
          </article>
          <article className="tile tile-export" data-reveal>
            <div className="tile-copy">
              <h3>Xuất một nút bấm</h3>
              <ul className="formats">
                <li><b>PPTX</b> PowerPoint giữ hiệu ứng bấm</li>
                <li><b>MP4</b> video có lời đọc, tự chơi trò chơi</li>
                <li><b>SCORM</b> nộp K12Online, hồ sơ thi e-learning</li>
              </ul>
            </div>
          </article>
          <article className="tile tile-wide tile-full" data-reveal>
            <AppWindow src="app-editor" alt="Màn hình sửa bài: danh sách slide, slide đang xem và khung trợ lý" />
            <div className="tile-copy">
              <h3>Sửa bằng cách nhắn tin</h3>
              <p>“Thêm hoạt động nhóm”, “đổi trò chơi thành chia 3 đội”, “lời dẫn slide 5 ngắn lại”: trợ lý sửa đúng chỗ, thầy cô xem lại ngay.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="band band-blue" aria-labelledby="gallery-title">
        <div className="section shell">
          <header className="section-head" data-reveal>
            <p className="kicker">Bài thật của thầy cô</p>
            <h2 id="gallery-title">Mỗi bài một thế giới riêng</h2>
            <p>Không dùng mẫu có sẵn: AI thiết kế bối cảnh, nhân vật và trò chơi theo đúng bài học.</p>
          </header>
          <div className="gallery">
            {looks.map((look) => (
              <figure key={look.src} data-reveal>
                <Shot src={look.src} alt={`Bìa bài ${look.title}`} />
                <figcaption><b>{look.title}</b><span>{look.meta}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" id="bang-gia" aria-labelledby="price-title">
        <header className="section-head" data-reveal>
          <p className="kicker">Bảng giá</p>
          <h2 id="price-title">Tải miễn phí, làm bài nào trả bài đó</h2>
          <p>1 credit = 1đ. Nạp càng nhiều tặng càng nhiều. App báo trước số credit trước khi tạo, không trừ ngầm. Giá ra mắt, có thay đổi bên em sẽ báo trước.</p>
        </header>
        <div className="pricing" data-reveal>
          <ul className="packages" aria-label="Các gói nạp">
            {packages.map((p) => (
              <li key={p.pay} className={p.best ? "best" : undefined}>
                {p.best && <span className="badge">Nên chọn</span>}
                <span className="pay">{p.pay}</span>
                <span className="get">{p.get} credit</span>
                {p.bonus && <span className="bonus">Tặng {p.bonus}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-paper" id="hoi-dap" aria-labelledby="faq-title">
        <div className="section shell faq-wrap">
          <header className="section-head" data-reveal>
            <p className="kicker">Hỏi đáp</p>
            <h2 id="faq-title">Câu hỏi thường gặp</h2>
            <p>Chưa thấy câu hỏi của mình? <a href={site.zaloUrl}>Nhắn Zalo cho bên em</a>.</p>
          </header>
          <div className="faq">
            {questions.map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" aria-labelledby="cta-title">
        <div className="cta" data-reveal>
          <div>
            <h2 id="cta-title">Bài dạy tuần sau, để Dayo dựng giúp</h2>
            <p>Cài vài phút là xong. Bài đầu tiên bên em hướng dẫn tận nơi qua Zalo.</p>
          </div>
          <div className="actions">
            <a className="button button-orange button-big" href="/download/">Tải Dayo <span aria-hidden="true">↓</span></a>
            <a className="button button-white button-big" href={site.zaloUrl}>Nhắn Zalo</a>
          </div>
        </div>
      </section>
    </main>
  );
}
