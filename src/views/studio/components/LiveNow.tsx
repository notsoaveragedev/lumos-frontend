import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Globe from "../../../components/fx/Globe";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import {
  liveArcs,
  liveCountries,
  liveMarkers,
  liveSeeds,
  totals,
} from "../data";

const LiveNow = () => {
  const [watching, setWatching] = useState(127);

  useEffect(() => {
    const id = setInterval(() => {
      setWatching((w) => Math.max(90, w + Math.round(Math.random() * 6 - 2.6)));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex h-full flex-col overflow-hidden rounded-[22px] bg-gradient-to-br from-primary to-[#8a86e8] p-5 text-white sm:p-6">
      <div className="absolute -bottom-32 -right-36 w-[320px]">
        <Globe markers={liveMarkers} arcs={liveArcs} />
      </div>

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
        <span className="pb-1 text-sm text-white/75">learners</span>
      </div>

      <p className="relative mt-1 max-w-[60%] text-sm text-white/75">
        across {totals.live} courses in {liveCountries} countries
      </p>

      <div className="pointer-events-none relative mt-auto max-w-[calc(100%-176px)] pt-24">
        <div className="flex">
          {liveSeeds.map((seed) => (
            <PeepAvatar
              key={seed}
              seed={seed}
              size={30}
              className="-ml-2 bg-white ring-2 ring-primary first:ml-0"
            />
          ))}
        </div>
        <span className="mt-2 block text-xs text-white/75">
          Most are on lessons 9 and 15
        </span>
      </div>
    </section>
  );
};

export default LiveNow;
