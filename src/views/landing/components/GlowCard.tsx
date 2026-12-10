import type { ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * A card whose 1px border lights up in Lumos primary where the cursor is.
 * Technique adapted from chanhdai/glow-card-grid (MIT, (c) ncdai): pointer
 * position drives a radial gradient behind a 1px inset surface.
 */
const GlowCard = ({ children, className = "", innerClassName = "" }: GlowCardProps) => {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const border = useMotionTemplate`radial-gradient(240px circle at ${x}px ${y}px, rgba(107,102,222,.75), transparent 65%)`;
  const wash = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(107,102,222,.07), transparent 60%)`;

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-500);
        y.set(-500);
      }}
      className={`group relative rounded-[26px] bg-lightborder p-px ${className}`}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[26px]" style={{ background: border }} />
      <div className={`relative h-full overflow-hidden rounded-[25px] bg-white ${innerClassName}`}>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={{ background: wash }} />
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
