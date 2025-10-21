import {RouterProvider} from "react-router";
import router from "./router";
import {Overlays} from "./overlays.tsx";

function App() {
    return (
        <div className="w-full h-screen flex justify-center">
            <Overlays/>
            <RouterProvider router={router}/>
        </div>
    );
}

export default App;
