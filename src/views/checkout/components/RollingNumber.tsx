import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

const money = (v: number) => `$${v.toFixed(2)}`;

// A price that rolls from its old value to its new one, so changes in the total are easy to notice.
const RollingNumber = ({ value, className = "" }: { value: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(value);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = money(value);
      return;
    }
    const controls = animate(from.current, value, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = money(v)),
    });
    from.current = value;
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {money(value)}
    </span>
  );
};

export default RollingNumber;
