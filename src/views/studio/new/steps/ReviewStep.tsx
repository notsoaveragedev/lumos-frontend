import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { LuArrowRight, LuCheck, LuCircleDashed, LuVideo } from "react-icons/lu";
import ProgressRing from "../../../../components/fx/ProgressRing";
import { allLessons, readiness, videoCount, type Draft } from "../draft";
import { StepHeader } from "./ui";

const nextSteps = [
  {
    title: "You send it",
    text: "Nothing is public yet. You can keep editing while it waits.",
  },
  {
    title: "A reviewer watches every lesson",
    text: "Audio, captions and accuracy. Usually within 2 days.",
  },
  {
    title: "It goes live, or you get notes",
    text: "Notes point to exact timestamps, so fixes are quick.",
  },
];

interface ReviewStepProps {
  draft: Draft;
  goTo: (step: number) => void;
  preview: ReactNode;
}

const ReviewStep = ({ draft, goTo, preview }: ReviewStepProps) => {
  const checks = readiness(draft);
  const done = checks.filter((c) => c.ok).length;
  const ready = done === checks.length;
  const lessons = allLessons(draft).length;
  const videos = videoCount(draft);
  const allVideos = lessons > 0 && videos === lessons;

  return (
    <div className="grid gap-8">
      <StepHeader
        title={ready ? "Ready for a reviewer" : "Almost there"}
        text={
          ready
            ? "Everything a reviewer looks for first is in place. Send it whenever you like."
            : "A few things are still missing. Tap any of them to jump straight back."
        }
      />

      <section className="grid items-center gap-6 rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6">
        <ProgressRing
          progress={done / checks.length}
          size={116}
          stroke={10}
          barClassName={ready ? "stroke-success" : "stroke-primary"}
        >
          <span className="text-2xl font-semibold tabular-nums text-text-primary">
            {done}/{checks.length}
          </span>
          <span className="text-[11px] text-text-muted">ready</span>
        </ProgressRing>

        <ul className="grid gap-1.5">
          {checks.map((c, i) => (
            <motion.li
              key={c.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <button
                type="button"
                disabled={c.ok}
                onClick={() => goTo(c.step)}
                className="group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition enabled:hover:bg-primary-light"
              >
                {c.ok ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success text-white">
                    <LuCheck size={12} strokeWidth={3} />
                  </span>
                ) : (
                  <LuCircleDashed className="text-warning" size={20} />
                )}
                <span
                  className={`flex-1 ${c.ok ? "text-text-secondary" : "font-medium text-text-primary"}`}
                >
                  {c.label}
                </span>
                {!c.ok && (
                  <span className="flex items-center gap-1 text-xs font-semibold text-primary">
                    Fix{" "}
                    <LuArrowRight
                      className="transition group-hover:translate-x-0.5"
                      size={12}
                    />
                  </span>
                )}
              </button>
            </motion.li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap items-center gap-4 rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:flex-nowrap sm:p-6">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${allVideos ? "bg-success-bg text-success" : "bg-primary-light text-primary"}`}
        >
          <LuVideo size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-text-primary">
            {videos} of {lessons} lesson videos uploaded
          </p>
          <p className="mt-0.5 text-xs text-text-secondary">
            {allVideos
              ? "Every lesson can go live the moment it is approved."
              : "You can send it now. Each lesson goes live once its video is in."}
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-bg-grey">
            <motion.div
              className={`h-full origin-left rounded-full ${allVideos ? "bg-success" : "bg-primary"}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: lessons ? videos / lessons : 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>
        </div>
        {!allVideos && (
          <button
            type="button"
            onClick={() => goTo(3)}
            className="h-9 shrink-0 rounded-xl bg-primary-light px-4 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
          >
            Upload videos
          </button>
        )}
      </section>

      <div className="lg:hidden">{preview}</div>

      <section>
        <h3 className="mb-4 text-sm font-semibold text-text-primary">
          What happens after you send it
        </h3>
        <ol className="relative grid gap-5 pl-9">
          <span
            aria-hidden
            className="absolute bottom-3 left-[13px] top-3 w-px bg-lightborder"
          />
          {nextSteps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute -left-9 flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-semibold text-primary ring-1 ring-lightborder">
                {i + 1}
              </span>
              <p className="text-sm font-medium text-text-primary">{s.title}</p>
              <p className="mt-0.5 text-xs text-text-secondary">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default ReviewStep;
