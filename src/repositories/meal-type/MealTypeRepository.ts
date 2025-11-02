import { axiosGraph } from "../../utils/axios";
import {
  ADD_MEAL_TYPE_MUTATION,
  DELETE_MEAL_TYPE_MUTATION,
  GET_MEAL_TYPES_QUERY,
  UPDATE_MEAL_TYPE_MUTATION,
} from "../../utils/gql";
import type {
  AddMealTypeGraphQLResponse,
  DeleteMealTypeGraphQLResponse,
  GetMealTypesGraphQLResponse,
  MealTypeInput,
  UpdateMealTypeGraphQLResponse,
} from "../../utils/types";
import type { IMealTypeRepository } from "./IMealTypeRepository";

export class MealTypeRepository implements IMealTypeRepository {
  async getMealTypes(): Promise<GetMealTypesGraphQLResponse> {
    return await axiosGraph(GET_MEAL_TYPES_QUERY);
  }
  async addMealType(
    mealType: MealTypeInput
  ): Promise<AddMealTypeGraphQLResponse> {
    return await axiosGraph(ADD_MEAL_TYPE_MUTATION, { name: mealType.name });
  }
  async updateMealType(
    mealType: MealTypeInput
  ): Promise<UpdateMealTypeGraphQLResponse> {
    return await axiosGraph(UPDATE_MEAL_TYPE_MUTATION, { mealType });
  }
  async deleteMealType(id: number): Promise<DeleteMealTypeGraphQLResponse> {
    return await axiosGraph(DELETE_MEAL_TYPE_MUTATION, { id });
  }
}

export default new MealTypeRepository();
