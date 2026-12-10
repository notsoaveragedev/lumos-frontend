import { useRef, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";

const HOLD_MS = 1600;

// A button you have to press and hold. A fill sweeps across, and letting go early cancels it.
const HoldButton = ({ label, onDone }: { label: string; onDone: () => void }) => {
  const fill = useAnimationControls();
  const timer = useRef<number>(undefined);
  const [holding, setHolding] = useState(false);

  const start = () => {
    setHolding(true);
    fill.start({ scaleX: 1, transition: { duration: HOLD_MS / 1000, ease: "linear" } });
    timer.current = window.setTimeout(onDone, HOLD_MS);
  };

  const stop = () => {
    setHolding(false);
    window.clearTimeout(timer.current);
    fill.start({ scaleX: 0, transition: { duration: 0.25 } });
  };

  return (
    <button
      type="button"
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && start()}
      onKeyUp={stop}
      className="relative isolate select-none overflow-hidden rounded-xl px-4 py-2.5 text-sm font-medium text-error ring-1 ring-error/30 transition active:scale-[0.98]"
    >
      <motion.span initial={{ scaleX: 0 }} animate={fill} className="absolute inset-0 -z-10 origin-left bg-error/15" />
      {holding ? "Keep holding..." : label}
    </button>
  );
};

export default HoldButton;
