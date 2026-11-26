# ShopMini - Bài thực hành 03

Ứng dụng cửa hàng mini xây dựng bằng React, TypeScript, Vite, React Router, Redux Toolkit và Context API.

## Cài đặt

```bash
npm install
npm run dev
```

Mở địa chỉ Vite hiển thị trong Terminal (thường là http://localhost:5173).

## Kiểm tra build

```bash
npm run build
```

## Chức năng

- Trang chủ: lấy sản phẩm từ FakeStore API, tìm kiếm theo tên.
- Chi tiết sản phẩm: `/products/:id`.
- Giỏ hàng: thêm sản phẩm, tăng/giảm số lượng, xóa từng sản phẩm, xóa toàn bộ.
- Đăng nhập: mật khẩu mẫu `123456`, tên đăng nhập tự chọn.
- Thanh toán: yêu cầu đăng nhập, đặt hàng xong thì xóa giỏ hàng.
- Chuyển giao diện sáng/tối.
- Trang 404 cho đường dẫn không tồn tại.

## Cấu trúc

- `src/app`: Redux store và typed hooks.
- `src/features`: productsSlice và cartSlice.
- `src/contexts`: ThemeContext và AuthContext.
- `src/components`: Header, ProductCard, ProtectedRoute.
- `src/layouts`: MainLayout.
- `src/pages`: các trang của ứng dụng.
- `src/types`: các kiểu dữ liệu TypeScript.
