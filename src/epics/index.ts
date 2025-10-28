import { combineEpics, type Epic } from "redux-observable";
import { loginEpic } from "./auth";
import type { RootAction } from "../redux/root";
import type { RootState } from "../redux/store";

const rootEpic: Epic<RootAction, RootAction, RootState> =
  combineEpics(loginEpic);

export default rootEpic;
