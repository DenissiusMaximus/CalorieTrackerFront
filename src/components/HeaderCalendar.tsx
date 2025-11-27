import ArrowButton from "./ArrowButton.tsx";
import Calendar from "../assets/calendar.svg?react";
import useModal from "../hooks/modal.tsx";
import {ModalId} from "../utils/types.ts";
import dayjs from "dayjs";
import useDate from "../hooks/date.tsx";
import {useEffect} from "react";
import {useAppDispatch} from "../hooks/redux.tsx";
import {getCalorieLimit} from "../redux/slices/auth.ts";

const HeaderCalendar = () => {
    const {openModal} = useModal();
    const {currentDate, nextDay, previousDay} = useDate();
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(getCalorieLimit(dayjs(currentDate).format("YYYY-MM-DDT23:59:59")));
    }, [currentDate]);


    return (
        <>
            <div className={`flex justify-center items-center space-x-2`}>
                <ArrowButton onClick={previousDay}/>
                <button
                    className="top-1/2 left-0 w-auto h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300 space-x-2 p-3"
                    onClick={() => openModal(ModalId.Calendar)}
                >
                    <Calendar className="w-[25px] h-[25px]"/>
                    <div className="text-xs font-semibold text-gray-600">
                        {dayjs(currentDate).format("D MMMM, YYYY")}
                    </div>
                </button>
                <ArrowButton className="scale-x-[-1]" onClick={nextDay}/>
            </div>
        </>
    );
};

export default HeaderCalendar;
