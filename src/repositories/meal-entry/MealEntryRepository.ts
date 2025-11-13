import {axiosGraph} from "../../utils/axios";
import {
    ADD_MEAL_ENTRY_MUTATION,
    DELETE_FOOD_MEAL_ENTRY_MUTATION,
    GET_MEAL_ENTRIES_BY_DATE_QUERY, GET_MEAL_ENTRY_BY_USER_QUERY,
} from "../../utils/gql";
import type {
    MealEntryInput,
    AddMealEntryGraphQLResponse,
    GetMealEntriesGraphQLResponse, GetAllMealEntryGraphQLResponse,
} from "../../utils/types";
import type {IMealEntryRepository} from "./IMealEntryRepository";

export class MealEntryRepository implements IMealEntryRepository {
    async getMealEntries(date: string): Promise<GetMealEntriesGraphQLResponse> {
        return await axiosGraph(GET_MEAL_ENTRIES_BY_DATE_QUERY, {date});
    }

    async addMealEntry(
        mealEntry: MealEntryInput
    ): Promise<AddMealEntryGraphQLResponse> {
        return await axiosGraph(ADD_MEAL_ENTRY_MUTATION, {mealEntry});
    }

    async deleteMealEntry(mealEntryId: number): Promise<void> {
        await axiosGraph(DELETE_FOOD_MEAL_ENTRY_MUTATION, {id: mealEntryId});
    }

    async getAllFood(): Promise<GetAllMealEntryGraphQLResponse> {
        return await axiosGraph<GetAllMealEntryGraphQLResponse>(
            GET_MEAL_ENTRY_BY_USER_QUERY
        );
    }
}

export default new MealEntryRepository();
