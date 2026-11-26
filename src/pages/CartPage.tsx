import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { changeQuantity, clearCart, removeFromCart } from "../features/cart/cartSlice";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <section className="empty-cart">
        <h1>Giỏ hàng</h1>
        <p>Giỏ hàng trống.</p>
        <Link className="primary-button" to="/">Tiếp tục mua sắm</Link>
      </section>
    );
  }

  return (
    <section>
      <div className="section-heading">
        <div><h1>Giỏ hàng</h1><p>Bạn đang có {items.length} loại sản phẩm</p></div>
        <button className="danger-button" onClick={() => dispatch(clearCart())}>Xóa toàn bộ</button>
      </div>
      <div className="cart-list">
        {items.map((item) => (
          <div className="cart-item" key={item.product.id}>
            <img src={item.product.image} alt={item.product.title} />
            <div className="cart-name">
              <strong>{item.product.title}</strong>
              <span>{item.product.price.toFixed(2)} $</span>
            </div>
            <div className="quantity">
              <button onClick={() => dispatch(changeQuantity({ id: item.product.id, quantity: item.quantity - 1 }))}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(changeQuantity({ id: item.product.id, quantity: item.quantity + 1 }))}>+</button>
            </div>
            <button className="remove-button" onClick={() => dispatch(removeFromCart(item.product.id))}>Xóa</button>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h2>Tổng tiền: {total.toFixed(2)} $</h2>
        <Link className="primary-button" to="/checkout">Tiến hành thanh toán</Link>
      </div>
    </section>
  );
}