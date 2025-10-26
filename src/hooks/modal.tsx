import {useDispatch} from "react-redux";
import {closeLastModal as cModal, openModal as oModal} from "../redux/slice";
import type {ModalId} from "../types.ts";

const useModal = () => {
    const dispatch = useDispatch();

    const openModal = (modalId: ModalId) => {
        dispatch(oModal(modalId));
    };

    const closeModal = () => {
        dispatch(cModal());
    };

    return {openModal, closeModal};
};

export default useModal;
