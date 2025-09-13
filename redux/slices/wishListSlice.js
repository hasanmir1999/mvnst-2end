import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWithToken } from "@/utils/fetchWithToken";
import { delWithToken } from "@/utils/delWithToken";

export const fetchWishList = createAsyncThunk(
  "wishList/fetchWishListStatus",
  async () => {
    const wishList = await fetchWithToken(
      `https://movienest.liara.run/api/user/wishlist`
    );
    return wishList;
  }
);

export const deleteWishList = createAsyncThunk(
  "wishList/deleteWishListStatus",
  async ({id}) => {
    const res = await delWithToken(
      `https://movienest.liara.run/api/user/wishlist/${id}`
    );
    return id;
  }
);

const wishListSlice = createSlice({
  name: "wishList",
  initialState: {
    list: [],
    total: 0,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishList.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWishList.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.results;
      })
      .addCase(fetchWishList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteWishList.fulfilled, (state, action) => {
        state.list = state.list.filter((movie) => movie.id !== action.payload);
      })
  },
});

export default wishListSlice.reducer;
