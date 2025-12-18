import type { SearchFoodAnrRecipesApiGraphQLResponse } from "../../utils/types";

export interface IFatSecretRepository {
  search(query: string): Promise<SearchFoodAnrRecipesApiGraphQLResponse>;
}
