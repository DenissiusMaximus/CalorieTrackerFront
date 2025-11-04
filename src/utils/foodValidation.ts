import {z} from "zod";

export const baseFoodSchema = z.object({
    name: z.string().min(1, "The name of food is required").max(255),
});
export const calorieFoodSchema = baseFoodSchema.extend({
    nutritionType: z.literal("calorie"),
    calorie: z.number({message: "Calorie is required"}).nonnegative(),
});
export const nutritionFoodSchema = baseFoodSchema.extend({
    nutritionType: z.literal("nutrient"),
    fat: z.number({message: "Fat is required"}).nonnegative(),
    carb: z.number({message: "Carb is required"}).nonnegative(),
    protein: z.number({message: "Protein is required"}).nonnegative(),
});
export const foodSchema =
    z.discriminatedUnion("nutritionType", [calorieFoodSchema, nutritionFoodSchema]);

export type FoodFormData = z.infer<typeof foodSchema>;
