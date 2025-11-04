import Protein from "../assets/protein.svg?react";
import Carbs from "../assets/carbs.svg?react";
import Fats from "../assets/fats.svg?react";
import Copy from "../assets/copy.svg";
import Plus from "../assets/plus.svg?react";
import {NutritionCard} from "../components/NutritionCard";
import {HeaderWithCalendar} from "../components/HeaderWithCalendar";
import {DailyCalorieProgressBar} from "../components/DailyCalorieProgressBar";
import useModal from "../hooks/modal.tsx";
import {ModalId} from "../utils/types.ts";
import {useAppDispatch, useAppSelector} from "../hooks/redux.tsx";
import {useEffect} from "react";
import {fetchMealTypes, selectMealTypes} from "../redux/slices/meal-type.ts";
import MealTypeCard from "../components/MealTypeCard.tsx";
import DailyMealsHeader from "../components/DailyMealsHeader.tsx";
import {getUser} from "../redux/slices/auth.ts";

export const MainPage = () => {
    const dispatch = useAppDispatch();
    const mealTypes = useAppSelector(selectMealTypes);

    useEffect(() => {
        dispatch(fetchMealTypes());
    }, [dispatch]);


    return (
        <>
            <div className="">
                <div className="mt-3 space-y-[30px]">
                    <HeaderWithCalendar/>

                    <DailyCalorieProgressBar
                        caloriesEntered={1200}
                        caloriesTotal={2200}
                    />

                    <div
                        className="overflow-y-scroll h-[calc(100vh-335px)] scrollbar-hide scroll-smooth"
                        style={{WebkitOverflowScrolling: "touch"}}
                    >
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
                        <div className="space-y-4 mb-10">
                            {mealTypes.map((mealType) => (
                                <MealTypeCard
                                    key={mealType.id}
                                    mealType={mealType}
                                    calories={350}
                                    protein={20}
                                    carbs={30}
                                    fats={10}
                                    foodItems={[1, 2, 3]}
                                />
                            ))}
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
