import { useEffect, useRef, useState, type ComponentType } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import {
  LuArrowRight,
  LuBookOpen,
  LuPresentation,
  LuShieldCheck,
} from "react-icons/lu";
import { ease } from "../../../lib/motion";

const shots = import.meta.glob<string>(
  "../../../assets/images/screens/*.webp",
  {
    eager: true,
    import: "default",
  },
);
const shot = (name: string) =>
  shots[`../../../assets/images/screens/${name}.webp`];

interface Feature {
  title: string;
  body: string;
  image: string;
  to: string;
}

interface Console {
  id: string;
  tab: string;
  icon: ComponentType<{ className?: string }>;
  title: string;
  body: string;
  cta: string;
  to: string;
  features: Feature[];
}

const consoles: Console[] = [
  {
    id: "learn",
    tab: "Learn",
    icon: LuBookOpen,
    title: "For learners",
    body: "A home for the study day: lessons, a plan for the week and people to learn with.",
    cta: "Open the learner app",
    to: "/dashboard",
    features: [
      {
        title: "A dashboard that plans the week",
        body: "Streaks, live sessions, due dates and picks based on what you finished.",
        image: "learner-dashboard",
        to: "/dashboard",
      },
      {
        title: "Lessons with notes and chapters",
        body: "Timestamped notes, transcript search and a resume point on every video.",
        image: "learner-lesson",
        to: "/lesson",
      },
      {
        title: "Tasks on a board",
        body: "Drag work between columns, set priorities and clear the day.",
        image: "learner-tasks",
        to: "/tasks",
      },
      {
        title: "A community per course",
        body: "Ask questions, share notes and see what classmates are working on.",
        image: "learner-community",
        to: "/community",
      },
      {
        title: "One inbox for everything",
        body: "Replies from instructors, group chats and course updates in one place.",
        image: "learner-inbox",
        to: "/inbox",
      },
    ],
  },
  {
    id: "teach",
    tab: "Teach",
    icon: LuPresentation,
    title: "For instructors",
    body: "Studio is where courses get built, questions get answered and earnings add up.",
    cta: "Open Studio",
    to: "/studio",
    features: [
      {
        title: "An overview that says what to do next",
        body: "Revenue, enrolments, audience and reviews, with the urgent things on top.",
        image: "studio-overview",
        to: "/studio",
      },
      {
        title: "Questions answered from one queue",
        body: "Student questions grouped by lesson, with the video moment attached.",
        image: "studio-questions",
        to: "/studio/questions",
      },
      {
        title: "Approvals before anything goes live",
        body: "Track each course through review and fix flagged items in place.",
        image: "studio-approvals",
        to: "/studio/approvals",
      },
      {
        title: "Earnings you can follow",
        body: "Monthly payouts, per-course revenue and what lands on the next run.",
        image: "studio-earnings",
        to: "/studio/earnings",
      },
      {
        title: "Know your students",
        body: "Progress, activity and who might need a nudge to finish.",
        image: "studio-students",
        to: "/studio/students",
      },
    ],
  },
  {
    id: "run",
    tab: "Run",
    icon: LuShieldCheck,
    title: "For the team running it",
    body: "The admin console keeps the marketplace fair: reviews, reports, payouts and rules.",
    cta: "Open the admin console",
    to: "/admin",
    features: [
      {
        title: "Platform health at a glance",
        body: "Queues, revenue by region, top courses and live activity.",
        image: "admin-overview",
        to: "/admin",
      },
      {
        title: "A review queue with a checklist",
        body: "Approve or send back courses with notes the instructor can act on.",
        image: "admin-queue",
        to: "/admin/queue",
      },
      {
        title: "Reports with the evidence attached",
        body: "Flagged reviews, spam and refunds, with a suggested outcome and undo.",
        image: "admin-reports",
        to: "/admin/reports",
      },
      {
        title: "Payout runs you approve",
        body: "Fix failed payouts, release held ones and approve the run.",
        image: "admin-payouts",
        to: "/admin/payouts",
      },
      {
        title: "Rules that show their impact",
        body: "See what a fee or refund change would mean before you save it.",
        image: "admin-settings",
        to: "/admin/settings",
      },
    ],
  },
];

const ROTATE_SECONDS = 5;

