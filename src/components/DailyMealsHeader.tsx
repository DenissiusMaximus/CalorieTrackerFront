import useModal from "../hooks/modal.tsx";
import Copy from "../assets/copy.svg";
import {ModalId} from "../utils/types.ts";
import Plus from "../assets/plus.svg?react";

const DailyMealsHeader = () => {
  const {openModal} = useModal();
  return (
      <>
        <div className={`flex flex-row items-center justify-between mt-5 mb-4`}>
          <div className={`flex flex-row gap-4 items-center`}>
            <span className={`text-xl text-[#353439]`}>Daily Meals</span>
            <button
                className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300">
              <img src={Copy} alt="Back" className="w-[20px] h-[20px]"/>
            </button>
          </div>
          <div>
            <button
                className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300"
                onClick={() => openModal(ModalId.AddMealType)}
            >
              {/*TODO щоб все було так само*/}
              <Plus className="w-[20px] h-[20px] text-[#525252]"/>
            </button>
          </div>
        </div>
      </>
  );
};

export default DailyMealsHeader;