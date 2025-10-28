import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().min(3, "Login must be at least 3 characters long"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(32, "Password must be at most 32 characters long"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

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

export type MealTypeFormData = z.infer<typeof mealTypeSchema>;
