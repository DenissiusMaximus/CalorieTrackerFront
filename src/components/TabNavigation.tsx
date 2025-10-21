import Home from "../assets/home.svg?react";
import Analytics from "../assets/analytics.svg?react";
import Book from "../assets/book.svg?react";
import Settings from "../assets/settings.svg?react";
import FoodPlus from "../assets/food_plus.svg?react";
import TabButton from "./TabButton";
import { Link } from "react-router";

const TabNavigation = () => {
  return (
    <div className="w-full h-16 fixed bottom-0 left-0 bg-white shadow-tab-nav z-50">
      <div className="w-full h-full ">
        <div className="w-[90%] max-w-md mx-auto py-2.5 flex items-center justify-between">
          <TabButton icon={Home} title="Home" to="/" />
          <TabButton icon={Analytics} title="Analytics" to="/analytics" />
          <TabButton icon={Book} title="Recipes" to="/recipes" />
          <TabButton icon={Settings} title="Settings" to="/settings" />
        </div>
        <Link
          to="/food/search"
          className="w-15 h-15 rounded-full bg-brand-50 absolute left-1/2 -top-7.5 transform -translate-x-1/2 flex items-center justify-center text-white"
        >
          <FoodPlus className="w-[30px] h-[30px]" />
        </Link>
      </div>
    </div>
  );
};

export default TabNavigation;
