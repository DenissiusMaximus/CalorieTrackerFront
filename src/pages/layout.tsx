import { AnimatePresence } from "framer-motion";
import { Outlet, useLocation } from "react-router";

const AppLayout = () => {
  const location = useLocation();

  return (
    <>
      <div className="w-[90%] max-w-md mx-auto py-5 relative h-screen">
        <AnimatePresence mode="wait" initial={false}>
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </div>
    </>
  );
};

export default AppLayout;
