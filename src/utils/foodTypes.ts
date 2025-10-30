export interface FoodFormData {
    name: string;
    nutritionType: "calorie" | "nutrient";
    calorie?: number | "";
    fat?: number | "";
    carb?: number | "";
    protein?: number | "";
}

/*
export interface CreateFoodGraphQLResponse {
    createFood: {
        id: string;
        food: FoodFormData
    };
}*/
