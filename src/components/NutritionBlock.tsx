import { cn } from "../utils/func";

interface NutritionBlockProps {
  background: string;
  nutrientAmount: number;
  nutrientName: string;
}

export const NutritionBlock = ({
  background,
  nutrientAmount,
  nutrientName,
}: NutritionBlockProps) => {
  return (
    <>
      <div className="flex rounded-md w-22 h-16">
        <div
          className={cn(
            "w-full h-full rounded-md px-4 py-1 shadow-[0_4px_6px_0_#afa7a7] flex flex-col justify-center",
            background
          )}
        >
          <div className="text-white font-bold">{nutrientAmount}g</div>
          <div className="text-white">{nutrientName}</div>
        </div>
      </div>
    </>
  );
};
export default NutritionBlock;
