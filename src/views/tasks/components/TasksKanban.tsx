import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import KanbanColumn from "./KanbanColumn";
import TaskCard from "./TaskCard";
import type { KanbanColumnConfig, Task, TaskStatus } from "../types";

interface TasksKanbanProps {
  tasks: Task[];
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
  onToggle?: (taskId: string) => void;
  onQuickAdd?: (status: TaskStatus, name: string) => void;
}

const columns: KanbanColumnConfig[] = [
  { id: "todo", title: "To do" },
  { id: "in_progress", title: "In progress" },
  { id: "done", title: "Done" },
];

const TasksKanban = ({ tasks, onTaskMove, onToggle, onQuickAdd }: TasksKanbanProps) => {
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveTask(tasks.find((t) => t.id === event.active.id) ?? null);
  };

  // Dropping on a column or on a card moves the task to that column.
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (over) {
      const overId = over.id as string;
      const status = columns.some((c) => c.id === overId)
        ? (overId as TaskStatus)
        : tasks.find((t) => t.id === overId)?.status;
      if (status) onTaskMove(active.id as string, status);
    }
    setActiveTask(null);
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="scrollbar-hide -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-1 md:grid md:grid-cols-3 md:overflow-visible">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((t) => t.status === column.id)}
            onToggle={onToggle}
            onQuickAdd={onQuickAdd ? (name) => onQuickAdd(column.id, name) : undefined}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={{ duration: 220, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}>
        {activeTask && <TaskCard task={activeTask} isDragging />}
      </DragOverlay>
    </DndContext>
  );
};

export default TasksKanban;
