import { combineEpics, ofType } from "redux-observable";
import {
  switchMap,
  from,
  map,
  of,
  catchError,
  debounceTime,
  mergeMap,
} from "rxjs";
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
  searchRecipesFulfilled,
  searchRecipesRejected,
  searchApiFulfilled,
  searchApiRejected,
} from "../redux/slices/food";
import { showNotification } from "../redux/slices/notifications.ts";
import RecipeRepository from "../repositories/recipe/RecipeRepository.ts";
import FatSecretRepository from "../repositories/fat-secret/FatSecretRepository.ts";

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

export const searchRecipesEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(searchFood.type),
    debounceTime(500),
    switchMap((action) =>
      from(RecipeRepository.searchRecipes(action.payload)).pipe(
        map((data) => searchRecipesFulfilled(data.recipe.recipes)),
        catchError((err) => of(searchRecipesRejected(err.message)))
      )
    )
  );

export const searchFoodAndRecipesApiEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(searchFood.type),
    debounceTime(500),
    switchMap((action) =>
      from(FatSecretRepository.search(action.payload)).pipe(
        mergeMap((data) =>
          of(
            searchFoodFulfilled(data.fatSecret.searchFood),
            searchRecipesFulfilled(data.fatSecret.searchRecipes),
            searchApiFulfilled()
          )
        ),
        catchError((err) => of(searchApiRejected(err.message)))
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
  searchRecipesEpic,
  searchFoodAndRecipesApiEpic,
  deleteFoodEpic,
  foodNotificationEpic
);
