import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { LuBookOpen, LuListChecks } from "react-icons/lu";
import TaskCheck from "./TaskCheck";
import Owl from "../../../components/fx/Owl";
import { daysUntil, dueLabel, PRIORITY } from "../utils";
import type { Task } from "../types";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

const groupOf = (t: Task) => {
  if (t.status === "done") return "Completed";
  const n = t.dueDate ? daysUntil(t.dueDate) : 99;
  if (n < 0) return "Overdue";
  if (n === 0) return "Today";
  return "Upcoming";
};

const GROUPS = [
  { name: "Overdue", tone: "text-error" },
  { name: "Today", tone: "text-primary" },
  { name: "Upcoming", tone: "text-text-primary" },
  { name: "Completed", tone: "text-success" },
];

// Things-style list: ticking a task glides it into the Completed group.
const TaskList = ({ tasks, onToggle }: TaskListProps) => (
  <LayoutGroup>
    <div className="flex flex-col gap-6">
      {GROUPS.map(({ name, tone }) => {
        const items = tasks.filter((t) => groupOf(t) === name).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
        if (items.length === 0) return null;
        return (
          <motion.section key={name} layout="position">
            <h3 className={`mb-2 flex items-center gap-2 px-1 text-sm font-semibold ${tone}`}>
              {name}
              <span className="text-xs font-medium text-text-muted tabular-nums">{items.length}</span>
            </h3>
            <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-lightborder">
              <AnimatePresence initial={false}>
                {items.map((task) => {
                  const done = task.status === "done";
                  const due = dueLabel(task);
                  return (
                    <motion.div
                      key={task.id}
                      layoutId={task.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                      className="flex items-center gap-3 border-b border-lightborder px-4 py-3 transition-colors last:border-b-0 hover:bg-bg-grey/60"
                    >
                      <TaskCheck checked={done} onChange={() => onToggle(task.id)} label={`Complete ${task.name}`} />
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${done ? "bg-success" : PRIORITY[task.priority].bar}`} />
                      <div className="min-w-0 flex-1">
                        <p className={`truncate text-[13px] font-medium ${done ? "text-text-muted line-through" : "text-text-primary"}`}>{task.name}</p>
                        <p className="truncate text-xs text-text-muted">{task.description}</p>
                      </div>
                      {task.course && (
                        <span className="hidden max-w-[200px] items-center gap-1.5 truncate text-[11px] font-medium text-primary lg:flex">
                          <LuBookOpen className="shrink-0" /> <span className="truncate">{task.course}</span>
                        </span>
                      )}
                      {task.subtasks && !done && (
                        <span className="hidden items-center gap-1 text-[11px] text-text-muted sm:flex">
                          <LuListChecks /> {task.subtasks.done}/{task.subtasks.total}
                        </span>
                      )}
                      <span className={`w-[84px] shrink-0 rounded-md px-1.5 py-0.5 text-center text-[10px] font-semibold ${done ? "bg-success-bg text-success" : due.tone}`}>
                        {done ? "Completed" : due.text}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </motion.section>
        );
      })}
      {tasks.length === 0 && (
        <div className="flex flex-col items-center rounded-2xl bg-white py-10 text-center ring-1 ring-lightborder">
          <Owl size={88} />
          <p className="mt-2 text-sm font-medium text-text-primary">Nothing here</p>
          <p className="mt-1 text-xs text-text-muted">No tasks match these filters. Try another day or priority.</p>
        </div>
      )}
    </div>
  </LayoutGroup>
);

export default TaskList;
