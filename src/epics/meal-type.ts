import { ofType, combineEpics } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import {
  addMealType,
  addMealTypeFulfilled,
  addMealTypeRejected,
  deleteMealType,
  deleteMealTypeFulfilled,
  deleteMealTypeRejected,
  fetchMealTypes,
  fetchMealTypesFulfilled,
  fetchMealTypesRejected,
  updateMealType,
  updateMealTypeFulfilled,
  updateMealTypeRejected,
} from "../redux/slices/meal-type";
import type { AppEpic } from "../redux/store";
import MealTypeRepository from "../repositories/meal-type/MealTypeRepository";
import { closeLastModal } from "../redux/slices/modal";

export const fetchMealTypesEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(fetchMealTypes.type),
    switchMap(() =>
      from(MealTypeRepository.getMealTypes()).pipe(
        map((data) => fetchMealTypesFulfilled(data.mealType.mealTypes)),
        catchError((error) => of(fetchMealTypesRejected(error.message)))
      )
    )
  );

export const addMealTypeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addMealType.type),
    switchMap((action) =>
      from(MealTypeRepository.addMealType(action.payload)).pipe(
        map((data) => addMealTypeFulfilled(data.mealType.addMealType)),
        catchError((error) => of(addMealTypeRejected(error.message)))
      )
    )
  );

export const updateMealTypeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(updateMealType.type),
    switchMap((action) =>
      from(MealTypeRepository.updateMealType(action.payload)).pipe(
        map((data) => updateMealTypeFulfilled(data.mealType.updateMealType)),
        catchError((error) => of(updateMealTypeRejected(error.message)))
      )
    )
  );

export const deleteMealTypeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(deleteMealType.type),
    switchMap((action) =>
      from(MealTypeRepository.deleteMealType(action.payload)).pipe(
        map((data) => deleteMealTypeFulfilled(data.mealType.deleteMealType)),
        catchError((error) => of(deleteMealTypeRejected(error.message)))
      )
    )
  );

export const closeMealTypeModalEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(
      addMealTypeFulfilled.type,
      updateMealTypeFulfilled.type,
      deleteMealTypeFulfilled.type
    ),
    map(() => closeLastModal())
  );

export default combineEpics(
  fetchMealTypesEpic,
  addMealTypeEpic,
  updateMealTypeEpic,
  deleteMealTypeEpic,
  closeMealTypeModalEpic
);
