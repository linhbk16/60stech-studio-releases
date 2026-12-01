import { Brand } from "./logo";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="site-nav" aria-label="Điều hướng chính">
          <a className="nav-link" href="/#tinh-nang">Tính năng</a>
          <a className="nav-link" href="/#bang-gia">Bảng giá</a>
          <a className="nav-link" href="/#hoi-dap">Hỏi đáp</a>
          <a className="button button-orange button-small" href="/download/">Tải Dayo</a>
        </nav>
      </div>
    </header>
  );
}
