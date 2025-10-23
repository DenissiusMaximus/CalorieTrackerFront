import { useNavigate } from "react-router";
import Header from "../components/Header";
import PageTransition from "../components/PageTransition";
import Input from "../components/Input";
import FoodPlus from "../assets/food_plus.svg?react";
import Search from "../assets/search.svg?react";
import Button from "../components/Button";
import { MealCard } from "../components/MealCard";
import SearchResults from "../components/SearchResults";
import Plus from "../assets/plus.svg?react";
import { modalActions } from "../redux/slice";
import { useDispatch } from "react-redux";

const SearchFoodPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <PageTransition direction="left">
      <div className="w-[90%] h-full max-w-md mx-auto py-5">
        <Header title="Search food" backButton onBack={() => navigate("/")} />
        <div className="mt-5 space-y-[15px]">
          <div className="flex items-center gap-3 w-full">
            <Input
              icon={<FoodPlus className="text-gray-500" />}
              placeholder="Search for food"
              name="search"
              className="w-full"
            />
            <button className="w-11 h-11 flex items-center justify-center bg-brand-50 rounded-full shrink-0">
              <Search className="w-6 h-6 text-white" />
            </button>
          </div>
          <Button onClick={() => navigate("add-food")}>
            Add a custom food
          </Button>
        </div>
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
                ActionButonIcon={Plus}
                onActionButtonClick={() =>
                  dispatch(modalActions.openModal("addProduct"))
                }
              />
              <MealCard
                name="Boiled egg"
                calories="160 cal"
                protein="22g"
                carbs="22g"
                fats="22g"
                time="100g"
                ActionButonIcon={Plus}
                onActionButtonClick={() => {
                  dispatch(modalActions.openModal("addProduct"));
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default SearchFoodPage;
