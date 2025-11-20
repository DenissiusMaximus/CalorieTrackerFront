import Header from "../components/header.tsx";
import Input from "../components/input.tsx";
import FoodPlus from "../assets/food_plus.svg?react";
import Plus from "../assets/plus.svg?react";
import SearchIllustration from "../assets/search_Illustration.svg?react";
import Button from "../components/Button";
import { MealCard } from "../components/MealCard";
import SearchResults from "../components/SearchResults";
import { useNavigate } from "react-router";
import useModal from "../hooks/modal.tsx";
import { ModalId, type Recipe } from "../utils/types.ts";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import {
  fetchRecipe,
  searchRecipes,
  selectRecipes,
  selectRecipesLoading,
} from "../redux/slices/recipe.ts";
import Loader from "../components/Loader.tsx";
import NotFound from "../components/NotFound.tsx";

const RecipesPage = () => {
  const dispatch = useAppDispatch();
  const { openModal } = useModal<Recipe>();
  const navigate = useNavigate();
  const isLoading = useAppSelector(selectRecipesLoading);
  const recipes = useAppSelector(selectRecipes);

  if (isLoading) {
    return (
      <div className="w-full h-[calc(100dvh-85px)]">
        <Loader />
      </div>
    );
  }

  const handleEditRecipe = (id: number) => {
    dispatch(fetchRecipe(id));
    navigate("edit");
  };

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
            onChange={(e) => dispatch(searchRecipes(e.target.value))}
          />
        </div>
        <Button onClick={() => navigate("add")}>Add a custom recipe</Button>
      </div>
      <div className="mt-[15px]">
        {recipes.length === 0 ? (
          <NotFound
            title="No recipes found"
            description="Use the search to find recipes"
            illustration={<SearchIllustration />}
          />
        ) : (
          <div className="space-y-4">
            <SearchResults title="Results found" count={recipes.length} />
            <div className="w-full flex flex-col gap-3">
              {recipes.map((recipe) => (
                <MealCard
                  key={recipe.id}
                  name={recipe.name}
                  calories={`0 cal`}
                  protein={`0g`}
                  carbs={`0g`}
                  fats={`0g`}
                  time={`0g`}
                  ActionButtonIcon={Plus}
                  onActionButtonClick={() => openModal(ModalId.AddRecipe)}
                  onEditButtonClick={() => handleEditRecipe(recipe.id)}
                  onDeleteButtonClick={() =>
                    openModal(ModalId.DeleteRecipe, recipe)
                  }
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipesPage;
