import { axiosGraph } from "../../utils/axios";
import type {
  FoodFormDataInput,
  CreateFoodGraphQLResponse,
  SearchFoodGraphQLResponse,
  DeleteFoodGraphQlResponse,
} from "../../utils/foodTypes";
import type { IFoodRepository } from "./IFoodRepository";
import {
  CREATE_FOOD_MUTATION,
  DELETE_FOOD_MUTATION,
  GET_LAST_MEAL_ENTRIES_QUERY,
  SEARCH_FOOD_BY_NAME_QUERY,
} from "../../utils/gql";
import type {
  DeleteFoodInput,
  GetAllMealEntryGraphQLResponse,
} from "../../utils/types";

export class FoodRepository implements IFoodRepository {
  async getUsedFood(): Promise<GetAllMealEntryGraphQLResponse> {
    return await axiosGraph(GET_LAST_MEAL_ENTRIES_QUERY);
  }
  async createFood(
    foodFormData: FoodFormDataInput
  ): Promise<CreateFoodGraphQLResponse> {
    return await axiosGraph(CREATE_FOOD_MUTATION, foodFormData);
  }

  async searchFood(searchFormDate: {
    name: string;
  }): Promise<SearchFoodGraphQLResponse> {
    return await axiosGraph(SEARCH_FOOD_BY_NAME_QUERY, searchFormDate);
  }

  async deleteFood(
    deleteFood: DeleteFoodInput
  ): Promise<DeleteFoodGraphQlResponse> {
    return await axiosGraph(DELETE_FOOD_MUTATION, deleteFood);
  }
}

export default new FoodRepository();
