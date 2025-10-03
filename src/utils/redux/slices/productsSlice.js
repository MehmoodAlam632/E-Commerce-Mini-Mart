// src/slices/productsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../../network/apiClient';

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const res = await apiClient.get('/products');
  return res.data;
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
  const res = await apiClient.get('/products/categories');
  return res.data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    categories: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchProducts.fulfilled, (s, action) => { s.loading = false; s.items = action.payload; })
      .addCase(fetchProducts.rejected, (s, action) => { s.loading = false; s.error = action.error.message; })

      .addCase(fetchCategories.pending, (s) => { /* optional */ })
      .addCase(fetchCategories.fulfilled, (s, action) => { s.categories = action.payload; })
      .addCase(fetchCategories.rejected, (s, action) => { s.error = action.error.message; });
  },
});

export default productsSlice.reducer;
