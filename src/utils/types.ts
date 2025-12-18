import type { RouteObject } from "react-router";

export type AppRouteObject = RouteObject & {
  handle?: {
    enableAnimation?: boolean;
  };
  children?: AppRouteObject[];
};

export enum ModalId {
  AddMealEntry,
  AddMealType,
  EditMealType,
  DeleteMealType,
  AddFood,
  DeleteFood,
  AddRecipe,
  DeleteRecipe,
  DeleteFoodEntry,
  DeleteRecipeEntry,
  Calendar,
  DeleteAccount,
  AddIngredient,
}

export interface ChartPoint {
  x: string;
  y: number;
}

export enum ActionStatus {
  Idle = "idle",
  Loading = "loading",
  Success = "success",
  Error = "error",
}

export interface StatusState {
  fetchStatus: ActionStatus;
  mutateStatus: ActionStatus;
  error: string | null;
}

export type NotificationType = "success" | "warning" | "error" | "info";

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  duration?: number;
}

export interface GraphQLResponse<T> {
  data: T;
  errors?: any[];
}

export interface CalorieLimit {
  id: number;
  calorie: number;
  createdAt: string;
}

export interface AddCalorieLimitGraphQLResponse {
  calorieLimit: {
    add: CalorieLimit;
  };
}

export interface GetCalorieLimitByDateGraphQLResponse {
  calorieLimit: {
    getByDate: CalorieLimit;
  };
}
export interface ShortUserInfo {
  id: string;
  login: string;
}

export interface User extends ShortUserInfo {
  dailyCalorie: CalorieLimit;
}

export interface UserInfo {
  user: User;
  lastCalorieLimit: CalorieLimit;
}

export interface UserInfoGraphQLResponse {
  user: {
    getUserInfo: UserInfo;
  };
}

export interface AuthResponse {
  user: User;
  login: string;
  accessToken: string;
  refreshToken: string;
}

export interface LoginGraphQLResponse {
  user: {
    login: AuthResponse;
  };
}

export interface ChangeLoginGraphQLResponse {
  user: {
    changeLogin: ShortUserInfo;
  };
}

export interface RefreshTokenGraphQLResponse {
  user: {
    refreshToken: string;
  };
}

export interface RegisterGraphQLResponse {
  user: {
    registration: AuthResponse;
  };
}

export interface LoginExistsGraphQLResponse {
  user: {
    loginExists: boolean;
  };
}

export interface LoginInput {
  login: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  dailyCalorie: number;
}

export interface LogoutInput {
  accessToken: string;
  refreshToken: string;
}

export interface MealType {
  id: number;
  name: string;
}

export interface MealTypeInput {
  id?: number;
  name: string;
}

export interface AddMealTypeGraphQLResponse {
  mealType: {
    addMealType: MealType;
  };
}

export interface UpdateMealTypeGraphQLResponse {
  mealType: {
    updateMealType: MealType;
  };
}

export interface DeleteMealTypeGraphQLResponse {
  mealType: {
    deleteMealType: MealType;
  };
}

export interface GetMealTypesGraphQLResponse {
  mealType: {
    mealTypes: MealType[];
  };
}

export interface FoodItem {
  id: number;
  name: string;
  createdAt: string | Date;
  externalId?: number | null;
  nutritions: Nutrients;
}

export interface DeleteFoodInput {
  foodItemId: number;
}

export interface Nutrients {
  fat: number;
  protein: number;
  carbohydrates: number;
  calorieAmount: number;
}

export interface FoodEntry {
  nutritions: Nutrients;
  foodEntryId: number;
  foodItem: FoodItem;
  weightGrams: number;
}

export interface RecipeEntry {
  nutritions: Nutrients;
  recipeEntryId: number;
  recipe: Recipe;
  weightGrams: number;
}

export interface MealEntry {
  mealType: MealType;
  nutritions: Nutrients;
  foodItems: FoodEntry[];
  recipes: RecipeEntry[];
  consumedAt: string;
}

export interface MealEntryFull {
  nutritions: Nutrients;
  mealEntries: MealEntry[];
}

export enum MealEntryType {
  Recipe = 1,
  RecipeApi = 2,
  Food = 3,
  FoodApi = 4,
}

export interface MealEntryInput {
  itemId: number;
  type: MealEntryType;
  mealTypeId: number;
  weightGrams: number;
  consumedAt: string;
}

export interface DeleteMealEntryInput {
  id: number;
  type: MealEntryType;
}

export interface AddMealEntryGraphQLResponse {
  mealEntry: {
    addMealEntry: boolean;
  };
}

export interface GetMealEntriesGraphQLResponse {
  mealEntry: {
    getByDate: MealEntryFull;
  };
}

export interface GetAllMealEntryGraphQLResponse {
  mealEntry: {
    getLastMealEntries: MealEntryFull;
  };
}

export interface Ingredient {
  id: number;
  recipeId: number;
  weightGrams: number;
  foodItem: FoodItem;
  nutrients: Nutrients;
}

export interface Recipe {
  id: number;
  name: string;
  fatSecretId?: number;
  description?: string;
  weightGrams?: number;
  ingredients: Ingredient[];
  nutritions: Nutrients | null;
}

export interface IngredientInput {
  foodItemId: number;
  weightGrams: number;
}

export interface IngredientFoodInput extends IngredientInput {
  foodItem: FoodItem;
  nutrients: Nutrients;
}

export interface RecipeInput {
  name: string;
  description?: string;
  ingredients: IngredientInput[];
}

export interface UpdateRecipeInput extends RecipeInput {
  id: number;
}

export interface AddRecipeGraphQLResponse {
  recipe: {
    addRecipe: Recipe;
  };
}

export interface UpdateRecipeGraphQLResponse {
  recipe: {
    updateRecipe: Recipe;
  };
}

export interface GetRecipesGraphQLResponse {
  recipe: {
    recipes: Recipe[];
  };
}

export interface GetRecipeGraphQLResponse {
  recipe: {
    recipe: Recipe;
  };
}

export interface DeleteRecipeGraphQLResponse {
  recipe: {
    deleteRecipe: Recipe;
  };
}

export type FoodWithNutrition = {
  foodItem: FoodItem;
  calorie?: {
    calorieAmount: number;
  };
  nutrient?: {
    protein: number;
    carbohydrates: number;
    fat: number;
  };
  nutritions?: {
    calorieAmount: number;
    protein: number;
    carbohydrates: number;
    fat: number;
  };
  weightGrams?: number;
};

export const StatisticsType = {
  TODAY: "Today",
  YESTERDAY: "Yesterday",
  WEEK: "Week",
  MONTH: "Month",
  YEAR: "Year",
} as const;

export type StatisticsType =
  (typeof StatisticsType)[keyof typeof StatisticsType];

export interface Statistics {
  nutritions: Nutrients;
  date: string;
}

export interface StatisticsInput {
  to: Date;
  type: StatisticsType;
}

export interface GetStatisticsByDatesGraphQLResponse {
  statistics: {
    daily: Statistics[];
  };
}

export interface GetLastYearStatisticsGraphQLResponse {
  statistics: {
    lastYear: Statistics[];
  };
}

export interface SearchFoodAnrRecipesApiGraphQLResponse {
  fatSecret: {
    searchFood: FoodWithNutrition[];
    searchRecipes: Recipe[];
  };
}
