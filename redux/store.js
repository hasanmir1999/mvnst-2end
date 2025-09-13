import { configureStore } from "@reduxjs/toolkit";
import profileSliceReducer from "@/redux/slices/profileSlice";
import usersSliceReducer from '@/redux/slices/usersSlice'
import moviesSliceReducer from '@/redux/slices/moviesSlice'
import wishListSliceReducer from '@/redux/slices/wishListSlice'
import moviesWTSliceReducer from '@/redux/slices/moviesWTSlice'
export const store = configureStore({
  reducer: {
    profile: profileSliceReducer,
    users: usersSliceReducer,
    movies: moviesSliceReducer,
    moviesWT: moviesWTSliceReducer,
    wishList: wishListSliceReducer
  },
});