const Consoles = () => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });
  const [tab, setTab] = useState(0);
  const [pick, setPick] = useState(0);
  const [auto, setAuto] = useState(true);
  const progress = useMotionValue(0);
  const current = consoles[tab];
  const feature = current.features[pick];

  useEffect(() => {
    progress.set(0);
    if (!auto || !inView || reduce) return;
    const controls = animate(progress, 1, {
      duration: ROTATE_SECONDS,
      ease: "linear",
      onComplete: () => {
        if (pick < consoles[tab].features.length - 1) return setPick(pick + 1);
        setTab((tab + 1) % consoles.length);
        setPick(0);
      },
    });
    return () => controls.stop();
  }, [tab, pick, auto, inView, reduce, progress]);

  const chooseTab = (i: number) => {
    setAuto(false);
    setTab(i);
    setPick(0);
  };

  const choosePick = (i: number) => {
    setAuto(false);
    setPick(i);
  };

  return (
    <section
      ref={sectionRef}
      id="consoles"
      className="scroll-mt-24 bg-bg-secondary/60 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-black-primary md:text-5xl">
              Three apps. One product.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
              Learners study, instructors teach and the team keeps it running.
              Every screen below is the real app.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lumos apps"
            className="inline-flex self-start rounded-full bg-white p-1 ring-1 ring-lightborder md:self-auto"
          >
            {consoles.map((c, i) => {
              const selected = i === tab;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={selected}
                  aria-controls="consoles-panel"
                  onClick={() => chooseTab(i)}
                  className={`relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                    selected
                      ? "text-white"
                      : "text-text-secondary hover:text-black-primary"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="console-tab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-primary"
                    />
                  )}
                  <c.icon className="relative text-base" />
                  <span className="relative">{c.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="consoles-panel"
          role="tabpanel"
          aria-label={current.title}
          className="mt-12 grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-12"
        >
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: ease.out }}
              >
                <p className="text-lg font-semibold text-black-primary">
                  {current.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                  {current.body}
                </p>

                <ul className="mt-6 flex flex-col gap-1">
                  {current.features.map((f, i) => {
                    const selected = i === pick;
                    return (
                      <li key={f.image}>
                        <button
                          onClick={() => choosePick(i)}
                          aria-pressed={selected}
                          className={`relative w-full cursor-pointer overflow-hidden rounded-2xl px-4 py-3 text-left transition-colors duration-150 ${
                            selected
                              ? "bg-white shadow-[0_1px_2px_rgba(16,24,40,.04)] ring-1 ring-lightborder"
                              : "hover:bg-white/70"
                          }`}
                        >
                          <span
                            className={`block text-sm font-semibold ${selected ? "text-primary" : "text-black-primary"}`}
                          >
                            {f.title}
                          </span>
                          <AnimatePresence initial={false}>
                            {selected && (
                              <motion.span
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: ease.out }}
                                className="block overflow-hidden"
                              >
                                <span className="block pt-1 text-sm leading-relaxed text-text-secondary">
                                  {f.body}
                                </span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                          {selected && auto && !reduce && (
                            <span className="absolute inset-x-4 bottom-0 h-[2px] bg-primary/10">
                              <motion.span
                                className="absolute inset-0 origin-left bg-primary"
                                style={{ scaleX: progress }}
                              />
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  to={current.to}
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-[transform,background-color] duration-100 hover:bg-[#5b56ce] active:scale-[0.98]"
                >
                  {current.cta}
                  <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-1 min-w-0 lg:order-2">
            <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_0_0_1px_rgba(107,102,222,.12),0_30px_70px_-30px_rgba(107,102,222,.5)]">
              <div className="flex items-center gap-3 border-b border-lightborder px-4 py-2.5">
                <span className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#e5e4f0]" />
                  <span className="size-2.5 rounded-full bg-[#e5e4f0]" />
                  <span className="size-2.5 rounded-full bg-[#e5e4f0]" />
                </span>
                <Link
                  to={feature.to}
                  className="min-w-0 flex-1 truncate rounded-full bg-bg-secondary px-3 py-1 text-center text-xs text-text-muted transition-colors duration-100 hover:text-primary"
                >
                  lumos.app{feature.to}
                </Link>
                <span className="w-[42px]" />
              </div>
              <div className="relative aspect-[16/10] bg-bg-secondary">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={feature.image}
                    src={shot(feature.image)}
                    alt={`${current.tab}: ${feature.title}`}
                    loading="lazy"
                    decoding="async"
                    initial={reduce ? false : { opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.45, ease: ease.out }}
                    className="absolute inset-0 size-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consoles;
