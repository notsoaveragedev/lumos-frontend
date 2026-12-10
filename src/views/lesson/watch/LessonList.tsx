import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuCheck, LuChevronDown } from "react-icons/lu";
import type { syllabus } from "../../courses/data";

interface LessonListProps {
  courseId: string;
  modules: ReturnType<typeof syllabus>;
  current: number;
  isDone: (n: number) => boolean;
}

// Three bars bouncing like an equaliser, marking the lesson that's playing.
const NowPlaying = () => (
  <span className="flex h-3.5 items-end gap-[2px]" aria-label="Now playing">
    {[0, 0.2, 0.4].map((d) => (
      <motion.span key={d} animate={{ height: ["30%", "100%", "45%", "80%", "30%"] }} transition={{ duration: 1, repeat: Infinity, delay: d }} className="w-[3px] rounded-full bg-white" />
    ))}
  </span>
);

// Course contents grouped by module. The module with the current lesson starts open.
const LessonList = ({ courseId, modules, current, isDone }: LessonListProps) => {
  const currentModule = modules.findIndex((m) => m.lessons.some((l) => l.number === current));
  const [open, setOpen] = useState<number[]>([currentModule]);

  return (
    <ol className="space-y-2">
      {modules.map((m, i) => {
        const isOpen = open.includes(i);
        const done = m.lessons.filter((l) => isDone(l.number)).length;
        return (
          <li key={m.title} className="overflow-hidden rounded-2xl bg-white ring-1 ring-lightborder">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))}
              className="flex w-full items-center gap-3 px-4 py-3 text-left"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-text-primary">{m.title}</span>
                <span className="text-xs text-text-muted">
                  {done}/{m.lessons.length} done
                </span>
              </span>
              <span className="h-1 w-12 overflow-hidden rounded-full bg-bg-grey">
                <span className="block h-full rounded-full bg-primary" style={{ width: `${(done / m.lessons.length) * 100}%` }} />
              </span>
              <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-text-muted">
                <LuChevronDown />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="px-2 pb-2">
                  {m.lessons.map((l) => {
                    const playing = l.number === current;
                    const finished = isDone(l.number);
                    return (
                      <li key={l.number}>
                        <Link
                          to={`/lesson/watch/${courseId}-${l.number}`}
                          aria-current={playing ? "true" : undefined}
                          className={`flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors ${playing ? "bg-black-primary text-white" : "text-text-secondary hover:bg-bg-grey hover:text-text-primary"}`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                              playing ? "bg-primary" : finished ? "bg-success-bg text-success" : "bg-bg-grey text-text-muted"
                            }`}
                          >
                            {playing ? <NowPlaying /> : finished ? <LuCheck /> : l.number}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{l.title}</span>
                          <span className={`shrink-0 text-xs tabular-nums ${playing ? "text-white/60" : "text-text-muted"}`}>{l.minutes}m</span>
                        </Link>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
};

export default LessonList;
