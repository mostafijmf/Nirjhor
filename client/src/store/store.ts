import { configureStore } from "@reduxjs/toolkit";
import mobileMenuSlice from "./slices/categorySlice";
import { authUserApi } from "./api/auth";

const store = configureStore({
  reducer: {
    mobile_menu: mobileMenuSlice,
    [authUserApi.reducerPath]: authUserApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      authUserApi.middleware
      // productsApi.middleware,
    ]),
});

export type RootState = ReturnType<typeof store.getState>

export default store;
