import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {ModalId} from "../types.ts";
import dayjs from "dayjs";

interface MainState {
    modalId: ModalId | null;
    currentDate: dayjs.Dayjs;
}

const initialState: MainState = {
    modalId: null,
    currentDate: dayjs()
};

const modalSlice = createSlice({
    name: "main",
    initialState,
    reducers: {
        openModal: (state, action: PayloadAction<ModalId>) => {
            state.modalId = action.payload;
        },
        closeModal: (state) => {
            state.modalId = null;
        },
        setCurrentDate: (state, action: PayloadAction<dayjs.Dayjs>) => {
            state.currentDate = action.payload;
        }
    },
});

export const {openModal, closeModal, setCurrentDate} = modalSlice.actions;

export const mainReducer = modalSlice.reducer;
