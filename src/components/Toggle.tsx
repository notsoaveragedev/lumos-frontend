import { motion } from "framer-motion";

const Toggle = ({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
  label: string;
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    aria-label={label}
    onClick={() => onChange(!on)}
    className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${on ? "justify-end bg-primary" : "justify-start bg-[#dcdcef]"}`}
  >
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 600, damping: 32 }}
      className="h-5 w-5 rounded-full bg-white shadow-sm"
    />
  </button>
);

export default Toggle;
