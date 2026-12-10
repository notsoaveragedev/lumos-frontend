import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  LuArrowLeft,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuDownload,
  LuFileText,
  LuMessageCircle,
} from "react-icons/lu";
import NotFound from "../../../components/NotFound";
import ProgressRing from "../../../components/fx/ProgressRing";
import { myCourses, type MyCourse } from "../data";
import { syllabus } from "../../courses/data";
import Player from "./Player";
import LessonList from "./LessonList";
import Notes from "./Notes";

const TABS = ["Overview", "Notes", "Resources"] as const;
const CHAPTERS = [
  { at: 0, label: "Intro" },
  { at: 0.28, label: "Walkthrough" },
  { at: 0.7, label: "Recap" },
];

// /lesson/watch/:lessonId, where lessonId is "<course id>-<lesson number>".
const Watch = () => {
  const { lessonId = "" } = useParams();
  const cut = lessonId.lastIndexOf("-");
  const course = myCourses.find((c) => c.id === lessonId.slice(0, cut));
  if (!course) return <NotFound />;
  const number = Math.min(
    Math.max(1, Number(lessonId.slice(cut + 1)) || 1),
    course.total,
  );
  return <WatchPage key={course.id} course={course} number={number} />;
};

// `preview` is for the landing page: no keyboard shortcuts there, so Space still scrolls.
export const WatchPage = ({
  course,
  number,
  preview = false,
}: {
  course: MyCourse;
  number: number;
  preview?: boolean;
}) => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const modules = syllabus(course.category, course.total);
  const lessons = modules.flatMap((m) => m.lessons);
  const lesson = lessons[number - 1];
  const next = lessons[number];

  // Finished lessons, saved per course. Starts with the ones done before.
  const key = `lumos.done.${course.id}`;
  const [done, setDone] = useState<number[]>(
    () =>
      JSON.parse(localStorage.getItem(key) ?? "null") ??
      lessons.slice(0, course.done).map((l) => l.number),
  );
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  useEffect(() => localStorage.setItem(key, JSON.stringify(done)), [key, done]);

  const isDone = (n: number) => done.includes(n);
  const finished = isDone(number);
  const go = (n: number) => navigate(`/lesson/watch/${course.id}-${n}`);
  const toggleDone = () =>
    setDone((d) => (finished ? d.filter((x) => x !== number) : [...d, number]));

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-full overflow-y-auto">
        <div className="mx-auto p-4 sm:p-6 max-w-[1400px]">
          {/* Top bar */}
          <div className="mb-5 flex items-center gap-3">
            <Link
              to="/lesson"
              aria-label="Back to lessons"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition bg-white text-text-secondary ring-lightborder hover:text-text-primary"
            >
              <LuArrowLeft />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-text-primary">
                {course.name}
              </p>
              <p className="text-xs text-text-muted">
                Lesson {number} of {course.total}
              </p>
            </div>
            <ProgressRing
              progress={done.length / course.total}
              size={40}
              stroke={4}
              trackClassName={"stroke-primary-light"}
            >
              <span className="text-[10px] font-semibold tabular-nums text-text-primary">
                {Math.round((done.length / course.total) * 100)}%
              </span>
            </ProgressRing>
          </div>

          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
            <div className="min-w-0">
              <Player
                key={number}
                videoRef={videoRef}
                poster={course.image}
                markers={CHAPTERS}
                shortcuts={!preview}
                nextTitle={next?.title}
                onNext={() => next && go(next.number)}
              />

              {/* Lesson title and actions */}
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <AnimatePresence mode="wait">
                    <motion.h1
                      key={number}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="text-xl font-semibold tracking-tight sm:text-2xl text-text-primary"
                    >
                      {lesson.title}
                    </motion.h1>
                  </AnimatePresence>
                  <p className="text-sm text-text-muted">
                    {lesson.minutes} min, taught by {course.instructor}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous lesson"
                    disabled={number === 1}
                    onClick={() => go(number - 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition disabled:opacity-30 bg-white text-text-secondary ring-lightborder enabled:hover:text-text-primary"
                  >
                    <LuChevronLeft />
                  </button>
                  <motion.button
                    type="button"
                    onClick={toggleDone}
                    whileTap={{ scale: 0.95 }}
                    className={`flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors ${finished ? "bg-success-bg text-success" : "bg-primary text-white hover:bg-primary-hover"}`}
                  >
                    <motion.span
                      key={String(finished)}
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", bounce: 0.6 }}
                    >
                      <LuCheck />
                    </motion.span>
                    {finished ? "Completed" : "Mark complete"}
                  </motion.button>
                  <button
                    type="button"
                    aria-label="Next lesson"
                    disabled={!next}
                    onClick={() => next && go(next.number)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition disabled:opacity-30 bg-white text-text-secondary ring-lightborder enabled:hover:text-text-primary"
                  >
                    <LuChevronRight />
                  </button>
                </div>
              </div>

              <section className="mt-6 rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
                <div className="flex w-full rounded-2xl bg-bg-grey p-1 sm:w-fit">
                  {TABS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`relative flex-1 rounded-xl px-4 py-2 text-sm font-medium transition-colors sm:flex-none ${tab === t ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`}
                    >
                      {tab === t && (
                        <motion.span
                          layoutId="watch-tab"
                          className="absolute inset-0 rounded-xl bg-white shadow-sm"
                          transition={{
                            type: "spring",
                            bounce: 0.2,
                            duration: 0.4,
                          }}
                        />
                      )}
                      <span className="relative">{t}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-5">
                  {tab === "Overview" && (
                    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_240px]">
                      <div className="text-sm leading-relaxed text-text-secondary">
                        <p>
                          In this lesson, {course.instructor.split(" ")[0]}{" "}
                          walks through{" "}
                          <span className="font-medium text-text-primary">
                            {lesson.title.toLowerCase()}
                          </span>
                          , step by step, with an example you can follow along
                          with.
                        </p>
                        <p className="mt-3">
                          Pause whenever you like, and use Notes to pin anything
                          you want to come back to.
                        </p>
                        {/* Keyboard hint only where there is a keyboard */}
                        <p className="mt-4 hidden text-xs text-text-muted sm:block">
                          Shortcuts: Space to play or pause, J and L to skip 10
                          seconds, M to mute, F for full screen.
                        </p>
                      </div>
                      <div className="rounded-2xl bg-bg-grey p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={course.avatar}
                            alt=""
                            className="h-11 w-11 rounded-xl object-cover"
                          />
                          <div>
                            <p className="text-sm font-semibold text-text-primary">
                              {course.instructor}
                            </p>
                            <p className="text-xs text-text-muted">
                              Your instructor
                            </p>
                          </div>
                        </div>
                        <Link
                          to="/inbox"
                          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white py-2 text-sm font-medium text-primary ring-1 ring-lightborder transition hover:ring-primary/30"
                        >
                          <LuMessageCircle /> Ask a question
                        </Link>
                      </div>
                    </div>
                  )}
                  {tab === "Notes" && (
                    <Notes
                      courseId={course.id}
                      lesson={number}
                      videoRef={videoRef}
                    />
                  )}
                  {tab === "Resources" && (
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {[
                        `${lesson.title} slides.pdf`,
                        "Exercise files.zip",
                        "Cheat sheet.pdf",
                      ].map((file, i) => (
                        <li
                          key={file}
                          className="flex items-center gap-3 rounded-xl p-3 ring-1 ring-lightborder"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
                            <LuFileText />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-text-primary">
                              {file}
                            </span>
                            <span className="text-xs text-text-muted">
                              {["2.4 MB", "8.1 MB", "320 KB"][i]}
                            </span>
                          </span>
                          <button
                            type="button"
                            aria-label={`Download ${file}`}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition hover:bg-bg-grey hover:text-primary"
                          >
                            <LuDownload />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            </div>

            <aside className="xl:sticky xl:top-0">
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-sm font-semibold text-text-primary">
                  Course contents
                </h2>
                <span className="text-xs text-text-muted">
                  {done.length} of {course.total} done
                </span>
              </div>
              <LessonList
                courseId={course.id}
                modules={modules}
                current={number}
                isDone={isDone}
              />
            </aside>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Watch;
