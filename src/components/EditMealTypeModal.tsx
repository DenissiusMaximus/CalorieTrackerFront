import { ModalWindow } from "./ModalWindow";
import Input from "./input.tsx";
import Button from "./Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mealTypeSchema, type MealTypeFormData } from "../utils/validations";
import FoodPlus from "../assets/food_plus.svg?react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { selectModals } from "../redux/slices/modal";
import type { MealType } from "../utils/types";
import { updateMealType } from "../redux/slices/meal-type";

const EditMealTypeModal = () => {
  const modals = useAppSelector(selectModals);
  const currentModal = modals.at(-1);
  const currentMealType = currentModal?.data as MealType | undefined;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<MealTypeFormData>({
    resolver: zodResolver(mealTypeSchema),
    defaultValues: {
      name: currentMealType?.name || "",
    },
  });
  const dispatch = useAppDispatch();

  const onSubmit = (data: MealTypeFormData) => {
    if (!currentMealType) return;
    dispatch(updateMealType({ id: currentMealType.id, ...data }));
  };

  const name = watch("name");

  return (
    <ModalWindow title="Edit Meal Type">
      <form className="w-full space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          type="text"
          icon={<FoodPlus />}
          label="Name"
          error={errors.name?.message}
          value={name}
          {...register("name")}
        />
        <Button type="submit">Save</Button>
      </form>
    </ModalWindow>
  );
};

export default EditMealTypeModal;
