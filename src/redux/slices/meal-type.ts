import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MealType, MealTypeInput } from "../../utils/types";
import type { RootState } from "../store";

interface MealTypeState {
  mealTypes: MealType[];
  loading: boolean;
  error: string | null;
}

const initialState: MealTypeState = {
  mealTypes: [],
  loading: false,
  error: null,
};

const mealTypeSlice = createSlice({
  name: "mealType",
  initialState,
  reducers: {
    fetchMealTypes(state) {
      state.loading = true;
      state.error = null;
    },
    fetchMealTypesFulfilled(state, action: PayloadAction<MealType[]>) {
      state.mealTypes = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchMealTypesRejected(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    addMealType(state, _action: PayloadAction<MealTypeInput>) {
      state.loading = true;
      state.error = null;
    },
    addMealTypeFulfilled(state, action: PayloadAction<MealType>) {
      state.mealTypes.push(action.payload);
      state.loading = false;
      state.error = null;
    },
    addMealTypeRejected(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    updateMealType(state, _action: PayloadAction<MealTypeInput>) {
      state.loading = true;
      state.error = null;
    },
    updateMealTypeFulfilled(state, action: PayloadAction<MealType>) {
      const index = state.mealTypes.findIndex(
        (mt) => mt.id === action.payload.id
      );

      if (index !== -1) {
        state.mealTypes[index] = action.payload;
      }

      state.loading = false;
      state.error = null;
    },
    updateMealTypeRejected(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    deleteMealType(state, _action: PayloadAction<number>) {
      state.loading = true;
      state.error = null;
    },
    deleteMealTypeFulfilled(state, action: PayloadAction<MealType>) {
      state.mealTypes = state.mealTypes.filter(
        (mt) => mt.id !== action.payload.id
      );
      state.loading = false;
      state.error = null;
    },
    deleteMealTypeRejected(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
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
} = mealTypeSlice.actions;

export type MealTypeAction = ReturnType<
  (typeof mealTypeSlice.actions)[keyof typeof mealTypeSlice.actions]
>;

export const selectMealTypes = (state: RootState) => state.mealType.mealTypes;

export default mealTypeSlice.reducer;
