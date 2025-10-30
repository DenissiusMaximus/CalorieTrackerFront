import {combineEpics, type Epic} from "redux-observable";
import {
    loginEpic,
    refreshTokenEpic,
    registerEpic,
    checkLoginExistsEpic,
    logoutEpic,
} from "./auth";
import type {RootAction} from "../redux/root";
import type {RootState} from "../redux/store";
import {createFoodEpic} from "./food.ts";

const rootEpic: Epic<RootAction, RootAction, RootState> = combineEpics(
    loginEpic,
    refreshTokenEpic,
    registerEpic,
    checkLoginExistsEpic,
    logoutEpic,
    createFoodEpic
);

export default rootEpic;
