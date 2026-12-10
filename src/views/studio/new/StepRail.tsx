import { motion } from "framer-motion";
import { LuCheck } from "react-icons/lu";
import { ease } from "../../../lib/motion";
import { steps } from "./draft";

interface StepRailProps {
  current: number;
  done: boolean[];
  onSelect: (index: number) => void;
}

const StepRail = ({ current, done, onSelect }: StepRailProps) => (
  <>
    <div className="sm:hidden">
      <p className="mb-2 flex items-baseline justify-between text-sm">
        <span className="font-semibold text-text-primary">
          {steps[current].label}
        </span>
        <span className="text-xs text-text-muted">
          Step {current + 1} of {steps.length}
        </span>
      </p>
      <div className="flex gap-1.5">
        {steps.map((step, i) => (
          <button
            key={step.id}
            type="button"
            aria-label={step.label}
            aria-current={i === current ? "step" : undefined}
            onClick={() => onSelect(i)}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-lightborder"
          >
            <motion.span
              className="block h-full origin-left rounded-full bg-primary"
              initial={false}
              animate={{ scaleX: i <= current ? 1 : done[i] ? 0.35 : 0 }}
              transition={{ duration: 0.5, ease: ease.out }}
            />
          </button>
        ))}
      </div>
    </div>
    <nav
      aria-label="Course builder steps"
      className="hidden overflow-x-auto sm:block"
    >
      <ol className="relative flex min-w-[768px] justify-between">
        <span
          aria-hidden
          className="absolute left-16 right-16 top-5 h-0.5 rounded-full bg-lightborder"
        />
        <motion.span
          aria-hidden
          className="absolute left-16 right-16 top-5 h-0.5 origin-left rounded-full bg-primary"
          initial={false}
          animate={{ scaleX: current / (steps.length - 1) }}
          transition={{ duration: 0.6, ease: ease.out }}
        />
        {steps.map((step, i) => {
          const active = i === current;
          const Icon = done[i] && !active ? LuCheck : step.icon;
          return (
            <li
              key={step.id}
              className="relative flex w-32 flex-col items-center text-center"
            >
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={active ? "step" : undefined}
                className="group flex flex-col items-center gap-2 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <span
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${
                    active
                      ? "text-white"
                      : i < current || done[i]
                        ? "bg-primary-light text-primary"
                        : "bg-white text-text-secondary ring-1 ring-border group-hover:text-primary"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="step-active"
                      className="absolute inset-0 rounded-full bg-primary shadow-[0_8px_20px_-6px_rgba(107,102,222,0.7)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  <Icon className="relative" size={16} />
                </span>
                <span>
                  <span
                    className={`block text-sm font-semibold ${active ? "text-text-primary" : "text-text-secondary"}`}
                  >
                    {step.label}
                  </span>
                  <span className="block text-[11px] text-text-muted">
                    {step.hint}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  </>
);

export default StepRail;
