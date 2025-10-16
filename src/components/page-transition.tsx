import { motion } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
  direction?: "left" | "right";
}

const PageTransition = ({
  children,
  direction = "right",
}: PageTransitionProps) => {
  const offset = direction === "right" ? 100 : -100;

  return (
    <motion.div
      initial={{ x: offset }}
      animate={{ x: 0 }}
      exit={{ x: -offset }}
      transition={{ duration: 0.15, ease: "easeInOut" }}
      style={{ width: "100%", height: "100%" }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
