import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().min(3, "Login must be at least 3 characters long"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(32, "Password must be at most 32 characters long"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const loginOnly = z.object({
    login: z.string().min(3, "Login must be at least 3 characters long")
});
export type LoginOnlyFormData = z.infer<typeof loginOnly>;

export const registerSchema = z.object({
  login: z.string().min(3, "Login must be at least 3 characters long"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(32, "Password must be at most 32 characters long"),
  dailyCalorie: z
    .number({
      message: "Daily calorie is required",
    })
    .positive("Daily calorie must be a positive number"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;

export const mealTypeSchema = z.object({
  name: z.string().min(1, "Meal type name is required"),
});

export const mealEntrySchema = z.object({
  itemId: z.number("Food item is required"),
  mealTypeId: z.number("Meal type is required"),
  weightGrams: z
    .number("Weight in grams is required")
    .positive("Weight must be positive"),
  consumedAt: z.string("Consumption date and time is required"),
});

export type MealEntryFormData = z.infer<typeof mealEntrySchema>;

export type MealTypeFormData = z.infer<typeof mealTypeSchema>;

export const caloriesLimitSchema = z.object({
  limit: z
    .number("Calories limit is required")
    .positive("Calories limit must be positive"),
});
export type CaloriesLimitFormData = z.infer<typeof caloriesLimitSchema>;

export const ingredientSchema = z.object({
  foodItemId: z.number("Food item is required"),
  weightGrams: z
    .number("Weight in grams is required")
    .positive("Weight must be positive"),
});

export const recipeSchema = z.object({
  name: z.string().min(1, "Recipe name is required"),
  description: z.string().optional(),
  ingredients: z
    .array(ingredientSchema)
    .min(1, "At least one ingredient is required"),
});

export type RecipeFormData = z.infer<typeof recipeSchema>;
