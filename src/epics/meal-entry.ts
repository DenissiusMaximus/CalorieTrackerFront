import {ofType, combineEpics} from "redux-observable";
import {switchMap, from, map, of, catchError} from "rxjs";
import type {AppEpic} from "../redux/store";
import {
    addMealEntry,
    addMealEntryFulfilled,
    addMealEntryRejected,
    deleteMealEntry,
    deleteMealEntryFulfilled,
    deleteMealEntryRejected,
    fetchMealEntries,
    fetchMealEntriesFulfilled,
    fetchMealEntriesRejected, loadAllFood, loadAllFoodFailure, loadAllFoodSuccess,
    setCurrentDate,
} from "../redux/slices/meal-entry";
import MealEntryRepository from "../repositories/meal-entry/MealEntryRepository";
import {closeLastModal} from "../redux/slices/modal";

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

export const loadFoodEpic: AppEpic = (action$) =>
    action$.pipe(
        ofType(loadAllFood.type),
        switchMap(() =>
            from(MealEntryRepository.getAllFood()
            ).pipe(
                map((data) => loadAllFoodSuccess(data.mealEntry.getLastMealEntries)),
                catchError((err) => of(loadAllFoodFailure(err.message)))
            ))
    );

export default combineEpics(
    fetchMealEntriesEpic,
    addMealEntryEpic,
    deleteMealEntryEpic,
    closeMealEntryModalEpic,
    loadFoodEpic
);
