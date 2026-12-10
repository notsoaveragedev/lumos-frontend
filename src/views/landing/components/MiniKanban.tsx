import { useState } from "react";
import TasksKanban from "../../tasks/components/TasksKanban";
import type { Task, TaskStatus } from "../../tasks/types";

const inDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

const seedTasks: Task[] = [
  { id: "l1", name: "Finish chapter 3 quiz", description: "Typography and hierarchy", status: "todo", priority: "high", dateCreated: inDays(-2), dueDate: inDays(2) },
  { id: "l2", name: "Read: React Server Components", description: "Notes for Thursday's group call", status: "todo", priority: "medium", dateCreated: inDays(-1), dueDate: inDays(5) },
  { id: "l3", name: "Build the portfolio grid", description: "Practice CSS Grid from lesson 4", status: "in_progress", priority: "high", dateCreated: inDays(-4), dueDate: inDays(1) },
  { id: "l4", name: "Review flashcards", description: "Twenty cards, ten minutes", status: "in_progress", priority: "low", dateCreated: inDays(-3), dueDate: inDays(3) },
  { id: "l5", name: "Watch: Intro to Node streams", description: "Chapter 1 of Node.js Masterclass", status: "done", priority: "medium", dateCreated: inDays(-6), dueDate: inDays(-1) },
];

/** The real Tasks board, running live with demo data. */
const MiniKanban = () => {
  const [tasks, setTasks] = useState(seedTasks);

  const move = (taskId: string, status: TaskStatus) =>
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status } : t)));

  const toggle = (taskId: string) =>
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: t.status === "done" ? "todo" : "done" } : t)));

  return (
    <div>
      <TasksKanban tasks={tasks} onTaskMove={move} onToggle={toggle} />
    </div>
  );
};

export default MiniKanban;
