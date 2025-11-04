import { ModalWindow } from "./ModalWindow";
import Input from "./Input.tsx";
import Button from "./Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mealTypeSchema, type MealTypeFormData } from "../utils/validations";
import FoodPlus from "../assets/food_plus.svg?react";
import { useAppDispatch } from "../hooks/redux";
import { addMealType } from "../redux/slices/meal-type";

const AddMealTypeModal = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MealTypeFormData>({
    resolver: zodResolver(mealTypeSchema),
  });
  const dispatch = useAppDispatch();

  const onSubmit = (data: MealTypeFormData) => {
    dispatch(addMealType(data));
  };

  return (
    <ModalWindow title="Add Meal Type">
      <form className="w-full space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          type="text"
          icon={<FoodPlus />}
          label="Name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Button type="submit">Add</Button>
      </form>
    </ModalWindow>
  );
};

export default AddMealTypeModal;
