import { axiosGraph } from "../../utils/axios";
import { ADD_RECIPE_MUTATION } from "../../utils/gql";
import type { RecipeInput, AddRecipeGraphQLResponse } from "../../utils/types";
import type { IRecipeRepository } from "./IRecipeRepository";

export class RecipeRepository implements IRecipeRepository {
  async addRecipe(recipe: RecipeInput): Promise<AddRecipeGraphQLResponse> {
    return await axiosGraph(ADD_RECIPE_MUTATION, { recipe });
  }
}

export default new RecipeRepository();
