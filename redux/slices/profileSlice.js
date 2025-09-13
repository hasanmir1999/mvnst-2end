import { fetchWithToken } from "@/utils/fetchWithToken";
import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { getCookie } from "cookies-next";
import { jwtDecode } from "jwt-decode";

export const fetchProfile = createAsyncThunk(
  "profile/fetchProfileStatus",
  async (arg, thunkAPI) => {
    const token = getCookie("token"); 


    if (!token) {
      return thunkAPI.rejectWithValue("No token found");
    }

    try {
      const decode = jwtDecode(token);
      const data = await fetchWithToken(
        decode.role == 'admin' 
          ? 'https://movienest.liara.run/api/admin/get_me' 
          : "https://movienest.liara.run/api/user/me"
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);


const profileSlice = createSlice({
  name: "profile",
  initialState:  {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(fetchProfile.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  }
});

export default profileSlice.reducer