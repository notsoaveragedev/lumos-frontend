import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight, LuPlus } from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import LumenRays from "../../../components/fx/LumenRays";
import { ease } from "../../../lib/motion";
import LivePreview from "./LivePreview";
import { allLessons, videoCount, type Draft } from "./draft";

const Submitted = ({
  draft,
  onRestart,
}: {
  draft: Draft;
  onRestart: () => void;
}) => {
  const missing = allLessons(draft).length - videoCount(draft);
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative isolate overflow-hidden rounded-[28px] bg-black-primary px-5 py-10 text-white sm:px-10 sm:py-14"
    >
      <LumenRays
        tone="light"
        spread={70}
        intensity={0.9}
        className="inset-x-0 -top-px bottom-0 -z-10"
      />
      <span
        aria-hidden
        className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[70%] -translate-x-1/2 rounded-full bg-primary/40 blur-3xl"
      />

      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: ease.out }}
            className="text-sm font-medium text-primary-light"
          >
            Sent to review
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7, ease: ease.out }}
            className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl"
          >
            {draft.title} is on its way.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7, ease: ease.out }}
            className="mt-4 max-w-md text-sm leading-relaxed text-white/70"
          >
            A Lumos reviewer usually replies within 2 days.{" "}
            {missing
              ? `Upload the ${missing} remaining ${missing === 1 ? "video" : "videos"} from the course page meanwhile, so every lesson can go live on approval.`
              : "Every lesson has its video, so it can go live the moment it is approved."}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7, ease: ease.out }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to="/studio/courses"
              className="flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-black-primary transition hover:bg-primary-light active:scale-[0.98]"
            >
              See all courses <LuArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={onRestart}
              className="flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white ring-1 ring-white/25 transition hover:bg-white/10"
            >
              <LuPlus size={15} /> Start another
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -120, rotate: -6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, rotate: 2, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 14,
            delay: 0.15,
          }}
        >
          <div className="relative">
            <Owl size={72} className="absolute -top-14 right-6 z-10" />
            <LivePreview draft={draft} caption={false} />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Submitted;
