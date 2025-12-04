import { combineEpics, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError, timer } from "rxjs";
import type { AppEpic } from "../redux/store";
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
  logout,
  logoutFulfilled,
  logoutRejected,
} from "../redux/slices/auth";
import AuthRepository from "../repositories/auth/AuthRepository";
import { NetworkError } from "../utils/errors";
import { showNotification } from "../redux/slices/notifications";

export const loginEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(login.type),
    switchMap((action) =>
      from(AuthRepository.login(action.payload)).pipe(
        map((data) => {
          if (!data.user.login) {
            return loginRejected("");
          }

          localStorage.setItem("_at", data.user.login.accessToken);
          localStorage.setItem("_rt", data.user.login.refreshToken);
          return loginFulfilled(data.user.login);
        }),
        catchError((err) => of(loginRejected(err.message)))
      )
    )
  );

export const registerEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(register.type),
    switchMap((action) =>
      from(AuthRepository.register(action.payload)).pipe(
        map((data) => {
          localStorage.setItem("_at", data.user.registration.accessToken);
          localStorage.setItem("_rt", data.user.registration.refreshToken);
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
      const refreshToken = localStorage.getItem("_rt") as string;

      return from(AuthRepository.logout({ accessToken, refreshToken })).pipe(
        map(() => {
          localStorage.removeItem("_at");
          localStorage.removeItem("_rt");
          return logoutFulfilled();
        }),
        catchError((err) => of(logoutRejected(err.message)))
      );
    })
  );

export const refreshTokenEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(refreshToken.type),
    switchMap(() => {
      const refreshToken = localStorage.getItem("_rt") as string;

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
          localStorage.removeItem("_rt");
          return of(refreshTokenRejected(err.message));
        })
      );
    })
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

export const authNotificationEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(loginRejected.type, registerRejected.type),
    map((action) => {
      switch (action.type) {
        case loginRejected.type:
          return showNotification({
            type: "error",
            message: `Incorrect login or password`,
          });
        case registerRejected.type:
          return showNotification({
            type: "error",
            message: `Registration failed, try again later`,
          });
      }
    })
  );

export default combineEpics(
  loginEpic,
  registerEpic,
  logoutEpic,
  refreshTokenEpic,
  refreshTokenSchedulerEpic,
  authNotificationEpic
);
