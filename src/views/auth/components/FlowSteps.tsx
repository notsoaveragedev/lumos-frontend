import { motion } from "framer-motion";
import { StaggerItem } from "./Stagger";

const STEPS = ["Email", "Code", "New password"];

/** Shows where the user is in the password reset flow. */
const FlowSteps = ({ current }: { current: 0 | 1 | 2 }) => (
  <StaggerItem className="mb-7">
    <div className="flex gap-1.5" aria-hidden>
      {STEPS.map((s, i) => (
        <span key={s} className="h-1 flex-1 overflow-hidden rounded-full bg-lightborder">
          <motion.span
            className="block h-full rounded-full bg-primary"
            initial={{ width: i < current ? "100%" : "0%" }}
            animate={{ width: i <= current ? "100%" : "0%" }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          />
        </span>
      ))}
    </div>
    <p className="mt-2.5 text-xs font-medium text-text-muted">
      Step {current + 1} of {STEPS.length}: <span className="text-text-secondary">{STEPS[current]}</span>
    </p>
  </StaggerItem>
);

export default FlowSteps;
