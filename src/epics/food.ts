import { combineEpics, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError, debounceTime } from "rxjs";
import type { AppEpic } from "../redux/store";
import FoodRepository from "../repositories/food/FoodRepository.ts";
import {
  createFood,
  createFoodFulfilled,
  createFoodRejected,
  searchFood,
  deleteFood,
  deleteFoodFulfilled,
  deleteFoodRejected,
  fetchUsedFood,
  fetchUsedFoodRejected,
  fetchUsedFoodFulfilled,
  searchFoodFulfilled,
  searchFoodRejected,
} from "../redux/slices/food";
import { showNotification } from "../redux/slices/notifications.ts";

export const fetchUsedFoodEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(fetchUsedFood.type),
    switchMap(() =>
      from(FoodRepository.getUsedFood()).pipe(
        map((data) =>
          fetchUsedFoodFulfilled(data.mealEntry.getLastMealEntries)
        ),
        catchError((err) => of(fetchUsedFoodRejected(err.message)))
      )
    )
  );

export const createFoodEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(createFood.type),
    switchMap((action) =>
      from(FoodRepository.createFood(action.payload)).pipe(
        map((data) =>
          createFoodFulfilled(data.foodItemFull.createFoodItemFull)
        ),
        catchError((err) => of(createFoodRejected(err.message)))
      )
    )
  );

export const searchFoodEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(searchFood.type),
    debounceTime(500),
    switchMap((action) =>
      from(FoodRepository.searchFood({ name: action.payload })).pipe(
        map((data) =>
          searchFoodFulfilled(data.foodItemFull.searchFoodItemFullByName)
        ),
        catchError((err) => of(searchFoodRejected(err.message)))
      )
    )
  );

export const deleteFoodEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(deleteFood.type),
    debounceTime(500),
    switchMap((action) =>
      from(FoodRepository.deleteFood(action.payload)).pipe(
        map((data) => deleteFoodFulfilled(data)),
        catchError((err) => of(deleteFoodRejected(err.message)))
      )
    )
  );

export const foodNotificationEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(
      createFoodFulfilled.type,
      createFoodRejected.type,
      deleteFoodFulfilled.type,
      deleteFoodRejected.type
    ),
    map((action) => {
      switch (action.type) {
        case createFoodFulfilled.type:
          return showNotification({
            type: "success",
            message: `Food '${action.payload.foodItem.name}' created successfully`,
          });
        case createFoodRejected.type:
          return showNotification({
            type: "error",
            message: `Failed to create food, try again later`,
          });
        case deleteFoodFulfilled.type:
          return showNotification({
            type: "success",
            message: `Food deleted successfully`,
          });
        case deleteFoodRejected.type:
          return showNotification({
            type: "error",
            message: `Failed to delete food, try again later`,
          });
      }
    })
  );

export default combineEpics(
  fetchUsedFoodEpic,
  createFoodEpic,
  searchFoodEpic,
  deleteFoodEpic,
  foodNotificationEpic
);
