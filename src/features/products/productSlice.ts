import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Product } from "../../types";

interface ProductState {
  items: Product[];
  loading: boolean;
  error: string;
}

const initialState: ProductState = {
  items: [],
  loading: false,
  error: "",
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Không thể tải danh sách sản phẩm");
    }
    const data: Product[] = await response.json();
    return data;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Tải sản phẩm thất bại. Vui lòng thử lại.";
      });
  },
});

export default productSlice.reducer;