import {combineReducers} from "redux";
import modalReducer, {type ModalAction} from "./slices/modal.ts";
import authReducer, {type AuthAction} from "./slices/auth.ts";
import mealTypeReducer, {type MealTypeAction} from "./slices/meal-type.ts";
import foodReducer, {type FoodAction} from "./slices/food";
import mealEntryReducer, {type MealEntryAction} from "./slices/meal-entry";
import type {MealEntryFull} from "../utils/types.ts";
import recipeReducer, { type RecipeAction } from "./slices/recipe.ts";

export default combineReducers({
    modal: modalReducer,
    auth: authReducer,
    mealType: mealTypeReducer,
    food: foodReducer,
    mealEntry: mealEntryReducer,
    recipe: recipeReducer,
});

export type RootAction =
    | AuthAction
    | MealTypeAction
    | ModalAction
    | FoodAction
    | MealEntryAction
    | MealEntryFull
    | RecipeAction;
