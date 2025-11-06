import Header from "../components/header.tsx";
import PageTransition from "../components/PageTransition";
import {useNavigate} from "react-router";
import Input from "../components/input.tsx";
import FoodPlus from "../assets/food_plus.svg?react";
import Fire from "../assets/fire.svg?react";
import Protein from "../assets/protein.svg?react";
import Carb from "../assets/carbs.svg?react";
import Fat from "../assets/fats.svg?react";
import Button from "../components/Button";
import {useAppDispatch} from "../hooks/redux.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {type FoodFormData, foodSchema} from "../utils/foodValidation.ts";
import {createFoodRequest} from "../redux/slices/food.ts";
import {useSelector} from "react-redux";
import type {RootState} from "../redux/store.ts";

const AddFoodPage = () => {
    const dispatch = useAppDispatch();

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: {errors},
    } = useForm<FoodFormData>({
        resolver: zodResolver(foodSchema),
        defaultValues: {
            nutritionType: "calorie"
        },
    });
    const selectedType = watch("nutritionType");
    const navigate = useNavigate();

    const calories = [
        {
            icon: <Fire className="text-gray-500"/>,
            label: "Calories",
            name: "calorie",
        },
    ];
    const nutrients = [
        {
            icon: <Protein className="text-gray-500"/>,
            label: "Proteins",
            name: "protein",
        },
        {
            icon: <Carb className="text-gray-500"/>,
            label: "Carbs",
            name: "carb",
        },
        {
            icon: <Fat className="text-gray-500"/>,
            label: "Fats",
            name: "fat",
        },
    ];
    const success = useSelector((state: RootState) => state.food.success);
    const onSubmit = (data: FoodFormData) => {
        dispatch(createFoodRequest(data));
        if (success) {
            reset();
        }
    };

    /*const [isModalVisible, setModalVisible] = useState(false);


    const handleOpenModal = () => {
        if (success) {
            setModalVisible(true);
        }
    };*/

    return (
        <PageTransition direction="left">
            <form className="w-[90%] h-full max-w-md mx-auto py-5 flex flex-col"
                  onSubmit={handleSubmit(onSubmit)}>
                <Header
                    title="Create a custom product"
                    backButton
                    onBack={() => navigate("/food/search")}
                />
                <div className="h-full">
                    <Input icon={<FoodPlus className="text-gray-500"/>} label="Name"
                           className="mt-5" {...register("name")} error={errors.name?.message}/>
                    <div>
                        <div
                            className="flex flex-col text-gray-600 font-medium shadow-brand-50 border border-gray-50 rounded-[5px] p-[10px] mt-5">
                            <label className="pointer-hover">
                                <input
                                    type="radio"
                                    value="calorie"
                                    className="mr-2 w-4 h-4 radio-shadow appearance-none rounded-full border-[1px] border-gray-600
                                        bg-gray-50 checked:bg-brand-50 checked:border-brand-50 checked:border-[2px] focus:ring-2
                                        focus:ring-transparent p-[2px]"
                                    {...register("nutritionType")}
                                />
                                Calories
                            </label>
                            <label className="pointer-hover">
                                <input
                                    type="radio"
                                    value="nutrient"
                                    className="mr-2 w-4 h-4 radio-shadow appearance-none rounded-full border-[1px] border-gray-600
                                        bg-gray-50 checked:bg-brand-50 checked:border-brand-50 checked:border-[2px] focus:ring-2
                                        focus:ring-transparent p-[2px]"
                                    {...register("nutritionType")}
                                    /* checked={selectedType === "nutrient"}*/
                                />
                                Proteins, Carbs, Fats
                            </label>
                        </div>
                        <div>
                       {/*     <div className={isModalVisible ? "block" : "hidden"}>
                                <ModalWindow title="Food was created" children=""/>
                            </div>*/}
                            <div className="mt-5">
                                <div>
                                    {[...calories, ...nutrients].map((input, index) => {
                                        const isVisible =
                                            (selectedType === "calorie" && input.name === "calorie") ||
                                            (selectedType === "nutrient" && input.name !== "calorie");
                                        return (
                                            <div key={index} className={isVisible ? "block" : "hidden"}>
                                                <Input
                                                    type="number"
                                                    icon={input.icon}
                                                    key={index}
                                                    label={input.label}
                                                    className="mt-5"
                                                    {...register(input.name as keyof FoodFormData, {valueAsNumber: true})}
                                                    error={errors[input.name as keyof FoodFormData]?.message}
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Button type="submit" /*onClick={handleOpenModal}*/>Create</Button>
            </form>
        </PageTransition>
    );
};
export default AddFoodPage;
