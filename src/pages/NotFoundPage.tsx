import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="empty-cart">
      <h1>404 - Không tìm thấy trang</h1>
      <p>Địa chỉ bạn truy cập không tồn tại.</p>
      <Link className="primary-button" to="/">Về trang chủ</Link>
    </section>
  );
}