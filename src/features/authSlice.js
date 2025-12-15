import { createSlice } from "@reduxjs/toolkit";
import { usersApi } from "../services/users";

const initialState = {
  user: null,
  role: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.role = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      usersApi.endpoints.me.matchFulfilled,
      (state, { payload }) => {
        state.user = payload.data;
        state.role = payload.data.role;
        state.isAuthenticated = true;
      }
    );
    builder.addMatcher(usersApi.endpoints.me.matchRejected, (state) => {
      state.user = null;
      state.role = null;
      state.isAuthenticated = false;
    });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
