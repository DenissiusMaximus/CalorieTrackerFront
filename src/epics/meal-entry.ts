import { ofType, combineEpics } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import type { AppEpic } from "../redux/store";
import {
  addMealEntry,
  addMealEntryFulfilled,
  addMealEntryRejected,
} from "../redux/slices/meal-entry";
import MealEntryRepository from "../repositories/meal-entry/MealEntryRepository";
import { closeLastModal } from "../redux/slices/modal";

export const addMealEntryEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addMealEntry.type),
    switchMap((action) =>
      from(MealEntryRepository.addMealEntry(action.payload)).pipe(
        map((_) => addMealEntryFulfilled()),
        catchError((error) => of(addMealEntryRejected(error.message)))
      )
    )
  );

export const closeMealEntryModalEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addMealEntryFulfilled.type),
    map(() => closeLastModal())
  );

export default combineEpics(addMealEntryEpic, closeMealEntryModalEpic);
