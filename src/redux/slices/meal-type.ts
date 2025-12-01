import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  ActionStatus,
  type MealType,
  type MealTypeInput,
  type StatusState,
} from "../../utils/types";
import type { RootState } from "../store";

interface MealTypeState extends StatusState {
  mealTypes: MealType[];
}

const initialState: MealTypeState = {
  mealTypes: [],
  fetchStatus: ActionStatus.Idle,
  mutateStatus: ActionStatus.Idle,
  error: null,
};

const mealTypeSlice = createSlice({
  name: "mealType",
  initialState,
  reducers: {
    fetchMealTypes(state) {
      state.fetchStatus = ActionStatus.Loading;
      state.error = null;
    },
    fetchMealTypesFulfilled(state, action: PayloadAction<MealType[]>) {
      state.fetchStatus = ActionStatus.Success;
      state.mealTypes = action.payload;
      state.error = null;
    },
    fetchMealTypesRejected(state, action: PayloadAction<string>) {
      state.fetchStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    addMealType(state, _action: PayloadAction<MealTypeInput>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    addMealTypeFulfilled(state, action: PayloadAction<MealType>) {
      state.mutateStatus = ActionStatus.Success;
      state.mealTypes.push(action.payload);
      state.error = null;
    },
    addMealTypeRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    updateMealType(state, _action: PayloadAction<MealTypeInput>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    updateMealTypeFulfilled(state, action: PayloadAction<MealType>) {
      const index = state.mealTypes.findIndex(
        (mt) => mt.id === action.payload.id
      );

      if (index !== -1) {
        state.mealTypes[index] = action.payload;
      }

      state.mutateStatus = ActionStatus.Success;
      state.error = null;
    },
    updateMealTypeRejected(state, action: PayloadAction<string>) {
      state.mutateStatus = ActionStatus.Error;
      state.error = action.payload;
    },
    deleteMealType(state, _action: PayloadAction<number>) {
      state.mutateStatus = ActionStatus.Loading;
      state.error = null;
    },
    deleteMealTypeFulfilled(state, action: PayloadAction<MealType>) {
      state.mealTypes = state.mealTypes.filter(
        (mt) => mt.id !== action.payload.id
      );
      state.mutateStatus = ActionStatus.Success;
      state.error = null;
    },
    deleteMealTypeRejected(state, action: PayloadAction<string>) {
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
  fetchMealTypes,
  fetchMealTypesFulfilled,
  fetchMealTypesRejected,
  addMealType,
  addMealTypeFulfilled,
  addMealTypeRejected,
  updateMealType,
  updateMealTypeFulfilled,
  updateMealTypeRejected,
  deleteMealType,
  deleteMealTypeFulfilled,
  deleteMealTypeRejected,
  resetFetchStatus,
  resetMutateStatus,
} = mealTypeSlice.actions;

export type MealTypeAction = ReturnType<
  (typeof mealTypeSlice.actions)[keyof typeof mealTypeSlice.actions]
>;

export const selectMealTypes = (state: RootState) => state.mealType.mealTypes;
export const selectMealTypeFetchStatus = (state: RootState) =>
  state.mealType.fetchStatus;
export const selectMealTypeMutateStatus = (state: RootState) =>
  state.mealType.mutateStatus;

export default mealTypeSlice.reducer;
