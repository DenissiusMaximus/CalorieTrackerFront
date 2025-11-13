import authEpics from "./auth";
import mealTypeEpics from "./meal-type";
import mealEntryEpics, {loadFoodEpic} from "./meal-entry";
import foodEpics from "./food";
import recipeEpics from "./recipe.ts";
import {combineEpics} from "redux-observable";
import {createFoodEpic, searchFoodEpic} from "./food.ts";

const rootEpic = combineEpics(
    authEpics,
    mealTypeEpics,
    mealEntryEpics,
    createFoodEpic,
    searchFoodEpic,
    loadFoodEpic,
    foodEpics,
    recipeEpics
);

export default rootEpic;
