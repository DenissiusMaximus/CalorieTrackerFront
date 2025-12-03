import Protein from "../assets/protein.svg?react";
import Carbs from "../assets/carbs.svg?react";
import Fats from "../assets/fats.svg?react";
import AddIllustration from "../assets/add_Illustration.svg?react";
import { NutritionCard } from "../components/NutritionCard";
import HeaderCalendar from "../components/HeaderCalendar.tsx";
import { DailyCalorieProgressBar } from "../components/DailyCalorieProgressBar";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import { useEffect } from "react";
import { fetchMealTypes } from "../redux/slices/meal-type.ts";
import MealTypeCard from "../components/MealTypeCard.tsx";
import DailyMealsHeader from "../components/DailyMealsHeader.tsx";
import {
  fetchMealEntries,
  selectMealEntry,
} from "../redux/slices/meal-entry.ts";
import Loader from "../components/Loader.tsx";
import { selectCurrentCalorieLimit } from "../redux/slices/user.ts";
import NotFound from "../components/NotFound.tsx";

export const MainPage = () => {
  const dispatch = useAppDispatch();
  const currentCalorieLimit =
    useAppSelector(selectCurrentCalorieLimit)?.calorie ?? 2000;
  const mealEntry = useAppSelector(selectMealEntry);

  useEffect(() => {
    dispatch(fetchMealTypes());
    dispatch(fetchMealEntries());
  }, [dispatch]);

  if (!mealEntry) {
    return (
      <div className="absolute inset-0 flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  return (
    <>
      <div className="">
        <div className="mt-3 space-y-[30px]">
          <HeaderCalendar />

          <DailyCalorieProgressBar
            caloriesEntered={
              Math.round(mealEntry?.nutritions.calorieAmount) ?? 0
            }
            caloriesTotal={currentCalorieLimit}
          />

          <div
            className="overflow-y-scroll h-[calc(100vh-335px)] scrollbar-hide scroll-smooth"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <div className="flex justify-between items-center w-full gap-4">
              <NutritionCard
                name={"Protein"}
                icon={<Protein className="text-[var(--color-protein)]" />}
                count={`${Math.round(mealEntry?.nutritions.protein) ?? 0}g`}
              />
              <NutritionCard
                name={"Carbs"}
                icon={<Carbs className="text-[var(--color-carbs)]" />}
                count={`${
                  Math.round(mealEntry?.nutritions.carbohydrates) ?? 0
                }g`}
              />
              <NutritionCard
                name={"Fats"}
                icon={<Fats className="text-[#347FC4]" />}
                count={`${Math.round(mealEntry?.nutritions.fat) ?? 0}g`}
              />
            </div>
            <DailyMealsHeader />
            {mealEntry?.mealEntries.length > 0 && (
              <div className="space-y-4 mb-10">
                {mealEntry?.mealEntries.map((mEntry) => (
                  <MealTypeCard
                    key={mEntry.mealType.id}
                    mealType={mEntry.mealType}
                    nutrients={mEntry.nutritions}
                    foodEntryItems={mEntry.foodItems}
                    recipeEntryItems={mEntry.recipes}
                  />
                ))}
              </div>
            )}
            {!mealEntry ||
              (mealEntry?.mealEntries.length === 0 && (
                <NotFound
                  title="No meals added yet"
                  description="Start adding meals to track your daily nutrition"
                  illustration={<AddIllustration />}
                  className="max-w-3xs mx-auto mt-10"
                />
              ))}
          </div>
        </div>
      </div>
    </>
  );
};
