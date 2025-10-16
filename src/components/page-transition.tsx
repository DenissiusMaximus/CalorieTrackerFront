import { motion } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
  direction?: "left" | "right";
}

const PageTransition = ({
  children,
  direction = "right",
}: PageTransitionProps) => {
  const offset = direction === "right" ? "-100%" : "100%";

  return (
    <motion.div
      initial={{ x: offset, opacity: 1, position: "absolute" }}
      animate={{ x: "0%", opacity: 1, position: "absolute" }}
      exit={{ x: -offset, opacity: 1, position: "absolute" }}
      transition={{
        duration: 0.35,
        ease: [0.25, 0.8, 0.5, 1],
      }}
      className="top-0 left-0 w-full h-full"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
