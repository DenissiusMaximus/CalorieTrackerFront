import type {
    AddMealEntryGraphQLResponse, GetAllMealEntryGraphQLResponse,
    GetMealEntriesGraphQLResponse,
    MealEntryInput,
} from "../../utils/types";

export interface IMealEntryRepository {
  getMealEntries(date: string): Promise<GetMealEntriesGraphQLResponse>;
  addMealEntry(mealEntry: MealEntryInput): Promise<AddMealEntryGraphQLResponse>;
  deleteMealEntry(mealEntryId: number): Promise<void>;
  getAllFood(): Promise<GetAllMealEntryGraphQLResponse>;
}
