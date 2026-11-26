import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts } from "../features/products/productSlice";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.products);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  const filteredProducts = useMemo(() => {
    return items.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [items, search]);

  return (
    <section>
      <div className="hero">
        <div>
          <p className="eyebrow">CỬA HÀNG TRỰC TUYẾN</p>
          <h1>Mua sắm đơn giản cùng ShopMini</h1>
          <p>Khám phá các sản phẩm đang được yêu thích.</p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Sản phẩm</h2>
          <p>Danh sách sản phẩm từ FakeStore API</p>
        </div>
        <input
          className="search-input"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Tìm theo tên sản phẩm..."
        />
      </div>

      {loading && <p className="message">Đang tải sản phẩm...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && filteredProducts.length === 0 && (
        <p className="message">Không tìm thấy sản phẩm phù hợp.</p>
      )}
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}