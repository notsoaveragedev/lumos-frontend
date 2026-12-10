import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import TasksHero from "./components/TasksHero";
import TasksHeader from "./components/TasksHeader";
import TasksKanban from "./components/TasksKanban";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";
import UndoToast from "./components/UndoToast";
import { mockTasks } from "./data";
import { daysUntil, inDays, toKey } from "./utils";
import { celebrate } from "../../lib/confetti";
import { ease } from "../../lib/motion";
import type { Task, TaskFilters, TaskFormData, TaskStatus, ViewMode } from "./types";

interface Undo {
  id: string;
  name: string;
  status: TaskStatus;
}

const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: ease.out },
});

const Tasks = () => {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [viewMode, setViewMode] = useState<ViewMode>("board");
  const [filters, setFilters] = useState<TaskFilters>({ search: "", priority: "all", day: null });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [undo, setUndo] = useState<Undo | null>(null);

  // Press C anywhere on the page to create a task.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "c" && !e.metaKey && !e.ctrlKey && !isTyping(e.target)) {
        e.preventDefault();
        setIsAddModalOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The undo notice hides itself after a few seconds.
  useEffect(() => {
    if (!undo) return;
    const t = window.setTimeout(() => setUndo(null), 4000);
    return () => window.clearTimeout(t);
  }, [undo]);

  const q = filters.search.trim().toLowerCase();
  const visible = tasks.filter(
    (t) =>
      t.name.toLowerCase().includes(q) &&
      (filters.priority === "all" || t.priority === filters.priority) &&
      (!filters.day || t.dueDate === filters.day),
  );

  const setStatus = (id: string, status: TaskStatus) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

  const toggle = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    if (task.status === "done") {
      setStatus(id, "todo");
    } else {
      setStatus(id, "done");
      setUndo({ id, name: task.name, status: task.status });
      // Confetti when this clears everything due today or overdue.
      const dueNow = (t: Task) => t.status !== "done" && daysUntil(t.dueDate) <= 0;
      if (dueNow(task) && tasks.filter(dueNow).length === 1) celebrate();
    }
  };

  const addTask = (data: TaskFormData) =>
    setTasks((prev) => [
      { id: crypto.randomUUID(), dateCreated: toKey(new Date()), ...data },
      ...prev,
    ]);

  const quickAdd = (status: TaskStatus, name: string) =>
    addTask({ name, description: "", status, priority: "medium", dueDate: filters.day ?? inDays(2) });

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">
        <motion.div {...rise(0)}>
          <TasksHero
            tasks={tasks}
            selectedDay={filters.day}
            onSelectDay={(day) => setFilters((f) => ({ ...f, day }))}
            onNewTask={() => setIsAddModalOpen(true)}
          />
        </motion.div>

        <motion.div {...rise(0.08)}>
          <TasksHeader viewMode={viewMode} onViewModeChange={setViewMode} filters={filters} onFiltersChange={setFilters} />
        </motion.div>

        <motion.div {...rise(0.16)}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={viewMode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {viewMode === "board" ? (
                <TasksKanban tasks={visible} onTaskMove={setStatus} onToggle={toggle} onQuickAdd={quickAdd} />
              ) : (
                <TaskList tasks={visible} onToggle={toggle} />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <AddTaskModal open={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} onSubmit={addTask} />
        <UndoToast
          message={undo ? `Completed "${undo.name}"` : null}
          onUndo={() => {
            if (undo) setStatus(undo.id, undo.status);
            setUndo(null);
          }}
        />
      </div>
    </MotionConfig>
  );
};

export default Tasks;
