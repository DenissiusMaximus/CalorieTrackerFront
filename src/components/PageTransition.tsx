import { motion } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
  direction?: "left" | "right";
}

const PageTransition = ({
  children,
  direction = "right",
}: PageTransitionProps) => {
  const variants = {
    initial: {
      x: direction === "right" ? "-100%" : "100%",
      opacity: 1,
    },
    animate: {
      x: "0%",
      opacity: 1,
    },
    exit: {
      x: direction === "right" ? "-100%" : "100%",
      opacity: 0,
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        duration: 0.35,
        ease: [0.25, 1, 0.5, 1],
      }}
      className="absolute top-0 left-0 w-full h-full touch-manipulation bg-white"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
