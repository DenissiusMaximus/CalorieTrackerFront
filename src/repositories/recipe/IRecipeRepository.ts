import type { AddRecipeGraphQLResponse, RecipeInput } from "../../utils/types";

export interface IRecipeRepository {
  addRecipe(recipe: RecipeInput): Promise<AddRecipeGraphQLResponse>;
}
