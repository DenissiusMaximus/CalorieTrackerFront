import type {
  AddMealTypeGraphQLResponse,
  DeleteMealTypeGraphQLResponse,
  GetMealTypesGraphQLResponse,
  MealTypeInput,
  UpdateMealTypeGraphQLResponse,
} from "../../utils/types";

export interface IMealTypeRepository {
  getMealTypes(): Promise<GetMealTypesGraphQLResponse>;
  addMealType(mealType: MealTypeInput): Promise<AddMealTypeGraphQLResponse>;
  updateMealType(
    mealType: MealTypeInput
  ): Promise<UpdateMealTypeGraphQLResponse>;
  deleteMealType(id: number): Promise<DeleteMealTypeGraphQLResponse>;
}
