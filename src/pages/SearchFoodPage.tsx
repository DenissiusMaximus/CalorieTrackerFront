import {useNavigate} from "react-router";
import {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";

import Header from "../components/header";
import PageTransition from "../components/PageTransition";
import Input from "../components/input";
import Button from "../components/Button";
import {MealCard} from "../components/MealCard";
import SearchResults from "../components/SearchResults";
import NotFound from "../components/NotFound";

import FoodPlus from "../assets/food_plus.svg?react";
import SearchIcon from "../assets/search.svg?react";
import Plus from "../assets/plus.svg?react";
import SearchIllustration from "../assets/search_Illustration.svg?react";

import useModal from "../hooks/modal";
import {type FoodWithNutrition, ModalId} from "../utils/types";
import {baseFoodSchema} from "../utils/foodValidation";

import {
    clearDeleteStatus,
    clearSearchFoods,
    deleteFoodRequest,
    searchFoodRequest
} from "../redux/slices/food";
import {loadAllFood, clearFoods, setSelectedMealTypeId} from "../redux/slices/meal-entry";
import {useAppDispatch} from "../hooks/redux";
import type {RootState} from "../redux/store";
import {toast, ToastContainer} from "react-toastify";

type BaseFoodFormData = z.infer<typeof baseFoodSchema>;

const SearchFoodPage = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const {openModal} = useModal<FoodWithNutrition>();

    const foodsMap = useSelector((state: RootState) => state.food.foods);
    const searchAttempted = useSelector((state: RootState) => state.food.searchAttempted);
    const mealEntries = useSelector((state: RootState) => state.mealEntry.mealEntry?.mealEntries || []);

    const foods = Array.isArray(foodsMap[0]) ? foodsMap.flat() : foodsMap;


    const [texts, setTexts] = useState({
        notFound: "You don’t have your own foods",
        found: "Your own foods",
    });

    const {
        handleSubmit,
        register,
        formState: {errors},
    } = useForm<BaseFoodFormData>({
        resolver: zodResolver(baseFoodSchema),
    });

    const deletedSuccess = useSelector((state: RootState) => state.food.deleted);

    const initialize = () => {
        dispatch(loadAllFood());
        dispatch(clearSearchFoods());
        dispatch(clearFoods());
    };

    useEffect(() => {
        initialize();
    }, [dispatch]);

    useEffect(() => {
        if (deletedSuccess) {
            toast.success("Food was deleted successfully!");
            dispatch(clearDeleteStatus());

            if(!searchAttempted){
                initialize();
            }
        }
    }, [deletedSuccess]);


    const handleBack = () => {
        dispatch(setSelectedMealTypeId(null));
        navigate("/");
    };

    const handleSearch = (data: BaseFoodFormData) => {
        dispatch(searchFoodRequest(data.name));
        setTexts((prev) => ({...prev, found: "Results found"}));
    };

    const handleClear = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(clearFoods());
        dispatch(clearSearchFoods());
        setTexts((prev) => ({...prev, notFound: "", found: "Results found"}));
        if (e.target.value.length === 0) {
            dispatch(loadAllFood());
            setTexts((prev) => ({...prev, notFound: "", found: "Your own foods"}));
        }
    };

    const handleAddCustom = () => navigate("../add");

    const renderFoodCards = (list: FoodWithNutrition[] = []) => {
        if (!list?.length) return null;
        return list.map((food) => {
            const f = food.foodItem || food;
            if (!f) return null;

            const calorie = food.calorie?.calorieAmount ?? food.nutritions?.calorieAmount ?? 0;
            const protein = food.nutrient?.protein ?? food.nutritions?.protein ?? 0;
            const carbs = food.nutrient?.carbohydrates ?? food.nutritions?.carbohydrates ?? 0;
            const fat = food.nutrient?.fat ?? food.nutritions?.fat ?? 0;

            return (
                <MealCard
                    key={f.id}
                    name={f.name}
                    calories={`${calorie} cal`}
                    protein={`${protein} g`}
                    carbs={`${carbs} g`}
                    fats={`${fat} g`}
                    time="100g"
                    ActionButtonIcon={Plus}
                    onActionButtonClick={() => openModal(ModalId.AddFood, food)}
                    onDeleteButtonClick={() => dispatch(deleteFoodRequest({foodItemId: f.id}))}
                />
            );
        });
    };

    const renderSearchResults = () => {
        if (!searchAttempted) return null;

        if (foods.length === 0) {
            return (
                <NotFound
                    title="Food not found"
                    description="Try searching with different keywords"
                    illustration={<SearchIllustration/>}
                />
            );
        }

        return (
            <>
                <SearchResults title={texts.found} count={foods.length}/>
                <div className="w-full flex flex-col gap-3">{renderFoodCards(foods as FoodWithNutrition[])}</div>
            </>
        );
    };

    const renderMealEntries = () => {
        if (searchAttempted || !mealEntries.length) return null;
        const totalFoodItems = mealEntries
            .reduce((sum, entry) => sum + (entry.foodItems?.length || 0), 0);
        return <>
            <SearchResults title={texts.found} count={totalFoodItems}/>
            {mealEntries.map((entry, index) => {
                if (!entry.foodItems || !entry.foodItems?.length) {
                    return;
                }
                return (<div key={index} className="w-full flex flex-col gap-3">
                    {renderFoodCards(entry.foodItems)}
                </div>);
            })}</>
    };

    const renderEmpty = () => {
        if (searchAttempted || mealEntries.length > 0) return null;
        return (
            <NotFound
                title={texts.notFound}
                description="Use the search to find foods"
                illustration={<SearchIllustration/>}
            />
        );
    };


    return (
        <PageTransition direction="left">
            <div className="w-[90%] h-full max-w-md mx-auto py-5">
                <Header title="Search food" backButton onBack={handleBack}/>

                <form className="mt-5 space-y-[15px] mb-5" onSubmit={handleSubmit(handleSearch)}>
                    <div className="flex items-center gap-3 w-full">
                        <Input
                            icon={<FoodPlus className="text-gray-500"/>}
                            placeholder="Search for food"
                            {...register("name")}
                            className="w-full"
                            error={errors.name?.message}
                            onChange={handleClear}
                        />
                        <button
                            type="submit"
                            className="w-11 h-11 flex items-center justify-center bg-brand-50 rounded-full shrink-0"
                        >
                            <SearchIcon className="w-6 h-6 text-white"/>
                        </button>
                    </div>
                </form>

                <Button onClick={handleAddCustom}>Add a custom food</Button>

                <div
                    className="mt-[15px] overflow-y-scroll h-[calc(95vh-200px)] scrollbar-hide scroll-smooth space-y-4">
                    {renderSearchResults()}
                    {renderMealEntries()}
                    {renderEmpty()}
                </div>
                <ToastContainer position="top-right" autoClose={3000}/>
            </div>
        </PageTransition>
    );
};

export default SearchFoodPage;
