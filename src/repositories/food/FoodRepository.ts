import {axiosGraph} from "../../utils/axios";
import type {
    FoodFormDataInput,
    CreateFoodGraphQLResponse, SearchFoodGraphQLResponse, SearchAllFoodGraphQLResponse,
} from "../../utils/foodTypes";
import type {IFoodRepository} from "./IFoodRepository";
import {CREATE_FOOD_MUTATION, GET_BY_USER_FOOD_QUERY, SEARCH_FOOD_BY_NAME_QUERY} from "../../utils/gql";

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

    async getAllFood(): Promise<SearchAllFoodGraphQLResponse> {
        return await axiosGraph<SearchAllFoodGraphQLResponse>(
            GET_BY_USER_FOOD_QUERY
        );
    }
}

export default new FoodRepository();
