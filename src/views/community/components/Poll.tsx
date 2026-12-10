import { useState } from "react";
import { motion } from "framer-motion";
import { LuCheck } from "react-icons/lu";
import { ease } from "../../../lib/motion";

// Tap an option to vote; then every option shows its share as a growing bar.
const Poll = ({ options, votes }: { options: string[]; votes: number[] }) => {
  const [choice, setChoice] = useState<number | null>(null);
  const counts = options.map((_, i) => (votes[i] ?? 0) + (choice === i ? 1 : 0));
  const total = counts.reduce((a, b) => a + b, 0);

  return (
    <div className="mt-4 space-y-2">
      {options.map((option, i) => {
        const share = total ? Math.round((counts[i] / total) * 100) : 0;
        return (
          <button
            key={i}
            type="button"
            onClick={() => setChoice(choice === i ? null : i)}
            className={`relative flex h-11 w-full items-center overflow-hidden rounded-xl px-4 text-left text-sm font-medium ring-1 transition-colors ${
              choice === i ? "text-primary ring-primary/50" : "text-text-primary ring-lightborder hover:ring-primary/40"
            }`}
          >
            {choice !== null && (
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: share / 100 }}
                transition={{ duration: 0.6, ease: ease.out }}
                className="absolute inset-y-0 left-0 w-full origin-left bg-primary-light"
              />
            )}
            <span className="relative flex flex-1 items-center gap-2 truncate">
              {choice === i && <LuCheck />} {option || `Option ${i + 1}`}
            </span>
            {choice !== null && <span className="relative text-xs text-text-secondary tabular-nums">{share}%</span>}
          </button>
        );
      })}
      <p className="text-xs text-text-muted tabular-nums">
        {total.toLocaleString("en-US")} {total === 1 ? "vote" : "votes"}
        {choice === null && " · tap to vote"}
      </p>
    </div>
  );
};

export default Poll;
