import { AnimatePresence } from "framer-motion";
import TabNavigation from "../components/tab-navigation";
import { Outlet, useLocation } from "react-router";

const TabLayout = () => {
  const location = useLocation();

  return (
    <>
      <div className="w-[90%] max-w-md mx-auto py-5 relative h-screen">
        <AnimatePresence mode="wait" initial={false}>
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </div>
      <TabNavigation />
    </>
  );
};

export default TabLayout;
