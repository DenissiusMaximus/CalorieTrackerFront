import type { Dayjs } from "dayjs";
import { setCurrentDate as setCurrentDateAction } from "../redux/slices/modal.ts";
import { useAppDispatch } from "./redux.tsx";

const useDate = () => {
  const dispatch = useAppDispatch();

  const setCurrentDate = (date: Dayjs) => {
    dispatch(setCurrentDateAction(date.toISOString()));
  };

  return { setCurrentDate };
};

export default useDate;
