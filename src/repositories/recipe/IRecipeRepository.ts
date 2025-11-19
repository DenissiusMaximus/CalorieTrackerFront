import type {
  AddRecipeGraphQLResponse,
  DeleteRecipeGraphQLResponse,
  GetRecipesGraphQLResponse,
  RecipeInput,
} from "../../utils/types";

export interface IRecipeRepository {
  addRecipe(recipe: RecipeInput): Promise<AddRecipeGraphQLResponse>;
  getRecipes(): Promise<GetRecipesGraphQLResponse>;
  deleteRecipe(recipeId: number): Promise<DeleteRecipeGraphQLResponse>;
}
