import Header from "../components/Header";
import PageTransition from "../components/PageTransition";
import {useNavigate} from "react-router";
import Input from "../components/Input";
import FoodPlus from "../assets/food_plus.svg?react";
import Fire from "../assets/fire.svg?react";
import Protein from "../assets/protein.svg?react";
import Carb from "../assets/carbs.svg?react";
import Fat from "../assets/fats.svg?react";
import Button from "../components/Button";

const AddFoodPage = () => {
    const navigate = useNavigate();
    const inputs = [
        {icon: <FoodPlus className="text-gray-500"/>, label: "Name", name: "name"},
        {icon: <Fire className="text-gray-500"/>, label: "Calories", name: "calories"},
        {icon: <Protein className="text-gray-500"/>, label: "Proteins (optional)", name: "protein"},
        {icon: <Carb className="text-gray-500"/>, label: "Carbs (optional)", name: "carb"},
        {icon: <Fat className="text-gray-500"/>, label: "Fats (optional)", name: "fat"},
    ];
    return (
        <PageTransition direction="left">
            <div className="w-[90%] h-full max-w-md mx-auto py-5 flex flex-col">
                <Header
                    title="Create a custom product"
                    backButton
                    onBack={() => navigate("/food/search")}
                />
                    <div>
                        {inputs.map((input, index) => (
                            <Input
                                key={index}
                                icon={input.icon}
                                label={input.label}
                                name={input.name}
                                className="mb-5"
                            />
                        ))}
                    </div>
                    <div className="mt-auto mb-10">
                        <Button>Create</Button>
                    </div>
            </div>
        </PageTransition>
    );
};
export default AddFoodPage;
