import { createPortal } from "react-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./redux/store.ts";
import { AddMealEntryModalWindow } from "./components/AddMealEntryModalWindow.tsx";
import AddFoodModal from "./components/AddFoodModal.tsx";
import { CalendarModalWindow } from "./components/CalendarModalWindow.tsx";
import { AnimatePresence, motion } from "framer-motion";
import AddMealTypeModal from "./components/AddMealTypeModal.tsx";
import useModal from "./hooks/model.tsx";
import EditMealTypeModal from "./components/EditMealTypeModal.tsx";

const mountElement = document.getElementById("overlays");

export const Overlays = () => {
  const { closeModal } = useModal();
  const modalId = useSelector((state: RootState) => state.modalId);

  if (!mountElement) return null;

  return createPortal(
    <AnimatePresence>
      {modalId && (
        <motion.div
          initial={{ backdropFilter: "blur(0px)", opacity: 0 }}
          animate={{ backdropFilter: "blur(8px)", opacity: 1 }}
          exit={{ backdropFilter: "blur(0px)", opacity: 0 }}
          transition={{ duration: 0.15, ease: "easeInOut" }}
          className="z-50 fixed inset-0 bg-black/10 flex"
          onClick={() => closeModal()}
        >
          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 w-full max-w-md">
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
      )}
    </AnimatePresence>,
    mountElement
  );
};

const OverlayById = ({ id }: { id: string }) => {
  switch (id) {
    case "addMealEntry":
      return (
        <>
          <AddMealEntryModalWindow />
        </>
      );
    case "addMealType":
      return <AddMealTypeModal />;
    case "editMealType":
      return <EditMealTypeModal />;
    case "addFood":
      return <AddFoodModal />;
    case "calendar":
      return (
        <>
          <CalendarModalWindow />
        </>
      );
  }
};
