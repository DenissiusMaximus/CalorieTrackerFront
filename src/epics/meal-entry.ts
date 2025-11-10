import { ofType, combineEpics } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import type { AppEpic } from "../redux/store";
import {
  addMealEntry,
  addMealEntryFulfilled,
  addMealEntryRejected,
  fetchMealEntries,
  fetchMealEntriesFulfilled,
  fetchMealEntriesRejected,
} from "../redux/slices/meal-entry";
import MealEntryRepository from "../repositories/meal-entry/MealEntryRepository";
import { closeLastModal } from "../redux/slices/modal";

export const fetchMealEntriesEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(fetchMealEntries.type),
    switchMap((action) =>
      from(MealEntryRepository.getMealEntries(action.payload)).pipe(
        map((data) => fetchMealEntriesFulfilled(data.mealEntry.getByDate)),
        catchError((error) => of(fetchMealEntriesRejected(error.message)))
      )
    )
  );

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

export default combineEpics(
  fetchMealEntriesEpic,
  addMealEntryEpic,
  closeMealEntryModalEpic
);
