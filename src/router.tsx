import {createBrowserRouter} from "react-router";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SettingsPage from "./pages/SettingsPage";
import CalorieLimitPage from "./pages/CalorieLimitPage";
import EditLoginPage from "./pages/EditLoginPage.tsx";
import TabLayout from "./pages/TabLayout";
import AnimationLayout from "./pages/AnimationLayout";
import type {AppRouteObject} from "./types";
import {MainPage} from "./pages/MainPage.tsx";
import RecipesPage from "./pages/RecipesPage.tsx";
import SearchFoodPage from "./pages/SearchFoodPage.tsx";
import AddFoodPage from "./pages/AddFoodPage.tsx";
import AddRecipePage from "./pages/AddRecipePage.tsx";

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
                        element: <RecipesPage/>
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
                path: "settings/calorie-intake",
                element: <CalorieLimitPage/>,
            },
            {
                path: "settings/edit-login",
                element: <EditLoginPage />,
            },
            {
                path: "food",
                children: [
                    {
                        path: "search",
                        element: <SearchFoodPage/>,
                    },
                    {
                        path: "add",
                        element: <AddFoodPage/>,
                    },
                ],
            },
            {
                path: "recipes/add",
                element: <AddRecipePage/>,
            },
        ],
    },
];

const router = createBrowserRouter(routes);

export default router;
