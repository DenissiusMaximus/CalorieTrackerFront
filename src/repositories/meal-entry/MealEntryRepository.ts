import { axiosGraph } from "../../utils/axios";
import {
  ADD_MEAL_ENTRY_MUTATION,
  DELETE_FOOD_MEAL_ENTRY_MUTATION,
  GET_MEAL_ENTRIES_BY_DATE_QUERY,
  GET_LAST_MEAL_ENTRIES_QUERY,
  DELETE_RECIPE_MEAL_ENTRY_MUTATION,
  ADD_MEAL_ENTRY_API_MUTATION,
} from "../../utils/gql";
import type {
  MealEntryInput,
  AddMealEntryGraphQLResponse,
  GetMealEntriesGraphQLResponse,
  GetAllMealEntryGraphQLResponse,
  DeleteMealEntryInput,
} from "../../utils/types";
import { MealEntryType } from "../../utils/types";
import type { IMealEntryRepository } from "./IMealEntryRepository";

export class MealEntryRepository implements IMealEntryRepository {
  async getMealEntries(date: string): Promise<GetMealEntriesGraphQLResponse> {
    return await axiosGraph(GET_MEAL_ENTRIES_BY_DATE_QUERY, { date });
  }

  async addMealEntry(
    mealEntry: MealEntryInput
  ): Promise<AddMealEntryGraphQLResponse> {
    if (
      mealEntry.type === MealEntryType.FoodApi ||
      mealEntry.type === MealEntryType.RecipeApi
    ) {
      return await axiosGraph(ADD_MEAL_ENTRY_API_MUTATION, {
        mealTypeId: mealEntry.mealTypeId,
        fatSecretId: mealEntry.itemId,
        foodType:
          mealEntry.type === MealEntryType.FoodApi ? "FOOD_ITEM" : "RECIPE",
        weightGrams: mealEntry.weightGrams,
        consumedAt: mealEntry.consumedAt.split("T")[0],
      });
    }

    return await axiosGraph(ADD_MEAL_ENTRY_MUTATION, {
      mealEntry: {
        mealTypeId: mealEntry.mealTypeId,
        weightGrams: mealEntry.weightGrams,
        consumedAt: mealEntry.consumedAt,
        foodItemId:
          mealEntry.type === MealEntryType.Food ? mealEntry.itemId : undefined,
        recipeId:
          mealEntry.type === MealEntryType.Recipe
            ? mealEntry.itemId
            : undefined,
      },
    });
  }

  async deleteMealEntry(mealEntry: DeleteMealEntryInput): Promise<void> {
    const mutation =
      mealEntry.type === MealEntryType.Food
        ? DELETE_FOOD_MEAL_ENTRY_MUTATION
        : DELETE_RECIPE_MEAL_ENTRY_MUTATION;
    await axiosGraph(mutation, { id: mealEntry.id });
  }

  async getAllFood(): Promise<GetAllMealEntryGraphQLResponse> {
    return await axiosGraph<GetAllMealEntryGraphQLResponse>(
      GET_LAST_MEAL_ENTRIES_QUERY
    );
  }
}

export default new MealEntryRepository();
