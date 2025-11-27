import Button from "./Button";
import Input from "./input.tsx";
import { ModalWindow } from "./ModalWindow";
import FoodPlus from "../assets/food_plus.svg?react";
import NutritionInfo from "./NutritionInfo";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import type { FoodWithNutrition } from "../utils/foodTypes.ts";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  mealEntrySchema,
  type MealEntryFormData,
} from "../utils/validations.ts";
import { addMealEntry, selectMealTypeId } from "../redux/slices/meal-entry.ts";
import { useEffect, useState } from "react";
import { addIngredient } from "../redux/slices/recipe.ts";
import useDate from "../hooks/date.tsx";
import SelectSearch from "./SelectSearch.tsx";
import { selectMealTypes } from "../redux/slices/meal-type.ts";
import useModal from "../hooks/modal.tsx";

interface AddFoodModalProps {
  type?: "food" | "recipe" | "ingredient";
}

const AddFoodModal = ({ type = "food" }: AddFoodModalProps) => {
  const { data } = useModal<FoodWithNutrition>();
  const mealTypeId = useAppSelector(selectMealTypeId);
  const [modalData, setModalData] = useState<FoodWithNutrition | undefined>(
    undefined
  );
  const { currentDate } = useDate();
  const mealTypes = useAppSelector(selectMealTypes);

  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<MealEntryFormData>({
    resolver: zodResolver(mealEntrySchema),
    defaultValues: {
      weightGrams: 100,
      consumedAt: new Date(currentDate).toISOString(),
      mealTypeId: type === "ingredient" ? 0 : undefined,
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

  useEffect(() => {
    if (data) {
      setModalData(data);
    }
  }, [data]);

  const weightGrams = watch("weightGrams");

  const onSubmit = (data: MealEntryFormData) => {
    if (type === "food") {
      dispatch(addMealEntry(data));
    } else if (type === "ingredient") {
      if (!modalData) return;

      dispatch(
        addIngredient({
          foodItemId: data.foodItemId,
          weightGrams: data.weightGrams,
          foodItem: modalData.foodItem,
          nutrients: {
            ...(modalData.nutrient || {
              protein: 0,
              carbohydrates: 0,
              fat: 0,
            }),
            calorieAmount: modalData.calorie?.calorieAmount || 0,
          },
        })
      );
    } else if (type === "recipe") {
      // NOTE: handle recipe addition here
    }
  };

  const mealTypesOptions = mealTypes.map((mealType) => ({
    label: mealType.name,
    value: mealType.id,
  }));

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
          {!mealTypeId && type !== "ingredient" && (
            <Controller
              name="mealTypeId"
              control={control}
              render={({ field }) => (
                <SelectSearch
                  {...field}
                  options={mealTypesOptions}
                  placeholder="Select meal type"
                  error={errors.mealTypeId?.message}
                />
              )}
            />
          )}
          <Button>Add</Button>
        </form>
      </div>
    </ModalWindow>
  );
};

export default AddFoodModal;
