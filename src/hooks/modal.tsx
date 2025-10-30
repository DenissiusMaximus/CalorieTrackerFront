import {
  closeLastModal as closeLastModalAction,
  openModal as openModalAction,
} from "../redux/slices/modal.ts";
import type { ModalId } from "../utils/types.ts";
import { useAppDispatch } from "./redux.tsx";

const useModal = () => {
  const dispatch = useAppDispatch();

  const openModal = (id: ModalId, data?: any) => {
    dispatch(openModalAction({ modalId: id, data }));
  };

  const closeModal = () => {
    dispatch(closeLastModalAction());
  };

  return { openModal, closeModal };
};

export default useModal;
