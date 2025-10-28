import { type Epic, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError, debounceTime } from "rxjs";
import type { RootState } from "../redux/store";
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
  type AuthAction,
} from "../redux/slices/auth";
import AuthRepository from "../repositories/auth/AuthRepository";
import secureLocalStorage from "react-secure-storage";

export const loginEpic: Epic<AuthAction, AuthAction, RootState> = (action$) =>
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

export const refreshTokenEpic: Epic<AuthAction, AuthAction, RootState> = (
  action$
) =>
  action$.pipe(
    ofType(refreshToken.type),
    switchMap(() => {
      const refreshToken = secureLocalStorage.getItem("_rt") as string;

      if (!refreshToken) {
        return of(refreshTokenRejected(""));
      }

      return from(AuthRepository.refreshToken(refreshToken)).pipe(
        map((data) => {
          return refreshTokenFulfilled(data.user.refreshToken);
        }),
        catchError((err) => {
          secureLocalStorage.removeItem("_rt");
          return of(refreshTokenRejected(err.message));
        })
      );
    })
  );

export const registerEpic: Epic<AuthAction, AuthAction, RootState> = (
  action$
) =>
  action$.pipe(
    ofType(register.type),
    switchMap((action) =>
      from(AuthRepository.register(action.payload)).pipe(
        map((data) => {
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

export const logoutEpic: Epic<AuthAction, AuthAction, RootState> = (action$) =>
  action$.pipe(
    ofType(logout.type),
    switchMap(() => {
      secureLocalStorage.removeItem("_rt");
      return of(logoutFulfilled());
    })
  );

export const checkLoginExistsEpic: Epic<AuthAction, AuthAction, RootState> = (
  action$
) =>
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
