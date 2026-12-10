import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  LuArrowLeft,
  LuCheck,
  LuRotateCcw,
  LuSparkles,
  LuUndo2,
} from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import ProgressRing from "../../../components/fx/ProgressRing";
import { SLA_HOURS, admin, queue, team, type Submission } from "../data";
import { issues, reviewerChecks } from "../review";
import { adminStore, useAdmin } from "../store";
import Player from "./Player";
import ReviewPanel, { type Note } from "./ReviewPanel";

type Tab = "mine" | "unassigned" | "all" | "decided";

interface Work {
  lesson: number;
  time: number;
  notes: Note[];
  ticks: boolean[];
}

const fresh = (s: Submission): Work => ({
  lesson: issues[s.id]?.find((i) => i.lesson)?.lesson ?? 1,
  time: 0,
  notes: [],
  ticks: reviewerChecks.map(() => false),
});

const ring = (left: number) =>
  left < 12 ? "stroke-error" : left < 24 ? "stroke-warning" : "stroke-primary";

const byAge = [...queue].sort((a, b) => b.waited - a.waited);

const Queue = () => {
  const state = useAdmin();
  const [tab, setTab] = useState<Tab>("mine");
  const [openId, setOpenId] = useState(
    () =>
      byAge.find((s) => state.reviewers[s.id] === admin.name)?.id ??
      byAge[0].id,
  );
  const [work, setWork] = useState<Record<string, Work>>({});
  const [showWork, setShowWork] = useState(false);

  const decided = (s: Submission) => state.decisions[s.id];
  const lists: Record<Tab, Submission[]> = {
    mine: byAge.filter(
      (s) => state.reviewers[s.id] === admin.name && !decided(s),
    ),
    unassigned: byAge.filter((s) => !state.reviewers[s.id] && !decided(s)),
    all: byAge.filter((s) => !decided(s)),
    decided: byAge.filter(decided),
  };
  const list = lists[tab];
  const open = queue.find((s) => s.id === openId)!;
  const w = work[open.id] ?? fresh(open);
  const set = (patch: Partial<Work>) =>
    setWork((all) => ({
      ...all,
      [open.id]: { ...(all[open.id] ?? fresh(open)), ...patch },
    }));
  const reviewer = team.find((t) => t.name === state.reviewers[open.id]);
  const mine = reviewer?.name === admin.name;
  const result = decided(open);

  const panel = {
    s: open,
    lesson: w.lesson,
    time: w.time,
    notes: w.notes,
    ticks: w.ticks,
    canDecide: mine,
    onNotes: (notes: Note[]) => set({ notes }),
    onTicks: (ticks: boolean[]) => set({ ticks }),
    onJump: (lesson: number, at?: number) =>
      set({ lesson, time: Math.max(0, (at ?? 0) - 3) }),
    onDecide: (d: "approved" | "sent-back") => decide(d),
  };

  const select = (id: string) => {
    setOpenId(id);
    setShowWork(true);
  };

  const decide = (d: "approved" | "sent-back") => {
    adminStore.decide(open.id, d);
    const next = byAge.find(
      (s) =>
        s.id !== open.id && !decided(s) && state.reviewers[s.id] === admin.name,
    );
    if (next) setTimeout(() => setOpenId(next.id), 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header className={showWork ? "hidden lg:block" : ""}>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
            Review queue
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            <span className="font-semibold text-text-primary">
              {lists.mine.length} with you, {lists.unassigned.length}{" "}
              unassigned.
            </span>{" "}
            Instructors are promised a decision within {SLA_HOURS} hours.
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside
            className={`rounded-[22px] bg-white p-2 ring-1 ring-lightborder lg:sticky lg:top-6 ${showWork ? "hidden lg:block" : ""}`}
          >
            <div className="grid grid-cols-4 gap-1 rounded-2xl bg-bg-grey p-1">
              {(["mine", "unassigned", "all", "decided"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={tab === t}
                  onClick={() => setTab(t)}
                  className={`relative rounded-xl py-2 text-xs font-medium capitalize transition-colors ${tab === t ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`}
                >
                  {tab === t && (
                    <motion.span
                      layoutId="queue-tab"
                      className="absolute inset-0 rounded-xl bg-white shadow-sm ring-1 ring-lightborder"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.4,
                      }}
                    />
                  )}
                  <span className="relative">
                    {t === "unassigned" ? "Open" : t}
                    <span className="ml-1 tabular-nums text-text-muted">
                      {lists[t].length}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <ul key={tab} className="mt-1 grid grid-cols-[minmax(0,1fr)]">
              {list.length === 0 && (
                <li className="flex flex-col items-center px-6 py-10 text-center">
                  <Owl size={80} />
                  <p className="mt-2 text-sm font-semibold text-text-primary">
                    {tab === "decided"
                      ? "No decisions yet today"
                      : "Nothing here"}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {tab === "mine"
                      ? "Take a course from the Open tab."
                      : "Check the other tabs."}
                  </p>
                </li>
              )}
              {list.map((s) => {
                const left = SLA_HOURS - s.waited;
                const d = decided(s);
                const count = issues[s.id]?.length ?? 0;
                const active = s.id === open.id;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => select(s.id)}
                      className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-colors ${active ? "bg-primary-light/60" : "hover:bg-bg-grey"}`}
                    >
                      {d ? (
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${d === "approved" ? "bg-success-bg text-success" : "bg-error-bg text-error"}`}
                        >
                          {d === "approved" ? (
                            <LuCheck size={16} />
                          ) : (
                            <LuRotateCcw size={15} />
                          )}
                        </span>
                      ) : (
                        <ProgressRing
                          progress={s.waited / SLA_HOURS}
                          size={40}
                          stroke={4}
                          barClassName={ring(left)}
                        >
                          <span className="text-[10px] font-semibold tabular-nums text-text-primary">
                            {s.waited}h
                          </span>
                        </ProgressRing>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-text-primary">
                          {s.title}
                        </span>
                        <span className="mt-0.5 flex items-center gap-1.5 text-xs text-text-muted">
                          <img
                            src={s.avatar}
                            alt=""
                            className="h-4 w-4 rounded-full object-cover"
                          />
                          <span className="truncate">{s.instructor}</span>
                        </span>
                      </span>
                      {!d && (
                        <span
                          className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${count ? "bg-error-bg text-error" : "bg-success-bg text-success"}`}
                        >
                          {count
                            ? `${count} ${count === 1 ? "flag" : "flags"}`
                            : "Clean"}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className={`min-w-0 ${showWork ? "" : "hidden lg:block"}`}>
            <button
              type="button"
              onClick={() => setShowWork(false)}
              className="mb-4 flex items-center gap-1.5 text-sm font-medium text-text-secondary lg:hidden"
            >
              <LuArrowLeft size={15} /> Queue
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={open.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-[minmax(0,1fr)] gap-4"
              >
                <section className="flex flex-wrap items-center gap-4 rounded-[22px] bg-white p-4 ring-1 ring-lightborder sm:p-5">
                  <img
                    src={open.image}
                    alt=""
                    className="h-12 w-16 shrink-0 rounded-xl object-cover sm:h-14 sm:w-20"
                  />
                  <div className="min-w-0 flex-1 basis-[180px]">
                    <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold tracking-tight text-text-primary">
                      {open.title}
                      {open.resubmitted && (
                        <span className="flex items-center gap-1 rounded-md bg-primary-light px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                          <LuRotateCcw size={10} /> Resubmitted
                        </span>
                      )}
                      {open.first && (
                        <span className="flex items-center gap-1 rounded-md bg-warning-bg px-1.5 py-0.5 text-[10px] font-semibold text-warning">
                          <LuSparkles size={10} /> First course
                        </span>
                      )}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-text-muted">
                      <img
                        src={open.avatar}
                        alt=""
                        className="h-5 w-5 rounded-full object-cover"
                      />
                      {open.instructor}, {open.lessons} lessons, waiting{" "}
                      {open.waited}h
                    </p>
                  </div>
                  {!result &&
                    (reviewer ? (
                      <span className="flex items-center gap-2 rounded-xl bg-bg-grey px-3 py-2 text-xs text-text-secondary">
                        <img
                          src={reviewer.avatar}
                          alt=""
                          className="h-6 w-6 rounded-full object-cover"
                        />
                        {mine
                          ? "You're reviewing this"
                          : `${reviewer.name.split(" ")[0]} is reviewing this`}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => adminStore.take(open.id)}
                        className="h-10 rounded-xl bg-black-primary px-4 text-sm font-semibold text-white transition hover:bg-primary active:scale-[0.97]"
                      >
                        Take it
                      </button>
                    ))}
                </section>

                {result ? (
                  <motion.section
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center rounded-[22px] bg-white px-6 py-14 text-center ring-1 ring-lightborder"
                  >
                    <motion.span
                      initial={{ scale: 1.8, rotate: -18, opacity: 0 }}
                      animate={{ scale: 1, rotate: -6, opacity: 1 }}
                      transition={{
                        type: "spring",
                        bounce: 0.45,
                        duration: 0.6,
                      }}
                      className={`rounded-2xl border-[3px] px-5 py-2 text-xl font-bold tracking-tight ${result === "approved" ? "border-success text-success" : "border-error text-error"}`}
                    >
                      {result === "approved" ? "Approved" : "Sent back"}
                    </motion.span>
                    <p className="mt-6 text-base font-semibold text-text-primary">
                      {result === "approved"
                        ? `${open.title} is live`
                        : `Back with ${open.instructor.split(" ")[0]}, with ${w.notes.length} ${w.notes.length === 1 ? "note" : "notes"}`}
                    </p>
                    <p className="mt-1 max-w-sm text-sm text-text-muted">
                      {open.instructor.split(" ")[0]} gets an email and a
                      notification in Studio right now.
                    </p>
                    <button
                      type="button"
                      onClick={() => adminStore.undo(open.id)}
                      className="mt-5 flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
                    >
                      <LuUndo2 size={13} /> Undo
                    </button>
                  </motion.section>
                ) : (
                  <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
                    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
                      <Player
                        s={open}
                        lesson={w.lesson}
                        time={w.time}
                        onLesson={(lesson) => set({ lesson, time: 0 })}
                        onTime={(time) => set({ time })}
                      />
                      <ReviewPanel part="notes" {...panel} />
                    </div>
                    <div className="xl:sticky xl:top-6">
                      <ReviewPanel part="side" {...panel} />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Queue;
