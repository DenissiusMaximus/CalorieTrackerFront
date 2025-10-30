import {z} from "zod";

export const foodSchema = z
    .object({
        name: z.string().min(1, "The name of food is required").max(255),
        nutritionType: z.enum(["calorie", "nutrient"]),
        calorie: z.union([z.number().nonnegative(), z.literal("")]),
        fat: z.union([z.number().nonnegative(), z.literal("")]),
        carb: z.union([z.number().nonnegative(), z.literal("")]),
        protein: z.union([z.number().nonnegative(), z.literal("")]),
    })
    .superRefine((data, ctx) => {
        if (data.nutritionType === "calorie") {
            if (data.calorie === "" || data.calorie === undefined) {
                ctx.addIssue({
                    path: ["calorie"],
                    message: "Calorie is required",
                    code: "custom",
                });
            }
        } else if (data.nutritionType === "nutrient") {
            if (data.fat === "" || data.fat === undefined) {
                ctx.addIssue({path: ["fat"], message: "Fat is required", code: "custom"});
            }
            if (data.carb === "" || data.carb === undefined) {
                ctx.addIssue({path: ["carb"], message: "Carb is required", code: "custom"});
            }
            if (data.protein === "" || data.protein === undefined) {
                ctx.addIssue({path: ["protein"], message: "Protein is required", code: "custom"});
            }
        }
    });

export type FoodFormData = z.infer<typeof foodSchema>;
