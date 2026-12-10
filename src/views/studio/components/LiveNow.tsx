import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LumenRays from "../../../components/fx/LumenRays";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { liveSeeds, totals } from "../data";

const HISTORY = 24;

const LiveNow = () => {
  const [counts, setCounts] = useState(() =>
    Array.from(
      { length: HISTORY },
      (_, i) => 118 + Math.round(6 * Math.sin(i / 3) + 4 * Math.cos(i * 1.7)),
    ),
  );
  const watching = counts[counts.length - 1];

  useEffect(() => {
    const id = setInterval(() => {
      setCounts((c) => {
        const next = Math.max(
          90,
          c[c.length - 1] + Math.round(Math.random() * 6 - 2.6),
        );
        return [...c.slice(1), next];
      });
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const max = Math.max(...counts) + 10;
  const min = Math.min(...counts) - 10;
  const points = counts
    .map(
      (v, i) =>
        `${(i / (HISTORY - 1)) * 100},${36 - ((v - min) / (max - min)) * 30}`,
    )
    .join(" ");

  return (
    <section className="relative flex h-full flex-col overflow-hidden rounded-[22px] bg-gradient-to-br from-primary to-[#8a86e8] p-5 text-white sm:p-6">
      <LumenRays
        tone="light"
        className="right-0 top-0 h-full w-2/3"
        spread={40}
        intensity={0.5}
        showSource={false}
      />

      <p className="relative flex items-center gap-2 text-xs font-medium text-white/80">
        <span className="relative flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/70" />
          <span className="relative h-2 w-2 rounded-full bg-white" />
        </span>
        Watching right now
      </p>

      <div className="relative mt-3 flex items-end gap-3">
        <span className="relative h-12 overflow-hidden text-5xl font-semibold tabular-nums tracking-tight">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={watching}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="block leading-none"
            >
              {watching}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="pb-1 text-sm text-white/75">
          learners across {totals.live} courses
        </span>
      </div>

      <svg
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
        className="relative mt-4 min-h-14 w-full flex-1"
      >
        <polyline
          points={points}
          fill="none"
          stroke="white"
          strokeOpacity={0.9}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative flex items-center pt-4">
        {liveSeeds.map((seed) => (
          <PeepAvatar
            key={seed}
            seed={seed}
            size={30}
            className="-ml-2 bg-white ring-2 ring-primary first:ml-0"
          />
        ))}
        <span className="ml-3 text-xs text-white/75">
          Most are on lessons 9 and 15
        </span>
      </div>
    </section>
  );
};

export default LiveNow;
