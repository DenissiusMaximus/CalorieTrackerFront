import authEpics from "./auth";
import userEpics from "./user";
import mealTypeEpics from "./meal-type";
import mealEntryEpics, { loadFoodEpic } from "./meal-entry";
import foodEpics, { deleteFoodEpic } from "./food";
import recipeEpics from "./recipe.ts";
import notificationsEpics from "./notifications.ts";
import { combineEpics } from "redux-observable";
import { createFoodEpic, searchFoodEpic } from "./food.ts";

const rootEpic = combineEpics(
  authEpics,
  userEpics,
  mealTypeEpics,
  mealEntryEpics,
  createFoodEpic,
  searchFoodEpic,
  loadFoodEpic,
  foodEpics,
  recipeEpics,
  deleteFoodEpic,
  notificationsEpics
);

export default rootEpic;
