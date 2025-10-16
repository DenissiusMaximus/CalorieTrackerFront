import { createBrowserRouter } from "react-router";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import AppLayout from "./pages/layout";
import SettingsPage from "./pages/settings";
import { CalorieLimitPage } from "./pages/limit";
import TabLayout from "./pages/tab-layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <TabLayout />,
    children: [
      {
        path: "settings",
        element: <SettingsPage />,
      },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
      {
        path: "/settings/calorie-intake",
        element: <CalorieLimitPage />,
      },
    ],
  },
]);

export default router;
