import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Sun, Moon, LogIn, LogOut } from "lucide-react";
import { useAppSelector } from "../app/hooks";
import { useTheme } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthContext";

export default function Header() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const { dark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="logo">ShopMini</Link>
        <nav>
          <NavLink to="/">Trang chủ</NavLink>
          <NavLink to="/cart">Giỏ hàng</NavLink>
        </nav>
        <div className="nav-actions">
          <Link className="cart-link" to="/cart">
            <ShoppingCart size={19} /> <span>{count}</span>
          </Link>
          <button className="icon-button" onClick={toggleTheme} title="Đổi giao diện">
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          {user ? (
            <>
              <span className="welcome">Xin chào, {user.username}</span>
              <button className="small-button" onClick={logout}><LogOut size={16} /> Thoát</button>
            </>
          ) : (
            <Link className="small-button" to="/login"><LogIn size={16} /> Đăng nhập</Link>
          )}
        </div>
      </div>
    </header>
  );
}