import { useState } from "react";
import { type SwipeEventData, useSwipeable } from "react-swipeable";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import useModal from "../hooks/modal";
import MealInfo from "./MealInfo";
import Edit from "../assets/edit.svg?react";
import Trash from "../assets/trash.svg?react";
import Fire from "../assets/fire.svg?react";
import Protein from "../assets/protein.svg?react";
import Carbs from "../assets/carbs.svg?react";
import Fats from "../assets/fats.svg?react";
import Plus from "../assets/plus.svg?react";
import {
  ModalId,
  type FoodEntry,
  type MealType,
  type Nutrients,
  type RecipeEntry,
} from "../utils/types";
import { MealCard } from "./MealCard";
import { useAppDispatch } from "../hooks/redux";
import { setSelectedMealTypeId } from "../redux/slices/meal-entry";

interface MealTypeCardProps {
  mealType: MealType;
  nutrients: Nutrients;
  foodEntryItems: FoodEntry[];
  recipeEntryItems: RecipeEntry[];
}

const MealTypeCard = ({
  mealType,
  nutrients,
  foodEntryItems,
  recipeEntryItems,
}: MealTypeCardProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { openModal } = useModal<MealType | FoodEntry | RecipeEntry>();

  const [offsetX, setOffsetX] = useState(0);
  const maxOffset = 90;

  const config = {
    delta: 10,
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  };

  const handlers = useSwipeable({
    onSwiping: (e: SwipeEventData) => {
      setOffsetX(Math.min(Math.max(-e.deltaX, 0), maxOffset));
    },
    onSwiped: (e: SwipeEventData) => {
      if (e.dir === "Left" && e.absX > maxOffset / 2) setOffsetX(maxOffset);
      else setOffsetX(0);
    },
    ...config,
  });

  const handleAddMealEntry = () => {
    dispatch(setSelectedMealTypeId(mealType.id));
    navigate("/food/search");
  };

  return (
    <div className="flex flex-col items-center justify-between w-auto h-auto rounded-md border border-gray-300 p-3 px-5 space-y-4">
      <div
        className="relative overflow-hidden w-full select-none"
        {...handlers}
      >
        <div className="absolute inset-0 flex flex-row justify-end items-center pr-2">
          <button
            className="bg-[#ffc53a] w-[40px] h-[40px] rounded-l-md flex items-center justify-center"
            onClick={() => {
              openModal(ModalId.EditMealType, { ...mealType });
              setOffsetX(0);
            }}
          >
            <Edit className="text-white w-[20px] h-[20px]" />
          </button>
          <button
            className="bg-[#ca2e55] w-[40px] h-[40px] rounded-r-md flex items-center justify-center"
            onClick={() => {
              openModal(ModalId.DeleteMealType, { ...mealType });
              setOffsetX(0);
            }}
          >
            <Trash className="text-white w-[22px] h-[22px]" />
          </button>
        </div>

        <motion.div
          className="relative z-10 bg-white flex flex-row items-center justify-between w-full py-2 px-3"
          animate={{ x: -offsetX, y: 0 }}
          transition={{ type: "tween", duration: 0.25 }}
        >
          <div>
            <span className="text-[#353439]">{mealType.name}</span>
            <div className="flex flex-row gap-4 mt-1">
              <MealInfo
                icon={<Fire className="text-[var(--color-fire)]" />}
                count={`${Math.round(nutrients.calorieAmount)} kcal`}
              />
              <MealInfo
                icon={<Protein className="text-[var(--color-protein)]" />}
                count={`${Math.round(nutrients.protein)}g`}
              />
              <MealInfo
                icon={<Carbs className="text-[var(--color-carbs)]" />}
                count={`${Math.round(nutrients.carbohydrates)}g`}
              />
              <MealInfo
                icon={<Fats className="text-[#347FC4]" />}
                count={`${Math.round(nutrients.fat)}g`}
              />
            </div>
          </div>

          <button
            className="bg-brand-50 rounded-md w-[36px] h-[36px] flex items-center justify-center mr-2"
            onClick={handleAddMealEntry}
          >
            <Plus className="w-[30px] h-[30px] text-white" />
          </button>
        </motion.div>
      </div>

      {foodEntryItems.map((foodEntryItem) => (
        <MealCard
          key={foodEntryItem.foodEntryId}
          // image={MealImage}
          name={foodEntryItem.foodItem.name}
          calories={`${foodEntryItem.nutritions.calorieAmount} kcal`}
          carbs={`${foodEntryItem.nutritions.carbohydrates}g`}
          fats={`${foodEntryItem.nutritions.fat}g`}
          protein={`${foodEntryItem.nutritions.protein}g`}
          time={`${foodEntryItem.weightGrams} g`}
          onActionButtonClick={() =>
            openModal(ModalId.DeleteFoodEntry, foodEntryItem)
          }
        />
      ))}
      {recipeEntryItems &&
        recipeEntryItems.map((recipeEntryItem) => (
          <MealCard
            key={recipeEntryItem.recipeEntryId}
            // image={MealImage}
            name={recipeEntryItem.recipe.name}
            calories={`${recipeEntryItem.nutritions.calorieAmount} kcal`}
            carbs={`${recipeEntryItem.nutritions.carbohydrates}g`}
            fats={`${recipeEntryItem.nutritions.fat}g`}
            protein={`${recipeEntryItem.nutritions.protein}g`}
            time={`${recipeEntryItem.weightGrams} g`}
            onActionButtonClick={() =>
              openModal(ModalId.DeleteRecipeEntry, recipeEntryItem)
            }
          />
        ))}
    </div>
  );
};

export default MealTypeCard;
