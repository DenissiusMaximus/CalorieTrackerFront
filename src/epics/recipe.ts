import { combineEpics, ofType } from "redux-observable";
import { switchMap, from, map, of, catchError } from "rxjs";
import type { AppEpic } from "../redux/store";
import {
  addIngredient,
  addRecipe,
  addRecipeFulfilled,
  addRecipeRejected,
} from "../redux/slices/recipe";
import { closeLastModal } from "../redux/slices/modal";
import RecipeRepository from "../repositories/recipe/RecipeRepository";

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

export const closeRecipeModalsEpic: AppEpic = (action$) =>
  action$.pipe(
    ofType(addIngredient.type),
    map(() => closeLastModal())
  );

export default combineEpics(addRecipeEpic, closeRecipeModalsEpic);
