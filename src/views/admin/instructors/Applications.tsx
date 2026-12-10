import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuArrowLeft,
  LuCheck,
  LuLink,
  LuPlay,
  LuQuote,
  LuTriangleAlert,
  LuUndo2,
  LuUsers,
} from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import ProgressRing from "../../../components/fx/ProgressRing";
import { adminStore, useAdmin, type Verdict } from "../store";
import { applications, rubric, type Application } from "./data";

type Scores = Partial<Record<(typeof rubric)[number]["id"], number>>;

const declineReasons = [
  "Topic is already well covered",
  "Not enough teaching experience",
  "Recording quality is too low",
];

const verdictLook: Record<
  Verdict,
  { label: string; style: string; stamp: string }
> = {
  approved: {
    label: "Invited",
    style: "bg-success-bg text-success",
    stamp: "border-success text-success",
  },
  asked: {
    label: "Asked for more",
    style: "bg-primary-light text-primary",
    stamp: "border-primary text-primary",
  },
  declined: {
    label: "Declined",
    style: "bg-error-bg text-error",
    stamp: "border-error text-error",
  },
};

const band = (avg: number) =>
  avg >= 4.2
    ? { label: "Strong yes", bar: "stroke-success" }
    : avg >= 3.2
      ? { label: "Leaning yes", bar: "stroke-primary" }
      : { label: "Not yet", bar: "stroke-warning" };

const first = (a: Application) => a.name.split(" ")[0];

