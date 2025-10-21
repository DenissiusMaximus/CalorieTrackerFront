import {combineReducers} from "redux";
import {mainReducer} from "./slice.ts";

export const rootReducer= combineReducers({
    reducer: mainReducer
})