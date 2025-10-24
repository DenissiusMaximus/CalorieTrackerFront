import Protein from "../assets/protein.svg?react";
import Carbs from "../assets/carbs.svg?react";
import Fats from "../assets/fats.svg?react";
import Copy from "../assets/copy.svg";
import Plus from "../assets/plus.svg?react";
import Edit from "../assets/edit.svg?react";
import Trash from "../assets/trash.svg?react";
import Fire from "../assets/fire.svg?react";

import MealImage from "../assets/MealImage.png";

import {NutritionCard} from "../components/NutritionCard";
import {HeaderWithCalendar} from "../components/HeaderWithCalendar";
import {DailyCalorieProgressBar} from "../components/DailyCalorieProgressBar";
import {MealCard} from "../components/MealCard";
import {MealInfo} from "../components/MealInfo";

import {useState} from "react";
import {type SwipeEventData, useSwipeable} from "react-swipeable";
import {AnimatePresence, motion} from "framer-motion";
import useModal from "../hooks/modal.tsx";
import {ModalId} from "../types.ts";
import {useNavigate} from "react-router";

export const MainPage = () => {
    const navigate = useNavigate();

    const [showAdditionalButtons, setShowAdditionalButtons] =
        useState<boolean>(false);
    const {openModal} = useModal();

    const config = {
        delta: 10,
        preventDefaultTouchmoveEvent: true,
        trackMouse: true,
    };

    const handlers = useSwipeable({
        onSwiped: (eventData) => showAdditionalButtonsHandler(eventData),
        ...config,
    });

    function showAdditionalButtonsHandler(eventData: SwipeEventData) {
        if (eventData.dir === "Left") {
            setShowAdditionalButtons(true);
        } else if (eventData.dir === "Right") {
            setShowAdditionalButtons(false);
        }
    }

    return (
        <>
            <div className="">
                <div className="mt-3 space-y-[30px]">
                    <HeaderWithCalendar/>

                    <DailyCalorieProgressBar
                        caloriesEntered={1200}
                        caloriesTotal={2200}
                    />

                    <div className="overflow-y-scroll h-[calc(100vh-335px)] scrollbar-hide scroll-smooth"
                         style={{ WebkitOverflowScrolling: "touch" }}>
                        <div className="flex justify-between items-center w-full gap-4">
                            <NutritionCard
                                name={"Protein"}
                                icon={<Protein className="text-[var(--color-protein)]"/>}
                                count={"100g"}
                            />
                            <NutritionCard
                                name={"Carbs"}
                                icon={<Carbs className="text-[var(--color-carbs)]"/>}
                                count={"100g"}
                            />
                            <NutritionCard
                                name={"Fats"}
                                icon={<Fats className="text-[#347FC4]"/>}
                                count={"100g"}
                            />
                        </div>

                        <DailyMealsHeader/>

                        <div
                            className="flex flex-col items-center justify-between w-auto h-auto rounded-md border border-gray-300 space-x-2 p-3 px-5 space-y-4">
                            <div
                                {...handlers}
                                className="self-start flex flex-row items-center justify-between w-full"
                            >
                                <div>
                                    <span className={`text-[#353439] select-none`}>Breakfast</span>
                                    <div className={`gap-4 flex flex-row`}>
                                        <MealInfo
                                            icon={<Fire className="text-[var(--color-fire)]"/>}
                                            count={"100g"}
                                        />
                                        <MealInfo
                                            icon={<Protein className="text-[var(--color-protein)]"/>}
                                            count={"100g"}
                                        />
                                        <MealInfo
                                            icon={<Carbs className="text-[var(--color-carbs)]"/>}
                                            count={"100g"}
                                        />
                                        <MealInfo
                                            icon={<Fats className="text-[#347FC4]"/>}
                                            count={"100g"}
                                        />
                                    </div>
                                </div>

                                <div className={`flex flex-row items-center`}>
                                    <button
                                        className={`bg-brand-50 rounded-md w-[36px] h-[36px] flex items-center justify-center mr-2`}
                                        onClick={() => navigate("/food/search")}
                                    >
                                        <Plus className="w-[30px] h-[30px] text-white"/>
                                    </button>
                                    <AnimatePresence>
                                        {showAdditionalButtons && (
                                            <>
                                                <motion.button
                                                    initial={{opacity: 1, x: 20}}
                                                    animate={{opacity: 1, x: 0}}
                                                    exit={{opacity: 1, x: 20}}
                                                    transition={{duration: 0.2}}
                                                    className={`bg-[#ffc53a] w-[36px] h-[36px] flex items-center justify-center rounded-l-md`}
                                                    onClick={() => openModal(ModalId.EditMealType)}
                                                >
                                                    <Edit className="text-white w-[20px] h-[20px]"/>
                                                </motion.button>

                                                <motion.button
                                                    initial={{opacity: 1, x: 20}}
                                                    animate={{opacity: 1, x: 0}}
                                                    exit={{opacity: 1, x: 20}}
                                                    transition={{duration: 0.2}}
                                                    className={`bg-[#ca2e55] w-[36px] h-[36px] flex items-center justify-center rounded-r-md`}
                                                >
                                                    <Trash className="text-white w-[22px] h-[22px]"/>
                                                </motion.button>
                                            </>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            <MealCard
                                image={MealImage}
                                name={"Potato with chicken, carrot and onion"}
                                calories={"100 kcal"}
                                carbs={"20g"}
                                fats={"10g"}
                                protein={"10g"}
                                time={"10:00"}
                            />
                            <MealCard
                                image={MealImage}
                                name={"Potato with chicken, carrot and onion"}
                                calories={"100 kcal"}
                                carbs={"20g"}
                                fats={"10g"}
                                protein={"10g"}
                                time={"10:00"}
                            />
                            <MealCard
                                image={MealImage}
                                name={"Potato with chicken, carrot and onion"}
                                calories={"100 kcal"}
                                carbs={"20g"}
                                fats={"10g"}
                                protein={"10g"}
                                time={"10:00"}
                            />
                            <MealCard
                                image={MealImage}
                                name={"Potato with chicken, carrot and onion"}
                                calories={"100 kcal"}
                                carbs={"20g"}
                                fats={"10g"}
                                protein={"10g"}
                                time={"10:00"}
                            />
                            <MealCard
                                image={MealImage}
                                name={"Potato with chicken, carrot and onion"}
                                calories={"100 kcal"}
                                carbs={"20g"}
                                fats={"10g"}
                                protein={"10g"}
                                time={"10:00"}
                            />
                            <MealCard
                                image={MealImage}
                                name={"Potato with chicken, carrot and onion"}
                                calories={"100 kcal"}
                                carbs={"20g"}
                                fats={"10g"}
                                protein={"10g"}
                                time={"10:00"}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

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
