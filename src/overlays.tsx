import {createPortal} from "react-dom";
import {useDispatch, useSelector} from "react-redux";
import {mainActions} from "./redux/slice.ts";
import type {RootState} from "./redux/store.ts";
import {AddMealEntryModalWindow} from "./components/AddMealEntryModalWindow.tsx";
import AddProductModal from "./components/AddProductModal.tsx";
import {CalendarModalWindow} from "./components/CalendarModalWindow.tsx";

const mountElement = document.getElementById("overlays");

export const Overlays = () => {
    const dispatch = useDispatch();
    const modalId = useSelector((state: RootState) => state.modalId);

    if (!mountElement) return null;

    return createPortal(
        <>{modalId &&
            <div className="z-50 fixed inset-0 bg-black/10 backdrop-blur-[3px] flex"
                 onClick={() => {
                     dispatch(mainActions.closeModal())
                 }}>
                <div onClick={(e) => e.stopPropagation()}>
                    <OverlayById id={modalId}/>
                </div>
            </div>}</>,
        mountElement
    );
}

const OverlayById = ({id}: { id: string }) => {


    switch (id) {
        case "addMealEntry":
            return (
                <>
                    <AddMealEntryModalWindow/>
                </>
            );
        case "addProduct":
            return (
                <>
                    <AddProductModal/>
                </>
            );
        case "calendar":
            return (
                <>
                    <CalendarModalWindow/>
                </>
            );
    }
};


