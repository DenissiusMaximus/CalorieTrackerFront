import type {/*CreateFoodGraphQLResponse, */FoodFormData} from "../../utils/foodTypes.ts";

export interface IFoodRepository {
    createFood(input: FoodFormData): Promise<FoodFormData>;
}