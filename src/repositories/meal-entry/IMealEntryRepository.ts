import type {
  AddMealEntryGraphQLResponse,
  MealEntryInput,
} from "../../utils/types";

export interface IMealEntryRepository {
  addMealEntry(mealEntry: MealEntryInput): Promise<AddMealEntryGraphQLResponse>;
}
