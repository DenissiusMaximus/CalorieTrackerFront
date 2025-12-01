import { combineEpics, ofType } from "redux-observable";
import {
  switchMap,
  from,
  map,
  of,
  catchError,
  debounceTime,
  takeUntil,
} from "rxjs";
import type { AppEpic } from "../redux/store";
import {
  addIngredient,
  addRecipe,
  addRecipeFulfilled,
  addRecipeRejected,
  deleteRecipe,
  deleteRecipeFulfilled,
  deleteRecipeRejected,
  fetchRecipe,
  fetchRecipeFulfilled,
  fetchRecipeRejected,
  fetchRecipes,
  fetchRecipesFulfilled,
  fetchRecipesRejected,
  searchRecipes,
  searchRecipesFulfilled,
  searchRecipesRejected,
  updateRecipe,
  updateRecipeFulfilled,
  updateRecipeRejected,
} from "../redux/slices/recipe";
import { closeLastModal } from "../redux/slices/modal";
import RecipeRepository from "../repositories/recipe/RecipeRepository";
import { showNotification } from "../redux/slices/notifications";

export const fetchRecipeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(fetchRecipe.type),
    switchMap((action) =>
      from(RecipeRepository.getRecipe(action.payload)).pipe(
        map((data) => fetchRecipeFulfilled(data.recipe.recipe)),
        catchError((error) => of(fetchRecipeRejected(error.message)))
      )
    )
  );

export const fetchRecipesEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(fetchRecipes.type, deleteRecipeFulfilled.type),
    switchMap(() =>
      from(RecipeRepository.getRecipes()).pipe(
        takeUntil(action$.pipe(ofType(searchRecipes.type))),
        map((data) => fetchRecipesFulfilled(data.recipe.recipes)),
        catchError((error) => of(fetchRecipesRejected(error.message)))
      )
    )
  );

export const searchRecipesEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(searchRecipes.type),
    debounceTime(500),
    switchMap((action) =>
      from(RecipeRepository.searchRecipes(action.payload)).pipe(
        takeUntil(
          action$.pipe(ofType(fetchRecipes.type, deleteRecipeFulfilled.type))
        ),
        map((data) => searchRecipesFulfilled(data.recipe.recipes)),
        catchError((error) => of(searchRecipesRejected(error.message)))
      )
    )
  );

export const addRecipeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addRecipe.type),
    switchMap((action) =>
      from(RecipeRepository.addRecipe(action.payload)).pipe(
        map((data) => addRecipeFulfilled(data.recipe.addRecipe)),
        catchError((error) => of(addRecipeRejected(error.message)))
      )
    )
  );

export const updateRecipeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(updateRecipe.type),
    switchMap((action) =>
      from(RecipeRepository.updateRecipe(action.payload)).pipe(
        map((data) => updateRecipeFulfilled(data.recipe.updateRecipe)),
        catchError((error) => of(updateRecipeRejected(error.message)))
      )
    )
  );

export const deleteRecipeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(deleteRecipe.type),
    switchMap((action) =>
      from(RecipeRepository.deleteRecipe(action.payload)).pipe(
        map((data) => deleteRecipeFulfilled(data.recipe.deleteRecipe)),
        catchError((error) => of(deleteRecipeRejected(error.message)))
      )
    )
  );

export const closeRecipeModalsEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addIngredient.type),
    map(() => closeLastModal())
  );

export const recipeNotificationEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(
      addRecipeFulfilled.type,
      addRecipeRejected.type,
      updateRecipeFulfilled.type,
      updateRecipeRejected.type,
      deleteRecipeFulfilled.type,
      deleteRecipeRejected.type
    ),
    map((action) => {
      switch (action.type) {
        case addRecipeFulfilled.type:
          return showNotification({
            type: "success",
            message: `Recipe '${action.payload.name}' added successfully`,
          });
        case addRecipeRejected.type:
          return showNotification({
            type: "error",
            message: `Failed to add recipe, try again later`,
          });
        case updateRecipeFulfilled.type:
          return showNotification({
            type: "success",
            message: `Recipe '${action.payload.name}' updated successfully`,
          });
        case updateRecipeRejected.type:
          return showNotification({
            type: "error",
            message: `Failed to update recipe, try again later`,
          });
        case deleteRecipeFulfilled.type:
          return showNotification({
            type: "success",
            message: `Recipe '${action.payload.name}' deleted successfully`,
          });
        case deleteRecipeRejected.type:
          return showNotification({
            type: "error",
            message: `Failed to delete recipe, try again later`,
          });
      }
    })
  );

export default combineEpics(
  fetchRecipeEpic,
  fetchRecipesEpic,
  searchRecipesEpic,
  addRecipeEpic,
  updateRecipeEpic,
  deleteRecipeEpic,
  closeRecipeModalsEpic,
  recipeNotificationEpic
);
