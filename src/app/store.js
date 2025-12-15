import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../services/auth";
import { usersApi } from "../services/users";
import authReducer from "../features/authSlice";
import { setupListeners } from "@reduxjs/toolkit/query";

const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(usersApi.middleware),
});

setupListeners(store.dispatch);

export default store;
