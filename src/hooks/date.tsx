import {useDispatch} from "react-redux";
import type {Dayjs} from "dayjs";
import {setCurrentDate as sCurrDate} from "../redux/slice.ts";

const useDate = () => {
    const dispatch = useDispatch();

    const setCurrentDate = (date: Dayjs) => {
        dispatch(sCurrDate(date));
    }

    return {setCurrentDate};
}

export default useDate;
