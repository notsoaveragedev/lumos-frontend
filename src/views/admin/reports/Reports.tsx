import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  LuBadgeCheck,
  LuCheck,
  LuClock,
  LuMessageSquare,
  LuReceipt,
  LuScale,
  LuShieldCheck,
  LuStar,
  LuUndo2,
} from "react-icons/lu";
import Person from "./Person";
import { ease } from "../../../lib/motion";
import { adminStore, openReports, useAdmin } from "../store";
import {
  SLA_HOURS,
  kindLabel,
  reports,
  type Kind,
  type Outcome,
  type Report,
} from "./data";
import Evidence from "./Evidence";

const kindIcon: Record<Kind, typeof LuStar> = {
  review: LuStar,
  post: LuMessageSquare,
  refund: LuReceipt,
};

const toneLook: Record<Outcome["tone"], { stamp: string; chip: string }> = {
  keep: {
    stamp: "border-text-secondary text-text-secondary",
    chip: "bg-bg-muted text-text-secondary",
  },
  act: {
    stamp: "border-primary text-primary",
    chip: "bg-primary-light text-primary",
  },
  strong: {
    stamp: "border-error text-error",
    chip: "bg-error-bg text-error",
  },
};

const stats = [
  { label: "Closed this week", value: "23" },
  { label: "Median time to close", value: "4h 10m" },
  { label: "Reversed on appeal", value: "1" },
];

const first = (name: string) => name.split(/[ ._]/)[0];

const Reporters = ({ r }: { r: Report }) => (
  <span className="flex -space-x-1.5">
    {r.reporters.slice(0, 4).map((p) =>
      p.role === "Lumos" ? (
        <span
          key={p.name}
          className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-black-primary text-white ring-2 ring-white"
        >
          <LuShieldCheck size={11} />
        </span>
      ) : (
        <Person
          key={p.name}
          name={p.name}
          size={22}
          className="rounded-full ring-2 ring-white"
        />
      ),
    )}
  </span>
);

