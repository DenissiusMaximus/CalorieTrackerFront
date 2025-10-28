import React from "react";
import { NavLink } from "react-router";
import { cn } from "../utils/func";

interface TabButtonProps {
  icon: React.ElementType;
  title: string;
  to: string;
}

const TabButton = ({ icon: Icon, title, to }: TabButtonProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex flex-col items-center",
          isActive ? "text-gray-900" : "text-unselected"
        )
      }
    >
      <Icon className="w-[30px] h-[30px]" />
      <div className="font-bold text-xs">{title}</div>
    </NavLink>
  );
};

export default TabButton;
