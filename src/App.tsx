import { RouterProvider } from "react-router";
import router from "./router";
import { Overlays } from "./overlays.tsx";
import NotificationsRoot from "./components/NotificationsRoot.tsx";

function App() {
  return (
    <div className="w-full h-dvh flex justify-center">
      <Overlays />
      <NotificationsRoot />
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
