import type { IngredientFoodInput } from "./types";

export const cn = (...classes: (string | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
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
    totalNutrients.calorieAmount += ingredient.nutrients.calorieAmount;
    totalNutrients.carbohydrates += ingredient.nutrients.carbohydrates;
    totalNutrients.fat += ingredient.nutrients.fat;
    totalNutrients.protein += ingredient.nutrients.protein;
  });

  return totalNutrients;
};
