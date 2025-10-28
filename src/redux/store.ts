import { configureStore } from "@reduxjs/toolkit";
import rootReducer, { type RootAction } from "./root";
import { createEpicMiddleware } from "redux-observable";
import rootEpic from "../epics";

export type RootState = ReturnType<typeof rootReducer>;

const epicMiddleware = createEpicMiddleware<
  RootAction,
  RootAction,
  RootState
>();

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(epicMiddleware),
});

epicMiddleware.run(rootEpic);

export type AppDispatch = typeof store.dispatch;
export default store;
