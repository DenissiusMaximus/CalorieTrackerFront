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

/*
export interface FoodFormData {
    id: number;
    name: string;
    calorie?: { calorieAmount: number | "" };
    nutrient: {
        fat?: number | "";
        carb?: number | "";
        protein?: number | "";
    }
}
*/

/*
* {
  "data": {
    "foodItemFull": {
      "createFoodItemFull": {
        "foodItem": {
          "id": 3002,
          "name": "kdkdkd"
        },
        "calorie": {
          "calorieAmount": 1111
        },
        "nutrient": null
      }
    }
  }
}
* */
export interface CreateFoodGraphQLResponse {
    foodItemFull: {
        createFoodItemFull: FoodFormData
    };
}

export interface SearchFoodGraphQLResponse {
    foodItemFull: {
        searchFoodItemFullByName: FoodFormData
    };
}