import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { clearCart } from "../features/cart/cartSlice";

export default function CheckoutPage() {
  const items = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  function placeOrder() {
    dispatch(clearCart());
    setSuccess(true);
  }

  if (success) {
    return (
      <section className="empty-cart">
        <h1>Đặt hàng thành công!</h1>
        <p>Cảm ơn bạn đã mua sắm tại ShopMini.</p>
        <Link className="primary-button" to="/">Về trang chủ</Link>
      </section>
    );
  }

  if (items.length === 0) {
    return <section className="empty-cart"><h1>Không có sản phẩm để thanh toán</h1><Link to="/">Quay lại mua hàng</Link></section>;
  }

  return (
    <section className="checkout-card">
      <h1>Thanh toán</h1>
      <p>Kiểm tra đơn hàng trước khi đặt.</p>
      {items.map((item) => (
        <div className="checkout-row" key={item.product.id}>
          <span>{item.product.title} × {item.quantity}</span>
          <b>{(item.product.price * item.quantity).toFixed(2)} $</b>
        </div>
      ))}
      <div className="checkout-total"><strong>Tổng thanh toán</strong><strong>{total.toFixed(2)} $</strong></div>
      <button className="primary-button full" onClick={placeOrder}>Đặt hàng</button>
      <button className="text-button" onClick={() => navigate("/cart")}>Quay lại giỏ hàng</button>
    </section>
  );
}