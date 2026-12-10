import { useState } from "react";
import { Link } from "react-router-dom";
import Owl from "../../../components/fx/Owl";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import { LuPlus, LuSearch } from "react-icons/lu";
import { ease } from "../../../lib/motion";
import Pipeline, { type Filter } from "./Pipeline";
import CourseCard from "./CourseCard";
import FeaturedCourse from "./FeaturedCourse";
import { courses, totals } from "../data";

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: ease.out } },
};

const Courses = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const matches = courses.filter(
    (c) =>
      (filter === "all" || c.status === filter) &&
      c.title.toLowerCase().includes(search),
  );
  const featured =
    !search && (filter === "all" || filter === "live")
      ? matches.reduce(
          (top, c) => (c.revenue > top.revenue ? c : top),
          matches[0],
        )
      : undefined;
  const rest = matches.filter((c) => c !== featured);
  const showNewTile = !search && (filter === "all" || filter === "draft");

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[1400px] p-4 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
              Courses
            </h1>
            <p className="mt-1 max-w-xl text-sm text-text-secondary">
              {totals.students.toLocaleString("en-US")} students have paid you{" "}
              <span className="font-semibold text-text-primary">
                ${totals.revenue.toLocaleString("en-US")}
              </span>{" "}
              across {totals.live} live courses.
            </p>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <label className="flex h-11 flex-1 items-center gap-2 rounded-xl bg-white px-3 ring-1 ring-lightborder focus-within:ring-primary sm:w-64">
              <LuSearch className="text-text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your courses"
                aria-label="Search your courses"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
              />
            </label>
            <Link
              to="/studio/new"
              className="flex h-11 shrink-0 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-[0_12px_24px_-14px_rgba(107,102,222,0.9)] transition hover:bg-primary-hover active:scale-[0.98]"
            >
              <LuPlus /> <span className="hidden sm:inline">New course</span>
            </Link>
          </div>
        </header>

        <div className="mt-6">
          <Pipeline value={filter} onChange={setFilter} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={grid}
            initial="hidden"
            animate="show"
            exit="exit"
            className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >
            {featured && (
              <motion.div variants={item} className="relative sm:col-span-2">
                <FeaturedCourse course={featured} />
              </motion.div>
            )}
            {rest.map((course) => (
              <motion.div key={course.id} variants={item} className="flex">
                <CourseCard course={course} />
              </motion.div>
            ))}
            {showNewTile && (
              <motion.div variants={item} className="flex">
                <Link
                  to="/studio/new"
                  className="group flex min-h-72 w-full flex-col items-center justify-center gap-3 rounded-[22px] border-2 border-dashed border-border text-text-secondary transition hover:border-primary hover:bg-primary-light/40 hover:text-primary"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white ring-1 ring-lightborder transition group-hover:rotate-90">
                    <LuPlus size={20} />
                  </span>
                  <span className="text-sm font-semibold">
                    Start a new course
                  </span>
                  <span className="text-xs text-text-muted">
                    Three lessons is enough to submit
                  </span>
                </Link>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {matches.length === 0 && (
          <div className="mt-6 flex flex-col items-center rounded-[22px] bg-white p-10 text-center ring-1 ring-lightborder">
            <Owl size={84} />
            <p className="mt-4 text-sm font-semibold text-text-primary">
              No courses match "{query}"
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Try another name, or clear the search.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 h-9 rounded-xl bg-primary-light px-4 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
};

export default Courses;
