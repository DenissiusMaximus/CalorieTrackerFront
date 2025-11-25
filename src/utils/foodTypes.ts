import type {FoodItem} from "./types";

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
};

export interface FoodFormData {
    foodItem: {
        id: number;
        name: string;
        createdAt: Date;
    };
    calorie: null | {
        calorieAmount: number;
    };
    nutrient: null | {
        protein: number;
        carbohydrates: number;
        fat: number;
    };
}

export interface FoodFormDataInput {
    name: string;
    nutritionType: "calorie" | "nutrient";
    calorie?: number | "";
    fat?: number | "";
    carb?: number | "";
    protein?: number | "";
}

export interface CreateFoodGraphQLResponse {
    foodItemFull: {
        createFoodItemFull: FoodFormData;
    };
}

export interface SearchFoodGraphQLResponse {
    foodItemFull: {
        searchFoodItemFullByName: FoodFormData;
    };
}

export interface SearchAllFoodGraphQLResponse {
    foodItemFull: {
        searchAllFoodItemFull: FoodFormData;
    };
}

export interface DeleteFoodGraphQlResponse {
    foodItemFull: {
        deleteFoodItemFull: FoodFormData;
    }
}