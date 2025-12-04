import { motion } from "framer-motion";
import type { StatisticsType } from "../utils/types";
import { cn } from "../utils/func";

interface PeriodSelectorButtonProps {
  title: string;
  value: StatisticsType;
  selected: boolean;
  onClick: (type: StatisticsType) => void;
}

const PeriodSelectorButton = ({
  title,
  value,
  selected,
  onClick,
}: PeriodSelectorButtonProps) => {
  return (
    <div className="relative">
      {selected && (
        <motion.div
          initial={false}
          layoutId="activeBackground"
          className="absolute inset-0 bg-brand-50 rounded-md"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        ></motion.div>
      )}

      <button
        className={cn(
          "relative z-10 font-semibold text-[18px] flex items-center justify-center cursor-pointer rounded-md py-1 px-2 w-auto",
          selected ? "text-white" : "text-main-color"
        )}
        onClick={() => onClick(value)}
      >
        {title}
      </button>
    </div>
  );
};

export default PeriodSelectorButton;
