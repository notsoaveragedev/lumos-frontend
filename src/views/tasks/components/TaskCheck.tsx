import { motion } from "framer-motion";

interface TaskCheckProps {
  checked: boolean;
  onChange: () => void;
  label: string;
}

// Round checkbox: the tick draws itself on complete.
const TaskCheck = ({ checked, onChange, label }: TaskCheckProps) => {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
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

    </button>
  );
};

export default TaskCheck;
