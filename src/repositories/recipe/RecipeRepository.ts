import { axiosGraph } from "../../utils/axios";
import {
  ADD_RECIPE_MUTATION,
  DELETE_RECIPE_MUTATION,
  GET_RECIPE_QUERY,
  GET_RECIPES_QUERY,
  SEARCH_RECIPES_QUERY,
  UPDATE_RECIPE_MUTATION,
} from "../../utils/gql";
import type {
  RecipeInput,
  AddRecipeGraphQLResponse,
  GetRecipesGraphQLResponse,
  DeleteRecipeGraphQLResponse,
  GetRecipeGraphQLResponse,
  UpdateRecipeInput,
  UpdateRecipeGraphQLResponse,
} from "../../utils/types";
import type { IRecipeRepository } from "./IRecipeRepository";

export class RecipeRepository implements IRecipeRepository {
  async addRecipe(recipe: RecipeInput): Promise<AddRecipeGraphQLResponse> {
    return await axiosGraph(ADD_RECIPE_MUTATION, { recipe });
  }

  async getRecipe(id: number): Promise<GetRecipeGraphQLResponse> {
    return await axiosGraph(GET_RECIPE_QUERY, { id });
  }

  async getRecipes(): Promise<GetRecipesGraphQLResponse> {
    return await axiosGraph(GET_RECIPES_QUERY);
  }

  async searchRecipes(search: string): Promise<GetRecipesGraphQLResponse> {
    return await axiosGraph(SEARCH_RECIPES_QUERY, { search });
  }

  async updateRecipe(
    recipe: UpdateRecipeInput
  ): Promise<UpdateRecipeGraphQLResponse> {
    return await axiosGraph(UPDATE_RECIPE_MUTATION, { recipe });
  }

  async deleteRecipe(recipeId: number): Promise<DeleteRecipeGraphQLResponse> {
    return await axiosGraph(DELETE_RECIPE_MUTATION, { recipeId });
  }
}

export default new RecipeRepository();
