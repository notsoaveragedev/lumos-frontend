import { useState } from "react";
import { motion } from "framer-motion";

interface TaskCheckProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

const BURST = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

// Round checkbox: the tick draws itself and a small burst of light fires on complete.
const TaskCheck = ({ checked, onChange, label }: TaskCheckProps) => {
  const [burst, setBurst] = useState(0);

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        if (!checked) setBurst((b) => b + 1);
        onChange();
      }}
      className="relative mt-px flex h-5 w-5 shrink-0 items-center justify-center"
    >
      <motion.span
        className="absolute inset-0 rounded-full border-[1.5px]"
        initial={false}
        animate={{
          backgroundColor: checked ? "#6b66de" : "rgba(255,255,255,1)",
          borderColor: checked ? "#6b66de" : "#d1d5db",
          scale: checked ? [1, 0.8, 1.1, 1] : 1,
        }}
        transition={{ duration: 0.35 }}
        whileHover={{ borderColor: "#6b66de" }}
      />
      <svg viewBox="0 0 20 20" className="relative h-3 w-3">
        <motion.path
          d="M4.5 10.5l3.5 3.5 7.5-8"
          fill="none"
          stroke="white"
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: checked ? 1 : 0 }}
          transition={{ duration: 0.3, delay: checked ? 0.1 : 0 }}
        />
      </svg>

      {burst > 0 &&
        BURST.map((angle, i) => (
          <motion.span
            key={`${burst}-${i}`}
            className="pointer-events-none absolute h-1 w-1 rounded-full bg-primary"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(angle) * 16, y: Math.sin(angle) * 16, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          />
        ))}
    </button>
  );
};

export default TaskCheck;
