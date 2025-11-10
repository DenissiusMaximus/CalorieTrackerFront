import {
  closeLastModal as closeLastModalAction,
  openModal as openModalAction,
  selectCurrentModal,
} from "../redux/slices/modal.ts";
import type { ModalId } from "../utils/types.ts";
import { useAppDispatch, useAppSelector } from "./redux.tsx";

interface ModalHook<T = any> {
  openModal(id: ModalId, data?: T): void;
  closeModal: () => void;
  currentModal: { modalId: ModalId; data?: T } | null;
  data: T | undefined;
}

function useModal<T>(): ModalHook<T> {
  const dispatch = useAppDispatch();
  const currentModal = useAppSelector(selectCurrentModal);
  const data = currentModal?.data as T | undefined;

  const openModal = (id: ModalId, data?: T) => {
    dispatch(openModalAction({ modalId: id, data }));
  };

  const closeModal = () => {
    dispatch(closeLastModalAction());
  };

  return { openModal, closeModal, currentModal, data };
}

export default useModal;
