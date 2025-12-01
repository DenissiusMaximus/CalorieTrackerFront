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
import { ActionStatus, ModalId, type Recipe } from "../utils/types.ts";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import {
  fetchRecipe,
  searchRecipes,
  selectRecipes,
  selectRecipesStatus,
} from "../redux/slices/recipe.ts";
import NotFound from "../components/NotFound.tsx";
import { useEffect, useState } from "react";
import LoaderPulse from "../components/LoaderPulse.tsx";

const RecipesPage = () => {
  const dispatch = useAppDispatch();
  const { openModal } = useModal<Recipe>();
  const navigate = useNavigate();
  const recipes = useAppSelector(selectRecipes);
  const fetchStatus = useAppSelector(selectRecipesStatus);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    dispatch(searchRecipes(searchQuery));
  }, [searchQuery, dispatch]);

  const handleEditRecipe = (id: number) => {
    dispatch(fetchRecipe(id));
    navigate("edit");
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="w-full h-full flex flex-col">
      <Header title="Recipes" />
      <div className="mt-5 space-y-[15px]">
        <div className="flex items-center gap-3 w-full">
          <Input
            icon={<FoodPlus className="text-gray-500" />}
            placeholder="Search for recipes"
            name="search"
            className="w-full"
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        <Button onClick={() => navigate("add")}>Add a custom recipe</Button>
      </div>
      <div className="mt-[15px] h-full">
        {recipes.length === 0 &&
          searchQuery !== "" &&
          fetchStatus == ActionStatus.Loading && <LoaderPulse />}
        {recipes.length === 0 &&
          searchQuery !== "" &&
          fetchStatus == ActionStatus.Idle && (
            <NotFound
              title="No recipes found"
              description="Use the search to find recipes"
              illustration={<SearchIllustration />}
            />
          )}
        {recipes.length === 0 &&
          searchQuery === "" &&
          fetchStatus == ActionStatus.Idle && (
            <NotFound
              title="No recipes"
              description="Add your first custom recipe"
              illustration={<SearchIllustration />}
            />
          )}
        {recipes.length > 0 && (
          <div className="space-y-4">
            <SearchResults
              title={
                searchQuery !== "" && fetchStatus == ActionStatus.Idle
                  ? "Results found"
                  : "Own recipes"
              }
              count={recipes.length}
            />
            <div className="w-full flex flex-col gap-3">
              {recipes.map((recipe) => (
                <MealCard
                  key={recipe.id}
                  name={recipe.name}
                  calories={`${recipe.nutritions?.calorieAmount ?? 0} kcal`}
                  protein={`${recipe.nutritions?.protein ?? 0}g`}
                  carbs={`${recipe.nutritions?.carbohydrates ?? 0}g`}
                  fats={`${recipe.nutritions?.fat ?? 0}g`}
                  time={`${recipe.weightGrams ?? 0} g`}
                  ActionButtonIcon={Plus}
                  onActionButtonClick={() =>
                    openModal(ModalId.AddRecipe, recipe)
                  }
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
