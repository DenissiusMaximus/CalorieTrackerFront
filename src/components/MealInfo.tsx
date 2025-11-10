import React from "react";

interface MealInfoProps {
  icon: React.ReactNode | string;
  count: string;
}

const MealInfo = ({ icon, count }: MealInfoProps) => {
  return (
    <>
      <div className={`flex items-center gap-[2px]`}>
        {icon && typeof icon == "string" && (
          <img
            src={icon as string}
            alt=""
            className={`select-none w-[18px] h-[18px]`}
          />
        )}
        {icon && typeof icon != "string" && (
          <div className={`w-4 flex items-center justify-center`}>{icon}</div>
        )}
        <span className="text-xs select-none">{count}</span>
      </div>
    </>
  );
};

export default MealInfo;
