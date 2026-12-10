import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { ease } from "../../lib/motion";

interface CountUpProps {
  value: number;
  duration?: number;
  className?: string;
}

const format = (v: number) => Math.round(v).toLocaleString("en-US");

// Counts from 0 to `value` the first time it scrolls into view.
const CountUp = ({ value, duration = 1.2, className = "" }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = format(value);
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: ease.out,
      onUpdate: (v) => (el.textContent = format(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {reduce ? format(value) : "0"}
    </span>
  );
};

export default CountUp;
