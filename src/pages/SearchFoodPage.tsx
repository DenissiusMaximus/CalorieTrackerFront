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
import { ModalId } from "../utils/types.ts";
import {baseFoodSchema} from "../utils/foodValidation.ts";
import {searchFoodRequest} from "../redux/slices/food.ts";
import {useAppDispatch} from "../hooks/redux.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";

type BaseFoodFormData = z.infer<typeof baseFoodSchema>;

const SearchFoodPage = () => {
  const navigate = useNavigate();
  const { openModal } = useModal();
    const dispatch = useAppDispatch();

    const { handleSubmit, formState: { errors }, register } = useForm<BaseFoodFormData>({
        resolver: zodResolver(baseFoodSchema)
    });
  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <Header title="Search food" backButton onBack={() => navigate("/")} />
        <form className="mt-5 space-y-[15px] mb-5" onSubmit={handleSubmit((data: BaseFoodFormData) => dispatch(searchFoodRequest(data.name)))}>
          <div className="flex items-center gap-3 w-full">
            <Input
              icon={<FoodPlus className="text-gray-500" />}
              placeholder="Search for food"
              {...register("name")}
              className="w-full"
              error={errors.name?.message}
            />
            <button type="submit" className="w-11 h-11 flex items-center justify-center bg-brand-50 rounded-full shrink-0">
              <Search className="w-6 h-6 text-white" />
            </button>
          </div>
        </form>
          <Button onClick={() => navigate("../add")}>Add a custom food</Button>
        <div className="mt-[15px]">
          {/* <NotFound
            title="Your don`t have your own food"
            description="Use the search  to find food"
            illustration={<SearchIllustration />}
          /> */}
          <div className="space-y-4">
            <SearchResults title="Results found" count={2} />
            <div className="w-full flex flex-col gap-3">
              <MealCard
                name="Fried eggs"
                calories="191 cal"
                protein="22g"
                carbs="22g"
                fats="22g"
                time="100g"
                ActionButtonIcon={Plus}
                onActionButtonClick={() => openModal(ModalId.AddFood)}
              />
              <MealCard
                name="Boiled egg"
                calories="160 cal"
                protein="22g"
                carbs="22g"
                fats="22g"
                time="100g"
                ActionButtonIcon={Plus}
                onActionButtonClick={() => openModal(ModalId.AddFood)}
              />
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default SearchFoodPage;
