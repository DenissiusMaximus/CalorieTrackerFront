import type {
    CreateFoodGraphQLResponse,
    FoodFormDataInput,
    SearchAllFoodGraphQLResponse,
    SearchFoodGraphQLResponse
} from "../../utils/foodTypes.ts";

export interface IFoodRepository {
    createFood(foodFormData: FoodFormDataInput): Promise<CreateFoodGraphQLResponse>;

    searchFood(searchFormDate: { name: string }): Promise<SearchFoodGraphQLResponse>;

    getAllFood(): Promise<SearchAllFoodGraphQLResponse>;
}