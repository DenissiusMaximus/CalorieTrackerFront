import { axiosGraph } from "../../utils/axios";
import type {
    FoodFormDataInput,
    CreateFoodGraphQLResponse,
} from "../../utils/foodTypes";
import type { IFoodRepository } from "./IFoodRepository";
import { CREATE_FOOD_MUTATION } from "../../utils/gql";

export class FoodRepository implements IFoodRepository {
    async createFood(foodFormData : FoodFormDataInput): Promise<CreateFoodGraphQLResponse> {
        return await axiosGraph<CreateFoodGraphQLResponse>(
            CREATE_FOOD_MUTATION,
            foodFormData,
        );
    }
}

export default new FoodRepository();
