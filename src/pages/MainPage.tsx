import Protein from "../assets/protein.svg";
import Carbs from "../assets/carbs.svg";
import Fats from "../assets/fats.svg";
import Copy from "../assets/copy.svg";
import Plus from "../assets/plus.svg?react";
import PlusWhite from "../assets/plus_white.svg";
import Fire from "../assets/fire.svg";

import {NutritionCard} from "../components/NutritionCard.tsx";
import {HeaderWithCalendar} from "../components/HeaderWithCalendar.tsx";
import {DailyCalorieProgressBar} from "../components/DailyCalorieProgressBar.tsx";

export const MainPage = () => {
    return <>
        <div className="">
            <div className="mt-3 space-y-[30px]">
                <HeaderWithCalendar/>

                <DailyCalorieProgressBar caloriesEntered={1200} caloriesTotal={2200}/>

                <div className="flex justify-between items-center w-full gap-4">
                    <NutritionCard name={"Protein"} icon={Protein} count={"100g"}/>
                    <NutritionCard name={"Carbs"} icon={Carbs} count={"100g"}/>
                    <NutritionCard name={"Fats"} icon={Fats} count={"100g"}/>
                </div>

                <DailyMealsHeader/>

                <div
                    className="flex flex-col items-center justify-between w-auto h-auto rounded-md border border-gray-300 space-x-2 p-3 px-5 space-y-4">

                    <div className="self-start flex flex-row items-center justify-between w-full">
                        <div>
                            <span className={`text-[#353439]`}>
                                Breakfast
                            </span>
                            <div className={`gap-4 flex flex-row`}>
                                <MealInfo icon={Fire} count={"100g"}/>
                                <MealInfo icon={Protein} count={"100g"}/>
                                <MealInfo icon={Carbs} count={"100g"}/>
                                <MealInfo icon={Fats} count={"100g"}/>
                            </div>
                        </div>
                        <button className={`bg-brand-50 rounded-md w-[36px] h-[36px] flex items-center justify-center`}>
                            <img src={PlusWhite} alt="add"/>
                        </button>
                    </div>

                    <div
                        className="flex items-center justify-between w-full h-auto rounded-md border border-gray-300 space-x-2 p-3 px-5 space-y-4">

                    </div>
                </div>

            </div>
        </div>
    </>;
}

const MealInfo = ({icon, count}) => {
    return <>
        <div className={`flex items-center`}>
            <img src={icon} alt="" className={`w-[18px] h-[18px]`}/>
            <span className="text-xs">{count}</span>
        </div>
    </>;
}

const DailyMealsHeader = () => {
    return <>
        <div className={`flex flex-row items-center justify-between mt-5 mb-4`}>
            <div className={`flex flex-row gap-4 items-center`}>
                <span className={`text-xl text-[#353439]`}>
                    Daily Meals
                </span>
                <button
                    className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300"
                >
                    <img src={Copy} alt="Back" className="w-[20px] h-[20px]"/>
                </button>
            </div>
            <div>
                <button
                    className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300"
                >
                    //TODO щоб все було так само
                    <Plus className="w-[20px] h-[20px] text-[#525252]"/>
                </button>
            </div>
        </div>
    </>;
}

