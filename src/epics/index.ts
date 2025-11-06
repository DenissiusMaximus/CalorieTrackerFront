import authEpics from "./auth";
import mealTypeEpics from "./meal-type";
import {combineEpics} from "redux-observable";
import {createFoodEpic, loadFoodEpic, searchFoodEpic} from "./food.ts";

const rootEpic = combineEpics(authEpics, mealTypeEpics, createFoodEpic, searchFoodEpic, loadFoodEpic);

export default rootEpic;
