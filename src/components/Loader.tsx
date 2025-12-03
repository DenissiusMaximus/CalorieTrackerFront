import Apple from "../assets/apple.svg?react";
import { motion } from "framer-motion";
import { cn } from "../utils/func";

interface LoaderProps {
  className?: string;
}

const Loader = ({ className }: LoaderProps) => {
  return (
    <div className={cn("flex justify-center items-center h-full", className)}>
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
      >
        <Apple />
      </motion.div>
    </div>
  );
};

export default Loader;
