import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuFlame, LuMapPin, LuSend, LuX } from "react-icons/lu";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import ProgressRing from "../../../components/fx/ProgressRing";
import {
  activity,
  courseOf,
  firstName,
  isDone,
  nudgeFor,
  progressOf,
  seen,
  timeline,
  type Student,
} from "./data";

const shades = ["bg-border/60", "bg-primary/25", "bg-primary/55", "bg-primary"];

interface StudentPanelProps {
  student?: Student;
  nudged: boolean;
  onNudge: (s: Student) => void;
  onClose: () => void;
}

const Nudge = ({
  student,
  nudged,
  onNudge,
}: Omit<StudentPanelProps, "onClose"> & { student: Student }) => {
  const [text, setText] = useState(nudgeFor(student));

  return (
    <div className="rounded-2xl bg-bg-grey p-4">
      <label
        htmlFor="nudge"
        className="text-sm font-semibold text-text-primary"
      >
        Send {firstName(student)} a note
      </label>
      <textarea
        id="nudge"
        rows={3}
        value={text}
        disabled={nudged}
        onChange={(e) => setText(e.target.value)}
        className="mt-2 w-full resize-none rounded-xl bg-white p-3 text-sm leading-relaxed text-text-primary ring-1 ring-border/70 outline-none transition focus:shadow-[0_0_0_4px_rgba(107,102,222,0.12)] focus:ring-primary/60 disabled:text-text-secondary"
      />
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-text-muted">
          Arrives as an email and in their inbox.
        </p>
        <motion.button
          layout
          type="button"
          disabled={nudged || !text.trim()}
          onClick={() => onNudge(student)}
          className={`flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors active:scale-[0.98] ${
            nudged
              ? "bg-success-bg text-success"
              : "bg-black-primary text-white hover:bg-primary disabled:opacity-40"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={String(nudged)}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex items-center gap-2"
            >
              {nudged ? <LuCheck /> : <LuSend size={14} />}
              {nudged ? "Sent" : "Send"}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
};

const StudentPanel = ({
  student,
  nudged,
  onNudge,
  onClose,
}: StudentPanelProps) => {
  useEffect(() => {
    if (!student) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [student, onClose]);

  return (
    <AnimatePresence>
      {student && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          <motion.button
            type="button"
            aria-label="Close"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 cursor-default bg-black-primary/30 backdrop-blur-[2px]"
          />
          <motion.aside
            key={student.id}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col overflow-y-auto bg-white shadow-[-30px_0_80px_-30px_rgba(107,102,222,0.45)]"
          >
            <div className="relative bg-gradient-to-br from-primary to-[#9b97ee] px-6 pb-14 pt-6 text-white">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 transition hover:bg-white/25"
              >
                <LuX />
              </button>
              <p className="flex items-center gap-1.5 text-xs text-white/75">
                <LuMapPin size={12} /> {student.city}
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                {student.name}
              </h2>
              <p className="mt-0.5 text-sm text-white/75">
                Joined {student.joined}, last seen{" "}
                {seen(student.lastActive).toLowerCase()}
              </p>
            </div>

            <div className="relative -mt-10 flex items-end justify-between px-6">
              <motion.div
                initial={{ scale: 0.6, rotate: -12 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 14 }}
                className="rounded-full bg-white p-1 shadow-[0_14px_30px_-12px_rgba(107,102,222,0.7)]"
              >
                <PeepAvatar seed={student.name} size={76} />
              </motion.div>
              {student.streak > 0 && (
                <span className="mb-1 flex items-center gap-1.5 rounded-xl bg-warning-bg px-3 py-1.5 text-sm font-semibold text-warning">
                  <LuFlame /> {student.streak} day streak
                </span>
              )}
            </div>

            <div className="grid gap-6 p-6">
              <section className="flex items-center gap-4 rounded-2xl p-4 ring-1 ring-lightborder">
                <ProgressRing
                  progress={progressOf(student)}
                  size={64}
                  stroke={7}
                  barClassName={isDone(student) ? "stroke-success" : undefined}
                >
                  <span className="text-sm font-semibold tabular-nums text-text-primary">
                    {Math.round(progressOf(student) * 100)}%
                  </span>
                </ProgressRing>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-text-primary">
                    {courseOf(student).title}
                  </p>
                  <p className="mt-0.5 text-xs text-text-secondary">
                    {isDone(student)
                      ? `All ${courseOf(student).lessons} lessons done`
                      : `On lesson ${student.lesson} of ${courseOf(student).lessons}`}
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-text-primary">
                  Last 12 weeks
                </h3>
                <div className="mt-3 grid grid-flow-col grid-rows-7 gap-[3px]">
                  {activity(student).map((level, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + Math.floor(i / 7) * 0.03 }}
                      className={`aspect-square rounded-md ${shades[level]}`}
                    />
                  ))}
                </div>
                <p className="mt-2 flex items-center justify-end gap-1 text-[10px] text-text-muted">
                  Less
                  {shades.map((s) => (
                    <span
                      key={s}
                      className={`h-2.5 w-2.5 rounded-[3px] ${s}`}
                    />
                  ))}
                  More
                </p>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-text-primary">
                  Recently
                </h3>
                <ol className="mt-3 grid gap-3 border-l border-lightborder pl-4">
                  {timeline(student).map((t) => (
                    <li key={t.text} className="relative text-sm">
                      <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-white ring-2 ring-primary" />
                      <span className="text-text-primary">{t.text}</span>
                      <span className="block text-xs text-text-muted">
                        {t.when}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              <Nudge
                key={student.id}
                student={student}
                nudged={nudged}
                onNudge={onNudge}
              />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default StudentPanel;
