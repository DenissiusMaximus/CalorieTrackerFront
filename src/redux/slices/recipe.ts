import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  IngredientFoodInput,
  Recipe,
  RecipeInput,
  StatusState,
  UpdateRecipeInput,
} from "../../utils/types";
import { ActionStatus } from "../../utils/types";
import type { RootState } from "../store";

interface RecipeState extends StatusState {
  recipes: Recipe[];
  recipe?: Recipe | null;
  ingredients: IngredientFoodInput[];
  error: string | null;
}

const initialState: RecipeState = {
  recipes: [],
  recipe: null,
  ingredients: [],
  mutateStatus: ActionStatus.Idle,
  fetchStatus: ActionStatus.Idle,
  error: null,
};

const recipeSlice = createSlice({
  name: "recipe",
  initialState,
  reducers: {
    fetchRecipe(state, _action: PayloadAction<number>) {
      state.error = null;
      state.fetchStatus = ActionStatus.Loading;
      state.recipe = null;
      state.ingredients = [];
    },
    fetchRecipeFulfilled(state, action: PayloadAction<Recipe>) {
      state.fetchStatus = ActionStatus.Success;
      state.recipe = action.payload;
      state.ingredients = action.payload.ingredients.map((ingredient) => ({
        foodItemId: ingredient.foodItem.id,
        weightGrams: ingredient.weightGrams,
        foodItem: ingredient.foodItem,
        nutrients: ingredient.foodItem.nutritions,
      }));
    },
    fetchRecipeRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    fetchRecipes(state) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    fetchRecipesFulfilled(state, action: PayloadAction<Recipe[]>) {
      state.fetchStatus = ActionStatus.Success;
      state.recipes = action.payload;
    },
    fetchRecipesRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    searchRecipes(state, _action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    searchRecipesFulfilled(state, action: PayloadAction<Recipe[]>) {
      state.fetchStatus = ActionStatus.Success;
      state.recipes = action.payload;
    },
    searchRecipesRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    addIngredient: (state, action: PayloadAction<IngredientFoodInput>) => {
      state.ingredients.push(action.payload);
    },
    removeIngredient: (state, action: PayloadAction<number>) => {
      state.ingredients = state.ingredients.filter(
        (ingredient) => ingredient.foodItemId !== action.payload
      );
    },
    addRecipe: (state, _action: PayloadAction<RecipeInput>) => {
      state.error = null;
      state.mutateStatus = ActionStatus.Loading;
      state.recipes = [];
    },
    addRecipeFulfilled: (state, _action: PayloadAction<Recipe>) => {
      state.mutateStatus = ActionStatus.Success;
      state.ingredients = [];
    },
    addRecipeRejected: (state, action: PayloadAction<string>) => {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    updateRecipe: (state, _action: PayloadAction<UpdateRecipeInput>) => {
      state.error = null;
      state.mutateStatus = ActionStatus.Loading;
      state.recipes = [];
    },
    updateRecipeFulfilled: (state, _action: PayloadAction<Recipe>) => {
      state.mutateStatus = ActionStatus.Success;
    },
    updateRecipeRejected: (state, action: PayloadAction<string>) => {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    deleteRecipe: (state, _action: PayloadAction<number>) => {
      state.error = null;
      state.mutateStatus = ActionStatus.Loading;
      state.recipes = [];
    },
    deleteRecipeFulfilled: (state, _action: PayloadAction<Recipe>) => {
      state.mutateStatus = ActionStatus.Success;
    },
    deleteRecipeRejected: (state, action: PayloadAction<string>) => {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    resetFetchStatus: (state) => {
      state.fetchStatus = ActionStatus.Idle;
    },
    resetMutateStatus: (state) => {
      state.mutateStatus = ActionStatus.Idle;
    },
  },
});

export const {
  fetchRecipe,
  fetchRecipeFulfilled,
  fetchRecipeRejected,
  fetchRecipes,
  fetchRecipesFulfilled,
  fetchRecipesRejected,
  searchRecipes,
  searchRecipesFulfilled,
  searchRecipesRejected,
  addIngredient,
  removeIngredient,
  addRecipe,
  addRecipeFulfilled,
  addRecipeRejected,
  updateRecipe,
  updateRecipeFulfilled,
  updateRecipeRejected,
  deleteRecipe,
  deleteRecipeFulfilled,
  deleteRecipeRejected,
  resetMutateStatus,
  resetFetchStatus,
} = recipeSlice.actions;

export const selectCurrentRecipe = (state: RootState) => state.recipe.recipe;
export const selectRecipesFetchStatus = (state: RootState) =>
  state.recipe.fetchStatus;
export const selectRecipeMutateStatus = (state: RootState) =>
  state.recipe.mutateStatus;
export const selectRecipes = (state: RootState) => state.recipe.recipes;
export const selectIngredients = (state: RootState) => state.recipe.ingredients;

export type RecipeAction = ReturnType<
  (typeof recipeSlice.actions)[keyof typeof recipeSlice.actions]
>;

export default recipeSlice.reducer;
