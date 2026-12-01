"use client";

import Image from "next/image";
import { type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from "react";
import lessonPlan from "../public/teacher-preparing.jpg";
import lessonSlides from "../public/dayo-powerpoint.jpg";
import lessonVoice from "../public/dayo-video-long-tieng.jpg";

const slides = [
  {
    image: lessonPlan,
    alt: "Giáo viên xem lại giáo án bên cạnh máy tính",
    title: "Nạp giáo án và nhập yêu cầu",
    summary: "Nạp giáo án Word, PDF hoặc ảnh chụp. Mô tả lớp học, mục tiêu bài dạy và phần cần minh họa.",
  },
  {
    image: lessonSlides,
    alt: "Giáo viên dùng hình tròn và thanh màu để minh họa phân số trên lớp",
    title: "Dựng slide theo giáo án",
    summary: "Tạo slide có tranh, sơ đồ và câu hỏi ôn tập. Thầy cô có thể xem lại trước khi xuất PowerPoint.",
  },
  {
    image: lessonVoice,
    alt: "Giáo viên đeo tai nghe trước micro, cạnh màn hình minh họa bài học về cây",
    title: "Thêm lời dẫn hoặc linh vật nói",
    summary: "Thêm lời dẫn hoặc một nhân vật để giới thiệu bài, rồi xuất video cho học sinh xem lại.",
  },
];

const swipeThreshold = 44;

export function LessonCarousel({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null);

  function move(direction: number) {
    setActive((current) => (current + direction + slides.length) % slides.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }

  function startSwipe(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse" || !event.isPrimary || (event.target as Element).closest("a, button")) return;
    swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function endSwipe(event: PointerEvent<HTMLElement>) {
    const start = swipe.current;
    if (!start || event.pointerId !== start.id) return;
    swipe.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= swipeThreshold && Math.abs(dx) > Math.abs(dy)) {
      move(dx < 0 ? 1 : -1);
    }
  }

  return (
    <section
      className="lesson-carousel"
      aria-labelledby="home-title"
      aria-roledescription="bộ trình chiếu"
      onKeyDown={handleKeys}
      onPointerDown={startSwipe}
      onPointerUp={endSwipe}
      onPointerCancel={() => { swipe.current = null; }}
    >
      <div className="lesson-viewport">
        <div className="lesson-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {slides.map((slide, index) => (
            <div className="lesson-slide" key={slide.title} aria-hidden={index !== active}>
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="100vw"
                preload={index === 0}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="hero-banner-inner shell">
        {children}
        <div className="lesson-caption" aria-live="polite" aria-atomic="true">
          <h2>{slides[active].title}</h2>
          <p>{slides[active].summary}</p>
        </div>
      </div>

      <button type="button" className="lesson-arrow lesson-prev" aria-label="Ảnh trước" onClick={() => move(-1)}>
        <span aria-hidden="true">←</span>
      </button>
      <div className="lesson-select" role="group" aria-label="Chọn ảnh minh họa">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            className="lesson-dot"
            aria-label={`Xem bước ${index + 1}: ${slide.title}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
      <button type="button" className="lesson-arrow lesson-next" aria-label="Ảnh tiếp theo" onClick={() => move(1)}>
        <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}
