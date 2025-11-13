import authEpics from "./auth";
import mealTypeEpics from "./meal-type";
import mealEntryEpics, {loadFoodEpic} from "./meal-entry";
import {combineEpics} from "redux-observable";
import {createFoodEpic, searchFoodEpic} from "./food.ts";

const rootEpic = combineEpics(
    authEpics,
    mealTypeEpics,
    mealEntryEpics,
    createFoodEpic,
    searchFoodEpic,
    loadFoodEpic
);

export default rootEpic;
