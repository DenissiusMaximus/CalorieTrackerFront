import { combineEpics } from "redux-observable";
import authEpics from "./auth";
import mealTypeEpics from "./meal-type";

const rootEpic = combineEpics(authEpics, mealTypeEpics);

export default rootEpic;
