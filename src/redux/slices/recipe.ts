import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  IngredientFoodInput,
  Recipe,
  RecipeInput,
  UpdateRecipeInput,
} from "../../utils/types";
import type { RootState } from "../store";

interface RecipeState {
  recipes: Recipe[];
  recipe?: Recipe | null;
  ingredients: IngredientFoodInput[];
  loading: boolean;
  error: string | null;
}

const initialState: RecipeState = {
  recipes: [],
  recipe: null,
  ingredients: [],
  loading: false,
  error: null,
};

const recipeSlice = createSlice({
  name: "recipe",
  initialState,
  reducers: {
    fetchRecipe(state, _action: PayloadAction<number>) {
      state.error = null;
      state.loading = true;
      state.recipe = null;
      state.ingredients = [];
    },
    fetchRecipeFulfilled(state, action: PayloadAction<Recipe>) {
      state.loading = false;
      state.recipe = action.payload;
      state.ingredients = action.payload.ingredients.map((ingredient) => ({
        foodItemId: ingredient.foodItem.id,
        weightGrams: ingredient.weightGrams,
        foodItem: ingredient.foodItem,
        nutrients: ingredient.foodItem.nutritions,
      }));
    },
    fetchRecipeRejected(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    fetchRecipes(state) {
      state.error = null;
    },
    fetchRecipesFulfilled(state, action: PayloadAction<Recipe[]>) {
      state.loading = false;
      state.recipes = action.payload;
    },
    fetchRecipesRejected(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    searchRecipes(state, _action: PayloadAction<string>) {
      state.loading = true;
      state.error = null;
    },
    searchRecipesFulfilled(state, action: PayloadAction<Recipe[]>) {
      state.loading = false;
      state.recipes = action.payload;
    },
    searchRecipesRejected(state, action: PayloadAction<string>) {
      state.loading = false;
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
      state.loading = true;
      state.recipes = [];
    },
    addRecipeFulfilled: (state) => {
      state.loading = false;
      state.ingredients = [];
    },
    addRecipeRejected: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateRecipe: (state, _action: PayloadAction<UpdateRecipeInput>) => {
      state.error = null;
      state.recipes = [];
    },
    updateRecipeFulfilled: (state) => {
      state.loading = false;
    },
    updateRecipeRejected: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    deleteRecipe: (state, _action: PayloadAction<number>) => {
      state.error = null;
      state.loading = true;
      state.recipes = [];
    },
    deleteRecipeFulfilled: (state) => {
      state.loading = false;
    },
    deleteRecipeRejected: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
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
} = recipeSlice.actions;

export const selectCurrentRecipe = (state: RootState) => state.recipe.recipe;
export const selectRecipesLoading = (state: RootState) => state.recipe.loading;
export const selectRecipes = (state: RootState) => state.recipe.recipes;
export const selectIngredients = (state: RootState) => state.recipe.ingredients;

export type RecipeAction = ReturnType<
  (typeof recipeSlice.actions)[keyof typeof recipeSlice.actions]
>;

export default recipeSlice.reducer;
