import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuArrowRight,
  LuCircleCheck,
  LuClock,
  LuLoaderCircle,
  LuUndo2,
} from "react-icons/lu";
import Face from "../instructors/Face";
import { adminStore, issueState, openIssues, useAdmin } from "../store";
import { issues, methods, teacherOf, type Issue } from "./data";

const Row = ({ issue }: { issue: Issue }) => {
  const state = useAdmin();
  const [sending, setSending] = useState(false);
  const t = teacherOf(issue.id);
  const fix = issueState(state, issue.id);

  const pay = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      if (issue.kind === "held") adminStore.release(issue.id);
      else adminStore.fix(issue.id, "paid");
    }, 900);
  };

  return (
    <motion.li
      layout="position"
      className="grid gap-4 rounded-[20px] bg-white p-4 ring-1 ring-lightborder sm:p-5 lg:grid-cols-[230px_minmax(0,1fr)_auto] lg:items-center"
    >
      <div className="flex items-center gap-3">
        <Face t={t} size={40} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-text-primary">
            {t.name}
          </p>
          <p className="text-xs text-text-muted">
            <span className="font-semibold tabular-nums text-text-primary">
              ${t.month.toLocaleString("en-US")}
            </span>{" "}
            by {methods[t.id].method}
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {fix ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 text-sm text-text-primary lg:col-span-1"
          >
            {fix === "paid" ? (
              <LuCircleCheck size={16} className="shrink-0 text-success" />
            ) : (
              <LuClock size={16} className="shrink-0 text-text-muted" />
            )}
            {fix === "paid" ? issue.pay.done : issue.defer.done}
          </motion.p>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-w-0"
          >
            <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-text-primary">
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${issue.kind === "held" ? "bg-warning-bg text-warning" : "bg-error-bg text-error"}`}
              >
                {issue.kind === "held" ? "Held" : "Failed Nov 30"}
              </span>
              {issue.headline}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-text-muted">{issue.diff.label}</span>
              <span className="rounded-md bg-bg-grey px-2 py-1 font-medium text-text-secondary line-through decoration-text-muted">
                {issue.diff.was}
              </span>
              <LuArrowRight size={12} className="text-text-muted" />
              <span className="rounded-md bg-primary-light px-2 py-1 font-semibold text-primary">
                {issue.diff.now}
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-2 sm:flex sm:flex-wrap lg:justify-end">
        {fix ? (
          <button
            type="button"
            onClick={() => adminStore.unfix(issue.id)}
            className="flex items-center justify-self-start gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-text-secondary hover:bg-bg-grey hover:text-text-primary"
          >
            <LuUndo2 size={13} /> Undo
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={sending}
              onClick={() => adminStore.fix(issue.id, "deferred")}
              className="rounded-xl px-3 py-2.5 text-xs font-semibold text-text-secondary ring-1 ring-lightborder transition hover:bg-bg-grey hover:text-text-primary active:scale-[0.98] disabled:opacity-50"
            >
              {issue.defer.label}
            </button>
            <button
              type="button"
              disabled={sending}
              onClick={pay}
              className="order-first flex items-center justify-center gap-1.5 rounded-xl bg-black-primary px-3 py-2.5 text-xs sm:order-none font-semibold text-white transition active:scale-[0.98]"
            >
              {sending && <LuLoaderCircle size={13} className="animate-spin" />}
              {sending ? "Sending" : issue.pay.label}
            </button>
          </>
        )}
      </div>
    </motion.li>
  );
};

const Issues = () => {
  const state = useAdmin();
  const left = openIssues(state).length;
  return (
    <section>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold tracking-tight text-text-primary">
          Needs you before the run
        </h2>
        <p className="text-xs text-text-muted">
          {left
            ? `${left} of ${issues.length} left. Pay now, or move to the next run.`
            : "All sorted. Nothing is holding the run."}
        </p>
      </div>
      <ul className="grid gap-2.5">
        {issues.map((i) => (
          <Row key={i.id} issue={i} />
        ))}
      </ul>
    </section>
  );
};

export default Issues;
