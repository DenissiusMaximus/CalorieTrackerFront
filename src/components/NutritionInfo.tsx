import { cn } from "../utils/func";

interface NutritionInfoProps {
  name: string;
  value: string | number;
  className?: string;
}

const NutritionInfo = ({ name, value, className }: NutritionInfoProps) => {
  return (
    <div className={cn("space-y-1 text-center", className)}>
      <div className="text-base text-main-color font-semibold">{value}</div>
      <div className="text-sm text-secondary-color font-medium">{name}</div>
    </div>
  );
};

export default NutritionInfo;
