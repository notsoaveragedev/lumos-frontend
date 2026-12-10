import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuAudioWaveform,
  LuCaptions,
  LuCheck,
  LuSend,
  LuSparkles,
  LuUpload,
} from "react-icons/lu";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { clip, fixCourse, missingCaptions, reviewer, waveform } from "./data";

type State = "todo" | "working" | "done";

const seconds = (clock: string) => {
  const [m, s] = clock.split(":").map(Number);
  return m * 60 + s;
};

const mark = seconds(clip.at) / seconds(clip.length);
const clipped = (i: number) => Math.abs(i / waveform.length - mark) < 0.035;

const Working = ({ label }: { label: string }) => (
  <div className="flex items-center gap-3">
    <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-bg-grey">
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2.4, ease: "easeInOut" }}
        className="absolute inset-0 origin-left rounded-full bg-primary"
      />
    </span>
    <span className="shrink-0 text-xs font-medium text-primary">{label}</span>
  </div>
);

const Task = ({
  icon,
  title,
  meta,
  state,
  children,
}: {
  icon: ReactNode;
  title: string;
  meta: string;
  state: State;
  children: ReactNode;
}) => (
  <li
    className={`grid gap-4 rounded-2xl p-4 ring-1 transition-colors sm:p-5 ${
      state === "done" ? "bg-success-bg/60 ring-success/30" : "ring-lightborder"
    }`}
  >
    <div className="flex items-start gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
          state === "done" ? "bg-success text-white" : "bg-error-bg text-error"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state === "done" ? "done" : "todo"}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
          >
            {state === "done" ? <LuCheck size={18} /> : icon}
          </motion.span>
        </AnimatePresence>
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="mt-0.5 text-xs text-text-muted">{meta}</p>
      </div>
    </div>
    {children}
  </li>
);

const FixCard = ({ onResubmit }: { onResubmit: () => void }) => {
  const [audio, setAudio] = useState<State>("todo");
  const [captions, setCaptions] = useState<State>("todo");
  const ready = audio === "done" && captions === "done";
  const run = (set: (s: State) => void) => {
    set("working");
    setTimeout(() => set("done"), 2400);
  };

  return (
    <section className="overflow-hidden rounded-[22px] bg-white ring-1 ring-lightborder">
      <header className="flex flex-wrap items-center gap-4 border-b border-lightborder p-5 sm:p-6">
        {fixCourse.image && (
          <img
            src={fixCourse.image}
            alt=""
            className="h-14 w-20 shrink-0 rounded-xl object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-error">Changes asked</p>
          <h2 className="truncate text-lg font-semibold tracking-tight text-text-primary">
            {fixCourse.title}
          </h2>
        </div>
        <p className="rounded-xl bg-bg-grey px-3 py-1.5 text-xs font-semibold tabular-nums text-text-secondary">
          {[audio, captions].filter((s) => s === "done").length} of 2 fixed
        </p>
      </header>

      <div className="grid gap-5 p-5 sm:p-6">
        <figure className="flex gap-3">
          <PeepAvatar seed={reviewer.name} size={36} />
          <blockquote className="rounded-2xl rounded-tl-md bg-bg-grey px-4 py-3 text-sm leading-relaxed text-text-primary">
            {reviewer.note}
            <footer className="mt-1.5 text-xs text-text-muted">
              {reviewer.name}, {reviewer.role}, {reviewer.date}
            </footer>
          </blockquote>
        </figure>

        <ol className="grid gap-3">
          <Task
            icon={<LuAudioWaveform size={18} />}
            title={`Audio clips at ${clip.at} in lesson ${clip.lesson}`}
            meta={`Lesson ${clip.lesson}, ${clip.title}. Peaks above 0 dB distort on laptop speakers.`}
            state={audio}
          >
            <div className="relative mt-4">
              <div className="flex h-16 items-center gap-[2px]">
                {waveform.map((h, i) => {
                  const bad = clipped(i) && audio !== "done";
                  return (
                    <motion.span
                      key={i}
                      animate={{
                        height: `${(bad ? 1 : h) * 100}%`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 18,
                        delay: audio === "done" ? i * 0.006 : 0,
                      }}
                      className={`flex-1 rounded-full transition-colors duration-500 ${
                        bad
                          ? "bg-error"
                          : audio === "done"
                            ? "bg-success/50"
                            : "bg-primary/25"
                      }`}
                    />
                  );
                })}
              </div>
              {audio !== "done" && (
                <span
                  className="absolute -top-2 bottom-0 w-px bg-error"
                  style={{ left: `${mark * 100}%` }}
                >
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-md bg-error px-1.5 text-[10px] font-semibold tabular-nums text-white">
                    {clip.at}
                  </span>
                </span>
              )}
              <p className="mt-1.5 flex justify-between text-[10px] tabular-nums text-text-muted">
                <span>00:00</span>
                <span>{clip.length}</span>
              </p>
            </div>
            {audio === "todo" && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => run(setAudio)}
                  className="flex h-9 items-center gap-2 rounded-xl bg-black-primary px-3.5 text-xs font-semibold text-white transition hover:bg-primary active:scale-[0.98]"
                >
                  <LuSparkles size={13} /> Level the audio for me
                </button>
                <button
                  type="button"
                  onClick={() => run(setAudio)}
                  className="flex h-9 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold text-text-secondary ring-1 ring-lightborder transition hover:text-text-primary"
                >
                  <LuUpload size={13} /> Upload a new take
                </button>
              </div>
            )}
            {audio === "working" && <Working label="Levelling peaks" />}
          </Task>

          <Task
            icon={<LuCaptions size={18} />}
            title={`Captions missing on lessons ${missingCaptions.join(" and ")}`}
            meta="Around 1 in 5 learners watch with captions on, often without sound."
            state={captions}
          >
            <div className="flex flex-wrap gap-2">
              {missingCaptions.map((n, i) => (
                <motion.span
                  key={n}
                  animate={captions === "done" ? { scale: [1, 1.12, 1] } : {}}
                  transition={{ delay: i * 0.12 }}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    captions === "done"
                      ? "bg-success text-white"
                      : "bg-error-bg text-error"
                  }`}
                >
                  {captions === "done" ? (
                    <LuCheck size={12} />
                  ) : (
                    <LuCaptions size={12} />
                  )}
                  Lesson {n}
                </motion.span>
              ))}
            </div>
            {captions === "todo" && (
              <button
                type="button"
                onClick={() => run(setCaptions)}
                className="flex h-9 w-fit items-center gap-2 rounded-xl bg-black-primary px-3.5 text-xs font-semibold text-white transition hover:bg-primary active:scale-[0.98]"
              >
                <LuSparkles size={13} /> Generate captions
              </button>
            )}
            {captions === "working" && <Working label="Writing captions" />}
          </Task>
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-lightborder pt-5">
          <p className="text-sm text-text-secondary">
            {ready
              ? "Both fixed. Resubmitted courses skip to the front of the queue."
              : "Fix both notes to resubmit."}
          </p>
          <button
            type="button"
            disabled={!ready}
            onClick={onResubmit}
            className="flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(107,102,222,0.9)] transition hover:bg-primary-hover active:scale-[0.98] disabled:bg-primary/30 disabled:shadow-none"
          >
            <LuSend size={14} /> Resubmit for review
          </button>
        </div>
      </div>
    </section>
  );
};

export default FixCard;
