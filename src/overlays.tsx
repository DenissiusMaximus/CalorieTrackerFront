import {createPortal} from "react-dom";
import {useDispatch, useSelector} from "react-redux";
import {modalActions} from "./redux/slice.ts";
import type {RootState} from "./redux/store.ts";
import {AddMealEntryModalWindow} from "./components/AddMealEntryModalWindow.tsx";
import AddProductModal from "./components/AddProductModal.tsx";
import {CalendarModalWindow} from "./components/CalendarModalWindow.tsx";
import {AnimatePresence, motion} from "framer-motion";

const mountElement = document.getElementById("overlays");

export const Overlays = () => {
    const dispatch = useDispatch();
    const modalId = useSelector((state: RootState) => state.modalId);

    if (!mountElement) return null;

    return createPortal(
        <AnimatePresence>
            {modalId &&
                <motion.div initial={{backdropFilter: "blur(0px)", opacity: 0}}
                            animate={{backdropFilter: "blur(8px)", opacity: 1}}
                            exit={{backdropFilter: "blur(0px)", opacity: 0}}
                            transition={{duration: 0.15, ease: "easeInOut"}}
                            className="z-50 fixed inset-0 bg-black/10 flex"
                            onClick={() => {
                                dispatch(modalActions.closeModal())
                            }}>
                    <div className="absolute bottom-7 left-1/2 -translate-x-1/2 w-full max-w-md px-4">
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 150, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <OverlayById id={modalId} />
                        </motion.div>
                    </div>
                </motion.div>
            }
        </AnimatePresence>,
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


