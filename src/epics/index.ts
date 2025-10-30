import authEpics from "./auth";
import mealTypeEpics from "./meal-type";
import {combineEpics} from "redux-observable";
import {createFoodEpic} from "./food.ts";

const rootEpic = combineEpics(authEpics, mealTypeEpics, createFoodEpic);

export default rootEpic;
