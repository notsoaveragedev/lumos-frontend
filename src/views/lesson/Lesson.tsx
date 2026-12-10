import { motion, MotionConfig } from "framer-motion";
import { LuAward, LuClock, LuFlame } from "react-icons/lu";
import { ease } from "../../lib/motion";
import Spotlight from "./components/Spotlight";
import MyCourses from "./components/MyCourses";
import Explore from "./components/Explore";
import { myCourses, shopCourses } from "./data";

const stats = [
  { icon: LuClock, label: "52h watched" },
  { icon: LuFlame, label: "7 day streak" },
  { icon: LuAward, label: "2 certificates" },
];

const inProgress = myCourses.filter((c) => c.done < c.total).slice(0, 4);

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: ease.out },
});

const Lesson = () => (
  <MotionConfig reducedMotion="user">
    <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-10">
      <motion.header {...rise(0)} className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-text-primary">Lessons</h1>
          <p className="mt-1 text-sm text-text-muted">Pick up where you left off, or find something new.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {stats.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-text-secondary ring-1 ring-lightborder">
              <Icon className="text-primary" /> {label}
            </span>
          ))}
        </div>
      </motion.header>

      <motion.div {...rise(0.08)} className="-mt-4">
        <Spotlight courses={inProgress} />
      </motion.div>

      <motion.div {...rise(0.16)}>
        <MyCourses courses={myCourses} />
      </motion.div>

      <motion.div {...rise(0.24)}>
        <Explore courses={shopCourses} />
      </motion.div>
    </div>
  </MotionConfig>
);

export default Lesson;
