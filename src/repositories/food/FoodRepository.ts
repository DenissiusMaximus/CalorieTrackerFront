import { axiosGraph } from "../../utils/axios";
import type {
    FoodFormData,
    CreateFoodGraphQLResponse,
} from "../../utils/foodTypes";
import type { IFoodRepository } from "./IFoodRepository";
import { CREATE_FOOD_MUTATION } from "../../utils/gql";

export class FoodRepository implements IFoodRepository {
    async createFood(input: FoodFormData): Promise<CreateFoodGraphQLResponse> {
        return await axiosGraph<CreateFoodGraphQLResponse>(
            CREATE_FOOD_MUTATION,
            {
                name: input.name,
                calorieAmount: input.calorie,
                fat: input.fat,
                protein: input.protein,
                carbohydrates: input.carb,
            }
        );
    }
}

export default new FoodRepository();
