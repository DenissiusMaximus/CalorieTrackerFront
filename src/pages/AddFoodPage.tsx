import Header from "../components/Header.tsx";
import PageTransition from "../components/PageTransition.tsx";
import { useNavigate } from "react-router";
import Input from "../components/Input.tsx";
import FoodPlus from "../assets/food_plus.svg?react";
import Fire from "../assets/fire.svg?react";
import Protein from "../assets/protein.svg?react";
import Carb from "../assets/carbs.svg?react";
import Fat from "../assets/fats.svg?react";
import Button from "../components/Button.tsx";

const AddFoodPage = () => {
  const navigate = useNavigate();
  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <Header
          title="Create a custom product"
          backButton
          onBack={() => navigate("/food/search")}
        />
        <Input
          icon={<FoodPlus className="text-gray-500" />}
          label="Name"
          name="name"
          className="mb-5"
        />
        <Input
          icon={<Fire className="text-gray-500" />}
          label="Calories"
          name="calories"
          className="mb-5"
        />
        <Input
          icon={<Protein className="text-gray-500" />}
          label="Proteins (optional)"
          name="protein"
          className="mb-5"
        />
        <Input
          icon={<Carb className="text-gray-500" />}
          label="Carbs (optional)"
          name="carb"
          className="mb-5"
        />
        <Input
          icon={<Fat className="text-gray-500" />}
          label="Fats (optional)"
          name="fat"
          className="mb-5"
        />
        <Button className="mt-[150px]">Create</Button>
      </div>
    </PageTransition>
  );
};
export default AddFoodPage;
