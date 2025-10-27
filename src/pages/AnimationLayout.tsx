import React from "react";
import { AnimatePresence } from "framer-motion";
import { useLocation, useOutlet } from "react-router";

const AnimationLayout = () => {
  const location = useLocation();
  const outletElement = useOutlet();

  return (
    <div className="relative w-full h-dvh overflow-hidden">
      <AnimatePresence initial={false}>
        {outletElement &&
          React.cloneElement(outletElement, { key: location.pathname })}
      </AnimatePresence>
    </div>
  );
};

export default AnimationLayout;
