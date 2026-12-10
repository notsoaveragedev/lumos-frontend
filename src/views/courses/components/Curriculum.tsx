import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuChevronDown, LuLock, LuPlay } from "react-icons/lu";
import type { CourseDetail } from "../data";

// Demo lesson lengths, fixed so they don't change between renders.
const minutes = (m: number, l: number) => 6 + ((m * 5 + l * 7) % 15);

// Modules as an accordion. The very first lesson is a free preview.
const Curriculum = ({ detail, onPreview }: { detail: CourseDetail; onPreview: () => void }) => {
  const [open, setOpen] = useState<number[]>([0]);
  const all = open.length === detail.modules.length;
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));

  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-text-primary">Curriculum</h2>
          <p className="text-sm text-text-muted">
            {detail.modules.length} modules, {detail.course.lessons} lessons, {detail.course.duration}
          </p>
        </div>
        <button type="button" onClick={() => setOpen(all ? [] : detail.modules.map((_, i) => i))} className="text-sm font-medium text-primary hover:underline">
          {all ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <ol className="mt-4 space-y-2">
        {detail.modules.map((m, i) => {
          const isOpen = open.includes(i);
          return (
            <li key={m.title} className={`overflow-hidden rounded-2xl bg-white ring-1 transition-colors ${isOpen ? "ring-primary/25" : "ring-lightborder"}`}>
              <button type="button" aria-expanded={isOpen} onClick={() => toggle(i)} className="flex w-full items-center gap-4 p-4 text-left">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-semibold transition-colors ${isOpen ? "bg-primary text-white" : "bg-bg-grey text-text-secondary"}`}>
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-text-primary">{m.title}</span>
                  <span className="text-xs text-text-muted">{m.count} lessons</span>
                </span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-text-muted">
                  <LuChevronDown />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-lightborder px-4"
                  >
                    {m.lessons.map((title, l) => {
                      const preview = i === 0 && l === 0;
                      return (
                        <li key={title} className="flex items-center gap-3 border-b border-dashed border-lightborder py-3 text-sm last:border-0">
                          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${preview ? "bg-primary-light text-primary" : "bg-bg-grey text-text-muted"}`}>
                            {preview ? <LuPlay className="translate-x-px" /> : <LuLock />}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-text-primary">{title}</span>
                          {preview && (
                            <button type="button" onClick={onPreview} className="rounded-md bg-primary-light px-2 py-0.5 text-[11px] font-semibold text-primary hover:bg-primary hover:text-white">
                              Preview
                            </button>
                          )}
                          <span className="shrink-0 text-xs text-text-muted tabular-nums">{minutes(i, l)} min</span>
                        </li>
                      );
                    })}
                    {m.count > m.lessons.length && (
                      <li className="py-3 text-xs text-text-muted">and {m.count - m.lessons.length} more lessons</li>
                    )}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Curriculum;
