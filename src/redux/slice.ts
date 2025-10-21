import {createSlice} from "@reduxjs/toolkit";

interface MainState {
    modalId: string | null;
}

const initialState: MainState = {
    modalId: null,
};

const mainSlice = createSlice({
    name: 'main', initialState, reducers: {
        openModal: (state) => {
            state.modalId = "add";
        },
        closeModal: (state) => {
            state.modalId = null;
        }
    }
});

export const mainActions = mainSlice.actions;

export const mainReducer = mainSlice.reducer;