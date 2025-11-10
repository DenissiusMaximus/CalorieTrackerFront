import authEpics from "./auth";
import mealTypeEpics from "./meal-type";
import mealEntryEpics from "./meal-entry";
import { combineEpics } from "redux-observable";
import { createFoodEpic, loadFoodEpic, searchFoodEpic } from "./food.ts";

const rootEpic = combineEpics(
  authEpics,
  mealTypeEpics,
  mealEntryEpics,
  createFoodEpic,
  searchFoodEpic,
  loadFoodEpic
);

export default rootEpic;
