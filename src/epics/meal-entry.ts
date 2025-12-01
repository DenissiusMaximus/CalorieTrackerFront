import { ofType, combineEpics } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import type { AppEpic } from "../redux/store";
import {
  addMealEntry,
  addMealEntryFulfilled,
  addMealEntryRejected,
  deleteMealEntry,
  deleteMealEntryFulfilled,
  deleteMealEntryRejected,
  fetchMealEntries,
  fetchMealEntriesFulfilled,
  fetchMealEntriesRejected,
  setCurrentDate,
} from "../redux/slices/meal-entry";
import MealEntryRepository from "../repositories/meal-entry/MealEntryRepository";
import { closeLastModal } from "../redux/slices/modal";
import { showNotification } from "../redux/slices/notifications";

export const fetchMealEntriesEpic: AppEpic = (action$, state$) =>
  action$.pipe(
    ofType(
      fetchMealEntries.type,
      setCurrentDate.type,
      deleteMealEntryFulfilled.type
    ),
    switchMap(() => {
      const currentDate = state$.value.mealEntry.currentDate;

      return from(MealEntryRepository.getMealEntries(currentDate)).pipe(
        map((data) => fetchMealEntriesFulfilled(data.mealEntry.getByDate)),
        catchError((error) => of(fetchMealEntriesRejected(error.message)))
      );
    })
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

export const deleteMealEntryEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(deleteMealEntry.type),
    switchMap((action) =>
      from(MealEntryRepository.deleteMealEntry(action.payload)).pipe(
        map((_) => deleteMealEntryFulfilled()),
        catchError((error) => of(deleteMealEntryRejected(error.message)))
      )
    )
  );

export const closeMealEntryModalEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addMealEntryFulfilled.type, deleteMealEntryFulfilled.type),
    map(() => closeLastModal())
  );

export const mealEntryNotificationEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(
      addMealEntryFulfilled.type,
      addMealEntryRejected.type,
      deleteMealEntryFulfilled.type,
      deleteMealEntryRejected.type
    ),
    map((action) => {
      switch (action.type) {
        case addMealEntryFulfilled.type:
          return showNotification({
            type: "success",
            message: "Food added to meal entry successfully",
          });
        case addMealEntryRejected.type:
          return showNotification({
            type: "error",
            message: "Failed to add food to meal entry, try again later",
          });
        case deleteMealEntryFulfilled.type:
          return showNotification({
            type: "success",
            message: "Food removed from meal entry successfully",
          });
        case deleteMealEntryRejected.type:
          return showNotification({
            type: "error",
            message: "Failed to remove food from meal entry, try again later",
          });
      }
    })
  );

export default combineEpics(
  fetchMealEntriesEpic,
  addMealEntryEpic,
  deleteMealEntryEpic,
  closeMealEntryModalEpic,
  mealEntryNotificationEpic
);
