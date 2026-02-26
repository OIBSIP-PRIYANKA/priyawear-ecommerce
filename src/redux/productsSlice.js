import { createSlice } from "@reduxjs/toolkit";
import productsData from "../data/products.json";

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: productsData,
    loading: false,
    error: null,
  },
  reducers: {},
});

export default productsSlice.reducer;