import { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { AnimatePresence, motion } from "framer-motion";
import { LuPlus } from "react-icons/lu";
import TaskCard from "./TaskCard";
import { STATUS } from "../utils";
import type { KanbanColumnConfig, Task } from "../types";

interface KanbanColumnProps {
  column: KanbanColumnConfig;
  tasks: Task[];
  onToggle?: (id: string) => void;
  onQuickAdd?: (name: string) => void;
}

const SortableTaskCard = ({ task, onToggle }: { task: Task; onToggle?: (id: string) => void }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={isDragging ? "opacity-30" : ""}
      {...attributes}
      {...listeners}
    >
      <TaskCard task={task} onToggle={() => onToggle?.(task.id)} />
    </div>
  );
};

const KanbanColumn = ({ column, tasks, onToggle, onQuickAdd }: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");

  const submit = () => {
    if (draft.trim()) onQuickAdd?.(draft.trim());
    setDraft("");
    setAdding(false);
  };

  return (
    <div
      ref={setNodeRef}
      className={`flex w-[85%] shrink-0 snap-start flex-col rounded-[22px] p-2 transition-colors duration-200 md:w-auto ${
        isOver ? "bg-primary-light/70 ring-2 ring-primary/40" : "bg-white/60 ring-1 ring-lightborder"
      }`}
    >
      <div className="flex items-center gap-2 px-2.5 pb-3 pt-2">
        <span className={`h-2 w-2 rounded-full ${STATUS[column.id].dot}`} />
        <h3 className="text-sm font-semibold text-text-primary">{column.title}</h3>
        <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-text-muted ring-1 ring-lightborder tabular-nums">
          {tasks.length}
        </span>
        {onQuickAdd && (
          <button
            type="button"
            aria-label={`Add a task to ${column.title}`}
            onClick={() => setAdding(true)}
            className="ml-auto flex h-7 w-7 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-white hover:text-primary"
          >
            <LuPlus />
          </button>
        )}
      </div>

      <AnimatePresence>
        {adding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={submit}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
                if (e.key === "Escape") {
                  setDraft("");
                  setAdding(false);
                }
              }}
              placeholder="Task name, then Enter"
              className="mb-2 h-11 w-full rounded-2xl bg-white px-4 text-[13px] text-text-primary outline-none ring-2 ring-primary/40 placeholder:text-text-muted"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex min-h-[220px] flex-1 flex-col gap-2">
          {tasks.map((task) => (
            <SortableTaskCard key={task.id} task={task} onToggle={onToggle} />
          ))}
          {tasks.length === 0 && (
            <div className="flex h-24 items-center justify-center rounded-2xl border-[1.5px] border-dashed border-border text-xs text-text-muted">
              Drop tasks here
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
};

export default KanbanColumn;
