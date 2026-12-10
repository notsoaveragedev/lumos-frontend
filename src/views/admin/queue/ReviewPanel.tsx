import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuCheck,
  LuCornerDownLeft,
  LuMessageSquarePlus,
  LuRotateCcw,
  LuTrash2,
  LuX,
} from "react-icons/lu";
import type { Submission } from "../data";
import { autoChecks, changes, clock, issues, reviewerChecks } from "../review";

export interface Note {
  id: number;
  lesson?: number;
  at?: number;
  text: string;
}

interface Props {
  part: "side" | "notes";
  s: Submission;
  lesson: number;
  time: number;
  notes: Note[];
  ticks: boolean[];
  canDecide: boolean;
  onNotes: (notes: Note[]) => void;
  onTicks: (ticks: boolean[]) => void;
  onJump: (lesson: number, at?: number) => void;
  onDecide: (d: "approved" | "sent-back") => void;
}

const Box = ({
  title,
  children,
  aside,
}: {
  title: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) => (
  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
    <header className="mb-3 flex items-center justify-between gap-2">
      <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
      {aside}
    </header>
    {children}
  </section>
);

const ReviewPanel = ({
  part,
  s,
  lesson,
  time,
  notes,
  ticks,
  canDecide,
  onNotes,
  onTicks,
  onJump,
  onDecide,
}: Props) => {
  const [draft, setDraft] = useState("");
  const found = issues[s.id] ?? [];
  const changed = changes[s.id];
  const allTicked = ticks.every(Boolean);
  const nextId = () => Math.max(0, ...notes.map((n) => n.id)) + 1;
  const unnoted = found.filter((i) => !notes.some((n) => n.text === i.text));

  const add = () => {
    const text = draft.trim();
    if (!text) return;
    onNotes([...notes, { id: nextId(), lesson, at: time, text }]);
    setDraft("");
  };

  const approveHint = found.length
    ? `Auto checks found ${found.length} ${found.length === 1 ? "problem" : "problems"}`
    : !allTicked
      ? `Tick all ${reviewerChecks.length} reviewer checks`
      : "";

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-4">
      {part === "side" && changed && (
        <section className="rounded-[22px] bg-primary-light/60 p-5 ring-1 ring-primary/15">
          <p className="flex items-center gap-2 text-sm font-semibold text-text-primary">
            <LuRotateCcw size={14} className="text-primary" /> What changed
            since you sent it back
          </p>
          <ul className="mt-3 space-y-2">
            {changed.map((c) => (
              <li
                key={c}
                className="flex items-start gap-2 text-sm text-text-secondary"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <LuCheck size={10} />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </section>
      )}

      {part === "side" && (
        <Box
          title="Checks"
          aside={
            <span className="text-xs tabular-nums text-text-muted">
              {ticks.filter(Boolean).length}/{reviewerChecks.length} yours
            </span>
          }
        >
          <ul className="grid gap-1.5">
            {autoChecks.map((c) => {
              const bad = found.filter((i) => i.flag === c.flag);
              return (
                <li key={c.label} className="flex items-center gap-2.5 text-sm">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${bad.length ? "bg-error-bg text-error" : "bg-success-bg text-success"}`}
                  >
                    {bad.length ? <LuX size={11} /> : <LuCheck size={11} />}
                  </span>
                  <span className="flex-1 text-text-secondary">{c.label}</span>
                  {bad.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        bad[0].lesson && onJump(bad[0].lesson, bad[0].at)
                      }
                      className="text-xs font-medium text-error hover:underline"
                    >
                      {bad.length} found
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="my-4 border-t border-dashed border-lightborder" />
          <ul className="grid gap-1">
            {reviewerChecks.map((c, i) => (
              <li key={c}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={ticks[i]}
                  onClick={() =>
                    onTicks(ticks.map((t, j) => (j === i ? !t : t)))
                  }
                  className="flex w-full items-center gap-2.5 rounded-xl px-1 py-1.5 text-left text-sm transition-colors hover:bg-bg-grey"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition ${ticks[i] ? "bg-primary text-white" : "ring-1 ring-border"}`}
                  >
                    <AnimatePresence>
                      {ticks[i] && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <LuCheck size={12} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  <span
                    className={
                      ticks[i] ? "text-text-primary" : "text-text-secondary"
                    }
                  >
                    {c}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Box>
      )}

      {part === "notes" && (
        <Box
          title="Notes for the instructor"
          aside={
            <span className="text-xs tabular-nums text-text-muted">
              {notes.length}
            </span>
          }
        >
          {unnoted.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {unnoted.map((i) => (
                <button
                  key={i.text}
                  type="button"
                  onClick={() =>
                    onNotes([
                      ...notes,
                      {
                        id: nextId(),
                        lesson: i.lesson,
                        at: i.at,
                        text: i.text,
                      },
                    ])
                  }
                  className="flex items-center gap-1.5 rounded-lg bg-error-bg px-2 py-1 text-[11px] font-medium text-error transition hover:ring-1 hover:ring-error/30"
                >
                  <LuMessageSquarePlus size={12} /> {i.text.replace(/\.$/, "")}
                </button>
              ))}
            </div>
          )}
          <AnimatePresence initial={false}>
            {notes.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="group mb-2 flex gap-2 rounded-xl bg-bg-grey p-3 text-sm">
                  <div className="min-w-0 flex-1">
                    {n.lesson && (
                      <button
                        type="button"
                        onClick={() => onJump(n.lesson!, n.at)}
                        className="mb-0.5 text-[11px] font-semibold text-primary hover:underline"
                      >
                        Lesson {n.lesson}
                        {n.at !== undefined && `, ${clock(n.at)}`}
                      </button>
                    )}
                    <p className="text-text-primary">{n.text}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Delete note"
                    onClick={() => onNotes(notes.filter((x) => x.id !== n.id))}
                    className="h-7 w-7 shrink-0 rounded-lg text-text-muted opacity-0 transition hover:bg-white hover:text-error focus:opacity-100 group-hover:opacity-100"
                  >
                    <LuTrash2 size={13} className="mx-auto" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="rounded-xl ring-1 ring-border/70 transition focus-within:shadow-[0_0_0_4px_rgba(107,102,222,0.12)] focus-within:ring-primary/60">
            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) add();
              }}
              placeholder="What should they fix?"
              className="block w-full resize-none bg-transparent px-3 pt-2.5 text-sm text-text-primary outline-none placeholder:text-text-muted"
            />
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="rounded-md bg-bg-grey px-2 py-1 text-[11px] font-medium tabular-nums text-text-secondary">
                Lesson {lesson}, {clock(time)}
              </span>
              <button
                type="button"
                disabled={!draft.trim()}
                onClick={add}
                className="flex h-7 items-center gap-1.5 rounded-lg bg-black-primary px-2.5 text-xs font-semibold text-white transition disabled:bg-bg-grey disabled:text-text-muted"
              >
                Add <LuCornerDownLeft size={12} />
              </button>
            </div>
          </div>
        </Box>
      )}

      {part === "side" && (
        <section className="rounded-[22px] bg-white p-4 ring-1 ring-lightborder">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!canDecide || !notes.length}
              onClick={() => onDecide("sent-back")}
              className="h-11 rounded-xl text-sm font-semibold text-error ring-1 ring-error/30 transition hover:bg-error-bg active:scale-[0.98] disabled:text-text-muted disabled:ring-lightborder disabled:hover:bg-transparent"
            >
              Send back
            </button>
            <button
              type="button"
              disabled={!canDecide || !!approveHint}
              onClick={() => onDecide("approved")}
              className="h-11 rounded-xl bg-primary text-sm font-semibold text-white transition hover:bg-primary-hover active:scale-[0.98] disabled:bg-bg-grey disabled:text-text-muted"
            >
              Approve
            </button>
          </div>
          <p className="mt-2.5 text-center text-[11px] text-text-muted">
            {!canDecide
              ? "Take this course to make a decision"
              : approveHint
                ? `${approveHint}${notes.length ? "" : ". Add a note to send it back"}`
                : "Approving puts it live and tells the instructor"}
          </p>
        </section>
      )}
    </div>
  );
};

export default ReviewPanel;
