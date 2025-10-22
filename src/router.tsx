import {createBrowserRouter} from "react-router";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SettingsPage from "./pages/SettingsPage";
import {CalorieLimitPage} from "./pages/CalorieLimitPage";
import TabLayout from "./pages/TabLayout";
import AnimationLayout from "./pages/AnimationLayout";
import type {AppRouteObject} from "./types";
import {MainPage} from "./pages/MainPage.tsx";
import RecipesPage from "./pages/RecipesPage.tsx";
import SearchFoodPage from "./pages/SearchFoodPage.tsx";
import AddFoodPage from "./pages/AddFoodPage.tsx";
import AddRecipePage from "./pages/AddRecipePage.tsx";
import EditRecipePage from "./pages/EditRecipePage.tsx";

const routes: AppRouteObject[] = [
    {
        path: "/",
        element: <AnimationLayout/>,
        children: [
            {
                element: <TabLayout/>,
                children: [
                    {
                        index: true,
                        element: <MainPage/>,
                    },
                    {
                        path: "recipes",
                        children: [
                            {
                                index: true,
                                element: <RecipesPage/>,
                            },
                            {
                                path: "add-recipe",
                                element: <AddRecipePage/>,
                            },
                        ]
                    },
                    {
                        path: "settings",
                        element: <SettingsPage/>,
                    },
                ],
            },
            {
                path: "login",
                element: <LoginPage/>,
            },
            {
                path: "register",
                element: <RegisterPage/>,
            },
            {
                path: "calorie-intake",
                element: <CalorieLimitPage/>,
            },
            {
                path: "food/search",
                children: [
                    {
                        index: true,
                        element: <SearchFoodPage/>,
                    },
                    {
                        path: "add-food",
                        element: <AddFoodPage/>,
                    },
                ]
            },
        ],
    },
];

const router = createBrowserRouter(routes);

export default router;
