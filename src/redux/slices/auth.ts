import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthResponse, LoginInput } from "../../utils/types";

interface AuthState {
  auth: AuthResponse | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  auth: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, _action: PayloadAction<LoginInput>) {
      state.loading = true;
      state.error = null;
    },
    loginFulfilled(state, action: PayloadAction<AuthResponse>) {
      state.auth = action.payload;
      state.loading = false;
      state.error = null;
    },
    loginRejected(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { login, loginFulfilled, loginRejected } = authSlice.actions;
export type AuthAction = ReturnType<
  (typeof authSlice.actions)[keyof typeof authSlice.actions]
>;
export default authSlice.reducer;
