import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ModalId } from "../../utils/types.ts";
import type { RootState } from "../store.ts";

interface ModalPayload {
  modalId: ModalId;
  data?: any;
}

interface MainState {
  modals: ModalPayload[];
}

const initialState: MainState = {
  modals: [],
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<ModalPayload>) => {
      state.modals.push(action.payload);
    },
    closeLastModal: (state) => {
      state.modals.pop();
    },
    closeAllModals: (state) => {
      state.modals = [];
    },
  },
});

export const { openModal, closeLastModal, closeAllModals } = modalSlice.actions;
export type ModalAction = ReturnType<
  (typeof modalSlice.actions)[keyof typeof modalSlice.actions]
>;

export const selectModals = (state: RootState) => state.modal.modals;
export const selectCurrentModal = (state: RootState) => {
  const modals = state.modal.modals;
  return modals.length > 0 ? modals[modals.length - 1] : null;
};

export default modalSlice.reducer;
