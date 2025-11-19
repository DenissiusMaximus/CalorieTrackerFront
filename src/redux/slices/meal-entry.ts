import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {RootState} from "../store";
import type {MealEntryFull, MealEntryInput} from "../../utils/types";

interface MealEntryState {
    currentDate: string;
    selectedMealTypeId: number | null;
    mealEntry: MealEntryFull | null;
    loading: boolean;
    error: string | null;
}

const initialState: MealEntryState = {
    currentDate: new Date().toISOString().split("T")[0],
    selectedMealTypeId: null,
    mealEntry: null,
    loading: false,
    error: null,
};

const mealEntrySlice = createSlice({
    name: "mealEntry",
    initialState,
    reducers: {
        fetchMealEntries(state) {
            state.loading = true;
            state.error = null;
        },
        fetchMealEntriesFulfilled(state, action: PayloadAction<MealEntryFull>) {
            state.mealEntry = action.payload;
            state.loading = false;
            state.error = null;
        },
        fetchMealEntriesRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        setCurrentDate(state, action: PayloadAction<string>) {
            state.currentDate = action.payload;
        },
        setSelectedMealTypeId(state, action: PayloadAction<number | null>) {
            state.selectedMealTypeId = action.payload;
        },
        addMealEntry(state, _: PayloadAction<MealEntryInput>) {
            state.loading = true;
            state.error = null;
        },
        addMealEntryFulfilled(state) {
            state.loading = false;
        },
        addMealEntryRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        deleteMealEntry(state, _action: PayloadAction<number>) {
            state.loading = true;
            state.error = null;
        },
        deleteMealEntryFulfilled(state) {
            state.loading = false;
        },
        deleteMealEntryRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        loadAllFood: (state) => {
            state.loading = true;
            state.error = null;
        },
        loadAllFoodSuccess: (state, action: PayloadAction<MealEntryFull>) => {
            state.loading = false;
            state.mealEntry = action.payload;
        },
        loadAllFoodFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearFoods: (state) => {
            state.mealEntry = null;
            state.loading = false;
        }
    },
});

export const {
    fetchMealEntries,
    fetchMealEntriesFulfilled,
    fetchMealEntriesRejected,
    setCurrentDate,
    setSelectedMealTypeId,
    addMealEntry,
    addMealEntryFulfilled,
    addMealEntryRejected,
    deleteMealEntry,
    deleteMealEntryFulfilled,
    deleteMealEntryRejected,
    loadAllFood,
    loadAllFoodSuccess,
    loadAllFoodFailure,
    clearFoods
} = mealEntrySlice.actions;

export const selectCurrentDate = (state: RootState) =>
    state.mealEntry.currentDate;
export const selectMealTypeId = (state: RootState) =>
    state.mealEntry.selectedMealTypeId;
export const selectMealEntry = (state: RootState) => state.mealEntry.mealEntry;

export type MealEntryAction = ReturnType<
    (typeof mealEntrySlice.actions)[keyof typeof mealEntrySlice.actions]
>;

export default mealEntrySlice.reducer;
