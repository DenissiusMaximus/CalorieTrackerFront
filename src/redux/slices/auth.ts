import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  type User,
  type AuthResponse,
  type LoginInput,
  type RegisterInput,
  type UserInfoGraphQLResponse,
  type AddCalorieLimitGraphQLResponse,
  type GetCalorieLimitByDateGraphQLResponse,
  type StatusState,
  ActionStatus,
} from "../../utils/types";
import type { RootState } from "../store";

interface AuthState extends StatusState {
  user: User | null;
  accessToken: string | null;
  error: string | null;
  loginExists: boolean;
  initialized: boolean;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  error: null,
  loginExists: false,
  initialized: false,
  fetchStatus: ActionStatus.Idle,
  mutateStatus: ActionStatus.Idle,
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
      state.user = action.payload.user;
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
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.error = null;
      state.initialized = true;
    },
    registerRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
      state.initialized = true;
    },
    checkLoginExists(state, _action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    checkLoginExistsFulfilled(state, action: PayloadAction<boolean>) {
      state.fetchStatus = ActionStatus.Success;
      state.error = null;
      state.loginExists = action.payload;
    },
    checkLoginExistsRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
      state.loginExists = false;
    },
    logout(state) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    logoutFulfilled(state) {
      state.user = null;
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
    getUser(state) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    getUserFulfilled(state, action: PayloadAction<UserInfoGraphQLResponse>) {
      state.fetchStatus = ActionStatus.Success;
      state.user = {
        ...action.payload.user.getUserInfo.user,
        dailyCalorie: action.payload.user.getUserInfo.lastCalorieLimit,
      };
      state.error = null;
    },
    getUserRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    addCalorie(state, _action: PayloadAction<number>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    addCalorieFulfilled(
      state,
      action: PayloadAction<AddCalorieLimitGraphQLResponse>
    ) {
      state.mutateStatus = ActionStatus.Success;
      if (state.user !== null) {
        state.user.dailyCalorie = action.payload.calorieLimit.add;
      }
      state.error = null;
    },
    addCalorieRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    getCalorieLimit(state, _action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    getCalorieLimitFulfilled(
      state,
      action: PayloadAction<GetCalorieLimitByDateGraphQLResponse>
    ) {
      state.fetchStatus = ActionStatus.Success;
      if (state.user !== null) {
        state.user.dailyCalorie = action.payload.calorieLimit.getByDate;
      }
      state.error = null;
    },
    getCalorieLimitRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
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
  checkLoginExists,
  checkLoginExistsFulfilled,
  checkLoginExistsRejected,
  logout,
  logoutFulfilled,
  logoutRejected,
  getUser,
  getUserFulfilled,
  getUserRejected,
  addCalorie,
  addCalorieFulfilled,
  addCalorieRejected,
  getCalorieLimit,
  getCalorieLimitRejected,
  getCalorieLimitFulfilled,
} = authSlice.actions;

export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) =>
  Boolean(state.auth.accessToken);
export const selectAuthMutateStatus = (state: RootState) =>
  state.auth.mutateStatus;
export const selectAuthFetchStatus = (state: RootState) =>
  state.auth.fetchStatus;
export const selectAuthInitialized = (state: RootState) =>
  state.auth.initialized;
export const selectLoginExists = (state: RootState) => state.auth.loginExists;
export const selectCurrentCalorieLimit = (state: RootState) =>
  state.auth.user?.dailyCalorie;

export type AuthAction = ReturnType<
  (typeof authSlice.actions)[keyof typeof authSlice.actions]
>;

export default authSlice.reducer;
