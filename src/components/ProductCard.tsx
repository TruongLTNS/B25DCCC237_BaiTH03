import { Link } from "react-router-dom";
import { useAppDispatch } from "../app/hooks";
import { addToCart } from "../features/cart/cartSlice";
import type { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image">
        <img src={product.image} alt={product.title} />
      </Link>
      <div className="product-info">
        <p className="category">{product.category}</p>
        <Link to={`/products/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <strong className="price">{product.price.toLocaleString("vi-VN")} $</strong>
        <button className="primary-button full" onClick={() => dispatch(addToCart(product))}>
          Thêm vào giỏ
        </button>
      </div>
    </article>
  );
}