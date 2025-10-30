import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SettingsPage from "./pages/SettingsPage";
import CalorieLimitPage from "./pages/CalorieLimitPage";
import EditLoginPage from "./pages/EditLoginPage.tsx";
import TabLayout from "./pages/TabLayout";
import AnimationLayout from "./pages/AnimationLayout";
import type { AppRouteObject } from "./utils/types.ts";
import { MainPage } from "./pages/MainPage.tsx";
import RecipesPage from "./pages/RecipesPage.tsx";
import SearchFoodPage from "./pages/SearchFoodPage.tsx";
import AddFoodPage from "./pages/AddFoodPage.tsx";
import AddRecipePage from "./pages/AddRecipePage.tsx";
import EditRecipePage from "./pages/EditRecipePage.tsx";
import ProtectedLayout from "./components/ProtectedLayout.tsx";
import {AnalyticPage} from "./pages/AnalyticPage.tsx";
import EditPasswordPage from "./pages/EditPasswordPage.tsx";

const routes: AppRouteObject[] = [
  {
    path: "/",
    element: <AnimationLayout />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          {
            element: <TabLayout />,
            children: [
              {
                index: true,
                element: <MainPage />,
              },
              {
                path: "recipes",
                element: <RecipesPage />,
              },
              {
                path: "settings",
                element: <SettingsPage />,
              },
              {
                path: "analytics",
                element: <AnalyticPage />,
              },
            ],
          },
          {
            path: "settings/calorie-intake",
            element: <CalorieLimitPage />,
          },
          {
            path: "settings/edit-login",
            element: <EditLoginPage />,
          },
          {
            path: "settings/edit-password",
            element: <EditPasswordPage />,
          },
          {
            path: "food",
            children: [
              {
                path: "search",
                element: <SearchFoodPage />,
              },
              {
                path: "add",
                element: <AddFoodPage />,
              },
            ],
          },
          {
            path: "recipes",
            children: [],
          },
          {
            path: "recipes/add",
            element: <AddRecipePage />,
          },
          {
            path: "recipes/edit",
            element: <EditRecipePage />,
          },
        ],
      },
      {
        element: <ProtectedLayout needAuth={false} />,
        children: [
          {
            path: "login",
            element: <LoginPage />,
          },
          {
            path: "register",
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
