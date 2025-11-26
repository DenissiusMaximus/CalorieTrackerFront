import type {
  AddRecipeGraphQLResponse,
  DeleteRecipeGraphQLResponse,
  GetRecipeGraphQLResponse,
  GetRecipesGraphQLResponse,
  RecipeInput,
  UpdateRecipeGraphQLResponse,
  UpdateRecipeInput,
} from "../../utils/types";

export interface IRecipeRepository {
  addRecipe(recipe: RecipeInput): Promise<AddRecipeGraphQLResponse>;
  getRecipe(id: number): Promise<GetRecipeGraphQLResponse>;
  getRecipes(): Promise<GetRecipesGraphQLResponse>;
  searchRecipes(search: string): Promise<GetRecipesGraphQLResponse>;
  updateRecipe(recipe: UpdateRecipeInput): Promise<UpdateRecipeGraphQLResponse>;
  deleteRecipe(recipeId: number): Promise<DeleteRecipeGraphQLResponse>;
}
