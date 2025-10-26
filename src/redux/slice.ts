import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {ModalId} from "../types.ts";
import dayjs from "dayjs";

interface MainState {
  modalId: ModalId[];
  currentDate: dayjs.Dayjs;
}

const initialState: MainState = {
  modalId: [],
  currentDate: dayjs()
};

const modalSlice = createSlice({
  name: "main",
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<ModalId>) => {
      const modalId = action.payload;

      state.modalId.push(modalId);
    },
    closeLastModal: (state) => {
      state.modalId.pop();
    },
    closeAllModals: (state) => {
      state.modalId = [];
    },
    setCurrentDate: (state, action: PayloadAction<dayjs.Dayjs>) => {
      state.currentDate = action.payload;
    }
  },
});

export const {openModal, closeLastModal, closeAllModals, setCurrentDate} = modalSlice.actions;

export const mainReducer = modalSlice.reducer;
