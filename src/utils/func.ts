import type { IngredientFoodInput } from "./types";

export const cn = (...classes: (string | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

export const getNutrientsByIngredient = (ingredient: IngredientFoodInput) => {
  const weightGrams = ingredient.weightGrams / 100;

  return {
    calorieAmount: ingredient.nutrients.calorieAmount * weightGrams,
    carbohydrates: ingredient.nutrients.carbohydrates * weightGrams,
    fat: ingredient.nutrients.fat * weightGrams,
    protein: ingredient.nutrients.protein * weightGrams,
  };
};

export const getNutrientsByIngredients = (
  ingredients: IngredientFoodInput[]
) => {
  const totalNutrients = {
    calorieAmount: 0,
    carbohydrates: 0,
    fat: 0,
    protein: 0,
  };

  ingredients.forEach((ingredient) => {
    const nutrients = getNutrientsByIngredient(ingredient);
    totalNutrients.calorieAmount += nutrients.calorieAmount;
    totalNutrients.carbohydrates += nutrients.carbohydrates;
    totalNutrients.fat += nutrients.fat;
    totalNutrients.protein += nutrients.protein;
  });

  return totalNutrients;
};
