import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  IngredientFoodInput,
  Recipe,
  RecipeInput,
} from "../../utils/types";
import type { RootState } from "../store";

interface RecipeState {
  recipes: Recipe[];
  ingredients: IngredientFoodInput[];
  loading: boolean;
  error: string | null;
}

const initialState: RecipeState = {
  recipes: [],
  ingredients: [],
  loading: false,
  error: null,
};

const recipeSlice = createSlice({
  name: "recipe",
  initialState,
  reducers: {
    fetchRecipes(state) {
      if (state.recipes.length === 0) {
        state.loading = true;
      }
    },
    fetchRecipesFulfilled(state, action: PayloadAction<Recipe[]>) {
      state.loading = false;
      state.recipes = action.payload;
    },
    fetchRecipesRejected(state, action: PayloadAction<string>) {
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
      state.loading = true;
    },
    addRecipeFulfilled: (state) => {
      state.loading = false;
      state.ingredients = [];
    },
    addRecipeRejected: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    deleteRecipe: (state, _action: PayloadAction<number>) => {
      state.loading = true;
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
  fetchRecipes,
  fetchRecipesFulfilled,
  fetchRecipesRejected,
  addIngredient,
  removeIngredient,
  addRecipe,
  addRecipeFulfilled,
  addRecipeRejected,
  deleteRecipe,
  deleteRecipeFulfilled,
  deleteRecipeRejected,
} = recipeSlice.actions;

export const selectRecipesLoading = (state: RootState) => state.recipe.loading;
export const selectRecipes = (state: RootState) => state.recipe.recipes;
export const selectIngredients = (state: RootState) => state.recipe.ingredients;

export type RecipeAction = ReturnType<
  (typeof recipeSlice.actions)[keyof typeof recipeSlice.actions]
>;

export default recipeSlice.reducer;
