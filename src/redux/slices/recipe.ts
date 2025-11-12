import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IngredientFoodInput, RecipeInput } from "../../utils/types";
import type { RootState } from "../store";

interface RecipeState {
  ingredients: IngredientFoodInput[];
  loading: boolean;
  error: string | null;
}

const initialState: RecipeState = {
  ingredients: [],
  loading: false,
  error: null,
};

const recipeSlice = createSlice({
  name: "recipe",
  initialState,
  reducers: {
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
  },
});

export const {
  addIngredient,
  removeIngredient,
  addRecipe,
  addRecipeFulfilled,
  addRecipeRejected,
} = recipeSlice.actions;

export const selectIngredients = (state: RootState) => state.recipe.ingredients;

export type RecipeAction = ReturnType<
  (typeof recipeSlice.actions)[keyof typeof recipeSlice.actions]
>;

export default recipeSlice.reducer;
