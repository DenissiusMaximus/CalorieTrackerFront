import { Outlet } from "react-router";
import TabNavigation from "../components/TabNavigation";

const TabLayout = () => {
  return (
    <>
      <div className="w-[90%] max-w-md mx-auto py-5 h-[calc(100%-66px)]">
        <Outlet />
      </div>
      <TabNavigation />
    </>
  );
};

export default TabLayout;
