
export default function NotFound() {
  return (
    <main id="main-content" className="shell missing-page">
      <h1>Không tìm thấy trang</h1>
      <p>Bạn có thể quay về trang chủ hoặc mở thẳng trang tải ứng dụng.</p>
      <div className="actions">
        <a className="button" href="/">Về trang chủ</a>
        <a className="button button-outline" href="/download/">Tải ứng dụng</a>
      </div>
    </main>
  );
}
