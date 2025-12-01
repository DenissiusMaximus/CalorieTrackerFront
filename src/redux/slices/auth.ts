import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  type AuthResponse,
  type LoginInput,
  type RegisterInput,
  type StatusState,
  ActionStatus,
} from "../../utils/types";
import type { RootState } from "../store";

interface AuthState extends StatusState {
  accessToken: string | null;
  initialized: boolean;
}

const initialState: AuthState = {
  accessToken: null,
  initialized: false,
  fetchStatus: ActionStatus.Idle,
  mutateStatus: ActionStatus.Idle,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, _action: PayloadAction<LoginInput>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    loginFulfilled(state, action: PayloadAction<AuthResponse>) {
      state.mutateStatus = ActionStatus.Success;
      state.accessToken = action.payload.accessToken;
      state.error = null;
      state.initialized = true;
    },
    loginRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
      state.initialized = true;
    },
    refreshToken(state) {
      if (!state.accessToken) {
        state.mutateStatus = ActionStatus.Loading;
      }

      state.error = null;
    },
    refreshTokenFulfilled(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Success;
      state.accessToken = action.payload;
      state.error = null;
      state.initialized = true;
    },
    refreshTokenRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
      state.initialized = true;
    },
    register(state, _action: PayloadAction<RegisterInput>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    registerFulfilled(state, action: PayloadAction<AuthResponse>) {
      state.mutateStatus = ActionStatus.Success;
      state.accessToken = action.payload.accessToken;
      state.error = null;
      state.initialized = true;
    },
    registerRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
      state.initialized = true;
    },
    logout(state) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    logoutFulfilled(state) {
      state.accessToken = null;
      state.mutateStatus = ActionStatus.Success;
      state.error = null;
      state.initialized = true;
    },
    logoutRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
      state.initialized = true;
    },
    resetFetchStatus(state) {
      state.fetchStatus = ActionStatus.Idle;
    },
    resetMutateStatus(state) {
      state.mutateStatus = ActionStatus.Idle;
    },
  },
});

export const {
  login,
  loginFulfilled,
  loginRejected,
  refreshToken,
  refreshTokenFulfilled,
  refreshTokenRejected,
  register,
  registerFulfilled,
  registerRejected,
  logout,
  logoutFulfilled,
  logoutRejected,
  resetFetchStatus,
  resetMutateStatus,
} = authSlice.actions;

export const selectIsAuthenticated = (state: RootState) =>
  Boolean(state.auth.accessToken);
export const selectAuthMutateStatus = (state: RootState) =>
  state.auth.mutateStatus;
export const selectAuthFetchStatus = (state: RootState) =>
  state.auth.fetchStatus;
export const selectAuthInitialized = (state: RootState) =>
  state.auth.initialized;
export const selectAuthError = (state: RootState) => state.auth.error;

export type AuthAction = ReturnType<
  (typeof authSlice.actions)[keyof typeof authSlice.actions]
>;

export default authSlice.reducer;
