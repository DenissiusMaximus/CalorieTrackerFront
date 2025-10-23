import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

interface MainState {
    modalId: string | null;
}

const initialState: MainState = {
    modalId: null,
};

const modalSlice = createSlice({
    name: 'main', initialState, reducers: {
        openModal: (state, action: PayloadAction<string>) => {
            state.modalId = action.payload;
        },
        closeModal: (state) => {
            state.modalId = null;
        }
    }
});

export const modalActions = modalSlice.actions;

export const mainReducer = modalSlice.reducer;