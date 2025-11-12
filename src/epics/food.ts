import { combineEpics, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError, debounceTime } from "rxjs";
import type { AppEpic } from "../redux/store";
import FoodRepository from "../repositories/food/FoodRepository.ts";
import {
  createFoodRequest,
  createFoodSuccess,
  createFoodFailure,
  searchFoodRequest,
  searchFoodSuccess,
  searchFoodFailure,
  loadAllFood,
  loadAllFoodSuccess,
  loadAllFoodFailure,
  searchFood,
} from "../redux/slices/food";

export const createFoodEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(createFoodRequest.type),
    switchMap((action) =>
      from(FoodRepository.createFood(action.payload)).pipe(
        map((data) => createFoodSuccess(data.foodItemFull.createFoodItemFull)),
        catchError((err) => of(createFoodFailure(err.message)))
      )
    )
  );

export const searchFoodEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(searchFoodRequest.type),
    switchMap((action) =>
      from(FoodRepository.searchFood({ name: action.payload })).pipe(
        map((data) =>
          searchFoodSuccess(data.foodItemFull.searchFoodItemFullByName)
        ),
        catchError((err) => of(searchFoodFailure(err.message)))
      )
    )
  );

export const loadFoodEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(loadAllFood.type),
    switchMap(() =>
      from(FoodRepository.getAllFood()).pipe(
        map((data) =>
          loadAllFoodSuccess(data.foodItemFull.searchAllFoodItemFull)
        ),
        catchError((err) => of(loadAllFoodFailure(err.message)))
      )
    )
  );

export const searchFoodDebounceEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(searchFood.type),
    debounceTime(500),
    switchMap((action) =>
      from(FoodRepository.searchFood({ name: action.payload })).pipe(
        map((data) =>
          searchFoodSuccess(data.foodItemFull.searchFoodItemFullByName)
        ),
        catchError((err) => of(searchFoodFailure(err.message)))
      )
    )
  );

export default combineEpics(searchFoodDebounceEpic);
