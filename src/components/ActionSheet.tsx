import { AnimatePresence, motion } from "framer-motion";
import useModal from "../hooks/modal.tsx";
import { cn } from "../utils/func.ts";

interface Action {
  label: string;
  icon?: React.ReactNode;
  type?: "share" | "delete" | "default";
  onClick: () => void;
}

interface ActionSheetProps {
  title?: string;
  description?: string;
  actions: Action[];
}

const ActionSheet = ({
  title = "Actions",
  description,
  actions,
}: ActionSheetProps) => {
  const { closeModal } = useModal();

  return (
    <AnimatePresence>
      <motion.div className="absolute bottom-7 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-100 flex flex-col items-center justify-center gap-3">
        <div className="w-full overflow-hidden rounded-xl bg-white text-center">
          <div className="px-4 py-3 text-base font-semibold">
            {title}
            {description && (
              <div className="mt-1 text-sm text-secondary-color">
                {description}
              </div>
            )}
          </div>
          {actions.map((action, index) => (
            <button
              key={index}
              className={cn(
                "w-full flex items-center justify-center px-4 h-14 text-lg font-medium hover:bg-gray-100 active:bg-gray-100",
                action.type === "delete"
                  ? "text-red-600"
                  : action.type === "share"
                  ? "text-blue-600"
                  : ""
              )}
              onClick={() => {
                action.onClick();
                closeModal();
              }}
            >
              {action.icon && (
                <span className="mr-3 inline-flex w-5 h-5 items-center justify-center">
                  {action.icon}
                </span>
              )}
              {action.label}
            </button>
          ))}
        </div>
        <button
          className="w-full h-12 rounded-xl bg-white text-lg text-center text-blue-600 font-bold"
          onClick={closeModal}
        >
          Cancel
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default ActionSheet;
