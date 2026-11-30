import Image from "next/image";
import { site } from "../lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="/" aria-label="DayO, trang chủ">
          <Image className="brand-mark" src="/dayo-brand.png" width={40} height={40} alt="" />
          <span>{site.name}</span>
        </a>
        <nav className="site-nav" aria-label="Điều hướng chính">
          <a className="nav-home" href="/">Trang chủ</a>
          <a href="/about/">Giới thiệu</a>
          <a className="button button-small" href="/download/" aria-label="Ứng dụng DayO cho Windows">
            <span className="nav-download-full">Tải DayO</span>
            <span className="nav-download-compact">Ứng dụng</span>
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
