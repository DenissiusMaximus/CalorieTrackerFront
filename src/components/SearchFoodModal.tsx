import { motion } from "framer-motion";
import FoodPlus from "../assets/food_plus.svg?react";
import Plus from "../assets/plus.svg?react";
import Input from "./input";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  searchFood,
  selectFoodFetchStatus,
  selectFoods,
} from "../redux/slices/food";
import { MealCard } from "./MealCard";
import { useEffect, useState } from "react";
import CookIllustration from "../assets/cook_illustration.svg?react";
import NotFound from "./NotFound";
import type { FoodFormData } from "../utils/foodTypes";
import { ActionStatus } from "../utils/types";

export interface SearchFoodModalProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onClose?: () => void;
  onFoodClick?: (food: FoodFormData) => void;
}

export const SearchFoodModal = ({
  isOpen,
  setIsOpen,
  onClose,
  onFoodClick,
}: SearchFoodModalProps) => {
  const foods = useAppSelector(selectFoods);
  const fetchStatus = useAppSelector(selectFoodFetchStatus);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (searchTerm.trim() !== "") {
      dispatch(searchFood(searchTerm));
    }
  }, [dispatch, searchTerm]);

  const handleClose = () => {
    setIsOpen(false);
    onClose?.();
  };

  return (
    isOpen && (
      <motion.div
        initial={{ backdropFilter: "blur(0px)", opacity: 0 }}
        animate={{ backdropFilter: "blur(3px)", opacity: 1 }}
        exit={{ backdropFilter: "blur(0px)", opacity: 0 }}
        transition={{ duration: 0.15, ease: "easeInOut" }}
        className="z-49 fixed inset-0 bg-black/25 flex"
        onClick={handleClose}
      >
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-white px-4 py-4 rounded-xl w-[90%] max-w-md z-100 flex flex-col items-center justify-center"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 150, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          <span className={`text-xl pt-2 font-semibold pb-4`}>Search Food</span>
          <div className="w-full space-y-[15px]">
            <Input
              icon={<FoodPlus className="text-gray-500" />}
              placeholder="Search for food"
              className="w-full"
              name="searchFood"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="overflow-y-scroll max-h-65 scrollbar-hide scroll-smooth ">
              <div className="w-full flex flex-col gap-3">
                {searchTerm.trim() !== "" &&
                  foods.map((food) => {
                    const foodItem = food.foodItem;

                    return (
                      <MealCard
                        key={foodItem.id}
                        name={foodItem.name}
                        calories={`${food.calorie?.calorieAmount || 0} cal`}
                        protein={`${food.nutrient?.protein || 0} g`}
                        carbs={`${food.nutrient?.carbohydrates || 0} g`}
                        fats={`${food.nutrient?.fat || 0} g`}
                        time="100g"
                        ActionButtonIcon={Plus}
                        onActionButtonClick={() => onFoodClick?.(food)}
                      />
                    );
                  })}
              </div>
              {searchTerm.trim() === "" && (
                <div className="flex items-center justify-center h-65">
                  <NotFound
                    title="Start typing to search for food"
                    illustration={<CookIllustration className="w-45 h-auto" />}
                  />
                </div>
              )}
              {searchTerm.trim() !== "" &&
                foods.length === 0 &&
                fetchStatus !== ActionStatus.Loading && (
                  <div className="flex items-center justify-center h-65">
                    <NotFound
                      title="No food found"
                      illustration={
                        <CookIllustration className="w-45 h-auto" />
                      }
                    />
                  </div>
                )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    )
  );
};
