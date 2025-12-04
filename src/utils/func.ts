import {
  StatisticsType,
  type IngredientFoodInput,
  type Statistics,
} from "./types";
import dayjs from "dayjs";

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

export function getDateByStatisticsType(
  date: Date,
  type: StatisticsType
): Date {
  switch (type) {
    case StatisticsType.TODAY:
      return date;
    case StatisticsType.YESTERDAY:
      return dayjs(date).subtract(1, "day").toDate();
    case StatisticsType.WEEK:
      return dayjs(date).subtract(7, "day").toDate();
    case StatisticsType.MONTH:
      return dayjs(date).subtract(1, "month").toDate();
    case StatisticsType.YEAR:
      return dayjs(date).subtract(1, "year").toDate();
  }
}

export const getStatisticsTypes = () => {
  const types = [];
  for (const type in StatisticsType) {
    if (isNaN(Number(type))) {
      types.push({
        label: type.charAt(0) + type.slice(1).toLowerCase(),
        value: StatisticsType[type as keyof typeof StatisticsType],
      });
    }
  }
  return types;
};

export const formatLabelForRange = (
  date: dayjs.Dayjs,
  range: StatisticsType
) => {
  switch (range) {
    case StatisticsType.TODAY:
    case StatisticsType.YESTERDAY:
      return date.format("ddd, D MMM");
    case StatisticsType.WEEK:
      return date.format("ddd D");
    case StatisticsType.MONTH:
      return date.format("D MMM");
    case StatisticsType.YEAR:
      return date.format("MMM");
    default:
      return date.format("YYYY-MM-DD");
  }
};

export function getSeparatedStatistics(
  statistics: Statistics[],
  type: StatisticsType
) {
  const caloriesStatistics = statistics.map((stat) => {
    const d = dayjs(stat.date);

    return {
      x: formatLabelForRange(d, type),
      y: stat.nutritions.calorieAmount,
    };
  });

  const fatsStatistics = statistics.map((stat) => {
    const d = dayjs(stat.date);

    return {
      x: formatLabelForRange(d, type),
      y: stat.nutritions.fat,
    };
  });

  const proteinsStatistics = statistics.map((stat) => {
    const d = dayjs(stat.date);

    return {
      x: formatLabelForRange(d, type),
      y: stat.nutritions.protein,
    };
  });

  const carbohydratesStatistics = statistics.map((stat) => {
    const d = dayjs(stat.date);

    return {
      x: formatLabelForRange(d, type),
      y: stat.nutritions.carbohydrates,
    };
  });

  return {
    caloriesStatistics,
    fatsStatistics,
    proteinsStatistics,
    carbohydratesStatistics,
  };
}
