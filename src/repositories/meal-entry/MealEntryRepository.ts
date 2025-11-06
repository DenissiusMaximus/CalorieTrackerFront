import { axiosGraph } from "../../utils/axios";
import { ADD_MEAL_ENTRY_MUTATION } from "../../utils/gql";
import type {
  MealEntryInput,
  AddMealEntryGraphQLResponse,
} from "../../utils/types";
import type { IMealEntryRepository } from "./IMealEntryRepository";

export class MealEntryRepository implements IMealEntryRepository {
  async addMealEntry(
    mealEntry: MealEntryInput
  ): Promise<AddMealEntryGraphQLResponse> {
    return await axiosGraph(ADD_MEAL_ENTRY_MUTATION, { mealEntry });
  }
}

export default new MealEntryRepository();
