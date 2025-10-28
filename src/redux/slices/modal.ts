import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ModalId } from "../../utils/types.ts";
import dayjs from "dayjs";
import type { RootState } from "../store.ts";

interface MainState {
  modalId: ModalId[];
  currentDate: string;
}

const initialState: MainState = {
  modalId: [],
  currentDate: dayjs().toISOString(),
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
    setCurrentDate: (state, action: PayloadAction<string>) => {
      state.currentDate = action.payload;
    },
  },
});

export const { openModal, closeLastModal, closeAllModals, setCurrentDate } =
  modalSlice.actions;

export const selectModalId = (state: RootState) => state.modal.modalId;
export const selectCurrentDate = (state: RootState) => state.modal.currentDate;

export default modalSlice.reducer;
