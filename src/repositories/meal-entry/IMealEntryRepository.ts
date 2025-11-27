import type {
  AddMealEntryGraphQLResponse,
  DeleteMealEntryInput,
  GetAllMealEntryGraphQLResponse,
  GetMealEntriesGraphQLResponse,
  MealEntryInput,
} from "../../utils/types";

export interface IMealEntryRepository {
  getMealEntries(date: string): Promise<GetMealEntriesGraphQLResponse>;
  addMealEntry(mealEntry: MealEntryInput): Promise<AddMealEntryGraphQLResponse>;
  deleteMealEntry(mealEntry: DeleteMealEntryInput): Promise<void>;
  getAllFood(): Promise<GetAllMealEntryGraphQLResponse>;
}
