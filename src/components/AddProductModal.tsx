import Button from "./Button";
import Input from "./Input";
import { ModalWindow } from "./ModalWindow";
import FoodPlus from "../assets/food_plus.svg?react";
import NutritionInfo from "./NutritionInfo";

const AddProductModal = () => {
  return (
    <ModalWindow title="Boiled egg">
      <div className="w-full space-y-[30px]">
        <div className="flex items-center justify-around">
          <NutritionInfo name="Calories" value="160" />
          <NutritionInfo name="Proteins" value="22g" />
          <NutritionInfo name="Carbs" value="1.1g" />
          <NutritionInfo name="Fats" value="11g" />
        </div>
        <div className="space-y-4">
          <Input
            type="number"
            icon={<FoodPlus />}
            label="Grams"
            name="weightGrams"
          />
          <Button>Add</Button>
        </div>
      </div>
    </ModalWindow>
  );
};

export default AddProductModal;
