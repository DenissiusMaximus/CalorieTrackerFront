import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import {
  ActionStatus,
  type DeleteMealEntryInput,
  type MealEntryFull,
  type MealEntryInput,
  type StatusState,
} from "../../utils/types";

interface MealEntryState extends StatusState {
  currentDate: string;
  selectedMealTypeId: number | null;
  mealEntry: MealEntryFull | null;
}

const initialState: MealEntryState = {
  currentDate: new Date().toISOString().split("T")[0],
  selectedMealTypeId: null,
  mealEntry: null,
  fetchStatus: ActionStatus.Idle,
  mutateStatus: ActionStatus.Idle,
  error: null,
};

const mealEntrySlice = createSlice({
  name: "mealEntry",
  initialState,
  reducers: {
    fetchMealEntries(state) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    fetchMealEntriesFulfilled(state, action: PayloadAction<MealEntryFull>) {
      state.fetchStatus = ActionStatus.Success;
      state.mealEntry = action.payload;
      state.error = null;
    },
    fetchMealEntriesRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    setCurrentDate(state, action: PayloadAction<string>) {
      state.currentDate = action.payload;
    },
    setSelectedMealTypeId(state, action: PayloadAction<number | null>) {
      state.selectedMealTypeId = action.payload;
    },
    addMealEntry(state, _: PayloadAction<MealEntryInput>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    addMealEntryFulfilled(state) {
      state.mutateStatus = ActionStatus.Success;
    },
    addMealEntryRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    deleteMealEntry(state, _action: PayloadAction<DeleteMealEntryInput>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    deleteMealEntryFulfilled(state) {
      state.mutateStatus = ActionStatus.Success;
    },
    deleteMealEntryRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    resetFetchStatus: (state) => {
      state.fetchStatus = ActionStatus.Idle;
    },
    resetMutateStatus: (state) => {
      state.mutateStatus = ActionStatus.Idle;
    },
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
  resetFetchStatus,
  resetMutateStatus,
} = mealEntrySlice.actions;

export const selectCurrentDate = (state: RootState) =>
  state.mealEntry.currentDate;
export const selectMealTypeId = (state: RootState) =>
  state.mealEntry.selectedMealTypeId;
export const selectMealEntry = (state: RootState) => state.mealEntry.mealEntry;
export const selectMealEntryFetchStatus = (state: RootState) =>
  state.mealEntry.fetchStatus;
export const selectMealEntryMutateStatus = (state: RootState) =>
  state.mealEntry.mutateStatus;

export type MealEntryAction = ReturnType<
  (typeof mealEntrySlice.actions)[keyof typeof mealEntrySlice.actions]
>;

export default mealEntrySlice.reducer;
