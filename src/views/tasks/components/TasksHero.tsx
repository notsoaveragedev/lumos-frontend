import { motion } from "framer-motion";
import { LuPlus } from "react-icons/lu";
import LumenRays from "../../../components/fx/LumenRays";
import ProgressRing from "../../../components/fx/ProgressRing";
import { daysUntil, toKey } from "../utils";
import type { Task } from "../types";

interface TasksHeroProps {
  tasks: Task[];
  selectedDay: string | null;
  onSelectDay: (day: string | null) => void;
  onNewTask: () => void;
}

// Monday to Sunday of the current week.
const weekDays = () => {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
};

const TasksHero = ({ tasks, selectedDay, onSelectDay, onNewTask }: TasksHeroProps) => {
  const days = weekDays();
  const todayKey = toKey(new Date());
  const weekKeys = days.map(toKey);
  const weekTasks = tasks.filter((t) => weekKeys.includes(t.dueDate));
  const weekDone = weekTasks.filter((t) => t.status === "done").length;

  const open = tasks.filter((t) => t.status !== "done");
  const dueToday = open.filter((t) => t.dueDate === todayKey).length;
  const overdue = open.filter((t) => t.dueDate && daysUntil(t.dueDate) < 0).length;

  return (
    <section className="relative overflow-hidden rounded-[24px] bg-white p-6 ring-1 ring-lightborder sm:p-7">
      <LumenRays className="left-[38%] top-0 h-full w-[60%]" spread={52} intensity={0.8} />

      <div className="relative flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-10">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-text-muted">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
          <h1 className="mt-1 text-[1.75rem] font-semibold tracking-[-0.03em] text-text-primary">Tasks</h1>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-text-secondary [text-wrap:pretty]">
            {dueToday + overdue === 0 ? (
              <>
                <span className="font-semibold text-success">All clear for today.</span> Get ahead on the week, or take a break.
              </>
            ) : (
              <>
                <span className="font-semibold text-primary">{dueToday} due today</span>
                {overdue > 0 && (
                  <>
                    {" "}and <span className="font-semibold text-error">{overdue} overdue</span>
                  </>
                )}
                . Tick them off and keep the streak glowing.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={onNewTask}
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-primary pl-3 pr-2 text-sm font-medium text-white shadow-[0_10px_22px_-12px_rgba(107,102,222,.95)] transition hover:bg-primary-hover active:scale-[0.98]"
          >
            <LuPlus /> New task
            <kbd className="ml-1 hidden rounded-md sm:inline-block bg-white/20 px-1.5 py-0.5 font-sans text-[10px]">C</kbd>
          </button>
        </div>

        {/* Week strip: click a day to filter by due date */}
        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
          {days.map((d) => {
            const key = toKey(d);
            const count = tasks.filter((t) => t.dueDate === key && t.status !== "done").length;
            const selected = selectedDay === key;
            const isToday = key === todayKey;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDay(selected ? null : key)}
                className={`relative flex w-12 shrink-0 flex-col items-center rounded-2xl py-2.5 transition-colors ${
                  selected ? "text-white" : isToday ? "bg-primary-light text-primary" : "bg-bg-grey text-text-secondary hover:bg-primary-light/60"
                }`}
              >
                {selected && (
                  <motion.span layoutId="week-day" className="absolute inset-0 rounded-2xl bg-primary shadow-[0_10px_22px_-12px_rgba(107,102,222,.95)]" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
                )}
                <span className="relative text-[10px] font-medium uppercase opacity-70">
                  {d.toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2)}
                </span>
                <span className="relative mt-0.5 text-base font-semibold tabular-nums">{d.getDate()}</span>
                <span className="relative mt-1 flex h-1.5 gap-0.5">
                  {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                    <span key={i} className={`h-1 w-1 rounded-full ${selected ? "bg-white" : "bg-primary"}`} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>

        {/* Weekly progress */}
        <div className="flex items-center gap-4 rounded-2xl bg-bg-grey p-3 pr-5 xl:shrink-0">
          <ProgressRing progress={weekTasks.length ? weekDone / weekTasks.length : 0} size={68} stroke={7}>
            <span className="text-sm font-semibold text-text-primary tabular-nums">
              {weekDone}/{weekTasks.length}
            </span>
          </ProgressRing>
          <div>
            <p className="text-sm font-semibold text-text-primary">This week</p>
            <p className="text-xs text-text-muted">
              {weekTasks.length - weekDone === 0 ? "All done. Nice." : `${weekTasks.length - weekDone} left to finish`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TasksHero;
