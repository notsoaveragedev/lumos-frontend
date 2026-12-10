import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowRight, LuAward, LuPlay } from "react-icons/lu";
import GlowCard from "../../../components/fx/GlowCard";
import Tilt from "../../../components/fx/Tilt";
import { ease } from "../../../lib/motion";
import type { MyCourse } from "../data";
import { upNext } from "../../courses/data";

const FILTERS = ["In progress", "Completed", "All"] as const;
type Filter = (typeof FILTERS)[number];

const isComplete = (c: MyCourse) => c.done === c.total;

// One segment per lesson: done, the next one (pulsing), and the rest.
const LessonTrack = ({ done, total, complete }: { done: number; total: number; complete: boolean }) => (
  <div className="flex h-1.5 gap-[3px]" aria-label={`${done} of ${total} lessons done`}>
    {Array.from({ length: total }, (_, i) => (
      <span
        key={i}
        className={`flex-1 rounded-full ${
          i < done
            ? complete ? "bg-success" : "bg-primary"
            : i === done ? "animate-pulse bg-primary/40" : "bg-bg-muted"
        }`}
      />
    ))}
  </div>
);

const CourseCard = ({ course }: { course: MyCourse }) => {
  const percent = Math.round((course.done / course.total) * 100);
  const complete = isComplete(course);
  const next = upNext(course);

  return (
    <Tilt className="h-full">
      <GlowCard radius={22} className="h-full" innerClassName="flex flex-col p-2">
        <Link to={`/lesson/watch/${course.id}-${next.number}`} className="flex h-full flex-col">
          <div className="relative h-40 overflow-hidden rounded-[15px]">
            <img src={course.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black-primary/75 via-black-primary/10 to-transparent" />

            <span className="absolute left-2.5 top-2.5 rounded-lg border border-white/15 bg-black-primary/35 px-2 py-1 text-[10px] font-medium text-white backdrop-blur-md">
              {course.category}
            </span>
            {complete && (
              <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-lg bg-success px-2 py-1 text-[10px] font-semibold text-white">
                <LuAward /> Completed
              </span>
            )}

            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 shadow-xl backdrop-blur transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                <LuPlay className="ml-0.5" />
              </span>
            </span>

            <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between text-white">
              <span className="text-[11px] text-white/80">
                {complete ? `All ${course.total} lessons` : `Lesson ${course.done + 1} of ${course.total}`}
              </span>
              <span className="text-xl font-semibold leading-none tracking-[-0.02em] tabular-nums">
                {percent}
                <span className="text-xs font-medium text-white/70">%</span>
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3.5 px-2.5 pb-2.5 pt-4">
            <div>
              <p className="line-clamp-1 text-[15px] font-semibold tracking-[-0.01em] text-text-primary">{course.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-text-muted">
                <img src={course.avatar} alt="" className="h-4 w-4 rounded-full object-cover" />
                {course.instructor}
              </p>
            </div>

            <LessonTrack done={course.done} total={course.total} complete={complete} />

            <div className="mt-auto flex items-center gap-3 rounded-xl bg-bg-grey p-2.5 pl-3 transition-colors group-hover:bg-primary-light">
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-text-muted">
                  {complete ? "Certificate" : "Up next"}
                </span>
                <span className="block truncate text-xs font-medium text-text-primary">
                  {complete ? "Ready to download" : `${next.title} · ${next.minutes} min`}
                </span>
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                <LuArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </Link>
      </GlowCard>
    </Tilt>
  );
};

const MyCourses = ({ courses }: { courses: MyCourse[] }) => {
  const [filter, setFilter] = useState<Filter>("In progress");

  const visible = courses.filter((c) =>
    filter === "All" ? true : filter === "Completed" ? isComplete(c) : !isComplete(c),
  );

  return (
    <section id="my-courses">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.01em] text-text-primary">My courses</h2>
          <p className="mt-0.5 text-xs text-text-muted">
            {courses.filter((c) => !isComplete(c)).length} in progress, {courses.filter(isComplete).length} completed
          </p>
        </div>
        <div className="flex rounded-xl bg-white p-1 ring-1 ring-lightborder">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === f ? "text-white" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter === f && (
                <motion.span layoutId="my-courses-filter" className="absolute inset-0 rounded-lg bg-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
              )}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((course, i) => (
            <motion.div
              key={course.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, delay: i * 0.04, ease: ease.out }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default MyCourses;
