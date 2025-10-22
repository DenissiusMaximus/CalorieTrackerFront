import Header from "../components/Header.tsx";
import PageTransition from "../components/PageTransition.tsx";
import { useNavigate } from "react-router";
import Input from "../components/Input";
import FoodPlus from "../assets/food_plus.svg?react";
import NutritionBlock from "../components/NutritionBlock.tsx";
import Plus from "../assets/plus.svg?react";
import { MealCard } from "../components/MealCard.tsx";
import Button from "../components/Button.tsx";

const AddRecipePage = () => {
  const navigate = useNavigate();
  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <Header
          title="Custom recipe"
          backButton
          onBack={() => navigate("/recipes")}
        />
        <Input
          icon={<FoodPlus className="text-gray-500" />}
          label="Recipe Name"
          name="name"
          className="mb-6"
        />
        <div className="flex justify-between mb-6">
          <NutritionBlock
            background="bg-[var(--color-fire)]"
            nutrientAmount={1200}
            nutrientName="Calories"
          />
          <NutritionBlock
            background="bg-[var(--color-protein)]"
            nutrientAmount={45}
            nutrientName="Protein"
          />
          <NutritionBlock
            background="bg-[var(--color-carbs)]"
            nutrientAmount={121}
            nutrientName="Carbs"
          />
          <NutritionBlock
            background="bg-[var(--color-fats)]"
            nutrientAmount={38}
            nutrientName="Fats"
          />
        </div>
        <div className="flex justify-between">
          <span className={`text-xl text-[#353439]`}>Recipe Ingredients</span>
          <button className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300">
            <Plus className="w-[20px] h-[20px] text-[#525252]" />
          </button>
        </div>
        <div className="w-full flex flex-col gap-3">
          <MealCard
            name={"Potato"}
            calories={"100 kcal"}
            carbs={"20g"}
            fats={"10g"}
            protein={"10g"}
            time={"100g"}
          />
          <MealCard
            name={"Chicken"}
            calories={"100 kcal"}
            carbs={"20g"}
            fats={"10g"}
            protein={"10g"}
            time={"100g"}
          />
        </div>
        <Button className="mt-[60px]">Create</Button>
      </div>
    </PageTransition>
  );
};
export default AddRecipePage;