const Applications = () => {
  const { verdicts } = useAdmin();
  const [openId, setOpenId] = useState(applications[0].id);
  const [scores, setScores] = useState<Record<string, Scores>>({});
  const [reason, setReason] = useState<Record<string, string>>({});
  const [showDetail, setShowDetail] = useState(false);

  const open = applications.find((a) => a.id === openId)!;
  const mine = scores[open.id] ?? {};
  const rated = rubric.filter((r) => mine[r.id]).length;
  const avg = rated
    ? rubric.reduce((s, r) => s + (mine[r.id] ?? 0), 0) / rated
    : 0;
  const verdict = verdicts[open.id];
  const warnings = open.signals.filter((s) => !s.ok);

  const judge = (v: Verdict) => {
    adminStore.judge(open.id, v);
    const next = applications.find((a) => a.id !== open.id && !verdicts[a.id]);
    if (next) setTimeout(() => setOpenId(next.id), 1800);
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <ul
        className={`rounded-[22px] bg-white p-2 ring-1 ring-lightborder lg:sticky lg:top-6 ${showDetail ? "hidden lg:block" : ""}`}
      >
        {applications.map((a) => {
          const v = verdicts[a.id];
          const flags = a.signals.filter((s) => !s.ok).length;
          return (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => {
                  setOpenId(a.id);
                  setShowDetail(true);
                }}
                className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors ${a.id === open.id ? "bg-primary-light/60" : "hover:bg-bg-grey"} ${v ? "opacity-60" : ""}`}
              >
                <PeepAvatar seed={a.name} size={40} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm font-medium text-text-primary">
                      {a.name}
                    </span>
                    <span className="shrink-0 text-[11px] text-text-muted">
                      {a.applied}
                    </span>
                  </span>
                  <span className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-text-muted">
                      {a.topic}
                    </span>
                    {v ? (
                      <span
                        className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${verdictLook[v].style}`}
                      >
                        {verdictLook[v].label}
                      </span>
                    ) : flags ? (
                      <span className="shrink-0 rounded-md bg-warning-bg px-1.5 py-0.5 text-[10px] font-semibold text-warning">
                        {flags} {flags === 1 ? "note" : "notes"}
                      </span>
                    ) : null}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className={`min-w-0 ${showDetail ? "" : "hidden lg:block"}`}>
        <button
          type="button"
          onClick={() => setShowDetail(false)}
          className="mb-4 flex items-center gap-1.5 text-sm font-medium text-text-secondary lg:hidden"
        >
          <LuArrowLeft size={15} /> Applications
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={open.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]"
          >
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
              <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
                <div className="flex items-center gap-4">
                  <PeepAvatar seed={open.name} size={56} />
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold tracking-tight text-text-primary">
                      {open.name}
                    </h2>
                    <p className="text-sm text-text-muted">
                      {open.city}, applied {open.applied.toLowerCase()}
                    </p>
                  </div>
                </div>
                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-bg-grey p-3">
                    <dt className="text-[11px] text-text-muted">
                      Wants to teach
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-text-primary">
                      {open.topic}
                    </dd>
                  </div>
                  <div className="rounded-2xl bg-bg-grey p-3">
                    <dt className="text-[11px] text-text-muted">
                      Audience today
                    </dt>
                    <dd className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-text-primary">
                      <LuUsers size={13} className="text-text-muted" />{" "}
                      {open.audience}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 flex flex-wrap gap-2">
                  {open.links.map((l) => (
                    <span
                      key={l}
                      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-primary ring-1 ring-lightborder"
                    >
                      <LuLink size={12} /> {l}
                    </span>
                  ))}
                </div>
              </section>

              <section className="overflow-hidden rounded-[22px] bg-white ring-1 ring-lightborder">
                <div className="relative aspect-video bg-black-primary">
                  <img
                    src={open.sample.image}
                    alt=""
                    className="h-full w-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black-primary/85 to-transparent" />
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md">
                    <LuPlay size={20} className="ml-0.5" />
                  </span>
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-white">
                    <div className="min-w-0">
                      <p className="text-[11px] text-white/60">Sample lesson</p>
                      <p className="truncate text-sm font-semibold">
                        {open.sample.title}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md bg-white/15 px-2 py-0.5 text-xs tabular-nums backdrop-blur">
                      {open.sample.length}
                    </span>
                  </div>
                </div>
                <ul className="grid grid-cols-3 divide-x divide-lightborder">
                  {open.signals.map((s) => (
                    <li key={s.label} className="px-4 py-3">
                      <p className="flex items-center gap-1.5 text-[11px] text-text-muted">
                        {s.ok ? (
                          <LuCheck size={12} className="text-success" />
                        ) : (
                          <LuTriangleAlert size={12} className="text-warning" />
                        )}
                        {s.label}
                      </p>
                      <p
                        className={`mt-0.5 truncate text-xs font-medium ${s.ok ? "text-text-primary" : "text-warning"}`}
                      >
                        {s.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
                <LuQuote className="text-primary" size={18} />
                <p className="mt-2 text-[15px] leading-relaxed text-text-primary">
                  {open.why}
                </p>
                <p className="mt-2 text-xs text-text-muted">
                  {first(open)}, on why they want to teach
                </p>
              </section>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:sticky xl:top-6">
              {verdict ? (
                <section className="flex flex-col items-center rounded-[22px] bg-white px-6 py-12 text-center ring-1 ring-lightborder">
                  <motion.span
                    initial={{ scale: 1.8, rotate: -18, opacity: 0 }}
                    animate={{ scale: 1, rotate: -6, opacity: 1 }}
                    transition={{ type: "spring", bounce: 0.45, duration: 0.6 }}
                    className={`rounded-2xl border-[3px] px-4 py-1.5 text-lg font-bold ${verdictLook[verdict].stamp}`}
                  >
                    {verdictLook[verdict].label}
                  </motion.span>
                  <p className="mt-5 text-sm text-text-secondary">
                    {verdict === "approved"
                      ? `${first(open)} gets a Studio invite and a welcome call booking link.`
                      : verdict === "asked"
                        ? `${first(open)} is asked to record a new sample${warnings.length ? `, with notes on ${warnings.map((w) => w.label.toLowerCase()).join(" and ")}` : ""}.`
                        : `${first(open)} gets a kind note: ${(reason[open.id] ?? declineReasons[0]).toLowerCase()}. They can apply again in 6 months.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => adminStore.unjudge(open.id)}
                    className="mt-5 flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
                  >
                    <LuUndo2 size={13} /> Undo
                  </button>
                </section>
              ) : (
                <>
                  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
                    <div className="flex items-center gap-4">
                      <ProgressRing
                        progress={avg / 5}
                        size={72}
                        stroke={7}
                        barClassName={rated ? band(avg).bar : "stroke-primary"}
                      >
                        <span className="text-lg font-semibold tabular-nums text-text-primary">
                          {rated ? avg.toFixed(1) : "-"}
                        </span>
                      </ProgressRing>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">
                          {rated === rubric.length
                            ? band(avg).label
                            : "Your score"}
                        </p>
                        <p className="text-xs text-text-muted">
                          {rated === rubric.length
                            ? "Average of four ratings"
                            : `${rubric.length - rated} of ${rubric.length} left to rate`}
                        </p>
                      </div>
                    </div>
                    <ul className="mt-5 grid gap-4">
                      {rubric.map((r) => (
                        <li key={r.id}>
                          <p className="flex items-baseline justify-between gap-2 text-sm">
                            <span className="font-medium text-text-primary">
                              {r.label}
                            </span>
                            <span className="text-[11px] text-text-muted">
                              {r.hint}
                            </span>
                          </p>
                          <div
                            className="mt-2 grid grid-cols-5 gap-1"
                            role="radiogroup"
                            aria-label={r.label}
                          >
                            {[1, 2, 3, 4, 5].map((n) => {
                              const on = (mine[r.id] ?? 0) >= n;
                              return (
                                <button
                                  key={n}
                                  type="button"
                                  role="radio"
                                  aria-checked={mine[r.id] === n}
                                  aria-label={`${n} of 5`}
                                  onClick={() =>
                                    setScores((all) => ({
                                      ...all,
                                      [open.id]: { ...all[open.id], [r.id]: n },
                                    }))
                                  }
                                  className={`h-8 rounded-lg text-xs font-semibold tabular-nums transition ${on ? "bg-primary text-white" : "bg-bg-grey text-text-muted hover:bg-primary-light hover:text-primary"}`}
                                >
                                  {n}
                                </button>
                              );
                            })}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="rounded-[22px] bg-white p-4 ring-1 ring-lightborder">
                    <button
                      type="button"
                      disabled={rated < rubric.length}
                      onClick={() => judge("approved")}
                      className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover active:scale-[0.98] disabled:bg-bg-grey disabled:text-text-muted"
                    >
                      Invite to Studio
                    </button>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => judge("asked")}
                        className="h-10 rounded-xl text-sm font-medium text-text-primary ring-1 ring-lightborder transition hover:ring-primary/40 active:scale-[0.98]"
                      >
                        Ask for more
                      </button>
                      <button
                        type="button"
                        onClick={() => judge("declined")}
                        className="h-10 rounded-xl text-sm font-medium text-error ring-1 ring-error/30 transition hover:bg-error-bg active:scale-[0.98]"
                      >
                        Decline
                      </button>
                    </div>
                    <p className="mb-2 mt-4 text-[11px] font-medium text-text-muted">
                      If you decline, the reason they see
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {declineReasons.map((d) => {
                        const on = (reason[open.id] ?? declineReasons[0]) === d;
                        return (
                          <button
                            key={d}
                            type="button"
                            aria-pressed={on}
                            onClick={() =>
                              setReason((all) => ({ ...all, [open.id]: d }))
                            }
                            className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${on ? "bg-black-primary text-white" : "bg-bg-grey text-text-secondary hover:text-text-primary"}`}
                          >
                            {d}
                          </button>
                        );
                      })}
                    </div>
                    {rated < rubric.length && (
                      <p className="mt-3 text-center text-[11px] text-text-muted">
                        Rate all four to invite
                      </p>
                    )}
                  </section>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
        {applications.every((a) => verdicts[a.id]) && (
          <div className="mt-6 flex flex-col items-center text-center">
            <Owl size={80} />
            <p className="mt-2 text-sm font-semibold text-text-primary">
              Every application has an answer
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Applications;
