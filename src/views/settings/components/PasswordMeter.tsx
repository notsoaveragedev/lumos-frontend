import { motion } from "framer-motion";
import { LuCheck } from "react-icons/lu";
import { RULES, strength } from "./password";

const NAMES = ["Too weak", "Weak", "Okay", "Good", "Strong"];
const COLORS = ["bg-error", "bg-error", "bg-warning", "bg-primary", "bg-success"];

// Four bars that fill as the password meets each rule, plus the rules themselves.
const PasswordMeter = ({ value }: { value: string }) => {
  const score = strength(value);

  return (
    <div>
      <div className="flex gap-1.5">
        {RULES.map((_, i) => (
          <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white">
            <motion.span
              initial={false}
              animate={{ scaleX: i < score ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`block h-full origin-left ${COLORS[score]}`}
            />
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs font-medium text-text-secondary">{value ? NAMES[score] : "Type a new password"}</p>
      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
        {RULES.map((r) => {
          const ok = r.test(value);
          return (
            <li key={r.label} className={`flex items-center gap-2 text-xs transition-colors ${ok ? "text-text-primary" : "text-text-muted"}`}>
              <motion.span
                animate={{ scale: ok ? [1, 1.3, 1] : 1 }}
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] transition-colors ${ok ? "bg-success text-white" : "bg-bg-grey"}`}
              >
                {ok && <LuCheck />}
              </motion.span>
              {r.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PasswordMeter;
