import Button from "./Button";
import Input from "./input.tsx";
import { ModalWindow } from "./ModalWindow";
import FoodPlus from "../assets/food_plus.svg?react";
import NutritionInfo from "./NutritionInfo";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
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
import { fetchMealTypes, selectMealTypes } from "../redux/slices/meal-type.ts";
import useModal from "../hooks/modal.tsx";
import { MealEntryType, type FoodWithNutrition } from "../utils/types.ts";

interface AddFoodModalProps {
  type?: "food" | "ingredient";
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

  const isExternal = Boolean(modalData?.foodItem.externalId);

  useEffect(() => {
    if (mealTypeId) {
      setValue("mealTypeId", mealTypeId);
    }
    if (modalData) {
      const itemId = isExternal
        ? modalData.foodItem.externalId!
        : modalData.foodItem.id;
      setValue("itemId", itemId);
      setValue("weightGrams", modalData.weightGrams || 100);
    }
  }, [mealTypeId, modalData, setValue, isExternal]);

  useEffect(() => {
    if (data) {
      setModalData(data);
    }
  }, [data]);

  useEffect(() => {
    if (mealTypes.length == 0 && !mealTypeId && type !== "ingredient") {
      dispatch(fetchMealTypes());
    }
  }, [mealTypes, dispatch]);

  const weightGrams = watch("weightGrams");

  const onSubmit = (data: MealEntryFormData) => {
    if (!modalData) return;

    if (type === "food") {
      dispatch(
        addMealEntry({
          ...data,
          itemId: data.itemId,
          type: isExternal ? MealEntryType.FoodApi : MealEntryType.Food,
        })
      );
    } else {
      dispatch(
        addIngredient({
          foodItemId: data.itemId,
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
            value={Number(
              modalData?.calorie?.calorieAmount ||
                modalData?.nutritions?.calorieAmount ||
                0
            ).toFixed(2)}
          />
          <NutritionInfo
            name="Proteins"
            value={`${Number(
              modalData?.nutrient?.protein ||
                modalData?.nutritions?.protein ||
                0
            ).toFixed(2)}g`}
          />
          <NutritionInfo
            name="Carbs"
            value={`${Number(
              modalData?.nutrient?.carbohydrates ||
                modalData?.nutritions?.carbohydrates ||
                0
            ).toFixed(2)}g`}
          />
          <NutritionInfo
            name="Fats"
            value={`${Number(
              modalData?.nutrient?.fat || modalData?.nutritions?.fat || 0
            ).toFixed(2)}g`}
          />
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            type="number"
            icon={<FoodPlus />}
            label="Grams"
            value={weightGrams ?? ""}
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
