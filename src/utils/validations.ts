import { z } from "zod";

export const mealTypeSchema = z.object({
  name: z.string().min(1, "Name is required"),
});

export type MealTypeFormData = z.infer<typeof mealTypeSchema>;
