import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  LuCaptionsOff,
  LuPause,
  LuPlay,
  LuTriangleAlert,
} from "react-icons/lu";
import type { Submission } from "../data";
import { clock, issues, lessonLength, lessonTitle, waveFor } from "../review";

interface Props {
  s: Submission;
  lesson: number;
  time: number;
  onLesson: (n: number) => void;
  onTime: (t: number) => void;
}

const Player = ({ s, lesson, time, onLesson, onTime }: Props) => {
  const [playing, setPlaying] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const length = lessonLength(s.id, lesson);
  const wave = waveFor(s, lesson);
  const list = issues[s.id] ?? [];
  const here = list.filter((i) => i.lesson === lesson);
  const noCaptions = here.some((i) => i.flag === "captions");
  const flagged = new Set(list.map((i) => i.lesson));
  const progress = time / length;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => onTime(Math.min(length, time + 1)), 250);
    return () => clearInterval(id);
  }, [playing, time, length, onTime]);

  const atEnd = time >= length;
  const seek = (clientX: number) => {
    const r = bar.current!.getBoundingClientRect();
    onTime(
      Math.round(
        Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * length,
      ),
    );
  };

  return (
    <section className="overflow-hidden rounded-[22px] bg-white ring-1 ring-lightborder">
      <div className="relative aspect-[16/8] overflow-hidden bg-black-primary sm:aspect-[16/7]">
        <img
          src={s.image}
          alt=""
          className="h-full w-full scale-105 object-cover opacity-55 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black-primary/90 via-black-primary/20 to-transparent" />
        <div className="absolute left-5 top-4 text-white">
          <p className="text-[11px] text-white/60">
            Lesson {lesson} of {s.lessons}
          </p>
          <p className="text-sm font-semibold">{lessonTitle(s.id, lesson)}</p>
        </div>
        {noCaptions && (
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-lg bg-error px-2 py-1 text-[11px] font-semibold text-white">
            <LuCaptionsOff size={13} /> No captions
          </span>
        )}
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => {
            if (atEnd) onTime(0);
            setPlaying((p) => !p);
          }}
          className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition hover:scale-105 hover:bg-white/25 active:scale-95"
        >
          {playing && !atEnd ? (
            <LuPause size={20} />
          ) : (
            <LuPlay size={20} className="ml-0.5" />
          )}
        </button>
        {!noCaptions && progress > 0.02 && (
          <p className="absolute inset-x-0 bottom-4 mx-auto w-fit max-w-[80%] rounded-md bg-black-primary/70 px-2.5 py-1 text-center text-xs text-white">
            {lessonTitle(s.id, lesson).toLowerCase().includes("lesson")
              ? "So let's pick up where we left off."
              : `Let's talk about ${lessonTitle(s.id, lesson).toLowerCase()}.`}
          </p>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="w-10 text-xs tabular-nums text-text-secondary">
            {clock(time)}
          </span>
          <div
            ref={bar}
            role="slider"
            tabIndex={0}
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={length}
            aria-valuenow={time}
            aria-valuetext={clock(time)}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              seek(e.clientX);
            }}
            onPointerMove={(e) => e.buttons === 1 && seek(e.clientX)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") onTime(Math.min(length, time + 5));
              if (e.key === "ArrowLeft") onTime(Math.max(0, time - 5));
            }}
            className="relative flex h-12 flex-1 cursor-pointer touch-none items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            {wave.map((w, i) => (
              <span
                key={i}
                className="flex h-full flex-1 items-center justify-center"
              >
                <span
                  style={{ height: `${w.h * 100}%` }}
                  className={`w-[70%] min-w-px rounded-full transition-colors ${w.hot ? "bg-error" : i / wave.length <= progress ? "bg-primary" : "bg-primary/25"}`}
                />
              </span>
            ))}
            <motion.span
              className="pointer-events-none absolute inset-y-0 w-0.5 rounded-full bg-black-primary"
              style={{ left: `${progress * 100}%` }}
            />
          </div>
          <span className="w-10 text-right text-xs tabular-nums text-text-muted">
            {clock(length)}
          </span>
        </div>

        {here.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {here.map((i) => (
              <li
                key={i.text}
                className="flex items-center gap-2 rounded-xl bg-error-bg px-3 py-2 text-xs text-error"
              >
                <LuTriangleAlert size={14} className="shrink-0" />
                <span className="flex-1">{i.text}</span>
                {i.at !== undefined && (
                  <button
                    type="button"
                    onClick={() => onTime(Math.max(0, i.at! - 3))}
                    className="font-semibold underline-offset-2 hover:underline"
                  >
                    Jump to {clock(i.at)}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {Array.from({ length: s.lessons }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={lesson === n}
              onClick={() => {
                setPlaying(false);
                onLesson(n);
              }}
              className={`relative flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg px-2 text-xs font-medium tabular-nums transition ${lesson === n ? "bg-black-primary text-white" : "bg-bg-grey text-text-secondary hover:text-text-primary"}`}
            >
              {n}
              {flagged.has(n) && (
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-error ring-2 ring-white" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Player;
