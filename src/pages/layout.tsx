import { AnimatePresence } from "framer-motion";
import TabNavigation from "../components/tab-navigation";
import { Outlet } from "react-router";

const AppLayout = () => {
  return (
    <>
      <div className="w-[90%] max-w-md mx-auto py-5 relative h-screen">
        <AnimatePresence mode="wait">
          <Outlet />
        </AnimatePresence>
      </div>
      <TabNavigation />
    </>
  );
};

export default AppLayout;
