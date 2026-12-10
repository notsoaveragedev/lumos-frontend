import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuClock, LuPlay } from "react-icons/lu";
import LumenRays from "../../../components/fx/LumenRays";
import { ease } from "../../../lib/motion";
import { heroImg, type MyCourse } from "../data";
import { upNext } from "../../courses/data";

const SLIDE_SECONDS = 7;

// A cinematic carousel of in-progress courses. It advances when the active
// timer bar finishes, so pausing the bar (hover) also pauses the carousel.
const Spotlight = ({ courses }: { courses: MyCourse[] }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const course = courses[index];
  const percent = Math.round((course.done / course.total) * 100);
  const nextLesson = upNext(course);
  const next = () => setIndex((i) => (i + 1) % courses.length);

  const timerBar = (active: boolean) =>
    active ? (
      <span
        key={index}
        onAnimationEnd={next}
        className="block h-full origin-left rounded-full bg-white motion-safe:animate-[lumos-fill_7s_linear_forwards]"
        style={{ animationPlayState: paused ? "paused" : "running", animationDuration: `${SLIDE_SECONDS}s` }}
      />
    ) : null;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate h-[460px] overflow-hidden rounded-[28px] bg-black-primary text-white sm:h-[440px]"
    >
      {/* Crossfading backdrop with a slow zoom */}
      <AnimatePresence initial={false}>
        <motion.img
          key={course.id}
          src={heroImg(course.image)}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: SLIDE_SECONDS + 1, ease: "linear" } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-primary/30 mix-blend-multiply" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black-primary/90 via-black-primary/55 to-black-primary/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black-primary/70 to-transparent" />
      <LumenRays tone="light" className="-z-10 left-[28%] top-0 h-full w-[70%]" spread={50} intensity={0.55} />

      <div className="flex h-full gap-8 p-6 sm:p-9">
        {/* Slide copy */}
        <div className="flex min-w-0 flex-1 flex-col justify-end">
          <AnimatePresence mode="wait">
            <motion.div key={course.id} initial="hidden" animate="show" exit="exit">
              <motion.p
                variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 }, exit: { opacity: 0 } }}
                transition={{ duration: 0.5, ease: ease.out }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-success" /> Continue learning · {course.category}
              </motion.p>

              <h2 className="max-w-xl text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.75rem]">
                {course.name.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    className="mr-[0.25em] inline-block"
                    variants={{
                      hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
                      show: { opacity: 1, y: 0, filter: "blur(0px)" },
                      exit: { opacity: 0, y: -8, filter: "blur(4px)" },
                    }}
                    transition={{ duration: 0.7, delay: 0.08 + i * 0.06, ease: ease.out }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h2>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 }, exit: { opacity: 0 } }}
                transition={{ duration: 0.6, delay: 0.3, ease: ease.out }}
              >
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/75">
                  <span>
                    Up next: <span className="font-medium text-white">Lesson {nextLesson.number} · {nextLesson.title}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <LuClock className="text-xs" /> {nextLesson.minutes} min
                  </span>
                </p>

                <div className="mt-5 flex max-w-md items-center gap-3">
                  <img src={course.avatar} alt="" className="h-8 w-8 rounded-full object-cover ring-2 ring-white/30" />
                  <div className="flex-1">
                    <div className="flex justify-between text-[11px] text-white/70">
                      <span>{course.instructor}</span>
                      <span className="tabular-nums">
                        {course.done} of {course.total} lessons · {percent}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
                      <motion.div
                        className="h-full rounded-full bg-white"
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        transition={{ duration: 1.1, delay: 0.4, ease: ease.out }}
                      />
                    </div>
                  </div>
                </div>

                <Link
                  to={`/lesson/watch/${course.id}-${nextLesson.number}`}
                  className="mt-6 inline-flex h-11 items-center gap-2.5 rounded-xl bg-white pl-2 pr-5 text-sm font-semibold text-black-primary shadow-[0_10px_30px_-10px_rgba(255,255,255,.5)] transition hover:bg-primary-light active:scale-[0.98]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white">
                    <LuPlay className="ml-0.5 text-xs" />
                  </span>
                  Resume lesson
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Queue: each item is a tab with its own timer */}
        <div className="hidden w-[270px] shrink-0 flex-col justify-end gap-2 lg:flex">
          <p className="mb-1 px-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">In progress</p>
          {courses.map((c, i) => {
            const active = i === index;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border p-2 text-left backdrop-blur-md transition duration-300 ${
                  active ? "border-white/30 bg-white/15" : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                <img
                  src={c.image}
                  alt=""
                  className={`h-11 w-14 rounded-lg object-cover transition duration-300 ${active ? "" : "opacity-60 grayscale-[40%] group-hover:opacity-90"}`}
                />
                <span className="min-w-0 flex-1">
                  <span className={`block truncate text-xs font-semibold ${active ? "text-white" : "text-white/70"}`}>{c.name}</span>
                  <span className="block text-[10px] text-white/50">{Math.round((c.done / c.total) * 100)}% complete</span>
                </span>
                <span className="absolute inset-x-3 bottom-1 h-0.5 overflow-hidden rounded-full">{timerBar(active)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile dots */}
      <div className="absolute right-6 top-6 flex gap-1.5 lg:hidden">
        {courses.map((c, i) => (
          <button
            key={c.id}
            type="button"
            aria-label={`Show ${c.name}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 overflow-hidden rounded-full bg-white/30 transition-all ${i === index ? "w-8" : "w-1.5"}`}
          >
            {timerBar(i === index)}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Spotlight;
