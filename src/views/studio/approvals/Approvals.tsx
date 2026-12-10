import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { LuCheck, LuShieldCheck, LuTimer } from "react-icons/lu";
import ProgressRing from "../../../components/fx/ProgressRing";
import { getStudioCourse } from "../data";
import FixCard from "./FixCard";
import {
  approved,
  checks,
  guidelines,
  inReview,
  record,
  stages,
  type Submission,
} from "./data";

const Stages = ({ current }: { current: number }) => (
  <ol className="grid grid-cols-4">
    {stages.map((label, i) => {
      const done = i < current;
      const now = i === current;
      return (
        <li key={label} className="relative flex flex-col items-center">
          {i > 0 && (
            <span className="absolute right-1/2 top-3 h-0.5 w-full -translate-y-1/2 bg-lightborder">
              <motion.span
                initial={false}
                animate={{ scaleX: i <= current ? 1 : 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 origin-left bg-primary"
              />
            </span>
          )}
          <span
            className={`relative flex h-6 w-6 items-center justify-center rounded-full text-white transition-colors duration-500 ${
              done
                ? "bg-primary"
                : now
                  ? "bg-white ring-2 ring-primary"
                  : "bg-white ring-2 ring-lightborder"
            }`}
          >
            {done && <LuCheck size={12} strokeWidth={3} />}
            {now && (
              <>
                <span className="h-2 w-2 rounded-full bg-primary" />
                <motion.span
                  animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-primary/40"
                />
              </>
            )}
          </span>
          <span
            className={`mt-2 text-center text-[11px] ${
              now
                ? "font-semibold text-primary"
                : done
                  ? "text-text-secondary"
                  : "text-text-muted"
            }`}
          >
            {label}
          </span>
        </li>
      );
    })}
  </ol>
);

const ReviewRow = ({
  item,
  running,
}: {
  item: Submission;
  running?: boolean;
}) => {
  const course = getStudioCourse(item.id)!;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="grid gap-5 rounded-2xl p-4 ring-1 ring-lightborder sm:p-5"
    >
      <div className="flex flex-wrap items-center gap-4">
        {course.image && (
          <img
            src={course.image}
            alt=""
            className="h-12 w-16 shrink-0 rounded-xl object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-text-primary">
            {course.title}
          </p>
          <p className="text-xs text-text-muted">{item.submitted}</p>
        </div>
        <p className="flex items-center gap-1.5 rounded-xl bg-pending-bg px-3 py-1.5 text-xs font-semibold text-pending">
          <LuTimer size={13} /> {item.eta}
        </p>
      </div>
      <Stages current={item.stage} />
      <ul className="flex flex-wrap gap-1.5">
        {checks.map((c, i) => {
          const passed = item.stage >= 2;
          return (
            <motion.li
              key={c}
              initial={
                running
                  ? { backgroundColor: "#f6f7fb", color: "#9ca3af" }
                  : false
              }
              animate={
                running || passed
                  ? { backgroundColor: "#f0fdf4", color: "#16a34a" }
                  : { backgroundColor: "#f6f7fb", color: "#9ca3af" }
              }
              transition={{ delay: running ? 0.4 + i * 0.45 : 0 }}
              className="flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium"
            >
              <LuCheck size={11} /> {c}
            </motion.li>
          );
        })}
      </ul>
    </motion.li>
  );
};

const Approvals = () => {
  const [resubmitted, setResubmitted] = useState(false);
  const [typographyStage, setTypographyStage] = useState(1);

  const queue: (Submission & { running?: boolean })[] = [
    ...(resubmitted
      ? [
          {
            id: "typography",
            submitted: "Resubmitted just now",
            stage: typographyStage,
            eta: "Front of the queue",
            running: typographyStage === 1,
          },
        ]
      : []),
    ...inReview,
  ];

  const resubmit = () => {
    setResubmitted(true);
    setTimeout(() => setTypographyStage(2), 3000);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
            Approvals
          </h1>
          <p className="mt-1 max-w-xl text-sm text-text-secondary">
            {resubmitted ? (
              <>Nothing needs you. {queue.length} courses are with reviewers.</>
            ) : (
              <>
                <span className="font-semibold text-text-primary">
                  1 course needs two small fixes.
                </span>{" "}
                {inReview.length} more are with reviewers.
              </>
            )}
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
            <AnimatePresence initial={false}>
              {!resubmitted && (
                <motion.div
                  key="fix"
                  exit={{
                    opacity: 0,
                    height: 0,
                    scale: 0.97,
                    transition: { duration: 0.45 },
                  }}
                >
                  <FixCard onResubmit={resubmit} />
                </motion.div>
              )}
            </AnimatePresence>

            <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
              <h2 className="text-[15px] font-semibold text-text-primary">
                With reviewers
              </h2>
              <p className="mt-0.5 text-xs text-text-muted">
                Auto checks run in minutes. A person reviews every course after
                that.
              </p>
              <motion.ol layout className="mt-5 grid gap-3">
                <AnimatePresence initial={false}>
                  {queue.map((item) => (
                    <ReviewRow
                      key={item.id}
                      item={item}
                      running={item.running}
                    />
                  ))}
                </AnimatePresence>
              </motion.ol>
            </section>

            <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
              <h2 className="text-[15px] font-semibold text-text-primary">
                Approved
              </h2>
              <p className="mt-0.5 text-xs text-text-muted">
                Every course you have live today.
              </p>
              <ol className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-1">
                {approved.map(({ course, date, days, first }) => (
                  <li key={course.id}>
                    <Link
                      to={`/studio/courses/${course.id}`}
                      className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-bg-grey"
                    >
                      {course.image && (
                        <img
                          src={course.image}
                          alt=""
                          className="h-9 w-12 shrink-0 rounded-lg object-cover"
                        />
                      )}
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-text-primary">
                        {course.title}
                      </span>
                      {first && (
                        <span className="hidden rounded-md bg-success-bg px-1.5 py-0.5 text-[11px] font-semibold text-success sm:inline">
                          First try
                        </span>
                      )}
                      <span className="w-28 shrink-0 text-right text-xs text-text-muted">
                        {date}, {days} {days === 1 ? "day" : "days"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="grid gap-6 lg:sticky lg:top-6">
            <section className="rounded-[22px] bg-black-primary p-6 text-white">
              <p className="text-sm font-semibold">Your record</p>
              <div className="mt-5 flex items-center gap-5">
                <ProgressRing
                  progress={record.firstTry / record.total}
                  size={92}
                  stroke={8}
                  trackClassName="stroke-white/10"
                  barClassName="stroke-primary"
                >
                  <span className="text-xl font-semibold tabular-nums">
                    {record.firstTry}/{record.total}
                  </span>
                </ProgressRing>
                <p className="text-sm leading-relaxed text-white/70">
                  Approved on the first try. Most instructors land around half.
                </p>
              </div>
              <p className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                <span className="text-white/60">Average review</span>
                <span className="font-semibold tabular-nums">
                  {record.avgDays} days
                </span>
              </p>
            </section>

            <section className="rounded-[22px] bg-white p-6 ring-1 ring-lightborder">
              <p className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                <LuShieldCheck className="text-primary" /> What reviewers check
              </p>
              <ul className="mt-4 grid gap-3">
                {guidelines.map((g) => (
                  <li
                    key={g}
                    className="flex gap-2.5 text-sm text-text-secondary"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                      <LuCheck size={10} strokeWidth={3} />
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Approvals;
