import {combineEpics, ofType} from "redux-observable";
import {
    switchMap,
    from,
    map,
    of,
    catchError,
    debounceTime,
    timer,
} from "rxjs";
import type {AppEpic} from "../redux/store";
import {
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
    getUserRejected,
    getUser,
    getUserFulfilled,
    logoutRejected, addCalorie, addCalorieFulfilled, addCalorieRejected, getCalorieLimit, getCalorieLimitFulfilled,
    getCalorieLimitRejected,
} from "../redux/slices/auth";
import AuthRepository from "../repositories/auth/AuthRepository";
import secureLocalStorage from "react-secure-storage";
import {NetworkError} from "../utils/errors";

export const loginEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(login.type),
        switchMap((action) =>
            from(AuthRepository.login(action.payload)).pipe(
                map((data) => {
                    localStorage.setItem("_at", data.user.login.accessToken);
                    secureLocalStorage.setItem("_rt", data.user.login.refreshToken);
                    return loginFulfilled(data.user.login);
                }),
                catchError((err) => of(loginRejected(err.message)))
            )
        )
    );

export const refreshTokenEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(refreshToken.type),
        switchMap(() => {
            const refreshToken = secureLocalStorage.getItem("_rt") as string;

            if (!refreshToken) {
                return of(refreshTokenRejected(""));
            }

            return from(AuthRepository.refreshToken(refreshToken)).pipe(
                map((data) => {
                    localStorage.setItem("_at", data.user.refreshToken);
                    return refreshTokenFulfilled(data.user.refreshToken);
                }),
                catchError((err) => {
                    if (err instanceof NetworkError) {
                        return of(refreshTokenRejected(err.message));
                    }

                    localStorage.removeItem("_at");
                    secureLocalStorage.removeItem("_rt");
                    return of(refreshTokenRejected(err.message));
                })
            );
        })
    );

export const registerEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(register.type),
        switchMap((action) =>
            from(AuthRepository.register(action.payload)).pipe(
                map((data) => {
                    localStorage.setItem("_at", data.user.registration.accessToken);
                    secureLocalStorage.setItem(
                        "_rt",
                        data.user.registration.refreshToken
                    );
                    return registerFulfilled(data.user.registration);
                }),
                catchError((err) => of(registerRejected(err.message)))
            )
        )
    );

export const logoutEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(logout.type),
        switchMap(() => {
            const accessToken = localStorage.getItem("_at") as string;
            const refreshToken = secureLocalStorage.getItem("_rt") as string;

            return from(AuthRepository.logout({accessToken, refreshToken})).pipe(
                map(() => {
                    localStorage.removeItem("_at");
                    secureLocalStorage.removeItem("_rt");
                    return logoutFulfilled();
                }),
                catchError((err) => of(logoutRejected(err.message)))
            );
        })
    );

export const checkLoginExistsEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(checkLoginExists.type),
        debounceTime(500),
        switchMap((action) =>
            from(AuthRepository.checkLoginExists(action.payload)).pipe(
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
            from(AuthRepository.getUserInfo()).pipe(
                map((data) => getUserFulfilled(data)),
                catchError((err) => of(getUserRejected(err.message)))
            )
        )
    );

export const refreshTokenSchedulerEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(
            loginFulfilled.type,
            registerFulfilled.type,
            refreshTokenFulfilled.type
        ),
        switchMap(() =>
            timer(Number(import.meta.env.VITE_JWT_ACCESS_TOKEN_EXPIRE)).pipe(
                map(() => refreshToken())
            )
        )
    );

export const addCalorieEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(
            addCalorie.type
        ),
        switchMap((action) =>
            from(AuthRepository.addCalories(action.payload)).pipe(
                map((data) => addCalorieFulfilled(data)),
                catchError((err) => of(addCalorieRejected(err.message)))
            )
        )
    );

export const getCalorieLimitEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(
            getCalorieLimit.type
        ),
        switchMap((action) =>
            from(AuthRepository.getCalorieLimitByDate(action.payload)).pipe(
                map((data) => getCalorieLimitFulfilled(data)),
                catchError((err) => of(getCalorieLimitRejected(err.message)))
            )
        )
    );

export default combineEpics(
    loginEpic,
    refreshTokenEpic,
    registerEpic,
    checkLoginExistsEpic,
    logoutEpic,
    getUserInfoEpic,
    refreshTokenSchedulerEpic,
    addCalorieEpic,
    getCalorieLimitEpic
);
