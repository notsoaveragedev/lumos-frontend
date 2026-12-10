import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuCheck,
  LuClock,
  LuEye,
  LuImagePlus,
  LuPlay,
  LuSparkles,
} from "react-icons/lu";
import LumenRays from "../../../components/fx/LumenRays";
import Tilt from "../../../components/fx/Tilt";
import { teacher } from "../data";
import {
  allLessons,
  duration,
  lessonCount,
  totalMinutes,
  type Draft,
  type Field,
} from "./draft";

const Spot = ({
  on,
  children,
  className = "",
  edge = "-left-5 rounded-r-full",
}: {
  on: boolean;
  children: ReactNode;
  className?: string;
  edge?: string;
}) => (
  <div className={`relative ${className}`}>
    <AnimatePresence>
      {on && (
        <motion.span
          layoutId="preview-spot"
          initial={{ opacity: 0, scaleY: 0.4 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0, scaleY: 0.4 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className={`pointer-events-none absolute inset-y-0.5 z-10 w-[3px] bg-primary shadow-[0_0_12px_rgba(107,102,222,0.6)] ${edge}`}
        />
      )}
    </AnimatePresence>
    <div className="relative">{children}</div>
  </div>
);

interface LivePreviewProps {
  draft: Draft;
  field?: Field;
  caption?: boolean;
}

const LivePreview = ({ draft, field, caption = true }: LivePreviewProps) => {
  const lessons = lessonCount(draft);
  const minutes = totalMinutes(draft);
  const previews = allLessons(draft).filter((l) => l.preview).length;

  return (
    <div>
      {caption && (
        <p className="mb-3 flex items-center gap-2 text-xs font-medium text-text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
            <span className="relative h-2 w-2 rounded-full bg-success" />
          </span>
          What learners will see
        </p>
      )}

      <Tilt max={3}>
        <article className="overflow-hidden rounded-[22px] bg-white ring-1 ring-black/5 shadow-[0_30px_70px_-30px_rgba(107,102,222,0.6)]">
          <Spot on={field === "cover"} edge="left-0 rounded-r-full">
            <div className="relative aspect-[16/9] overflow-hidden bg-primary">
              <AnimatePresence mode="popLayout" initial={false}>
                {draft.cover ? (
                  <motion.img
                    key={draft.cover}
                    src={draft.cover}
                    alt=""
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <motion.span
                    key="empty"
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col justify-end bg-gradient-to-br from-primary to-[#9b97ee] p-5 text-white"
                  >
                    <LumenRays
                      tone="light"
                      intensity={0.7}
                      showSource={false}
                      className="inset-0"
                    />
                    <LuImagePlus
                      className="absolute right-4 top-4 text-white/60"
                      size={18}
                    />
                    <span className="relative line-clamp-2 text-xl font-semibold leading-tight tracking-tight [overflow-wrap:anywhere]">
                      {draft.title || "Your cover"}
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm backdrop-blur">
                <LuPlay className="ml-0.5 fill-current" size={13} />
              </span>
            </div>
          </Spot>

          <div className="space-y-3 p-5">
            <Spot on={field === "meta"}>
              <p className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                <span className="rounded-md bg-primary-light px-2 py-0.5 text-primary">
                  {draft.category}
                </span>
                <span className="rounded-md bg-bg-grey px-2 py-0.5 text-text-secondary">
                  {draft.level}
                </span>
                <span className="flex items-center gap-1 rounded-md bg-warning-bg px-2 py-0.5 text-warning">
                  <LuSparkles size={11} /> New
                </span>
                {previews > 0 && (
                  <span className="flex items-center gap-1 rounded-md bg-success-bg px-2 py-0.5 text-success">
                    <LuEye size={11} /> {previews} free{" "}
                    {previews === 1 ? "preview" : "previews"}
                  </span>
                )}
              </p>
            </Spot>

            <Spot on={field === "title"}>
              <h3
                className={`text-lg font-semibold leading-snug tracking-tight [overflow-wrap:anywhere] ${draft.title ? "text-text-primary" : "text-text-muted/60"}`}
              >
                {draft.title || "Your course title"}
              </h3>
            </Spot>

            <Spot on={field === "promise"}>
              <p
                className={`text-sm leading-relaxed [overflow-wrap:anywhere] ${draft.promise ? "text-text-secondary" : "text-text-muted/60"}`}
              >
                {draft.promise ||
                  "One sentence on what learners walk away with."}
              </p>
            </Spot>

            <div className="flex items-center gap-2 pt-1">
              <img
                src={teacher.avatar}
                alt=""
                className="h-6 w-6 rounded-full object-cover"
              />
              <span className="text-xs text-text-secondary">
                {teacher.name}
              </span>
            </div>

            <Spot on={field === "outcomes"}>
              {draft.outcomes.length > 0 ? (
                <ul className="space-y-1.5 rounded-xl bg-bg-grey/70 p-3">
                  <AnimatePresence initial={false}>
                    {draft.outcomes.slice(0, 3).map((o) => (
                      <motion.li
                        key={o}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex gap-2 overflow-hidden text-xs text-text-secondary"
                      >
                        <LuCheck
                          className="mt-0.5 shrink-0 text-success"
                          size={13}
                        />
                        {o}
                      </motion.li>
                    ))}
                  </AnimatePresence>
                  {draft.outcomes.length > 3 && (
                    <li className="pl-5 text-xs text-text-muted">
                      and {draft.outcomes.length - 3} more
                    </li>
                  )}
                </ul>
              ) : (
                <p className="rounded-xl border border-dashed border-lightborder p-3 text-xs text-text-muted">
                  What learners will be able to do shows up here.
                </p>
              )}
            </Spot>

            <div className="flex items-end justify-between gap-3 border-t border-lightborder pt-4">
              <Spot on={field === "curriculum"}>
                <p className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <LuClock size={13} />
                  {lessons
                    ? `${lessons} lessons, ${duration(minutes)}`
                    : "No lessons yet"}
                </p>
              </Spot>
              <Spot on={field === "price"} edge="-right-5 rounded-l-full">
                <motion.p
                  key={draft.price}
                  initial={{ y: 6, opacity: 0.4 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-xl font-semibold tabular-nums tracking-tight text-text-primary"
                >
                  ${draft.price}
                </motion.p>
              </Spot>
            </div>
          </div>
        </article>
      </Tilt>
    </div>
  );
};

export default LivePreview;
