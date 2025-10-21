import {RouterProvider} from "react-router";
import router from "./router";
import {createPortal} from "react-dom";
import {type Dispatch, type SetStateAction, useState} from "react";
import Input from "./components/input.tsx";
import Button from "./components/Button.tsx";



function App() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="w-full h-screen flex justify-center">
            <Overlays isOpen={isOpen} setIsOpen={setIsOpen} Overlay={AddModalWindow}/>
            <RouterProvider router={router}/>
        </div>
    );
}

const AddModalWindow = () => {
    return <>
        <ModalWindow title={"Add Food"}>
            <div className="gap-3 w-full flex flex-col">
                <Input
                    placeholder="Search for recipes"
                    name="search"
                    className="w-full"
                />
                <Button>Add a custom recipe</Button>
            </div>
        </ModalWindow>
    </>
}

const mountElement = document.getElementById("overlays");

interface OverlayProps {
    isOpen: boolean;
    Overlay: React.ComponentType;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const Overlays = ({isOpen, setIsOpen, Overlay}: OverlayProps) => {
    if (!mountElement) return null;

    return createPortal(
        <>{isOpen &&
            <div className="z-50 fixed inset-0 bg-black/10 backdrop-blur-[3px] flex"
                 onClick={() => {
                     setIsOpen(false)
                 }}>
                <div onClick={(e) => e.stopPropagation()}>
                    <Overlay/>
                </div>
            </div>}</>,
        mountElement
    );
}

const ModalWindow = ({children, title}) => {
    return (
        <div
            className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-white px-4 py-6 rounded-xl w-full max-w-md z-100 flex flex-col items-center justify-center">
            <div className="flex bg-brand-50 h-[5px] rounded-2xl w-16 self-center mt-2"></div>

            <span className={`text-xl pt-2 font-semibold pb-4`}>
                {title}
            </span>

            {children}

        </div>
    );
}

export default App;
