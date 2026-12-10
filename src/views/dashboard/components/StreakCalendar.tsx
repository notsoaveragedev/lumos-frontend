import { useState } from "react";
import { LuChevronLeft, LuChevronRight, LuFlame } from "react-icons/lu";
import Panel from "./Panel";

const CURRENT_STREAK = 7;
const DAY_MS = 24 * 60 * 60 * 1000;

// Demo data: the last 7 days are active, earlier days follow a fixed pattern.
const isActiveDay = (date: Date) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysAgo = Math.round((today.getTime() - date.getTime()) / DAY_MS);
  if (daysAgo < 0) return false;
  if (daysAgo < CURRENT_STREAK) return true;
  if (daysAgo === CURRENT_STREAK) return false;
  const seed = date.getFullYear() * 372 + date.getMonth() * 31 + date.getDate();
  return ((seed * 2654435761) >>> 0) % 10 < 6;
};

const getDays = (year: number, month: number) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const count = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(year, month, i + 1);
    return {
      day: i + 1,
      active: isActiveDay(date),
      today: date.getTime() === today.getTime(),
      future: date > today,
    };
  });
};

// Monday-first offset for the first day of the month.
const getOffset = (year: number, month: number) => (new Date(year, month, 1).getDay() + 6) % 7;

const cellClass = (d: ReturnType<typeof getDays>[number]) => {
  if (d.future) return "text-text-muted/50";
  if (d.active) return "bg-primary text-white";
  return "bg-bg-grey text-text-muted";
};

const navClass =
  "flex h-7 w-7 items-center justify-center rounded-lg text-text-muted transition hover:bg-bg-grey hover:text-text-primary disabled:pointer-events-none disabled:opacity-30";

const StreakCalendar = () => {
  const now = new Date();
  const [view, setView] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const isCurrentMonth = view.year === now.getFullYear() && view.month === now.getMonth();

  const shift = (by: number) => {
    const d = new Date(view.year, view.month + by, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };

  const days = getDays(view.year, view.month);
  const activeCount = days.filter((d) => d.active).length;
  const monthName = new Date(view.year, view.month).toLocaleDateString("en-US", { month: "long" });

  return (
    <Panel
      title="Streak"
      action={
        <span className="inline-flex items-center gap-1 rounded-full bg-warning-bg px-2.5 py-1 text-[11px] font-semibold text-warning">
          <LuFlame /> {CURRENT_STREAK} days
        </span>
      }
    >
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Previous month" onClick={() => shift(-1)} className={navClass}>
          <LuChevronLeft />
        </button>
        <span className="text-xs font-medium text-text-primary">
          {monthName} {view.year}
        </span>
        <button type="button" aria-label="Next month" onClick={() => shift(1)} disabled={isCurrentMonth} className={navClass}>
          <LuChevronRight />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i} className="pb-1 text-[10px] font-medium text-text-muted">
            {d}
          </span>
        ))}
        {Array.from({ length: getOffset(view.year, view.month) }).map((_, i) => (
          <span key={`pad-${i}`} />
        ))}
        {days.map((d) => (
          <span
            key={d.day}
            className={`flex aspect-square items-center justify-center rounded-lg text-[11px] font-medium tabular-nums transition-colors ${cellClass(d)} ${
              d.today ? "ring-2 ring-primary ring-offset-2" : ""
            }`}
          >
            {d.day}
          </span>
        ))}
      </div>

      <p className="mt-4 text-xs text-text-secondary">
        <span className="font-semibold text-text-primary">{activeCount} active days</span> in {monthName}
      </p>
    </Panel>
  );
};

export default StreakCalendar;
