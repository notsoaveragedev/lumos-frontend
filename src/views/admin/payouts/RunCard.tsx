import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useReducedMotion,
} from "framer-motion";
import { LuCheck, LuLock, LuSend, LuUndo2 } from "react-icons/lu";
import { ease } from "../../../lib/motion";
import { adminStore, issueState, openIssues, useAdmin } from "../store";
import { RUN, issues, split, teacherOf } from "./data";

const money = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

const Amount = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = money(value);
      return;
    }
    const controls = animate(from.current, value, {
      duration: 1.1,
      ease: ease.out,
      onUpdate: (v) => {
        from.current = v;
        el.textContent = money(v);
      },
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <span ref={ref} className="tabular-nums" />;
};

const RunCard = () => {
  const state = useAdmin();
  const left = openIssues(state).length;
  const deferred = issues.filter((i) => issueState(state, i.id) === "deferred");
  const moved = deferred.reduce((s, i) => s + teacherOf(i.id).month, 0);
  const total = RUN.total - moved;
  const approved = state.runApproved;

  const steps = [
    { label: "Calculated", sub: "Dec 11", done: true },
    {
      label: "Checked",
      sub: left ? `${left} left` : "All clear",
      done: !left,
    },
    { label: "Approved", sub: approved ? "By you" : "Waiting", done: approved },
    { label: "Sent", sub: RUN.date, done: false },
  ];

  return (
    <section className="relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-text-secondary">
            {RUN.date} payout run
          </p>
          <p className="mt-2 text-[40px] font-semibold leading-none tracking-tight text-text-primary sm:text-[48px]">
            <Amount value={total} />
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            to {(RUN.people - deferred.length).toLocaleString("en-US")}{" "}
            instructors
            <AnimatePresence>
              {moved > 0 && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-text-muted"
                >
                  , {money(moved)} moved to {RUN.next}
                </motion.span>
              )}
            </AnimatePresence>
          </p>
        </div>
        <span className="rounded-xl bg-primary-light px-3 py-1.5 text-xs font-semibold text-primary">
          Sends in {RUN.daysLeft} days
        </span>
      </div>

      <ol className="mt-7 grid grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex flex-col items-start">
            {i < steps.length - 1 && (
              <span className="absolute left-7 right-1 top-[11px] h-0.5 rounded-full bg-lightborder">
                <motion.span
                  initial={false}
                  animate={{ scaleX: s.done && steps[i + 1].done ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: ease.out }}
                  style={{ originX: 0 }}
                  className="absolute inset-0 rounded-full bg-primary"
                />
              </span>
            )}
            <motion.span
              initial={false}
              animate={{ scale: s.done ? [1.25, 1] : 1 }}
              className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-colors ${s.done ? "bg-primary text-white" : "bg-bg-grey text-text-muted ring-1 ring-lightborder"}`}
            >
              {s.done ? (
                <LuCheck size={13} />
              ) : (
                <span className="text-[11px] font-semibold">{i + 1}</span>
              )}
            </motion.span>
            <span className="mt-2 text-xs font-semibold text-text-primary sm:text-sm">
              {s.label}
            </span>
            <span
              className={`text-[11px] ${!s.done && i === 1 ? "font-medium text-warning" : "text-text-muted"}`}
            >
              {s.sub}
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-7">
        <div className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
          {split.map((m, i) => (
            <motion.span
              key={m.method}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                delay: 0.2 + i * 0.1,
                duration: 0.6,
                ease: ease.out,
              }}
              style={{ width: `${m.share}%`, originX: 0 }}
              className={`h-full ${m.tone}`}
            />
          ))}
        </div>
        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs">
          {split.map((m) => (
            <div key={m.method} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${m.tone}`} />
              <dt className="text-text-secondary">{m.method}</dt>
              <dd className="font-semibold tabular-nums text-text-primary">
                {money((total * m.share) / 100)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-auto pt-6">
        <AnimatePresence mode="wait" initial={false}>
          {approved ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-success-bg px-4 py-3"
            >
              <span className="flex items-center gap-2 text-sm font-medium text-text-primary">
                <LuSend size={15} className="text-success" />
                Approved. Sends {RUN.sendsAt}.
              </span>
              <button
                type="button"
                onClick={() => adminStore.approveRun(false)}
                className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
              >
                <LuUndo2 size={13} /> Undo
              </button>
            </motion.div>
          ) : (
            <motion.button
              key="approve"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              disabled={left > 0}
              onClick={() => adminStore.approveRun(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-black-primary py-3 text-sm font-semibold text-white transition active:scale-[0.98] disabled:bg-disabled-bg disabled:text-disabled"
            >
              {left ? (
                <>
                  <LuLock size={14} /> Clear {left}{" "}
                  {left === 1 ? "payout" : "payouts"} below to approve
                </>
              ) : (
                <>Approve {money(total)}</>
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {approved && (
          <motion.span
            initial={{ scale: 1.8, rotate: 0, opacity: 0 }}
            animate={{ scale: 1, rotate: -8, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", bounce: 0.45, duration: 0.6 }}
            className="pointer-events-none absolute right-6 top-20 rounded-2xl border-[3px] border-success bg-white/80 px-4 py-1.5 text-lg font-bold text-success sm:top-6 sm:right-40"
          >
            Approved
          </motion.span>
        )}
      </AnimatePresence>
    </section>
  );
};

export default RunCard;
