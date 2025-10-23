import { ModalWindow } from "./ModalWindow";
import Input from "./Input";
import Button from "./Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mealTypeSchema, type MealTypeFormData } from "../utils/validations";
import FoodPlus from "../assets/food_plus.svg?react";

const EditMealTypeModal = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MealTypeFormData>({
    resolver: zodResolver(mealTypeSchema),
  });

  const onSubmit = (data: MealTypeFormData) => {
    console.log(data);
  };

  return (
    <ModalWindow title="Edit Meal Type">
      <form className="w-full space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          type="text"
          icon={<FoodPlus />}
          label="Name"
          error={errors.name?.message}
          {...register("name")}
        />
        <Button type="submit">Save</Button>
      </form>
    </ModalWindow>
  );
};

export default EditMealTypeModal;
