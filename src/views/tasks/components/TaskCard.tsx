import { LuBookOpen, LuListChecks } from "react-icons/lu";
import TaskCheck from "./TaskCheck";
import { dueLabel, PRIORITY } from "../utils";
import type { Task } from "../types";

interface TaskCardProps {
  task: Task;
  isDragging?: boolean;
  onToggle?: () => void;
}

const TaskCard = ({ task, isDragging, onToggle }: TaskCardProps) => {
  const done = task.status === "done";
  const due = dueLabel(task);

  return (
    <div
      className={`group relative cursor-grab overflow-hidden rounded-2xl bg-white p-3.5 pl-4 ring-1 ring-lightborder transition-shadow duration-200 active:cursor-grabbing ${
        isDragging
          ? "rotate-[2.5deg] scale-[1.03] shadow-[0_24px_50px_-20px_rgba(20,20,20,.35)] ring-primary/40"
          : "shadow-[0_1px_2px_rgba(20,20,20,.04)] hover:shadow-[0_14px_28px_-16px_rgba(107,102,222,.5)] hover:ring-primary/25"
      }`}
    >
      {/* Priority edge */}
      <span className={`absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full ${done ? "bg-success/50" : PRIORITY[task.priority].bar}`} />

      <div className="flex items-start gap-2.5">
        <TaskCheck checked={done} onChange={() => onToggle?.()} label={`Complete ${task.name}`} />
        <div className="min-w-0 flex-1">
          <p className={`text-[13px] font-semibold leading-snug transition-colors ${done ? "text-text-muted line-through decoration-text-muted/60" : "text-text-primary"}`}>
            {task.name}
          </p>
          {task.description && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-muted">{task.description}</p>}

          {task.course && (
            <p className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-primary">
              <LuBookOpen className="shrink-0" />
              <span className="truncate">{task.course}</span>
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${done ? "bg-success-bg text-success" : due.tone}`}>
              {done ? "Completed" : due.text}
            </span>
            {!done && (
              <span className={`text-[10px] font-semibold ${PRIORITY[task.priority].text}`}>{PRIORITY[task.priority].label}</span>
            )}
            {task.subtasks && !done && (
              <span className="ml-auto flex items-center gap-1.5 text-[10px] font-medium text-text-muted">
                <LuListChecks />
                {task.subtasks.done}/{task.subtasks.total}
                <span className="h-1 w-8 overflow-hidden rounded-full bg-bg-muted">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${(task.subtasks.done / task.subtasks.total) * 100}%` }} />
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
