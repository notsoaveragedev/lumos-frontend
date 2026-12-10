import { motion } from "framer-motion";
import { scorePassword } from "./passwordScore";

const LEVELS = [
  { label: "Too short", color: "bg-error", text: "text-error" },
  { label: "Weak", color: "bg-error", text: "text-error" },
  { label: "Fair", color: "bg-warning", text: "text-warning" },
  { label: "Good", color: "bg-pending", text: "text-pending" },
  { label: "Strong", color: "bg-success", text: "text-success" },
];

/** Four-segment strength bar with a short verdict. Hidden until typing starts. */
const PasswordStrength = ({ password }: { password: string }) => {
  if (!password) return null;
  const score = scorePassword(password);
  const level = LEVELS[score];

  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((seg) => (
          <span key={seg} className="h-1 flex-1 overflow-hidden rounded-full bg-lightborder">
            <motion.span
              className={`block h-full rounded-full ${level.color}`}
              initial={false}
              animate={{ width: score >= seg ? "100%" : "0%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </span>
        ))}
      </div>
      <p className="mt-1.5 text-[11px] text-text-muted">
        <span className={`font-semibold ${level.text}`}>{level.label}.</span>{" "}
        {score < 4 && "Use 8+ characters with upper and lower case, a number and a symbol."}
      </p>
    </div>
  );
};

export default PasswordStrength;
