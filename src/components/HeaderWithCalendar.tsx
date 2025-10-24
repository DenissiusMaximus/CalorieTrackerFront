import Arrow from "../assets/arrow.svg";
import Calendar from "../assets/calendar.svg";
import useModal from "../hooks/modal.tsx";
import {ModalId} from "../types";
import {useSelector} from "react-redux";
import type {RootState} from "../redux/store.ts";

export const HeaderWithCalendar = () => {
  return (
    <>
      <div className={`flex justify-center items-center space-x-2`}>
        <div>
          <HeadersArrow />
        </div>
        <div>
          <HeadersCalendar />
        </div>
        <div className={`scale-x-[-1]`}>
          <HeadersArrow />
        </div>
      </div>
    </>
  );
};

const HeadersArrow = () => {
  return (
    <div className="">
      <button className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300">
        <img src={Arrow} alt="Back" className="w-[30px] h-[30px]" />
      </button>
    </div>
  );
};

const HeadersCalendar = () => {
  const { openModal } = useModal();
const currentDate = useSelector((state: RootState) => state.currentDate);

  return (
    <div className="">
      <button
        className="top-1/2 left-0 w-auto h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300 space-x-2 p-3"
        onClick={() => openModal(ModalId.Calendar)}
      >
        <img src={Calendar} alt="Back" className="w-[25px] h-[25px]" />
        <div className="text-xs font-semibold text-gray-600">
            {currentDate.format("D MMMM, YYYY")}
        </div>
      </button>
    </div>
  );
};
