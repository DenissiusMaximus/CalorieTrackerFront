import { createPortal } from "react-dom";
import { AddMealEntryModalWindow } from "./components/AddMealEntryModalWindow.tsx";
import AddFoodModal from "./components/AddFoodModal.tsx";
import { CalendarModalWindow } from "./components/CalendarModalWindow.tsx";
import { AnimatePresence, motion } from "framer-motion";
import AddMealTypeModal from "./components/AddMealTypeModal.tsx";
import useModal from "./hooks/modal.tsx";
import EditMealTypeModal from "./components/EditMealTypeModal.tsx";
import { ModalId } from "./utils/types.ts";
import { useAppSelector } from "./hooks/redux.tsx";
import { selectModals } from "./redux/slices/modal.ts";
import DeleteAccountAction from "./components/DeleteAccountAction.tsx";
import DeleteMealTypeAction from "./components/DeleteMealTypeAction.tsx";
import DeleteFoodEntryAction from "./components/DeleteFoodEntryAction.tsx";
import DeleteRecipeAction from "./components/DeleteRecipeAction.tsx";
import AddRecipeModal from "./components/AddRecipeModal.tsx";
import DeleteRecipeEntryAction from "./components/DeleteRecipeEntryAction.tsx";
import DeleteFoodAction from "./components/DeleteFoodAction.tsx";

const mountElement = document.getElementById("overlays");

export const Overlays = () => {
  const { closeModal } = useModal();
  const modals = useAppSelector(selectModals);

  if (!mountElement) return null;

  return createPortal(
    <AnimatePresence>
      {modals.length !== 0 && (
        <motion.div
          initial={{ backdropFilter: "blur(0px)", opacity: 0 }}
          animate={{ backdropFilter: "blur(3px)", opacity: 1 }}
          exit={{ backdropFilter: "blur(0px)", opacity: 0 }}
          transition={{ duration: 0.15, ease: "easeInOut" }}
          className="z-50 fixed inset-0 bg-black/25 flex"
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
              <OverlayById id={modals.at(-1)?.modalId} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    mountElement
  );
};

const OverlayById = ({ id }: { id: ModalId | undefined }) => {
  switch (id) {
    case ModalId.AddMealEntry:
      return <AddMealEntryModalWindow />;
    case ModalId.AddMealType:
      return <AddMealTypeModal />;
    case ModalId.EditMealType:
      return <EditMealTypeModal />;
    case ModalId.DeleteMealType:
      return <DeleteMealTypeAction />;
    case ModalId.DeleteRecipe:
      return <DeleteRecipeAction />;
    case ModalId.AddFood:
      return <AddFoodModal />;
    case ModalId.DeleteFood:
      return <DeleteFoodAction />;
    case ModalId.AddRecipe:
      return <AddRecipeModal />;
    case ModalId.DeleteFoodEntry:
      return <DeleteFoodEntryAction />;
    case ModalId.DeleteRecipeEntry:
      return <DeleteRecipeEntryAction />;
    case ModalId.Calendar:
      return <CalendarModalWindow />;
    case ModalId.DeleteAccount:
      return <DeleteAccountAction />;
    case ModalId.AddIngredient:
      return <AddFoodModal type="ingredient" />;
  }
};
