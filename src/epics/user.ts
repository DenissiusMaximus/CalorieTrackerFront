import {combineEpics, ofType} from "redux-observable";
import {switchMap, from, map, of, catchError, debounceTime} from "rxjs";
import type {AppEpic} from "../redux/store";
import {
    loginFulfilled,
    logoutFulfilled,
    refreshTokenFulfilled,
    registerFulfilled,
} from "../redux/slices/auth";
import {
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
    getCalorieLimitRejected, changeLogin, changeLoginFulfilled, changeLoginRejected, deleteUser, deleteUserFulfilled,
    deleteUserRejected,
} from "../redux/slices/user";
import UserRepository from "../repositories/user/UserRepository";
import {showNotification} from "../redux/slices/notifications";

export const setUserEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(loginFulfilled.type, registerFulfilled.type),
        map((action) => setUser(action.payload.user))
    );

export const resetUserEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(logoutFulfilled.type),
        map(() => resetUser())
    );

export const checkLoginExistsEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(checkLoginExists.type),
        debounceTime(500),
        switchMap((action) =>
            from(UserRepository.checkLoginExists(action.payload)).pipe(
                map((data) => checkLoginExistsFulfilled(data.user.loginExists)),
                catchError((err) => of(checkLoginExistsRejected(err.message)))
            )
        )
    );

export const getUserInfoEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(
            getUser.type,
            refreshTokenFulfilled.type,
            loginFulfilled.type,
            registerFulfilled.type
        ),
        switchMap(() =>
            from(UserRepository.getUserInfo()).pipe(
                map((data) => getUserFulfilled(data)),
                catchError((err) => of(getUserRejected(err.message)))
            )
        )
    );

export const addCalorieEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(addCalorie.type),
        switchMap((action) =>
            from(UserRepository.addCalories(action.payload)).pipe(
                map((data) => addCalorieFulfilled(data)),
                catchError((err) => of(addCalorieRejected(err.message)))
            )
        )
    );

export const getCalorieLimitEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(getCalorieLimit.type),
        switchMap((action) =>
            from(UserRepository.getCalorieLimitByDate(action.payload)).pipe(
                map((data) => getCalorieLimitFulfilled(data)),
                catchError((err) => of(getCalorieLimitRejected(err.message)))
            )
        )
    );

export const userNotificationEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(addCalorieFulfilled.type, addCalorieRejected.type, changeLoginFulfilled.type, changeLoginRejected.type,
            deleteUserFulfilled.type, deleteUserRejected.type),
        map((action) => {
            switch (action.type) {
                case addCalorieFulfilled.type:
                    return showNotification({
                        type: "success",
                        message: "Daily calorie intake updated successfully",
                    });
                case addCalorieRejected.type:
                    return showNotification({
                        type: "error",
                        message: "Failed to update daily calorie intake, try again later",
                    });
                case changeLoginFulfilled.type:
                    if (action.payload.user.changeLogin != null) {
                        return showNotification({
                            type: "success",
                            message: `Login '${action.payload.user.changeLogin.login}' was updated successfully`,
                        });
                    }
                    return showNotification({
                        type: "error",
                        message: `Failed to update login`,
                    });
                case changeLoginRejected.type:
                    return showNotification({
                        type: "error",
                        message: `Failed to update login`,
                    });
                case deleteUserFulfilled.type:
                    return showNotification({
                        type: "success",
                        message: `Account was deleted successfully`,
                    });
                case deleteUserRejected.type:
                    return showNotification({
                        type: "error",
                        message: `Failed to delete account`,
                    });

            }
        })
    );

export const changeLoginEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(changeLogin.type),
        switchMap((action) =>
            from(UserRepository.changeLogin(action.payload)).pipe(
                map((data) => changeLoginFulfilled(data)),
                catchError((err) => of(changeLoginRejected(err.message)))
            )
        )
    );

export const deleteUserEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(deleteUser.type),
        switchMap(() =>
            from(UserRepository.deleteUser()).pipe(
                map((data) => deleteUserFulfilled(data)),
                catchError((err) => of(deleteUserRejected(err.message)))
            )
        )
    );


export default combineEpics(
    setUserEpic,
    resetUserEpic,
    checkLoginExistsEpic,
    getUserInfoEpic,
    addCalorieEpic,
    getCalorieLimitEpic,
    userNotificationEpic,
    changeLoginEpic,
    deleteUserEpic
);
