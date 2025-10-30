import {combineReducers} from "redux";
import modalReducer, {type ModalAction} from "./slices/modal.ts";
import authReducer, {type AuthAction} from "./slices/auth.ts";
import mealTypeReducer, {type MealTypeAction} from "./slices/meal-type.ts";
import foodReducer, {type FoodAction} from "./slices/food";

export default combineReducers({
    modal: modalReducer,
    auth: authReducer,
    mealType: mealTypeReducer,
    food: foodReducer,
});

export type RootAction = AuthAction | MealTypeAction | ModalAction | FoodAction;
