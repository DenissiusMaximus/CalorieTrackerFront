import { combineEpics, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import type { AppEpic } from "../redux/store";
import {
  addIngredient,
  addRecipe,
  addRecipeFulfilled,
  addRecipeRejected,
  deleteRecipe,
  deleteRecipeFulfilled,
  deleteRecipeRejected,
  fetchRecipes,
  fetchRecipesFulfilled,
  fetchRecipesRejected,
} from "../redux/slices/recipe";
import { closeLastModal } from "../redux/slices/modal";
import RecipeRepository from "../repositories/recipe/RecipeRepository";

export const fetchRecipesEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(
      fetchRecipes.type,
      addRecipeFulfilled.type,
      deleteRecipeFulfilled.type
    ),
    switchMap(() =>
      from(RecipeRepository.getRecipes()).pipe(
        map((data) => fetchRecipesFulfilled(data.recipe.recipes)),
        catchError((error) => of(fetchRecipesRejected(error.message)))
      )
    )
  );

export const addRecipeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addRecipe.type),
    switchMap((action) =>
      from(RecipeRepository.addRecipe(action.payload)).pipe(
        map(() => addRecipeFulfilled()),
        catchError((error) => of(addRecipeRejected(error.message)))
      )
    )
  );

export const deleteRecipeEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(deleteRecipe.type),
    switchMap((action) =>
      from(RecipeRepository.deleteRecipe(action.payload)).pipe(
        map(() => deleteRecipeFulfilled()),
        catchError((error) => of(deleteRecipeRejected(error.message)))
      )
    )
  );

export const closeRecipeModalsEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addIngredient.type),
    map(() => closeLastModal())
  );

export default combineEpics(
  fetchRecipesEpic,
  addRecipeEpic,
  deleteRecipeEpic,
  closeRecipeModalsEpic
);
