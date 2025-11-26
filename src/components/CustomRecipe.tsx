import Header from "./header.tsx";
import PageTransition from "./PageTransition";
import { useNavigate } from "react-router";
import Input from "./input.tsx";
import FoodPlus from "../assets/food_plus.svg?react";
import NutritionBlock from "./NutritionBlock";
import Plus from "../assets/plus.svg?react";
import CookIllustration from "../assets/cook_illustration.svg?react";
import Trash from "../assets/trash.svg?react";
import { MealCard } from "./MealCard";
import Button from "./Button";
import { useEffect, useState } from "react";
import { SearchFoodModal } from "./SearchFoodModal.tsx";
import useModal from "../hooks/modal.tsx";
import type { FoodFormData } from "../utils/foodTypes.ts";
import { ActionStatus, ModalId } from "../utils/types.ts";
import { useAppDispatch, useAppSelector } from "../hooks/redux.tsx";
import {
  addRecipe,
  removeIngredient,
  selectCurrentRecipe,
  selectIngredients,
  selectRecipesStatus,
  selectRecipeMutateStatus,
  updateRecipe,
  resetMutateStatus,
} from "../redux/slices/recipe.ts";
import {
  getNutrientsByIngredient,
  getNutrientsByIngredients,
} from "../utils/func.ts";
import NotFound from "./NotFound.tsx";
import { useForm } from "react-hook-form";
import { type RecipeFormData, recipeSchema } from "../utils/validations.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import Loader from "./Loader.tsx";

interface RecipeProps {
  headerTitle: string;
  type: "create" | "edit";
}

const CustomRecipe = ({ headerTitle, type }: RecipeProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { openModal } = useModal<FoodFormData>();
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<RecipeFormData>({
    resolver: zodResolver(recipeSchema),
  });

  const recipe = useAppSelector(selectCurrentRecipe);
  const fetchStatus = useAppSelector(selectRecipesStatus);
  const mutateStatus = useAppSelector(selectRecipeMutateStatus);
  const ingredients = useAppSelector(selectIngredients);
  const name = watch("name");

  useEffect(() => {
    dispatch(resetMutateStatus());
  }, [dispatch]);

  useEffect(() => {
    if (mutateStatus === ActionStatus.Success) {
      navigate("/recipes");
      dispatch(resetMutateStatus());
    }
  }, [mutateStatus, dispatch]);

  useEffect(() => {
    setValue("ingredients", ingredients);
  }, [ingredients, setValue]);

  useEffect(() => {
    if (type === "edit" && recipe) {
      setValue("name", recipe.name);
      setValue("description", recipe.description || "");
    }
  }, [type, recipe, setValue]);

  const handleFoodClick = (food: FoodFormData) => {
    openModal(ModalId.AddIngredient, food);
  };

  const onSubmit = (data: RecipeFormData) => {
    if (type === "create") {
      dispatch(addRecipe(data));
    } else if (type === "edit" && recipe) {
      dispatch(
        updateRecipe({
          ...data,
          id: recipe.id,
        })
      );
    }
  };

  const recipeNutrients = getNutrientsByIngredients(ingredients);

  if (fetchStatus === ActionStatus.Loading) {
    return (
      <PageTransition direction="left">
        <div className="w-full h-[calc(100dvh-85px)]">
          <Loader />
        </div>
      </PageTransition>
    );
  }

  if (type === "edit" && !recipe && fetchStatus === ActionStatus.Error) {
    return (
      <PageTransition direction="left">
        <div className="w-full h-[calc(100dvh-85px)] flex items-center justify-center">
          <NotFound title="Recipe not found" />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition direction="left">
      <form
        className="w-[90%] h-full max-w-md mx-auto py-5 flex flex-col"
        onSubmit={handleSubmit(onSubmit)}
      >
        <Header
          title={headerTitle}
          backButton
          onBack={() => navigate("/recipes")}
        />
        <Input
          icon={<FoodPlus className="text-gray-500" />}
          value={name}
          {...register("name")}
          label="Recipe name"
          error={errors.name?.message}
        />
        <div className="flex justify-between mb-6 mt-4">
          <NutritionBlock
            background="bg-fire"
            nutrientName="Calories"
            nutrientValue={`${Math.round(recipeNutrients.calorieAmount)}`}
          />
          <NutritionBlock
            background="bg-protein"
            nutrientName="Protein"
            nutrientValue={`${recipeNutrients.protein.toFixed(1)} g`}
          />
          <NutritionBlock
            background="bg-carbs"
            nutrientName="Carbs"
            nutrientValue={`${recipeNutrients.carbohydrates.toFixed(1)} g`}
          />
          <NutritionBlock
            background="bg-fats"
            nutrientName="Fats"
            nutrientValue={`${recipeNutrients.fat.toFixed(1)} g`}
          />
        </div>
        <div className="flex justify-between">
          <span className={`text-xl text-[#353439]`}>Recipe Ingredients</span>
          <button
            type="button"
            className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center mb-2 rounded-md border-1 border-gray-300"
            onClick={() => setIsSearchModalOpen(true)}
          >
            <Plus className="w-[20px] h-[20px] text-[#525252]" />
          </button>
        </div>
        <div className="w-full flex flex-col gap-3 h-full">
          {ingredients.map((ingredient) => {
            const foodItem = ingredient.foodItem;

            const nutrients = getNutrientsByIngredient(ingredient);

            return (
              <MealCard
                key={ingredient.foodItemId}
                name={foodItem.name}
                calories={`${Math.round(nutrients.calorieAmount)} cal`}
                carbs={`${nutrients.carbohydrates.toFixed(1)} g`}
                fats={`${nutrients.fat.toFixed(1)} g`}
                protein={`${nutrients.protein.toFixed(1)} g`}
                time={`${ingredient.weightGrams} g`}
                ActionButtonIcon={Trash}
                onActionButtonClick={() =>
                  dispatch(removeIngredient(ingredient.foodItemId))
                }
              />
            );
          })}
          {ingredients.length === 0 && (
            <div className="h-full flex items-center justify-center">
              <NotFound
                title="No ingredients added"
                description="Add at least one ingredient to create a recipe"
                illustration={<CookIllustration className="w-50 h-auto" />}
              />
            </div>
          )}
        </div>
        <Button type="submit">{type === "create" ? "Create" : "Save"}</Button>
      </form>
      <SearchFoodModal
        isOpen={isSearchModalOpen}
        setIsOpen={setIsSearchModalOpen}
        onFoodClick={handleFoodClick}
      />
    </PageTransition>
  );
};
export default CustomRecipe;
