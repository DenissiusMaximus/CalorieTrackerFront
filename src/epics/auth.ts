import { type Epic, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import type { RootState } from "../redux/store";
import { login, loginFulfilled, type AuthAction } from "../redux/slices/auth";
import AuthRepository from "../repositories/auth/AuthRepository";

export const loginEpic: Epic<AuthAction, AuthAction, RootState> = (action$) =>
  action$.pipe(
    ofType(login.type),
    switchMap((action) =>
      from(AuthRepository.login(action.payload)).pipe(
        map((data) => loginFulfilled(data)),
        catchError((err) => of(loginFulfilled(err.message)))
      )
    )
  );
