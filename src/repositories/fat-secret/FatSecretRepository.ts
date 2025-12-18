import { axiosGraph } from "../../utils/axios";
import { SEARCH_FOOD_AND_RECIPES_API_QUERY } from "../../utils/gql";
import type { SearchFoodAnrRecipesApiGraphQLResponse } from "../../utils/types";
import type { IFatSecretRepository } from "./IFatSecretRepository";

export class FatSecretRepository implements IFatSecretRepository {
  async search(query: string): Promise<SearchFoodAnrRecipesApiGraphQLResponse> {
    return await axiosGraph(SEARCH_FOOD_AND_RECIPES_API_QUERY, {
      search: query,
    });
  }
}

export default new FatSecretRepository();
