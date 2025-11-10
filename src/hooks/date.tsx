import type { Dayjs } from "dayjs";
import {
  selectCurrentDate,
  setCurrentDate as setCurrentDateAction,
} from "../redux/slices/meal-entry.ts";
import { useAppDispatch, useAppSelector } from "./redux.tsx";
import dayjs from "dayjs";

const useDate = () => {
  const dispatch = useAppDispatch();
  const currentDate = useAppSelector(selectCurrentDate);

  const setCurrentDate = (date: Dayjs) => {
    const formattedDate = date.format("YYYY-MM-DD");

    if (currentDate === formattedDate) return;

    dispatch(setCurrentDateAction(formattedDate));
  };

  const nextDay = () => {
    const date = dayjs(currentDate).add(1, "day");
    setCurrentDate(date);
  };

  const previousDay = () => {
    const date = dayjs(currentDate).subtract(1, "day");
    setCurrentDate(date);
  };

  return { setCurrentDate, currentDate, nextDay, previousDay };
};

export default useDate;
