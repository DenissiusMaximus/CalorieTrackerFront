import React from "react";
import { cn } from "../utils/func";

interface NotFoundProps {
  title: string;
  description?: string;
  illustration?: React.ReactNode | string;
  className?: string;
}

const NotFound = ({
  title,
  description,
  illustration,
  className,
}: NotFoundProps) => {
  return (
    <div
      className={cn("w-full flex flex-col gap-[10px] items-center", className)}
    >
      {illustration && typeof illustration === "string" && (
        <img
          src={illustration}
          alt="Not Found Illustration"
          className="w-full h-auto"
        />
      )}
      {illustration && typeof illustration !== "string" ? (
        <div className="w-full h-auto flex justify-center">{illustration}</div>
      ) : null}
      <div className="space-y-[6px]">
        <div className="text-main-color text-base font-semibold text-center">
          {title}
        </div>
        {description && (
          <p className="text-secondary-color font-medium text-sm text-center">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default NotFound;
