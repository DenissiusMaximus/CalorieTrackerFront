import {combineReducers} from "redux";
import modalReducer from "./slices/modal.ts";
import authReducer, {type AuthAction} from "./slices/auth.ts";
import foodReducer, {type FoodAction} from "./slices/food";

export default combineReducers({
    modal: modalReducer,
    auth: authReducer,
    food: foodReducer,
});

export type RootAction = AuthAction | FoodAction;
