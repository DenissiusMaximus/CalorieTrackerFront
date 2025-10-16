import { RouterProvider } from "react-router";
import router from "./router";

function App() {
  return (
    <div className="w-full h-screen flex justify-center">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
