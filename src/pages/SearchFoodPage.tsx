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
import { ActionStatus, type FoodWithNutrition, ModalId } from "../utils/types";

import {
  fetchUsedFood,
  searchFood,
  selectFoodFetchStatus,
  selectFoods,
  selectMealEntry,
  selectSearchAttempted,
} from "../redux/slices/food";
import { setSelectedMealTypeId } from "../redux/slices/meal-entry";
import { useAppDispatch } from "../hooks/redux";
import LoaderPulse from "../components/LoaderPulse";

const SearchFoodPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { openModal } = useModal<FoodWithNutrition>();
  const [searchTerm, setSearchTerm] = useState("");

  const foods = useSelector(selectFoods);
  const mealEntry = useSelector(selectMealEntry);
  const searchAttempted = useSelector(selectSearchAttempted);
  const fetchStatus = useSelector(selectFoodFetchStatus);

  const [texts, setTexts] = useState({
    notFound: "You don’t have your own foods",
    found: "Your own foods",
  });

  useEffect(() => {
    if (searchTerm.length === 0) {
      setTexts((prev) => ({ ...prev, notFound: "", found: "Your own foods" }));
      dispatch(fetchUsedFood());
      return;
    }

    setTexts((prev) => ({ ...prev, found: "Results found" }));
    dispatch(searchFood(searchTerm));
  }, [searchTerm, dispatch]);

  const handleBack = () => {
    dispatch(setSelectedMealTypeId(null));
    navigate(-1);
  };

  const handleAddCustom = () => navigate("../add");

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

      return (
        <MealCard
          key={f.id}
          name={f.name}
          calories={`${calorie} cal`}
          protein={`${protein} g`}
          carbs={`${carbs} g`}
          fats={`${fat} g`}
          time="100g"
          ActionButtonIcon={Plus}
          onActionButtonClick={() => openModal(ModalId.AddFood, food)}
          onDeleteButtonClick={() => openModal(ModalId.DeleteFood, food)}
        />
      );
    });
  };

  const renderSearchResults = () => {
    if (!searchAttempted) return null;

    if (foods.length === 0) {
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
        description="Use the search to find foods"
        illustration={<SearchIllustration />}
      />
    );
  };

  const isLoading = fetchStatus === ActionStatus.Loading;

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
            onChange={(e) => setSearchTerm(e.target.value.trim())}
          />
        </div>

        <Button onClick={handleAddCustom}>Add a custom food</Button>

        <div className="mt-[15px] overflow-y-scroll h-[calc(95vh-200px)] scrollbar-hide scroll-smooth space-y-4">
          {isLoading ? (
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
