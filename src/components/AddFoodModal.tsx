import Button from "./Button";
import Input from "./input.tsx";
import { ModalWindow } from "./ModalWindow";
import FoodPlus from "../assets/food_plus.svg?react";
import NutritionInfo from "./NutritionInfo";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import { selectCurrentModal } from "../redux/slices/modal.ts";
import type { FoodFormData } from "../utils/foodTypes.ts";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  mealEntrySchema,
  type MealEntryFormData,
} from "../utils/validations.ts";
import { addMealEntry, selectMealTypeId } from "../redux/slices/meal-entry.ts";
import { useEffect } from "react";
import useDate from "../hooks/date.tsx";

const AddFoodModal = () => {
  const currentModal = useAppSelector(selectCurrentModal);
  const mealTypeId = useAppSelector(selectMealTypeId);
  const modalData = currentModal?.data as FoodFormData | undefined;
  const { currentDate } = useDate();

  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<MealEntryFormData>({
    resolver: zodResolver(mealEntrySchema),
    defaultValues: {
      weightGrams: 100,
      consumedAt: new Date(currentDate).toISOString(),
    },
  });

  useEffect(() => {
    if (mealTypeId) {
      setValue("mealTypeId", mealTypeId);
    }
    if (modalData) {
      setValue("foodItemId", modalData.foodItem.id);
    }
  }, [mealTypeId, modalData, setValue]);

  const weightGrams = watch("weightGrams");

  const onSubmit = (data: MealEntryFormData) => {
    dispatch(addMealEntry(data));
  };

  return (
    <ModalWindow title={modalData?.foodItem.name || "Add Food"}>
      <div className="w-full space-y-[30px]">
        <div className="flex items-center justify-around">
          <NutritionInfo
            name="Calories"
            value={modalData?.calorie?.calorieAmount || 0}
          />
          <NutritionInfo
            name="Proteins"
            value={`${modalData?.nutrient?.protein || 0}g`}
          />
          <NutritionInfo
            name="Carbs"
            value={`${modalData?.nutrient?.carbohydrates || 0}g`}
          />
          <NutritionInfo
            name="Fats"
            value={`${modalData?.nutrient?.fat || 0}g`}
          />
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            type="text"
            icon={<FoodPlus />}
            label="Grams"
            value={weightGrams}
            {...register("weightGrams", { valueAsNumber: true })}
            error={errors.weightGrams?.message}
          />
          <Button>Add</Button>
        </form>
      </div>
    </ModalWindow>
  );
};

export default AddFoodModal;
