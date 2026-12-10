import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuFlag, LuTriangleAlert } from "react-icons/lu";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { funnel } from "../data";
import {
  isDone,
  journey,
  journeyCourses,
  students,
  type Student,
} from "./data";

const BAR = 150;

interface JourneyProps {
  onOpen: (s: Student) => void;
}

const Journey = ({ onOpen }: JourneyProps) => {
  const [courseId, setCourseId] = useState("ui-design");
  const [hover, setHover] = useState<number>();
  const course = journeyCourses.find((c) => c.id === courseId)!;
  const { here, finished, stuck } = journey(course);
  const max = Math.max(...here);
  const faces = students.filter((s) => s.courseId === courseId && !isDone(s));

  return (
    <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-[15px] font-semibold text-text-primary">
            Where everyone is right now
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Each column is a lesson. Taller means more people are sitting on it.
          </p>
        </div>
        <dl className="flex gap-6 text-right">
          <div>
            <dt className="text-[11px] text-text-muted">Enrolled</dt>
            <dd className="text-lg font-semibold tabular-nums text-text-primary">
              {course.students.toLocaleString("en-US")}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-text-muted">Finished</dt>
            <dd className="text-lg font-semibold tabular-nums text-success">
              {finished.toLocaleString("en-US")}
            </dd>
          </div>
        </dl>
      </header>

      <div
        role="tablist"
        aria-label="Course"
        className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {journeyCourses.map((c) => {
          const on = c.id === courseId;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setCourseId(c.id)}
              className={`relative h-9 shrink-0 rounded-xl px-3.5 text-[13px] font-medium transition-colors ${
                on
                  ? "text-white"
                  : "text-text-secondary ring-1 ring-lightborder hover:text-primary"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="journey-course"
                  className="absolute inset-0 rounded-xl bg-black-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{c.title}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-2 overflow-x-auto pb-1 pt-12">
        <div className="flex min-w-[640px] items-end gap-3">
          <div
            className="relative flex h-60 flex-1 items-end gap-[3px]"
            onMouseLeave={() => setHover(undefined)}
          >
            {here.map((count, i) => {
              const isStuck = i === stuck;
              const people = faces.filter((s) => s.lesson === i + 1);
              return (
                <div
                  key={`${courseId}-${i}`}
                  className="relative flex h-full flex-1 flex-col items-center justify-end"
                  onMouseEnter={() => setHover(i)}
                >
                  <AnimatePresence>
                    {hover === i && (
                      <motion.p
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="pointer-events-none absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-lg bg-black-primary px-2.5 py-1.5 text-[11px] font-medium text-white shadow-lg"
                      >
                        Lesson {i + 1}: {count} here
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="relative w-full">
                    {people.length > 0 && (
                      <div className="absolute bottom-full left-1/2 z-[1] mb-1 flex -translate-x-1/2 flex-col-reverse items-center">
                        {people.slice(0, 3).map((s, n) => (
                          <motion.button
                            key={s.id}
                            type="button"
                            aria-label={`Open ${s.name}`}
                            onClick={() => onOpen(s)}
                            initial={{ opacity: 0, y: -16, scale: 0.6 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 20,
                              delay: 0.35 + i * 0.02 + n * 0.06,
                            }}
                            whileHover={{ scale: 1.2, zIndex: 2 }}
                            className="-mt-2 rounded-full ring-2 ring-white"
                          >
                            <PeepAvatar seed={s.name} size={26} />
                          </motion.button>
                        ))}
                      </div>
                    )}
                    <motion.span
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 22,
                        delay: i * 0.018,
                      }}
                      style={{ height: Math.max(6, (count / max) * BAR) }}
                      className={`block w-full origin-bottom rounded-t-md transition-colors ${
                        isStuck
                          ? "bg-warning"
                          : hover === i
                            ? "bg-primary"
                            : "bg-primary/25"
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-2 text-[10px] tabular-nums ${
                      isStuck ? "font-semibold text-warning" : "text-text-muted"
                    }`}
                  >
                    {i + 1}
                  </span>
                </div>
              );
            })}
          </div>

          <motion.div
            key={courseId}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6 flex h-[150px] w-24 shrink-0 flex-col items-center justify-end rounded-2xl bg-[repeating-conic-gradient(var(--color-success-bg)_0_25%,white_0_50%)] bg-[length:16px_16px] pb-3 ring-1 ring-success/30"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-success text-white shadow-[0_8px_20px_-8px_rgba(34,197,94,0.8)]">
              <LuFlag size={16} />
            </span>
            <span className="mt-2 rounded-md bg-white px-1.5 text-lg font-semibold tabular-nums text-text-primary">
              {finished}
            </span>
            <span className="rounded-md bg-white px-1.5 text-[10px] text-text-muted">
              finished
            </span>
          </motion.div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={courseId}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={`mt-5 flex items-start gap-2.5 rounded-2xl p-3.5 text-sm ${
            stuck >= 0
              ? "bg-warning-bg text-text-primary"
              : "bg-success-bg text-text-primary"
          }`}
        >
          {stuck >= 0 ? (
            <>
              <LuTriangleAlert className="mt-0.5 shrink-0 text-warning" />
              <span>
                <b className="font-semibold">
                  {here[stuck]} people are stuck on lesson {stuck + 1}.
                </b>{" "}
                {course.title === funnel.course
                  ? funnel.insight
                  : "That is more than twice any other lesson."}
              </span>
            </>
          ) : (
            <>
              <LuFlag className="mt-0.5 shrink-0 text-success" />
              <span>
                <b className="font-semibold">No bottlenecks.</b> People move
                through {course.title} at a steady pace.
              </span>
            </>
          )}
        </motion.p>
      </AnimatePresence>
    </section>
  );
};

export default Journey;
