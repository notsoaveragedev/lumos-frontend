import { motion } from "framer-motion";
import { ease } from "../../../lib/motion";

const STEPS = [
  { when: "Mar 2026", title: "Joined Lumos", note: "Started with UI Design Fundamentals." },
  { when: "Apr 2026", title: "First post", note: "Asked about flexbox gaps. Got 14 replies." },
  { when: "Jul 2026", title: "Joined React study hall", note: "Hasn't missed a session since." },
  { when: "Oct 2026", title: "50 helpful answers", note: "Unlocked the Helper badge." },
  { when: "Next", title: "Mentor badge", note: "39 more helpful answers to go.", next: true },
];

// Milestones on a line that draws itself in as it scrolls into view.
const Journey = () => (
  <ol className="relative">
    <span className="absolute bottom-3 left-[7px] top-3 w-px bg-lightborder" />
    <motion.span
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: ease.out }}
      className="absolute bottom-[22%] left-[7px] top-3 w-px origin-top bg-primary"
    />
    {STEPS.map((s, i) => (
      <motion.li
        key={s.title}
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: i * 0.18, ease: ease.out }}
        className="relative pb-5 pl-7 last:pb-0"
      >
        <span
          className={`absolute left-0 top-1 h-[15px] w-[15px] rounded-full ${
            s.next ? "border-2 border-dashed border-primary/50 bg-white" : "bg-primary ring-4 ring-primary-light"
          }`}
        />
        <p className="text-[11px] font-medium text-text-muted">{s.when}</p>
        <p className={`text-sm font-semibold ${s.next ? "text-text-secondary" : "text-text-primary"}`}>{s.title}</p>
        <p className="text-xs text-text-muted">{s.note}</p>
      </motion.li>
    ))}
  </ol>
);

export default Journey;
