import { motion } from "framer-motion";
import { LuColumns3, LuList, LuSearch, LuX } from "react-icons/lu";
import { PRIORITY } from "../utils";
import type { TaskFilters, TaskPriority, ViewMode } from "../types";

interface TasksHeaderProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  filters: TaskFilters;
  onFiltersChange: (filters: TaskFilters) => void;
}

const VIEWS = [
  { id: "board" as const, label: "Board", icon: LuColumns3 },
  { id: "list" as const, label: "List", icon: LuList },
];

const PRIORITIES: (TaskPriority | "all")[] = ["all", "high", "medium", "low"];

const dayLabel = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
};

const TasksHeader = ({ viewMode, onViewModeChange, filters, onFiltersChange }: TasksHeaderProps) => (
  <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
    <label className="flex h-10 shrink-0 items-center gap-2.5 rounded-xl bg-white px-3.5 text-sm ring-1 ring-lightborder transition focus-within:ring-2 focus-within:ring-primary/40 lg:max-w-xs lg:flex-1">
      <LuSearch className="text-text-muted" />
      <input
        value={filters.search}
        onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
        placeholder="Search tasks"
        className="flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-muted"
      />
    </label>

    <div className="flex flex-wrap items-center gap-1.5">
      {PRIORITIES.map((p) => {
        const active = filters.priority === p;
        return (
          <button
            key={p}
            type="button"
            onClick={() => onFiltersChange({ ...filters, priority: p })}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium ring-1 transition-colors ${
              active ? "bg-black-primary text-white ring-black-primary" : "bg-white text-text-secondary ring-lightborder hover:text-text-primary"
            }`}
          >
            {p !== "all" && <span className={`h-1.5 w-1.5 rounded-full ${PRIORITY[p].bar}`} />}
            {p === "all" ? "All priorities" : PRIORITY[p].label}
          </button>
        );
      })}

      {filters.day && (
        <button
          type="button"
          onClick={() => onFiltersChange({ ...filters, day: null })}
          className="flex items-center gap-1.5 rounded-xl bg-primary-light px-3 py-2 text-xs font-medium text-primary"
        >
          Due {dayLabel(filters.day)} <LuX />
        </button>
      )}
    </div>

    <div className="flex rounded-xl bg-white p-1 ring-1 ring-lightborder lg:ml-auto">
      {VIEWS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onViewModeChange(id)}
          className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
            viewMode === id ? "text-primary" : "text-text-secondary hover:text-text-primary"
          }`}
        >
          {viewMode === id && (
            <motion.span layoutId="task-view" className="absolute inset-0 rounded-lg bg-primary-light" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
          )}
          <Icon className="relative" />
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  </div>
);

export default TasksHeader;
