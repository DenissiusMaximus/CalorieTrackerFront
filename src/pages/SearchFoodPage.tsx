import { useNavigate } from "react-router";
import Header from "../components/header.tsx";
import PageTransition from "../components/PageTransition";
import Input from "../components/input.tsx";
import FoodPlus from "../assets/food_plus.svg?react";
import Search from "../assets/search.svg?react";
import Button from "../components/Button";
import { MealCard } from "../components/MealCard";
import SearchResults from "../components/SearchResults";
import Plus from "../assets/plus.svg?react";
import useModal from "../hooks/modal.tsx";
import {ModalId} from "../utils/types.ts";
import {baseFoodSchema} from "../utils/foodValidation.ts";
import {clearFoods, loadAllFood, searchFoodRequest} from "../redux/slices/food.ts";
import {useAppDispatch} from "../hooks/redux.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {useSelector} from "react-redux";
import type {RootState} from "../redux/store.ts";
import NotFound from "../components/NotFound.tsx";
import SearchIllustration from "../../src/assets/search_Illustration.svg?react"
import { setSelectedMealTypeId } from "../redux/slices/meal-entry.ts";
import {useEffect, useState} from "react";

type BaseFoodFormData = z.infer<typeof baseFoodSchema>;

const SearchFoodPage = () => {
    const navigate = useNavigate();
    const {openModal} = useModal();
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(loadAllFood());
    }, [dispatch]);
    const [notFoundText, setNotFoundText] = useState("Your don`t have your own foods");
    const [foundText, setFoundText] = useState("Your own foods");


    const handleChange = () => {
        setNotFoundText("");
        setFoundText("Results found");
    };
    const handleClearFoods = () => {
        dispatch(clearFoods());
        handleChange();
    };
    const {handleSubmit, formState: {errors}, register} = useForm<BaseFoodFormData>({
        resolver: zodResolver(baseFoodSchema)
    });
    
    const foodMap = useSelector((state: RootState) => state.food.foods);
    const searchAttempted = useSelector((state: RootState) => state.food.searchAttempted);
    const food = Array.isArray(foodMap[0]) ? foodMap.flat() : foodMap;
    
    const handleBackButton = () => {
      dispatch(setSelectedMealTypeId(null));
      navigate("/");
    };

    return (
        <PageTransition direction="left">
            <div className="w-[90%] h-full max-w-md mx-auto py-5">
                <Header title="Search food" backButton onBack={handleBackButton}/>
                <form className="mt-5 space-y-[15px] mb-5"
                      onSubmit={handleSubmit((data: BaseFoodFormData) => dispatch(searchFoodRequest(data.name)))}>
                    <div className="flex items-center gap-3 w-full">
                        <Input
                            icon={<FoodPlus className="text-gray-500"/>}
                            placeholder="Search for food"
                            {...register("name")}
                            className="w-full"
                            error={errors.name?.message}
                            onChange={handleClearFoods}
                        />
                        <button type="submit"
                                className="w-11 h-11 flex items-center justify-center bg-brand-50 rounded-full shrink-0">
                            <Search className="w-6 h-6 text-white"/>
                        </button>
                    </div>
                </form>
                <Button onClick={() => navigate("../add")}>Add a custom food</Button>
                <div className="mt-[15px] overflow-y-scroll h-[calc(95vh-200px)] scrollbar-hide scroll-smooth ">
                    {(searchAttempted) ? (

                        <div className="space-y-4">
                            {
                                (food.length > 0)
                                    ? <div>
                                        <SearchResults title={foundText} count={food.length}/>
                                        <div className="w-full flex flex-col gap-3">
                                            {food?.map((food) => {
                                                    if (!food.foodItem) {
                                                        return null;
                                                    }
                                                    return (<MealCard
                                                            key={food.foodItem.id}
                                                            name={food.foodItem.name}
                                                            calories={food.calorie?.calorieAmount + " cal"}
                                                            protein={food.nutrient?.protein + "g"}
                                                            carbs={food.nutrient?.carbohydrates + "g"}
                                                            fats={food.nutrient?.fat + "g"}
                                                            time="100g"
                                                            ActionButtonIcon={Plus}
                                                            onActionButtonClick={() => openModal(ModalId.AddFood)}
                                                        />
                                                    )
                                                }
                                            )}
                                        </div>
                                    </div>
                                    :
                                    <NotFound
                                        title="Food not found"
                                        description="Try searching with different keywords"
                                        illustration={<SearchIllustration/>}
                                    />
                            }
                        </div>
                    ) : <NotFound
                        title={notFoundText}
                        description="Use the search  to find foods"
                        illustration={<SearchIllustration/>}
                    />}

  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <Header title="Search food" backButton onBack={handleBackButton} />
        <form
          className="mt-5 space-y-[15px] mb-5"
          onSubmit={handleSubmit((data: BaseFoodFormData) =>
            dispatch(searchFoodRequest(data.name))
          )}
        >
          <div className="flex items-center gap-3 w-full">
            <Input
              icon={<FoodPlus className="text-gray-500" />}
              placeholder="Search for food"
              {...register("name")}
              className="w-full"
              error={errors.name?.message}
              onChange={handleClearFoods}
            />
            <button
              type="submit"
              className="w-11 h-11 flex items-center justify-center bg-brand-50 rounded-full shrink-0"
            >
              <Search className="w-6 h-6 text-white" />
            </button>
          </div>
        </form>
        <Button onClick={() => navigate("../add")}>Add a custom food</Button>
        <div className="mt-[15px]">
          {searchAttempted ? (
            <div className="space-y-4">
              {foods.length > 0 ? (
                <div>
                  <SearchResults title="Results found" count={foods.length} />
                  <div className="w-full flex flex-col gap-3">
                    {foods?.map((food) => {
                      if (!food.foodItem) {
                        return null;
                      }
                      return (
                        <MealCard
                          key={food.foodItem.id}
                          name={food.foodItem.name}
                          calories={food.calorie?.calorieAmount + " cal"}
                          protein={food.nutrient?.protein + "g"}
                          carbs={food.nutrient?.carbohydrates + "g"}
                          fats={food.nutrient?.fat + "g"}
                          time="100g"
                          ActionButtonIcon={Plus}
                          onActionButtonClick={() =>
                            openModal(ModalId.AddFood, { ...food })
                          }
                        />
                      );
                    })}
                  </div>
                </div>
              ) : (
                <NotFound
                  title="Food not found"
                  description="Try searching with different keywords"
                  illustration={<SearchIllustration />}
                />
              )}
            </div>
          ) : (
            <NotFound
              title="Your don`t have your own foods"
              description="Use the search  to find foods"
              illustration={<SearchIllustration />}
            />
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default SearchFoodPage;
