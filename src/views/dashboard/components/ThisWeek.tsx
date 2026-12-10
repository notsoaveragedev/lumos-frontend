import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { LuCheck, LuRadio, LuUsers, LuClipboardCheck } from "react-icons/lu";
import { ease } from "../../../lib/motion";

type Kind = "live" | "due" | "group";

interface Event {
  day: number;
  kind: Kind;
  title: string;
  time: string;
  done?: boolean;
}

const events: Event[] = [
  {
    day: 0,
    kind: "due",
    title: "Quiz: Components",
    time: "UI Design",
    done: true,
  },
  {
    day: 2,
    kind: "group",
    title: "React hooks circle",
    time: "7:00 PM",
    done: true,
  },
  {
    day: 3,
    kind: "due",
    title: "Navigation component",
    time: "React Patterns",
    done: true,
  },
  { day: 4, kind: "live", title: "Live Q&A with Sarah", time: "6:00 PM" },
  { day: 4, kind: "due", title: "Set up Express server", time: "Node.js" },
  { day: 5, kind: "group", title: "D3 scales study group", time: "11:00 AM" },
  { day: 5, kind: "due", title: "Bar chart component", time: "Data Viz" },
  { day: 6, kind: "live", title: "Portfolio review night", time: "5:30 PM" },
];

const look: Record<
  Kind,
  { icon: typeof LuRadio; chip: string; label: string }
> = {
  live: { icon: LuRadio, chip: "bg-primary text-white", label: "Live" },
  due: {
    icon: LuClipboardCheck,
    chip: "bg-warning-bg text-text-primary ring-1 ring-warning/30",
    label: "Due",
  },
  group: {
    icon: LuUsers,
    chip: "bg-info-bg text-text-primary ring-1 ring-info/30",
    label: "Group",
  },
};

const monday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
};

const ThisWeek = () => {
  const start = monday();
  const today = (new Date().getDay() + 6) % 7;
  const left = events.filter((e) => !e.done && e.day >= today).length;
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = strip.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = (el.scrollWidth / 7) * today - 4;
  }, [today]);
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold text-text-primary">This week</h2>
        <p className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
          <span className="font-medium text-text-secondary">
            {left} things left
          </span>
          {(Object.keys(look) as Kind[]).map((k) => (
            <span key={k} className="flex items-center gap-1">
              <span
                className={`h-2 w-2 rounded-full ${k === "live" ? "bg-primary" : k === "due" ? "bg-warning" : "bg-info"}`}
              />
              {look[k].label}
            </span>
          ))}
        </p>
      </div>
      <div
        ref={strip}
        className="scrollbar-hide -mx-1 overflow-x-auto px-1 pb-1"
      >
        <div className="grid min-w-[760px] grid-cols-7 gap-2">
          {days.map((d, i) => {
            const isToday = i === today;
            const past = i < today;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1 + i * 0.04,
                  duration: 0.5,
                  ease: ease.out,
                }}
                className={`flex min-h-[148px] flex-col gap-1.5 rounded-2xl p-2.5 ${isToday ? "bg-white ring-2 ring-primary" : "bg-white ring-1 ring-lightborder"} ${past ? "opacity-70" : ""}`}
              >
                <p className="flex items-baseline justify-between px-0.5">
                  <span
                    className={`text-[11px] font-medium ${isToday ? "text-primary" : "text-text-muted"}`}
                  >
                    {isToday
                      ? "Today"
                      : d.toLocaleDateString("en-US", { weekday: "short" })}
                  </span>
                  <span
                    className={`text-sm font-semibold tabular-nums ${isToday ? "text-primary" : "text-text-primary"}`}
                  >
                    {d.getDate()}
                  </span>
                </p>
                {events
                  .filter((e) => e.day === i)
                  .map((e) => {
                    const { icon: Icon, chip } = look[e.kind];
                    return (
                      <div
                        key={e.title}
                        className={`rounded-xl px-2 py-1.5 ${e.done ? "bg-bg-grey text-text-muted" : chip}`}
                      >
                        <p className="flex items-center gap-1 text-[10px] font-medium opacity-80">
                          {e.done ? <LuCheck size={10} /> : <Icon size={10} />}
                          {e.time}
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] font-semibold leading-snug ${e.done ? "line-through" : ""}`}
                        >
                          {e.title}
                        </p>
                      </div>
                    );
                  })}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ThisWeek;
