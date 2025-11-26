import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {
    User,
    AuthResponse,
    LoginInput,
    RegisterInput,
    UserInfoGraphQLResponse, AddCalorieLimitGraphQLResponse, GetCalorieLimitByDateGraphQLResponse,
} from "../../utils/types";
import type {RootState} from "../store";

interface AuthState {
    user: User | null;
    accessToken: string | null;
    loading: boolean;
    error: string | null;
    loginExists: boolean;
}

const initialState: AuthState = {
    user: null,
    accessToken: null,
    loading: false,
    error: null,
    loginExists: false,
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
            state.user = action.payload.user;
            state.accessToken = action.payload.accessToken;
            state.loading = false;
            state.error = null;
        },
        loginRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        refreshToken(state) {
            if (!state.accessToken) {
                state.loading = true;
            }
            state.error = null;
        },
        refreshTokenFulfilled(state, action: PayloadAction<string>) {
            state.accessToken = action.payload;
            state.loading = false;
            state.error = null;
        },
        refreshTokenRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        register(state, _action: PayloadAction<RegisterInput>) {
            state.loading = true;
            state.error = null;
        },
        registerFulfilled(state, action: PayloadAction<AuthResponse>) {
            state.user = action.payload.user;
            state.accessToken = action.payload.accessToken;
            state.loading = false;
            state.error = null;
        },
        registerRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        checkLoginExists(state, _action: PayloadAction<string>) {
            state.error = null;
        },
        checkLoginExistsFulfilled(state, action: PayloadAction<boolean>) {
            state.loading = false;
            state.error = null;
            state.loginExists = action.payload;
        },
        checkLoginExistsRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
            state.loginExists = false;
        },
        logout(state) {
            state.loading = false;
            state.error = null;
        },
        logoutFulfilled(state) {
            state.user = null;
            state.accessToken = null;
            state.loading = false;
            state.error = null;
        },
        logoutRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        getUser(state) {
            state.loading = false;
            state.error = null;
        },
        getUserFulfilled(state, action: PayloadAction<UserInfoGraphQLResponse>) {
            state.user = {
                ...action.payload.user.getUserInfo.user,
                dailyCalorie: action.payload.user.getUserInfo.lastCalorieLimit,
            };

            state.loading = false;
            state.error = null;
        },
        getUserRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
            state.loginExists = false;
        },
        addCalorie(state, _action: PayloadAction<number>) {
            state.loading = false;
            state.error = null;
        },
        addCalorieFulfilled(state, action: PayloadAction<AddCalorieLimitGraphQLResponse>) {
            if (state.user !== null) {
                state.user.dailyCalorie = action.payload.calorieLimit.add;
            }

            state.loading = false;
            state.error = null;
        },
        addCalorieRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
            state.loginExists = false;
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        getCalorieLimit(state, _action: PayloadAction<string>) {
            state.loading = false;
            state.error = null;
        },
        getCalorieLimitFulfilled(state, action: PayloadAction<GetCalorieLimitByDateGraphQLResponse>) {
            if (state.user !== null) {
                state.user.dailyCalorie = action.payload.calorieLimit.getByDate;
            }

            state.loading = false;
            state.error = null;
        },
        getCalorieLimitRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
            state.loginExists = false;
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
    getCalorieLimitFulfilled
} = authSlice.actions;

export const selectUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) =>
    Boolean(state.auth.accessToken);
export const selectAuthLoading = (state: RootState) => state.auth.loading;
export const selectLoginExists = (state: RootState) => state.auth.loginExists;
export const selectCurrentCalorieLimit = (state: RootState) =>
    state.auth.user?.dailyCalorie;

export type AuthAction = ReturnType<
    (typeof authSlice.actions)[keyof typeof authSlice.actions]
>;

export default authSlice.reducer;
