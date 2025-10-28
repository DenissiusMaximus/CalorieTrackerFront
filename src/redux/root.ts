import { combineReducers } from "redux";
import modalReducer from "./slices/modal.ts";
import authReducer, { type AuthAction } from "./slices/auth.ts";

export default combineReducers({
  modal: modalReducer,
  auth: authReducer,
});

export type RootAction = AuthAction;
