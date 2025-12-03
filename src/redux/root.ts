import { combineReducers } from "redux";
import modalReducer, { type ModalAction } from "./slices/modal.ts";
import authReducer, { type AuthAction } from "./slices/auth.ts";
import userReducer, { type UserAction } from "./slices/user.ts";
import mealTypeReducer, { type MealTypeAction } from "./slices/meal-type.ts";
import foodReducer, { type FoodAction } from "./slices/food";
import mealEntryReducer, { type MealEntryAction } from "./slices/meal-entry";
import recipeReducer, { type RecipeAction } from "./slices/recipe.ts";
import statisticsReducer, {
  type StatisticsAction,
} from "./slices/statistics.ts";
import type { MealEntryFull } from "../utils/types.ts";

import notificationsReducer, {
  type NotificationsAction,
} from "./slices/notifications.ts";

export default combineReducers({
  modal: modalReducer,
  auth: authReducer,
  user: userReducer,
  mealType: mealTypeReducer,
  food: foodReducer,
  mealEntry: mealEntryReducer,
  recipe: recipeReducer,
  notifications: notificationsReducer,
  statistics: statisticsReducer,
});

export type RootAction =
  | AuthAction
  | UserAction
  | MealTypeAction
  | ModalAction
  | FoodAction
  | MealEntryAction
  | MealEntryFull
  | RecipeAction
  | NotificationsAction
  | StatisticsAction;
