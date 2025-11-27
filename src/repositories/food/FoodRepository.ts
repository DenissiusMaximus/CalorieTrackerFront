import {axiosGraph} from "../../utils/axios";
import type {
    FoodFormDataInput,
    CreateFoodGraphQLResponse, SearchFoodGraphQLResponse, DeleteFoodGraphQlResponse,
} from "../../utils/foodTypes";
import type {IFoodRepository} from "./IFoodRepository";
import {
    CREATE_FOOD_MUTATION, DELETE_FOOD_MUTATION,
    SEARCH_FOOD_BY_NAME_QUERY
} from "../../utils/gql";
import type {DeleteState} from "../../redux/slices/food.ts";

export class FoodRepository implements IFoodRepository {
    async createFood(foodFormData: FoodFormDataInput): Promise<CreateFoodGraphQLResponse> {
        return await axiosGraph<CreateFoodGraphQLResponse>(
            CREATE_FOOD_MUTATION,
            foodFormData,
        );
    }

    async searchFood(searchFormDate: { name: string }): Promise<SearchFoodGraphQLResponse> {
        return await axiosGraph<SearchFoodGraphQLResponse>(
            SEARCH_FOOD_BY_NAME_QUERY,
            searchFormDate,
        );
    }

    async deleteFood(deleteFoodDate: DeleteState): Promise<DeleteFoodGraphQlResponse> {
        return await axiosGraph<DeleteFoodGraphQlResponse>(
            DELETE_FOOD_MUTATION,
            deleteFoodDate,
        );
    }
}

export default new FoodRepository();
