import Header from "../components/Header.tsx";
import Input from "../components/Input.tsx";
import FoodPlus from "../assets/food_plus.svg?react";
import Search from "../assets/search.svg?react";
import Plus from "../assets/plus.svg?react";
import Button from "../components/Button";
import { MealCard } from "../components/MealCard";
import SearchResults from "../components/SearchResults";
import SushiImage from "../assets/sushi.png";
import { useNavigate } from "react-router";
import useModal from "../hooks/modal.tsx";
import { ModalId } from "../utils/types.ts";

const RecipesPage = () => {
  const { openModal } = useModal();
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <Header title="Recipes" />
      <div className="mt-5 space-y-[15px]">
        <div className="flex items-center gap-3 w-full">
          <Input
            icon={<FoodPlus className="text-gray-500" />}
            placeholder="Search for recipes"
            name="search"
            className="w-full"
          />
          <button className="w-11 h-11 flex items-center justify-center bg-brand-50 rounded-full shrink-0">
            <Search className="w-6 h-6 text-white" />
          </button>
        </div>
        <Button onClick={() => navigate("add")}>Add a custom recipe</Button>
      </div>
      <div className="mt-[15px]">
        {/* <NotFound
            title="Your don`t have your own recipes"
            description="Use the search  to find recipes"
            illustration={<SearchIllustration />}
          /> */}
        <div className="space-y-4">
          <SearchResults title="Results found" count={3} />
          <div className="w-full flex flex-col gap-3">
            <MealCard
              image={SushiImage}
              name="Sushi"
              calories="224 cal"
              protein="22g"
              carbs="22g"
              fats="22g"
              time="100g"
              ActionButtonIcon={Plus}
              onActionButtonClick={() => openModal(ModalId.AddFood)}
            />
            <MealCard
              image={SushiImage}
              name="Sushi"
              calories="224 cal"
              protein="22g"
              carbs="22g"
              fats="22g"
              time="100g"
              ActionButtonIcon={Plus}
              onActionButtonClick={() => openModal(ModalId.AddFood)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipesPage;
