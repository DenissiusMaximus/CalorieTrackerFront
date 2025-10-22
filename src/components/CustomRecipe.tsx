import Header from "./header.tsx";
import PageTransition from "./PageTransition.tsx";
import {useNavigate} from "react-router";
import Input from "./Input";
import FoodPlus from "../assets/food_plus.svg?react";
import NutritionBlock from "./NutritionBlock.tsx";
import Plus from "../assets/plus.svg?react";
import {MealCard, type MealCardProps} from "./MealCard.tsx";
import Button from "./Button.tsx";

type NutritionItem = {
    background: string;
    nutrientAmount: number;
    nutrientName: string;
};

interface RecipeProps {
    headerTitle: string
    nutritionData: NutritionItem[],
    meals: MealCardProps[],
    buttonText: string,
}

const CustomRecipe = ({headerTitle, nutritionData, meals, buttonText}: RecipeProps) => {
    const navigate = useNavigate();
    return (
        <PageTransition direction="left">
            <div className="w-[90%] h-full max-w-md mx-auto py-5">
                <Header title={headerTitle} backButton onBack={() => navigate("/recipes")}/>
                <Input icon={<FoodPlus className="text-gray-500"/>} label="Recipe Name" name="name" className="mb-6"/>
                <div className="flex justify-between mb-6">
                    {nutritionData.map(({background, nutrientAmount, nutrientName}) => (
                        <NutritionBlock
                            key={nutrientName + nutrientAmount}
                            background={background}
                            nutrientAmount={nutrientAmount}
                            nutrientName={nutrientName}
                        />
                    ))}
                </div>
                <div className="flex justify-between">
                    <span className={`text-xl text-[#353439]`}>Recipe Ingredients</span>
                    <button
                        className="top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center mb-2 rounded-md border-1 border-gray-300">
                        <Plus className="w-[20px] h-[20px] text-[#525252]"/>
                    </button>
                </div>
                <div className="w-full flex flex-col gap-3">
                    {meals.map((meal) => (
                        <MealCard
                            key={meal.name}
                            name={meal.name}
                            calories={meal.calories}
                            carbs={meal.carbs}
                            fats={meal.fats}
                            protein={meal.protein}
                            time={meal.time}
                            image={meal.image}
                            ActionButonIcon={meal.ActionButonIcon}
                        />
                    ))}
                </div>

                <Button className="mt-[60px]">{buttonText}</Button>
            </div>
        </PageTransition>
    )
}
export default CustomRecipe;