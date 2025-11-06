import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { MealEntryInput } from "../../utils/types";

interface MealEntryState {
  currentDate: string;
  selectedMealTypeId: number | null;
  loading: boolean;
  error: string | null;
}

const initialState: MealEntryState = {
  currentDate: new Date().toISOString().split("T")[0],
  selectedMealTypeId: null,
  loading: false,
  error: null,
};

const mealEntrySlice = createSlice({
  name: "mealEntry",
  initialState,
  reducers: {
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
  },
});

export const {
  setCurrentDate,
  setSelectedMealTypeId,
  addMealEntry,
  addMealEntryFulfilled,
  addMealEntryRejected,
} = mealEntrySlice.actions;
export const selectCurrentDate = (state: RootState) =>
  state.mealEntry.currentDate;
export const selectMealTypeId = (state: RootState) =>
  state.mealEntry.selectedMealTypeId;

export type MealEntryAction = ReturnType<
  (typeof mealEntrySlice.actions)[keyof typeof mealEntrySlice.actions]
>;

export default mealEntrySlice.reducer;
