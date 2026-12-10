import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties } from "react";

interface LumenRaysProps {
  className?: string;
  /** Spread of the light cone in degrees. */
  spread?: number;
  /** Overall strength of the rays, 0 to 1. */
  intensity?: number;
  /** Show the bright source point at the apex. */
  showSource?: boolean;
  /** "light" uses white rays, for dark or photographic backgrounds. */
  tone?: "primary" | "light";
}

/**
 * The Lumos signature motif: a cone of light rays falling from a single
 * source point. Built only from Lumos primary tints and white.
 * Position it with `className` (it fills its box, apex at top centre).
 */
const LumenRays = ({
  className = "",
  spread = 64,
  intensity = 1,
  showSource = true,
  tone = "primary",
}: LumenRaysProps) => {
  const reduce = useReducedMotion();
  const half = spread / 2;
  const a = (v: number) => (v * intensity).toFixed(3);

  const cone = `conic-gradient(from ${180 - half - 8}deg at 50% 0%, transparent 0deg, #000 8deg, #000 ${spread + 8}deg, transparent ${spread + 16}deg)`;
  const falloff = "radial-gradient(ellipse 70% 95% at 50% 0%, #000 0%, rgba(0,0,0,.55) 45%, transparent 85%)";

  const raysStyle: CSSProperties = {
    background:
      tone === "light"
        ? `repeating-conic-gradient(from 0deg at 50% 0%, rgba(255,255,255,${a(0.2)}) 0deg 1.6deg, rgba(255,255,255,0) 1.6deg 4.5deg)`
        : `repeating-conic-gradient(from 0deg at 50% 0%, rgba(107,102,222,${a(0.16)}) 0deg 1.6deg, rgba(235,235,251,0) 1.6deg 4.5deg)`,
    maskImage: `${cone}, ${falloff}`,
    WebkitMaskImage: `${cone}, ${falloff}`,
    maskComposite: "intersect",
    WebkitMaskComposite: "source-in",
  };

  const washStyle: CSSProperties = {
    background:
      tone === "light"
        ? `radial-gradient(ellipse 38% 75% at 50% 0%, rgba(255,255,255,${a(0.22)}) 0%, rgba(235,235,251,${a(0.1)}) 40%, transparent 75%)`
        : `radial-gradient(ellipse 38% 75% at 50% 0%, rgba(107,102,222,${a(0.16)}) 0%, rgba(235,235,251,${a(0.35)}) 40%, transparent 75%)`,
    maskImage: cone,
    WebkitMaskImage: cone,
  };

  return (
    <div aria-hidden className={`pointer-events-none absolute overflow-hidden ${className}`}>
      <div className="absolute inset-0" style={washStyle} />
      <motion.div
        className="absolute inset-0 origin-top"
        style={raysStyle}
        animate={reduce ? undefined : { rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 14, ease: "easeInOut", repeat: Infinity }}
      />
      {showSource && (
        <div
          className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          style={{ boxShadow: "0 0 18px 6px rgba(107,102,222,.45), 0 0 4px 1px #fff" }}
        />
      )}
    </div>
  );
};

export default LumenRays;
