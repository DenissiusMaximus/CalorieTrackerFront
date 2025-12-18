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
import useDate from "../hooks/date.tsx";
import SelectSearch from "./SelectSearch.tsx";
import { fetchMealTypes, selectMealTypes } from "../redux/slices/meal-type.ts";
import useModal from "../hooks/modal.tsx";
import { MealEntryType, type Recipe } from "../utils/types.ts";

const AddRecipeModal = () => {
  const { data } = useModal<Recipe>();
  const mealTypeId = useAppSelector(selectMealTypeId);
  const [modalData, setModalData] = useState<Recipe | undefined>(undefined);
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
      weightGrams: data?.weightGrams || 100,
      consumedAt: new Date(currentDate).toISOString(),
    },
  });

  const isExternal = Boolean(modalData?.fatSecretId);

  useEffect(() => {
    if (mealTypeId) {
      setValue("mealTypeId", mealTypeId);
    }
    if (modalData) {
      const itemId = isExternal ? modalData.fatSecretId! : modalData.id;
      setValue("itemId", itemId);
    }
  }, [mealTypeId, modalData, setValue]);

  useEffect(() => {
    if (data) {
      setModalData(data);
    }
  }, [data]);

  useEffect(() => {
    if (mealTypes.length == 0 && !mealTypeId) {
      dispatch(fetchMealTypes());
    }
  }, [mealTypes, dispatch]);

  const weightGrams = watch("weightGrams") ?? "";

  const onSubmit = (data: MealEntryFormData) => {
    if (!modalData) return;

    dispatch(
      addMealEntry({
        ...data,
        itemId: data.itemId,
        type: isExternal ? MealEntryType.RecipeApi : MealEntryType.Recipe,
      })
    );
  };

  const mealTypesOptions = mealTypes.map((mealType) => ({
    label: mealType.name,
    value: mealType.id,
  }));

  return (
    <ModalWindow title={modalData?.name || "Add Recipe"}>
      <div className="w-full space-y-[30px]">
        <div className="flex items-center justify-around">
          <NutritionInfo
            name="Calories"
            value={Number(modalData?.nutritions?.calorieAmount || 0).toFixed(2)}
          />
          <NutritionInfo
            name="Proteins"
            value={`${Number(modalData?.nutritions?.protein || 0).toFixed(2)}g`}
          />
          <NutritionInfo
            name="Carbs"
            value={`${Number(modalData?.nutritions?.carbohydrates || 0).toFixed(
              2
            )}g`}
          />
          <NutritionInfo
            name="Fats"
            value={`${Number(modalData?.nutritions?.fat || 0).toFixed(2)}g`}
          />
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            type="text"
            icon={<FoodPlus />}
            label="Grams"
            value={weightGrams ?? ""}
            {...register("weightGrams", { valueAsNumber: true })}
            error={errors.weightGrams?.message}
          />
          {!mealTypeId && (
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

export default AddRecipeModal;
