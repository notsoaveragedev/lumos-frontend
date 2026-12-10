import type { ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Corner radius in px. */
  radius?: number;
}

/**
 * A card whose 1px border lights up in Lumos primary where the cursor is.
 * Technique adapted from chanhdai/glow-card-grid (MIT, (c) ncdai): pointer
 * position drives a radial gradient behind a 1px inset surface.
 */
const GlowCard = ({ children, className = "", innerClassName = "", radius = 26 }: GlowCardProps) => {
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
      className={`group relative bg-lightborder p-px ${className}`}
      style={{ borderRadius: radius }}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: border, borderRadius: radius }} />
      <div className={`relative h-full overflow-hidden bg-white ${innerClassName}`} style={{ borderRadius: radius - 1 }}>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10" style={{ background: wash }} />
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