const CaseCard = ({
  r,
  active,
  onPick,
}: {
  r: Report;
  active: boolean;
  onPick: () => void;
}) => {
  const { resolved } = useAdmin();
  const done = r.outcomes.find((o) => o.id === resolved[r.id]);
  const Icon = kindIcon[r.kind];
  const late = r.hoursOpen > SLA_HOURS;

  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={active}
      className={`relative flex h-full flex-col rounded-[20px] bg-white p-4 text-left ring-1 ring-lightborder transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(107,102,222,0.5)] ${done ? "opacity-70" : ""}`}
    >
      {active && (
        <motion.span
          layoutId="report-pick"
          className="absolute inset-0 rounded-[20px] ring-2 ring-primary"
          transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
        />
      )}
      <span className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-xs font-medium text-text-secondary">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-bg-grey text-text-primary">
            <Icon size={14} />
          </span>
          {kindLabel[r.kind]}
        </span>
        {done ? (
          <span
            className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${toneLook[done.tone].chip}`}
          >
            <LuCheck size={10} /> Closed
          </span>
        ) : (
          <span
            className={`flex items-center gap-1 text-[11px] font-medium tabular-nums ${late ? "text-error" : "text-text-muted"}`}
          >
            <LuClock size={11} /> {r.hoursOpen}h open
          </span>
        )}
      </span>
      <span className="mt-3 text-sm font-semibold leading-snug text-text-primary">
        {r.title}
      </span>
      <span className="mt-1 truncate text-xs text-text-muted">{r.course}</span>
      <span className="mt-auto flex items-center gap-2 pt-4 text-xs text-text-secondary">
        <Reporters r={r} />
        {r.reporters.length} {r.reporters.length === 1 ? "report" : "reports"}
      </span>
    </button>
  );
};

const Reports = () => {
  const state = useAdmin();
  const [openId, setOpenId] = useState(reports[0].id);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const open = reports.find((r) => r.id === openId)!;
  const left = openReports(state);
  const resolvedId = state.resolved[open.id];
  const done = open.outcomes.find((o) => o.id === resolvedId);
  const choice = open.outcomes.find((o) => o.id === picked[open.id]);
  const draftKey = `${open.id}:${choice?.id}`;
  const message = drafts[draftKey] ?? choice?.note ?? "";
  const oldest = Math.max(0, ...left.map((r) => r.hoursOpen));

  const confirm = () => {
    if (!choice) return;
    adminStore.resolve(open.id, choice.id);
    const next = left.find((r) => r.id !== open.id);
    if (next) setTimeout(() => setOpenId(next.id), 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
              Reports
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              <span className="font-semibold text-text-primary">
                {left.length
                  ? `${left.length} ${left.length === 1 ? "report needs" : "reports need"} a decision.`
                  : "Every report is closed."}
              </span>{" "}
              {left.length
                ? `The oldest has been open ${oldest} hours.`
                : "New ones land here as learners flag them."}
            </p>
          </div>
          <dl className="flex divide-x divide-lightborder rounded-2xl bg-white py-2.5 ring-1 ring-lightborder">
            {stats.map((s) => (
              <div key={s.label} className="px-4">
                <dt className="text-[11px] text-text-muted">{s.label}</dt>
                <dd className="text-sm font-semibold tabular-nums text-text-primary">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
          <div className="grid grid-cols-[repeat(4,250px)] gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {reports.map((r) => (
              <CaseCard
                key={r.id}
                r={r}
                active={r.id === open.id}
                onPick={() => setOpenId(r.id)}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={open.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: ease.out }}
            className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"
          >
            <section className="relative overflow-hidden rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-lg font-semibold tracking-tight text-text-primary">
                  {open.title}
                </h2>
                <p className="text-xs text-text-muted">
                  {open.course}, taught by {open.instructor}
                </p>
              </div>
              <Evidence r={open} />

              <div className="mt-7">
                <h3 className="text-sm font-semibold text-text-primary">
                  Who reported it
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {open.reporters.map((p) => (
                    <li
                      key={p.name}
                      className="flex items-start gap-3 rounded-2xl bg-bg-grey p-3"
                    >
                      {p.role === "Lumos" ? (
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black-primary text-white">
                          <LuShieldCheck size={15} />
                        </span>
                      ) : (
                        <Person name={p.name} size={32} />
                      )}
                      <span className="min-w-0 text-sm">
                        <span className="flex flex-wrap items-center gap-x-2">
                          <span className="font-medium text-text-primary">
                            {p.name}
                          </span>
                          <span className="text-[11px] text-text-muted">
                            {p.role}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-text-secondary">
                          {p.said}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-0 flex items-start justify-end bg-white/55 p-6"
                  >
                    <motion.span
                      initial={{ scale: 1.8, rotate: 0, opacity: 0 }}
                      animate={{ scale: 1, rotate: -6, opacity: 1 }}
                      transition={{
                        type: "spring",
                        bounce: 0.45,
                        duration: 0.6,
                      }}
                      className={`rounded-2xl border-[3px] bg-white/80 px-4 py-1.5 text-lg font-bold ${toneLook[done.tone].stamp}`}
                    >
                      {done.label}
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            <aside className="grid gap-4 lg:sticky lg:top-6">
              <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
                <p className="flex items-center gap-2 text-xs font-medium text-text-muted">
                  <LuScale size={14} /> {open.policy.name} policy
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-primary">
                  {open.policy.rule}
                </p>
                <div className="mt-4 flex items-center gap-3 border-t border-lightborder pt-4">
                  <Person name={open.author.name} size={36} />
                  <div className="min-w-0 text-xs">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {open.author.name}
                    </p>
                    <p className="text-text-muted">{open.author.joined}</p>
                    <p className="text-text-secondary">{open.author.history}</p>
                  </div>
                </div>
              </section>

              <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
                {done ? (
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-text-primary">
                      <LuBadgeCheck size={16} className="text-success" />
                      Decided: {done.label}
                    </p>
                    <p className="mt-2 text-sm text-text-secondary">
                      {done.effect}. {first(open.author.name)} was sent:
                    </p>
                    <p className="mt-3 rounded-2xl bg-bg-grey p-3 text-sm leading-relaxed text-text-primary">
                      {drafts[`${open.id}:${done.id}`] ?? done.note}
                    </p>
                    <button
                      type="button"
                      onClick={() => adminStore.reopen(open.id)}
                      className="mt-4 flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
                    >
                      <LuUndo2 size={13} /> Undo
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-sm font-semibold text-text-primary">
                      Your decision
                    </h3>
                    <div role="radiogroup" className="mt-3 grid gap-2">
                      {open.outcomes.map((o) => {
                        const on = choice?.id === o.id;
                        return (
                          <button
                            key={o.id}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() =>
                              setPicked((p) => ({ ...p, [open.id]: o.id }))
                            }
                            className={`flex items-start gap-3 rounded-2xl p-3 text-left ring-1 transition-colors ${on ? "bg-primary-light/50 ring-primary" : "ring-lightborder hover:bg-bg-grey"}`}
                          >
                            <span
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-primary" : "border-border-dark"}`}
                            >
                              {on && (
                                <motion.span
                                  layoutId="report-radio"
                                  className="h-1.5 w-1.5 rounded-full bg-primary"
                                />
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-text-primary">
                                {o.label}
                                {o.id === open.suggested && (
                                  <span className="rounded-md bg-success-bg px-1.5 py-0.5 text-[10px] font-semibold text-success">
                                    Fits the policy
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 block text-xs text-text-muted">
                                {o.effect}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence initial={false}>
                      {choice && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: ease.out }}
                          className="overflow-hidden"
                        >
                          <label
                            htmlFor="report-message"
                            className="mt-4 block text-xs font-medium text-text-secondary"
                          >
                            Message to {first(open.author.name)}
                          </label>
                          <textarea
                            id="report-message"
                            value={message}
                            onChange={(e) =>
                              setDrafts((d) => ({
                                ...d,
                                [draftKey]: e.target.value,
                              }))
                            }
                            rows={5}
                            className="mt-2 w-full resize-none rounded-2xl bg-bg-grey p-3 text-sm leading-relaxed text-text-primary outline-none ring-1 ring-transparent focus:ring-primary"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button
                      type="button"
                      disabled={!choice || !message.trim()}
                      onClick={confirm}
                      className="mt-4 w-full rounded-2xl bg-black-primary py-3 text-sm font-semibold text-white transition active:scale-[0.98] disabled:bg-disabled-bg disabled:text-disabled"
                    >
                      {choice ? `Confirm: ${choice.label}` : "Pick an outcome"}
                    </button>
                  </>
                )}
              </section>
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default Reports;
