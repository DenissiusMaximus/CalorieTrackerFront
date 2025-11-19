import { axiosGraph } from "../../utils/axios";
import {
  ADD_RECIPE_MUTATION,
  DELETE_RECIPE_MUTATION,
  GET_RECIPES_QUERY,
} from "../../utils/gql";
import type {
  RecipeInput,
  AddRecipeGraphQLResponse,
  GetRecipesGraphQLResponse,
  DeleteRecipeGraphQLResponse,
} from "../../utils/types";
import type { IRecipeRepository } from "./IRecipeRepository";

export class RecipeRepository implements IRecipeRepository {
  async addRecipe(recipe: RecipeInput): Promise<AddRecipeGraphQLResponse> {
    return await axiosGraph(ADD_RECIPE_MUTATION, { recipe });
  }
  async getRecipes(): Promise<GetRecipesGraphQLResponse> {
    return await axiosGraph(GET_RECIPES_QUERY);
  }
  async deleteRecipe(recipeId: number): Promise<DeleteRecipeGraphQLResponse> {
    return await axiosGraph(DELETE_RECIPE_MUTATION, { recipeId });
  }
}

export default new RecipeRepository();
