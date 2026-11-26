import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector((state) => state.products);
  const product = items.find((item) => item.id === Number(id));

  useEffect(() => {
    if (items.length === 0) dispatch(fetchProducts());
  }, [dispatch, items.length]);

  if (loading && !product) return <p className="message">Đang tải sản phẩm...</p>;
  if (!product) return <div className="message">Không tìm thấy sản phẩm. <Link to="/">Quay lại</Link></div>;

  return (
    <section className="detail-layout">
      <div className="detail-image"><img src={product.image} alt={product.title} /></div>
      <div className="detail-info">
        <p className="category">{product.category}</p>
        <h1>{product.title}</h1>
        <h2 className="price">{product.price.toLocaleString("vi-VN")} $</h2>
        <p>{product.description}</p>
        <button className="primary-button" onClick={() => dispatch(addToCart(product))}>
          Thêm vào giỏ hàng
        </button>
        <p><Link to="/">← Quay lại danh sách sản phẩm</Link></p>
      </div>
    </section>
  );
}