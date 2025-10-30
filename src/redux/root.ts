import { combineReducers } from "redux";
import modalReducer, { type ModalAction } from "./slices/modal.ts";
import authReducer, { type AuthAction } from "./slices/auth.ts";
import mealTypeReducer, { type MealTypeAction } from "./slices/meal-type.ts";

export default combineReducers({
  modal: modalReducer,
  auth: authReducer,
  mealType: mealTypeReducer,
});

export type RootAction = AuthAction | MealTypeAction | ModalAction;
