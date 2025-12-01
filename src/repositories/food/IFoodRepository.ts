import type {
  CreateFoodGraphQLResponse,
  DeleteFoodGraphQlResponse,
  FoodFormDataInput,
  SearchFoodGraphQLResponse,
} from "../../utils/foodTypes.ts";
import type {
  DeleteFoodInput,
  GetAllMealEntryGraphQLResponse,
} from "../../utils/types.ts";

export interface IFoodRepository {
  getUsedFood(): Promise<GetAllMealEntryGraphQLResponse>;
  createFood(
    foodFormData: FoodFormDataInput
  ): Promise<CreateFoodGraphQLResponse>;

  searchFood(searchFormDate: {
    name: string;
  }): Promise<SearchFoodGraphQLResponse>;

  deleteFood(deleteFood: DeleteFoodInput): Promise<DeleteFoodGraphQlResponse>;
}
