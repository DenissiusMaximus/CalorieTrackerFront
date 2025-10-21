import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface MainState {
    modalId: string | null;
}

const initialState: MainState = {
    modalId: null,
};

const mainSlice = createSlice({
    name: 'main', initialState, reducers: {
        openModal: (state, action: PayloadAction<string>) => {
            state.modalId = action.payload;
        },
        closeModal: (state) => {
            state.modalId = null;
        }
    }
});

export const mainActions = mainSlice.actions;

export const mainReducer = mainSlice.reducer;