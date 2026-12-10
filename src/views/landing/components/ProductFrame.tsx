import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import ProductPreview, { PREVIEW_HEIGHT, PREVIEW_WIDTH } from "./ProductPreview";
import { ease } from "../../../lib/motion";

/**
 * "Say Lumos": the real dashboard starts unlit (grey, dimmed). A band of
 * light sweeps down over it and everything it passes comes alive. After the
 * reveal, a soft lumen spotlight follows the cursor across the frame.
 */
const ProductFrame = () => {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  // Fit the fixed-size preview to the frame width.
  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / PREVIEW_WIDTH);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Light sweep, 0 = unlit, 1 = fully lit.
  const lit = useMotionValue(reduce ? 1 : 0);
  useEffect(() => {
    if (reduce) {
      lit.set(1);
      return;
    }
    const controls = animate(lit, 1, { duration: 1.8, delay: 0.9, ease: ease.inOut });
    return () => controls.stop();
  }, [lit, reduce]);

  const dimClip = useMotionTemplate`inset(${useTransform(lit, (v) => v * 100)}% 0 0 0)`;
  const bandTop = useMotionTemplate`${useTransform(lit, (v) => v * 100)}%`;
  const bandOpacity = useTransform(lit, [0, 0.04, 0.9, 1], [0, 1, 1, 0]);

  // Gentle tilt that settles as the frame scrolls into view.
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start end", "start 0.35"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [14, 0]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, 0]);

  // Cursor spotlight.
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, rgba(107,102,222,0.13), transparent 65%)`;
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => {
    mx.set(-1000);
    my.set(-1000);
  };

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-6xl [perspective:1600px]">
      {/* Glow pooling beneath the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -bottom-16 top-1/3 rounded-[48px] opacity-80 blur-3xl"
        style={{ background: "radial-gradient(60% 60% at 50% 40%, rgba(107,102,222,.28), transparent 70%)" }}
      />

      <motion.div
        style={{ rotateX, y, transformOrigin: "50% 0%" }}
        className="relative rounded-[22px] bg-white/70 p-1.5 shadow-[0_0_0_1px_rgba(107,102,222,.14),0_30px_80px_-24px_rgba(107,102,222,.45)] backdrop-blur md:p-2"
      >
        <div
          ref={viewportRef}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="relative overflow-hidden rounded-2xl border border-lightborder bg-bg-grey"
          style={{ height: PREVIEW_HEIGHT * scale }}
        >
          <div
            inert
            aria-hidden
            className="pointer-events-none select-none"
            style={{ width: PREVIEW_WIDTH, transform: `scale(${scale})`, transformOrigin: "0 0" }}
          >
            <ProductPreview />
          </div>

          {/* Unlit layer: greys and dims whatever the light has not reached yet */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-white/45 backdrop-grayscale"
            style={{ clipPath: dimClip }}
          />

          {/* The sweeping band of light */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 h-40 -translate-y-full"
            style={{ top: bandTop, opacity: bandOpacity }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to bottom, transparent, rgba(235,235,251,.55) 70%, rgba(107,102,222,.18))" }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-px bg-white"
              style={{ boxShadow: "0 0 24px 6px rgba(107,102,222,.55), 0 0 6px 1px #fff" }}
            />
          </motion.div>

          {/* Soft fade where the preview is cut off */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-b from-transparent to-bg-grey"
          />

          {/* Cursor spotlight */}
          <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
        </div>
      </motion.div>
    </div>
  );
};

export default ProductFrame;
