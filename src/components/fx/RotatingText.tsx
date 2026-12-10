import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ease } from "../../lib/motion";

interface RotatingTextProps {
  items: string[];
  /** Seconds each item stays on screen, including its swap. */
  interval?: number;
  className?: string;
}

const line: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
  exit: { transition: { staggerChildren: 0.035 } },
};

const word: Variants = {
  hidden: { opacity: 0, y: "0.45em", filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: ease.out },
  },
  exit: {
    opacity: 0,
    y: "-0.25em",
    filter: "blur(3px)",
    transition: { duration: 0.5, ease: ease.inOut },
  },
};

/**
 * Cycles through short lines, revealing each one word by word.
 * Idea after chanhdai/text-swap (MIT, (c) ncdai), written fresh here.
 */
const RotatingText = ({ items, interval = 5, className = "" }: RotatingTextProps) => {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || items.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), interval * 1000);
    return () => window.clearInterval(id);
  }, [items.length, interval, reduce]);

  return (
    <span className={`relative block ${className}`} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          className="block"
          variants={line}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          {items[index].split(" ").map((w, i) => (
            <motion.span
              key={`${w}-${i}`}
              variants={word}
              className="mr-[0.26em] inline-block will-change-[transform,opacity,filter] last:mr-0"
            >
              {w}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export default RotatingText;
