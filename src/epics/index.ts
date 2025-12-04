import authEpics from "./auth";
import userEpics from "./user";
import mealTypeEpics from "./meal-type";
import mealEntryEpics from "./meal-entry";
import foodEpics from "./food";
import recipeEpics from "./recipe.ts";
import notificationsEpics from "./notifications.ts";
import statisticsEpics from "./statistics.ts";
import { combineEpics } from "redux-observable";

const rootEpic = combineEpics(
  authEpics,
  userEpics,
  mealTypeEpics,
  foodEpics,
  mealEntryEpics,
  recipeEpics,
  notificationsEpics,
  statisticsEpics
);

export default rootEpic;
