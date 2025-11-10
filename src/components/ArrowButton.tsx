import Arrow from "../assets/arrow.svg?react";
import { cn } from "../utils/func";

interface ArrowButtonProps {
  onClick?: () => void;
  className?: string;
}

const ArrowButton = ({ onClick, className }: ArrowButtonProps) => {
  return (
    <button
      className={cn(
        "top-1/2 left-0 w-[38px] h-[38px] flex items-center justify-center rounded-md border-1 border-gray-300",
        className
      )}
      onClick={onClick}
    >
      <Arrow className="w-[30px] h-[30px]" />
    </button>
  );
};

export default ArrowButton;
