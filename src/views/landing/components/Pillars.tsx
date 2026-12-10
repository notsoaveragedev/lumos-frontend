import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { LuChartLine, LuGraduationCap, LuMessagesSquare, LuSquareCheck } from "react-icons/lu";
import ScaledPreview from "./ScaledPreview";
import MiniKanban from "./MiniKanban";
import { WatchPage } from "../../lesson/watch/Watch";
import { myCourses } from "../../lesson/data";
import CommunityHome from "../../community/Home";
import LearningActivityChart from "../../dashboard/components/LearningActivityChart";
import Leaderboard from "../../dashboard/components/Leaderboard";
import ProfileCard from "../../dashboard/components/ProfileCard";
import { ease } from "../../../lib/motion";

interface Pillar {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  body: string;
  hint?: string;
  panel: () => ReactNode;
}

const ROTATE_SECONDS = 7;

const pillars: Pillar[] = [
  {
    id: "learn",
    label: "Learn",
    icon: LuGraduationCap,
    title: "Lessons that remember where you stopped.",
    body: "A focused player with chapters, resources and progress, so a ten minute gap never means starting over.",
    panel: () => (
      <ScaledPreview width={1280} height={760} className="rounded-2xl border border-lightborder bg-bg-grey">
        <div className="h-full bg-bg-grey">
          <WatchPage course={myCourses[0]} number={17} preview />
        </div>
      </ScaledPreview>
    ),
  },
  {
    id: "plan",
    label: "Plan",
    icon: LuSquareCheck,
    title: "Plans you can move with your hands.",
    body: "Drag work between Todo, In Progress and Done. Priority and due dates stay visible at a glance.",
    hint: "This board is live. Drag a card to another column.",
    panel: () => (
      <div className="rounded-2xl border border-lightborder bg-bg-grey p-3 md:p-4">
        <MiniKanban />
      </div>
    ),
  },
  {
    id: "discuss",
    label: "Discuss",
    icon: LuMessagesSquare,
    title: "A study group that is always open.",
    body: "Ask questions, share notes and keep up with the people learning the same things you are.",
    panel: () => (
      <ScaledPreview width={1100} height={720} className="rounded-2xl border border-lightborder bg-bg-grey">
        <div className="flex h-full bg-bg-grey">
          <CommunityHome />
        </div>
      </ScaledPreview>
    ),
  },
  {
    id: "track",
    label: "Track",
    icon: LuChartLine,
    title: "Progress you can point at.",
    body: "Hours, streaks and a friendly leaderboard turn steady effort into something visible.",
    panel: () => (
      <div className="grid items-start gap-4 rounded-2xl border border-lightborder bg-bg-grey p-3 md:grid-cols-2 md:p-4">
        <div className="flex flex-col gap-4">
          <ProfileCard />
          <LearningActivityChart />
        </div>
        <Leaderboard />
      </div>
    ),
  },
];

/**
 * Four product areas as auto-rotating tabs. Each tab shows the real screen,
 * and a thin rule fills while the tab is on screen before moving on.
 * Rotation stops for good once the visitor picks a tab themselves.
 */
const Pillars = () => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const progress = useMotionValue(0);

  useEffect(() => {
    progress.set(0);
    if (!auto || !inView || reduce) return;
    const controls = animate(progress, 1, {
      duration: ROTATE_SECONDS,
      ease: "linear",
      onComplete: () => setActive((i) => (i + 1) % pillars.length),
    });
    return () => controls.stop();
  }, [active, auto, inView, reduce, progress]);

  const choose = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const current = pillars[active];

  return (
    <section ref={sectionRef} id="features" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-24 md:px-8 md:pb-32">
      <div className="mb-12 max-w-2xl md:mb-16">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Features</p>
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-black-primary md:text-5xl">
          One place for the whole study day.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
          Four spaces that share your progress, so moving from a lesson to a task never loses your place.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
        {/* Tab list */}
        <div role="tablist" aria-label="Lumos features" className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
          {pillars.map((p, i) => {
            const selected = i === active;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={selected}
                aria-controls={`pillar-panel-${p.id}`}
                onClick={() => choose(i)}
                className={`relative shrink-0 cursor-pointer overflow-hidden rounded-xl border px-4 py-3 text-left transition-colors duration-150 lg:border-0 lg:px-5 lg:py-4 ${
                  selected
                    ? "border-primary/30 bg-primary-light/70 lg:bg-primary-light/60"
                    : "border-lightborder bg-white hover:bg-bg-secondary lg:bg-transparent"
                }`}
              >
                <span className="flex items-center gap-3">
                  <p.icon className={`text-lg ${selected ? "text-primary" : "text-text-muted"}`} />
                  <span className={`text-sm font-semibold ${selected ? "text-black-primary" : "text-text-secondary"}`}>
                    {p.label}
                  </span>
                </span>
                <AnimatePresence initial={false}>
                  {selected && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: ease.out }}
                      className="hidden overflow-hidden pl-8 pt-2 text-sm leading-relaxed text-text-secondary lg:block"
                    >
                      {p.body}
                    </motion.p>
                  )}
                </AnimatePresence>
                {/* Progress rule while auto-rotating: along the bottom on mobile, down the left edge on desktop */}
                {selected && auto && !reduce && (
                  <>
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-primary/10 lg:hidden">
                      <motion.span className="absolute inset-0 origin-left bg-primary" style={{ scaleX: progress }} />
                    </span>
                    <span className="absolute inset-y-0 left-0 hidden w-[2px] bg-primary/10 lg:block">
                      <motion.span className="absolute inset-0 origin-top bg-primary" style={{ scaleY: progress }} />
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          id={`pillar-panel-${current.id}`}
          role="tabpanel"
          aria-label={current.label}
          onPointerDown={() => setAuto(false)}
          className="min-w-0"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: ease.out }}
            >
              <div className="mb-4 lg:hidden">
                <h3 className="text-lg font-semibold text-black-primary">{current.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{current.body}</p>
              </div>
              <h3 className="mb-4 hidden text-xl font-semibold tracking-[-0.02em] text-black-primary lg:block">
                {current.title}
              </h3>
              <div className="rounded-[20px] bg-white p-1.5 shadow-[0_0_0_1px_rgba(107,102,222,.12),0_24px_60px_-28px_rgba(107,102,222,.45)]">
                {current.panel()}
              </div>
              {current.hint && <p className="mt-3 text-sm font-medium text-primary">{current.hint}</p>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Pillars;
