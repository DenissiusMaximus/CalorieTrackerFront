import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  DeleteFoodGraphQlResponse,
  FoodFormData,
  FoodFormDataInput,
} from "../../utils/foodTypes.ts";
import type { RootState } from "../store.ts";
import {
  ActionStatus,
  type DeleteFoodInput,
  type FoodWithNutrition,
  type MealEntryFull,
  type Recipe,
  type StatusState,
} from "../../utils/types.ts";

interface FoodState extends StatusState {
  foods: FoodWithNutrition[];
  recipes: Recipe[];
  mealEntry: MealEntryFull | null;
  searchAttempted: boolean;
  apiFetchStatus: ActionStatus;
}

const initialState: FoodState = {
  foods: [],
  recipes: [],
  mealEntry: null,
  searchAttempted: false,
  fetchStatus: ActionStatus.Idle,
  mutateStatus: ActionStatus.Idle,
  apiFetchStatus: ActionStatus.Idle,
  error: null,
};

const foodSlice = createSlice({
  name: "food",
  initialState,
  reducers: {
    fetchUsedFood(state) {
      state.foods = [];
      state.recipes = [];
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
      state.searchAttempted = false;
    },
    fetchUsedFoodFulfilled(state, action: PayloadAction<MealEntryFull>) {
      state.fetchStatus = ActionStatus.Success;
      state.mealEntry = action.payload;
      state.error = null;
      state.searchAttempted = false;
    },
    fetchUsedFoodRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
      state.searchAttempted = false;
    },
    createFood: (state, _action: PayloadAction<FoodFormDataInput>) => {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    createFoodFulfilled: (state, _action: PayloadAction<FoodFormData>) => {
      state.mutateStatus = ActionStatus.Success;
    },
    createFoodRejected: (state, action: PayloadAction<string>) => {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    searchFood(state, _action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Loading;
      state.apiFetchStatus = ActionStatus.Loading;
      state.error = null;
      state.searchAttempted = true;
      state.foods = [];
      state.recipes = [];
    },
    searchFoodFulfilled(
      state,
      action: PayloadAction<FoodWithNutrition[] | null>
    ) {
      state.fetchStatus = ActionStatus.Success;
      state.foods.push(...(action.payload ?? []));
    },
    searchRecipesFulfilled(state, action: PayloadAction<Recipe[] | null>) {
      state.fetchStatus = ActionStatus.Success;
      state.recipes.push(...(action.payload ?? []));
    },
    searchFoodRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    searchRecipesRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    searchApiFulfilled(state) {
      state.apiFetchStatus = ActionStatus.Success;
    },
    searchApiRejected(state, action: PayloadAction<string>) {
      state.apiFetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    deleteFood: (state, _action: PayloadAction<DeleteFoodInput>) => {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    deleteFoodFulfilled: (
      state,
      _action: PayloadAction<DeleteFoodGraphQlResponse>
    ) => {
      state.mutateStatus = ActionStatus.Success;
      state.foods = state.foods.filter(
        (food) =>
          food.foodItem.id !==
          _action.payload.foodItemFull.deleteFoodItemFull.foodItem.id
      );
      state.error = null;
    },
    deleteFoodRejected: (state, action: PayloadAction<string>) => {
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
  fetchUsedFood,
  fetchUsedFoodFulfilled,
  fetchUsedFoodRejected,
  createFood,
  createFoodFulfilled,
  createFoodRejected,
  searchFood,
  searchFoodFulfilled,
  searchRecipesFulfilled,
  searchFoodRejected,
  deleteFoodFulfilled,
  searchRecipesRejected,
  searchApiFulfilled,
  searchApiRejected,
  deleteFood,
  deleteFoodRejected,
  resetFetchStatus,
  resetMutateStatus,
} = foodSlice.actions;

export type FoodAction = ReturnType<
  (typeof foodSlice.actions)[keyof typeof foodSlice.actions]
>;
export const selectFoods = (state: RootState) => state.food.foods;
export const selectRecipes = (state: RootState) => state.food.recipes;
export const selectMealEntry = (state: RootState) => state.food.mealEntry;
export const selectFoodFetchStatus = (state: RootState) =>
  state.food.fetchStatus;
export const selectFoodMutateStatus = (state: RootState) =>
  state.food.mutateStatus;
export const selectApiFetchStatus = (state: RootState) =>
  state.food.apiFetchStatus;
export const selectSearchAttempted = (state: RootState) =>
  state.food.searchAttempted;
export const selectFoodError = (state: RootState) => state.food.error;

export default foodSlice.reducer;
