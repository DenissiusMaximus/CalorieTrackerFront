import type {CreateFoodGraphQLResponse, FoodFormDataInput} from "../../utils/foodTypes.ts";

export interface IFoodRepository {
    createFood(foodFormData : FoodFormDataInput): Promise<CreateFoodGraphQLResponse>;
}