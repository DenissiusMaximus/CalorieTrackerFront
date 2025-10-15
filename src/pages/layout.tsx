import React from "react";
import TabNavigation from "../components/tab-navigation";

interface LayoutProps {
  children: React.ReactNode;
}

const TabNavigationLayout = ({ children }: LayoutProps) => {
  return (
    <>
      <div className="w-[90%] max-w-md mx-auto pt-5 relative h-screen">
        {children}
      </div>
      <TabNavigation />
    </>
  );
};

export default TabNavigationLayout;
