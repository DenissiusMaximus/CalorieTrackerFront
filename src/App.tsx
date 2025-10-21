import {RouterProvider} from "react-router";
import router from "./router";
import {useState} from "react";
import {Overlays} from "./Overlays.tsx";
import {AddModalWindow} from "./components/AddModalWindow.tsx";


function App() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="w-full h-screen flex justify-center">
            <Overlays isOpen={isOpen} setIsOpen={setIsOpen} Overlay={AddModalWindow}/>
            <RouterProvider router={router}/>
        </div>
    );
}

export default App;
