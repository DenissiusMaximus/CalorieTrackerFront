import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {DeleteFoodGraphQlResponse, FoodFormData, FoodFormDataInput} from "../../utils/foodTypes.ts";
import type {RootState} from "../store.ts";

interface FoodState {
    loading: boolean;
    error: string | null;
    success: boolean;
    foods: FoodFormData[];
    searchAttempted: boolean;
    deleted: boolean;
}

const initialState: FoodState = {
    loading: false,
    error: null,
    success: false,
    foods: [],
    searchAttempted: false,
    deleted: false
};

export interface DeleteState {
    foodItemId: number
}

const foodSlice = createSlice({
    name: "food",
    initialState,
    reducers: {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        createFoodRequest: (state, _action: PayloadAction<FoodFormDataInput>) => {
            state.loading = true;
            state.error = null;
            state.success = false;
        },
        createFoodSuccess: (state, action: PayloadAction<FoodFormData>) => {
            state.loading = false;
            state.success = true;
            state.foods.push(action.payload);
        },
        createFoodFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
            state.success = false;
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        searchFoodRequest: (state, _action: PayloadAction<string>) => {
            state.loading = true;
            state.error = null;
            state.success = false;
        },
        searchFoodSuccess: (state, action: PayloadAction<FoodFormData>) => {
            state.loading = false;
            state.success = true;
            state.searchAttempted = true;
            if (action.payload != null && Array.isArray(action.payload)) {
                state.foods = action.payload;
            }
        },
        searchFoodFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
            state.success = false;
        },
        clearSearchFoods: (state) => {
            state.foods = [];
            state.success = false;
            state.loading = false;
            state.searchAttempted = false;
        },
        clearSuccess: (state) => {
            state.success = false;
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        searchFood(state, _action: PayloadAction<string>) {
            state.loading = true;
            state.error = null;
        },
        searchFoodFulfilled(state, action: PayloadAction<FoodFormData[] | null>) {
            state.loading = false;
            state.foods = action.payload || [];
        },
        searchFoodRejected(state, action: PayloadAction<string>) {
            state.loading = false;
            state.error = action.payload;
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        deleteFoodRequest: (state, _action: PayloadAction<DeleteState>) => {
            state.loading = true;
            state.error = null;
            state.deleted = false;
        },
        deleteFoodSuccess: (state, action: PayloadAction<DeleteFoodGraphQlResponse>) => {
            state.loading = false;
            state.error = null;
            state.foods = state.foods.filter(f => f.foodItem.id !== action.payload.foodItemFull.deleteFoodItemFull.foodItem.id);
            state.deleted = true;
        },
        deleteFoodRejected: (state, action: PayloadAction<string>) => {
            state.deleted = false;
            state.loading = false;
            state.error = action.payload;
        },
        clearDeleteStatus: (state) => {
            state.deleted = false;
        }
    },
});

export const {
    createFoodRequest,
    createFoodSuccess,
    createFoodFailure,
    searchFoodRequest,
    searchFoodSuccess,
    searchFoodFailure,
    clearSearchFoods,
    clearSuccess,
    searchFood,
    searchFoodFulfilled,
    searchFoodRejected,
    deleteFoodSuccess,
    deleteFoodRequest,
    deleteFoodRejected,
    clearDeleteStatus
} = foodSlice.actions;
export type FoodAction = ReturnType<
    (typeof foodSlice.actions)[keyof typeof foodSlice.actions]
>;
export const selectFoods = (state: RootState) => state.food.foods;
export const selectFoodLoading = (state: RootState) => state.food.loading;
export default foodSlice.reducer;
