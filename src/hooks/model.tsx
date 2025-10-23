import { useDispatch } from "react-redux";
import { openModal as om, closeModal as cm } from "../redux/slice";

const useModal = () => {
  const dispatch = useDispatch();

  const openModal = (modalId: string) => {
    dispatch(om(modalId));
  };

  const closeModal = () => {
    dispatch(cm());
  };

  return { openModal, closeModal };
};

export default useModal;
