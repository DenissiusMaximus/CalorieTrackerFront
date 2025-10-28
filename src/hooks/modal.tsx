import {
  closeLastModal as closeLastModalAction,
  openModal as openModalAction,
} from "../redux/slices/modal.ts";
import type { ModalId } from "../utils/types.ts";
import { useAppDispatch } from "./redux.tsx";

const useModal = () => {
  const dispatch = useAppDispatch();

  const openModal = (modalId: ModalId) => {
    dispatch(openModalAction(modalId));
  };

  const closeModal = () => {
    dispatch(closeLastModalAction());
  };

  return { openModal, closeModal };
};

export default useModal;
