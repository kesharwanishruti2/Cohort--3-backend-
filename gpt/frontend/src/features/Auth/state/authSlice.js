import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStarted(state) {
      state.status = "loading";
      state.error = null;
    },
    authSucceeded(state, action) {
      state.status = "succeeded";
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.error = null;
    },
    authFailed(state, action) {
      state.status = "failed";
      state.error = action.payload;
    },
    authCleared(state) {
      state.user = null;
      state.accessToken = null;
      state.status = "idle";
      state.error = null;
    },
  },
});

export const { authStarted, authSucceeded, authFailed, authCleared } = authSlice.actions;
export default authSlice.reducer;
