import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!username.trim()) {
      setError("Vui lòng nhập tên đăng nhập.");
      return;
    }
    const success = login(username, password);
    if (success) {
      setError("");
      navigate("/checkout");
    } else {
      setError("Mật khẩu không đúng. Mật khẩu mẫu là 123456.");
    }
  }

  return (
    <section className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>Đăng nhập</h1>
        <p>Đăng nhập để tiếp tục thanh toán.</p>
        <label>Tên đăng nhập</label>
        <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Nhập tên đăng nhập" />
        <label>Mật khẩu</label>
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Nhập mật khẩu" />
        {error && <p className="error">{error}</p>}
        <button className="primary-button full" type="submit">Đăng nhập</button>
        <p className="hint">Mật khẩu dùng để kiểm tra: <b>123456</b></p>
        <Link to="/">Quay lại trang chủ</Link>
      </form>
    </section>
  );
}