import type {
    CreateFoodGraphQLResponse, DeleteFoodGraphQlResponse,
    FoodFormDataInput,
    SearchFoodGraphQLResponse
} from "../../utils/foodTypes.ts";
import type {DeleteState} from "../../redux/slices/food.ts";

export interface IFoodRepository {
    createFood(foodFormData: FoodFormDataInput): Promise<CreateFoodGraphQLResponse>;

    searchFood(searchFormDate: { name: string }): Promise<SearchFoodGraphQLResponse>;

    deleteFood(deleteFoodDate: DeleteState): Promise<DeleteFoodGraphQlResponse>;
}