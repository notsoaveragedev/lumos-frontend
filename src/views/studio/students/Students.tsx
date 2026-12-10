import { useCallback, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  LuCheck,
  LuChevronRight,
  LuFlame,
  LuSearch,
  LuSend,
} from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { ease } from "../../../lib/motion";
import { totals } from "../data";
import Journey from "./Journey";
import StudentPanel from "./StudentPanel";
import {
  courseOf,
  isDone,
  progressOf,
  seen,
  segmentOf,
  segments,
  students,
  type Segment,
  type Student,
} from "./data";

const Students = () => {
  const [segment, setSegment] = useState<Segment>("all");
  const [query, setQuery] = useState("");
  const location = useLocation();
  const linked = () => students.find((s) => s.id === location.state?.student);
  const [open, setOpen] = useState<Student | undefined>(linked);
  const [seenKey, setSeenKey] = useState(location.key);
  if (seenKey !== location.key) {
    setSeenKey(location.key);
    if (linked()) setOpen(linked());
  }
  const [nudged, setNudged] = useState<Set<string>>(new Set());

  const nudge = (list: Student[]) =>
    setNudged((prev) => new Set([...prev, ...list.map((s) => s.id)]));
  const close = useCallback(() => setOpen(undefined), []);

  const search = query.trim().toLowerCase();
  const count = (id: Segment) =>
    students.filter((s) => id === "all" || segmentOf(s) === id).length;
  const list = students
    .filter((s) => segment === "all" || segmentOf(s) === segment)
    .filter(
      (s) =>
        s.name.toLowerCase().includes(search) ||
        courseOf(s).title.toLowerCase().includes(search),
    )
    .sort((a, b) => a.lastActive - b.lastActive);
  const waiting = students.filter(
    (s) => segmentOf(s) === "nudge" && !nudged.has(s.id),
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
            Students
          </h1>
          <p className="mt-1 max-w-xl text-sm text-text-secondary">
            {totals.students.toLocaleString("en-US")} people are learning from
            you.{" "}
            {waiting.length > 0 ? (
              <>
                <span className="font-semibold text-text-primary">
                  {waiting.length} of them
                </span>{" "}
                have gone quiet for a week or more.
              </>
            ) : (
              "Everyone who went quiet has had a nudge."
            )}
          </p>
        </header>

        <Journey onOpen={setOpen} />

        <section className="grid grid-cols-[minmax(0,1fr)] gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter students"
              className="-mx-4 flex gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0"
            >
              {segments.map((s) => {
                const on = s.id === segment;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setSegment(s.id)}
                    className={`relative flex h-10 shrink-0 items-center gap-2 rounded-xl px-3.5 text-sm font-medium transition-colors ${
                      on
                        ? "text-text-primary"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="student-segment"
                        className="absolute inset-0 rounded-xl bg-white shadow-[0_6px_18px_-10px_rgba(107,102,222,0.6)] ring-1 ring-lightborder"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 34,
                        }}
                      />
                    )}
                    <span className="relative">{s.label}</span>
                    <span
                      className={`relative rounded-md px-1.5 text-[11px] tabular-nums ${
                        on && s.id === "nudge"
                          ? "bg-warning text-white"
                          : on
                            ? "bg-primary-light text-primary"
                            : "bg-bg-grey text-text-muted"
                      }`}
                    >
                      {count(s.id)}
                    </span>
                  </button>
                );
              })}
            </div>
            <label className="flex h-11 w-full items-center gap-2 rounded-xl bg-white px-3 ring-1 ring-lightborder focus-within:ring-primary sm:w-72">
              <LuSearch className="text-text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or course"
                aria-label="Search students"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted"
              />
            </label>
          </div>

          <AnimatePresence>
            {segment === "nudge" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-4 rounded-[22px] bg-black-primary p-4 text-white sm:p-5">
                  <div className="flex -space-x-2">
                    {students
                      .filter((s) => segmentOf(s) === "nudge")
                      .map((s, i) => (
                        <motion.span
                          key={s.id}
                          animate={
                            nudged.has(s.id)
                              ? {
                                  y: [0, -10, 0],
                                  transition: { delay: i * 0.08 },
                                }
                              : undefined
                          }
                          className="relative rounded-full ring-2 ring-black-primary"
                        >
                          <PeepAvatar seed={s.name} size={36} />
                          {nudged.has(s.id) && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.15 + i * 0.08 }}
                              className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-success text-white ring-2 ring-black-primary"
                            >
                              <LuCheck size={9} strokeWidth={3} />
                            </motion.span>
                          )}
                        </motion.span>
                      ))}
                  </div>
                  <p className="min-w-0 flex-1 text-sm text-white/75">
                    {waiting.length > 0
                      ? "Each gets a short note pointing at the exact lesson they left."
                      : "Everyone here has a note on the way."}
                  </p>
                  <button
                    type="button"
                    disabled={waiting.length === 0}
                    onClick={() => nudge(waiting)}
                    className="flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-black-primary transition hover:bg-primary-light active:scale-[0.98] disabled:bg-white/10 disabled:text-white/60"
                  >
                    {waiting.length > 0 ? (
                      <>
                        <LuSend size={14} /> Nudge all {waiting.length}
                      </>
                    ) : (
                      <>
                        <LuCheck /> All nudged
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.ol
            key={segment}
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.03 } } }}
            className="grid grid-cols-[minmax(0,1fr)] gap-2"
          >
            {list.map((s) => (
              <motion.li
                key={s.id}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.4, ease: ease.out },
                  },
                }}
              >
                <StudentRow
                  student={s}
                  nudged={nudged.has(s.id)}
                  onOpen={() => setOpen(s)}
                />
              </motion.li>
            ))}
          </motion.ol>

          {list.length === 0 && (
            <div className="flex flex-col items-center rounded-[22px] bg-white p-10 text-center ring-1 ring-lightborder">
              <Owl size={84} />
              <p className="mt-4 text-sm font-semibold text-text-primary">
                Nobody matches "{query}"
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
        </section>
      </div>

      <StudentPanel
        student={open}
        nudged={!!open && nudged.has(open.id)}
        onNudge={(s) => nudge([s])}
        onClose={close}
      />
    </MotionConfig>
  );
};

const StudentRow = ({
  student: s,
  nudged,
  onOpen,
}: {
  student: Student;
  nudged: boolean;
  onOpen: () => void;
}) => {
  const course = courseOf(s);
  const done = isDone(s);
  const quiet = segmentOf(s) === "nudge";

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 rounded-2xl bg-white p-3 pr-4 text-left ring-1 ring-lightborder transition hover:-translate-y-px hover:shadow-[0_14px_30px_-18px_rgba(107,102,222,0.6)] hover:ring-primary/30 md:grid-cols-[auto_minmax(0,1.3fr)_minmax(0,1.6fr)_7rem_6rem_auto]"
    >
      <PeepAvatar seed={s.name} size={44} />
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-text-primary">
          {s.name}
        </span>
        <span className="block truncate text-xs text-text-muted">{s.city}</span>
      </span>

      <span className="col-span-3 min-w-0 md:col-span-1">
        <span className="flex justify-between gap-3 text-xs">
          <span className="truncate text-text-secondary">{course.title}</span>
          <span className="shrink-0 tabular-nums text-text-muted">
            {done ? "Done" : `${s.lesson}/${course.lessons}`}
          </span>
        </span>
        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-bg-grey">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progressOf(s) }}
            transition={{ duration: 0.8, ease: ease.out, delay: 0.2 }}
            className={`block h-full origin-left rounded-full ${
              done ? "bg-success" : quiet ? "bg-warning" : "bg-primary"
            }`}
          />
        </span>
      </span>

      <span
        className={`row-start-1 col-start-3 text-right text-xs md:col-start-auto md:row-start-auto md:text-left ${
          quiet ? "font-semibold text-warning" : "text-text-secondary"
        }`}
      >
        {seen(s.lastActive)}
      </span>

      <span className="hidden md:block">
        {s.streak > 0 ? (
          <span className="inline-flex items-center gap-1 rounded-lg bg-warning-bg px-2 py-1 text-xs font-semibold text-warning">
            <LuFlame size={12} /> {s.streak}
          </span>
        ) : (
          <span className="text-xs text-text-muted">No streak</span>
        )}
      </span>

      <span className="hidden items-center gap-2 md:flex">
        {nudged && (
          <span className="flex items-center gap-1 text-xs font-medium text-success">
            <LuCheck size={12} /> Nudged
          </span>
        )}
        <LuChevronRight className="text-text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
      </span>
    </button>
  );
};

export default Students;
