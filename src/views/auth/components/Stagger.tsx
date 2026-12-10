import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ease } from "../../../lib/motion";

/** Children marked with StaggerItem rise in one after another. */
export const Stagger = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    initial="hidden"
    animate="show"
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    variants={{
      hidden: { opacity: 0, y: 12 },
      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.out } },
    }}
  >
    {children}
  </motion.div>
);
