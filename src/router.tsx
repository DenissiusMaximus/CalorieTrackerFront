import {createBrowserRouter} from "react-router";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SettingsPage from "./pages/SettingsPage";
import {CalorieLimitPage} from "./pages/CalorieLimitPage";
import TabLayout from "./pages/TabLayout";
import AnimationLayout from "./pages/AnimationLayout";
import type {AppRouteObject} from "./types";
import {MainPage} from "./pages/MainPage.tsx";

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
        ],
    },
];

const router = createBrowserRouter(routes);

export default router;
