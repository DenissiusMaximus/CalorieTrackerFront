import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Header from "../components/header";
import PageTransition from "../components/PageTransition";
import Input from "../components/input";
import Button from "../components/Button";
import { MealCard } from "../components/MealCard";
import SearchResults from "../components/SearchResults";
import NotFound from "../components/NotFound";
import FoodPlus from "../assets/food_plus.svg?react";
import Plus from "../assets/plus.svg?react";
import SearchIllustration from "../assets/search_Illustration.svg?react";
import useModal from "../hooks/modal";
import {
  ActionStatus,
  type FoodWithNutrition,
  ModalId,
  type Recipe,
} from "../utils/types";

import {
  fetchUsedFood,
  searchFood,
  selectApiFetchStatus,
  selectFoodFetchStatus,
  selectFoods,
  selectMealEntry,
  selectRecipes,
  selectSearchAttempted,
} from "../redux/slices/food";
import { setSelectedMealTypeId } from "../redux/slices/meal-entry";
import { useAppDispatch } from "../hooks/redux";
import LoaderPulse from "../components/LoaderPulse";

const SearchFoodPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { openModal } = useModal<FoodWithNutrition | Recipe>();
  const [searchTerm, setSearchTerm] = useState("");

  const foods = useSelector(selectFoods);
  const recipes = useSelector(selectRecipes);
  const mealEntry = useSelector(selectMealEntry);
  const searchAttempted = useSelector(selectSearchAttempted);
  const fetchStatus = useSelector(selectFoodFetchStatus);
  const apiFetchStatus = useSelector(selectApiFetchStatus);

  const [texts, setTexts] = useState({
    notFound: "You don’t have your own foods",
    found: "Your last used meals",
  });

  useEffect(() => {
    if (searchTerm.length === 0) {
      setTexts((prev) => ({
        ...prev,
        notFound: "",
        found: "Your last used meals",
      }));
      dispatch(fetchUsedFood());
      return;
    }

    setTexts((prev) => ({ ...prev, found: "Foods found" }));
    dispatch(searchFood(searchTerm.trim()));
  }, [searchTerm, dispatch]);

  const handleBack = () => {
    dispatch(setSelectedMealTypeId(null));
    navigate(-1);
  };

  const handleAddCustom = () => navigate("../add");

  const isLoading = fetchStatus === ActionStatus.Loading;
  const isApiLoading = apiFetchStatus === ActionStatus.Loading;

  const showNotFound =
    searchAttempted &&
    !isLoading &&
    !isApiLoading &&
    foods.length === 0 &&
    recipes.length === 0;

  const renderFoodCards = (list: FoodWithNutrition[] = []) => {
    if (!list?.length) return null;

    return list.map((food) => {
      const f = food.foodItem || food;
      if (!f) return null;

      const calorie =
        food.calorie?.calorieAmount ?? food.nutritions?.calorieAmount ?? 0;
      const protein = food.nutrient?.protein ?? food.nutritions?.protein ?? 0;
      const carbs =
        food.nutrient?.carbohydrates ?? food.nutritions?.carbohydrates ?? 0;
      const fat = food.nutrient?.fat ?? food.nutritions?.fat ?? 0;
      const weightGrams = food.weightGrams ?? 100;
      const isExternal = Boolean(f.externalId);

      return (
        <MealCard
          key={isExternal ? `api_${f.externalId}` : f.id}
          name={f.name}
          calories={`${calorie.toFixed(2)} cal`}
          protein={`${protein.toFixed(2)} g`}
          carbs={`${carbs.toFixed(2)} g`}
          fats={`${fat.toFixed(2)} g`}
          time={`${weightGrams}g`}
          ActionButtonIcon={Plus}
          onActionButtonClick={() => openModal(ModalId.AddFood, food)}
          onDeleteButtonClick={
            !isExternal ? () => openModal(ModalId.DeleteFood, food) : undefined
          }
        />
      );
    });
  };

  const renderRecipes = (list: Recipe[] = []) => {
    if (!list?.length) return null;

    return list.map((recipe) => {
      const calorie =
        recipe.nutritions?.calorieAmount ??
        recipe.nutritions?.calorieAmount ??
        0;
      const protein =
        recipe.nutritions?.protein ?? recipe.nutritions?.protein ?? 0;
      const carbs =
        recipe.nutritions?.carbohydrates ??
        recipe.nutritions?.carbohydrates ??
        0;
      const fat = recipe.nutritions?.fat ?? recipe.nutritions?.fat ?? 0;
      const weightGrams = recipe.weightGrams ? recipe.weightGrams : 100;

      return (
        <MealCard
          key={recipe.id}
          name={recipe.name}
          calories={`${calorie.toFixed(2)} cal`}
          protein={`${protein.toFixed(2)} g`}
          carbs={`${carbs.toFixed(2)} g`}
          fats={`${fat.toFixed(2)} g`}
          time={`${weightGrams} g`}
          ActionButtonIcon={Plus}
          onActionButtonClick={() => openModal(ModalId.AddRecipe, recipe)}
        />
      );
    });
  };

  const renderSearchResults = () => {
    if (!searchAttempted) return null;

    if (showNotFound) {
      return (
        <NotFound
          title="Food not found"
          description="Try searching with different keywords"
          illustration={<SearchIllustration />}
        />
      );
    }

    return (
      <>
        <SearchResults title={texts.found} count={foods.length} />
        <div className="w-full flex flex-col gap-3">
          {renderFoodCards(foods as FoodWithNutrition[])}
        </div>
        {recipes.length > 0 && (
          <>
            <SearchResults title="Recipes found" count={recipes.length} />
            <div className="w-full flex flex-col gap-3">
              {renderRecipes(recipes as Recipe[])}
            </div>
          </>
        )}
      </>
    );
  };

  const renderMealEntries = () => {
    if (!mealEntry) return null;

    const mealEntries = mealEntry.mealEntries;

    if (searchAttempted || !mealEntries.length) return null;
    const totalFoodItems = mealEntries.reduce(
      (sum, entry) => sum + (entry.foodItems?.length || 0),
      0
    );
    return (
      <>
        <SearchResults title={texts.found} count={totalFoodItems} />
        {mealEntries.map((entry, index) => {
          if (!entry.foodItems || !entry.foodItems?.length) {
            return;
          }
          return (
            <div key={index} className="w-full flex flex-col gap-3">
              {renderFoodCards(entry.foodItems)}
            </div>
          );
        })}
      </>
    );
  };

  const renderEmpty = () => {
    if (searchAttempted || (mealEntry && mealEntry.mealEntries.length > 0))
      return null;

    return (
      <NotFound
        title={texts.notFound}
        description="Use the search to find foods and recipes"
        illustration={<SearchIllustration />}
      />
    );
  };

  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <Header title="Search food" backButton onBack={handleBack} />

        <div className="mt-5 space-y-[15px] mb-5 w-full">
          <Input
            icon={<FoodPlus className="text-gray-500" />}
            placeholder="Search for food"
            className="w-full"
            name="searchFood"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <Button onClick={handleAddCustom}>Add a custom food</Button>

        <div className="mt-[15px] overflow-y-scroll h-[calc(95vh-200px)] scrollbar-hide scroll-smooth space-y-4">
          {isLoading ||
          (foods.length === 0 && recipes.length === 0 && isApiLoading) ? (
            <LoaderPulse />
          ) : (
            <>
              {renderSearchResults()}
              {renderMealEntries()}
              {renderEmpty()}
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default SearchFoodPage;
