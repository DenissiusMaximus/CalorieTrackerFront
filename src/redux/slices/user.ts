import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {
    ActionStatus,
    type AddCalorieLimitGraphQLResponse, type ChangeLoginGraphQLResponse,
    type GetCalorieLimitByDateGraphQLResponse,
    type StatusState,
    type User,
    type UserInfoGraphQLResponse,
} from "../../utils/types";
import type {RootState} from "../store";

interface UserState extends StatusState {
    user: User | null;
    loginExists: boolean;
}

const initialState: UserState = {
    user: null,
    loginExists: false,
    fetchStatus: ActionStatus.Idle,
    mutateStatus: ActionStatus.Idle,
    error: null,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<User>) {
            state.user = action.payload;
        },
        resetUser(state) {
            state.user = null;
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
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
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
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
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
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
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        changeLogin(state, _action: PayloadAction<string>) {
            state.mutateStatus = ActionStatus.Loading;
            state.error = null;
        },
        changeLoginFulfilled(
            state,
            action: PayloadAction<ChangeLoginGraphQLResponse>
        ) {
            if (state.user !== null && action.payload.user.changeLogin != null) {
                state.user.login = action.payload.user.changeLogin.login;
                state.mutateStatus = ActionStatus.Success;
            }
            state.error = null;
        },
        changeLoginRejected(state, action: PayloadAction<string>) {
            state.mutateStatus = ActionStatus.Error;
            state.error = action.payload;
        },

        deleteUser(state) {
            //state.mutateStatus = ActionStatus.Loading;
            state.error = null;
        },
        deleteUserFulfilled(state, action: PayloadAction<boolean>) {
            if (state.user !== null && action) {
                state.user = null;
                //state.mutateStatus = ActionStatus.Success;
            }
            state.error = null;
        },
        deleteUserRejected(state, action: PayloadAction<string>) {
           //state.mutateStatus = ActionStatus.Error;
            state.error = action.payload;
        },
    },
});

export const {
    setUser,
    resetUser,
    checkLoginExists,
    checkLoginExistsFulfilled,
    checkLoginExistsRejected,
    getUser,
    getUserFulfilled,
    getUserRejected,
    addCalorie,
    addCalorieFulfilled,
    addCalorieRejected,
    getCalorieLimit,
    getCalorieLimitFulfilled,
    getCalorieLimitRejected,
    resetFetchStatus,
    resetMutateStatus,
    changeLogin,
    changeLoginFulfilled,
    changeLoginRejected,
    deleteUserRejected,
    deleteUserFulfilled,
    deleteUser
} = userSlice.actions;

export const selectUser = (state: RootState) => state.user.user;
export const selectUserFetchStatus = (state: RootState) =>
    state.user.fetchStatus;
export const selectUserMutateStatus = (state: RootState) =>
    state.user.mutateStatus;
export const selectUserError = (state: RootState) => state.user.error;
export const selectLoginExists = (state: RootState) => state.user.loginExists;
export const selectCurrentCalorieLimit = (state: RootState) =>
    state.user.user?.dailyCalorie;

export type UserAction = ReturnType<
    (typeof userSlice.actions)[keyof typeof userSlice.actions]
>;

export default userSlice.reducer;
