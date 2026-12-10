import type { Task, TaskPriority, TaskStatus } from "./types";

/** A YYYY-MM-DD date `n` days from today, in local time. */
export const inDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return toKey(d);
};

export const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Whole days from today to a YYYY-MM-DD date. */
export const daysUntil = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((new Date(y, m - 1, d).getTime() - today.getTime()) / 86_400_000);
};

export const dueLabel = (task: Task) => {
  if (!task.dueDate) return { text: "No date", tone: "text-text-muted bg-bg-grey" };
  const n = daysUntil(task.dueDate);
  const late = n < 0 && task.status !== "done";
  if (late) return { text: n === -1 ? "1 day late" : `${-n} days late`, tone: "text-error bg-error-bg" };
  if (n === 0) return { text: "Today", tone: "text-primary bg-primary-light" };
  if (n === 1) return { text: "Tomorrow", tone: "text-text-secondary bg-bg-grey" };
  const [y, m, d] = task.dueDate.split("-").map(Number);
  return {
    text: new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    tone: "text-text-secondary bg-bg-grey",
  };
};

export const STATUS: Record<TaskStatus, { label: string; dot: string }> = {
  todo: { label: "To do", dot: "bg-text-muted" },
  in_progress: { label: "In progress", dot: "bg-primary" },
  done: { label: "Done", dot: "bg-success" },
};

export const PRIORITY: Record<TaskPriority, { label: string; bar: string; text: string }> = {
  high: { label: "High", bar: "bg-error", text: "text-error" },
  medium: { label: "Medium", bar: "bg-warning", text: "text-warning" },
  low: { label: "Low", bar: "bg-border-dark", text: "text-text-muted" },
};

export const COURSES = [
  "UI Design Fundamentals",
  "Advanced React Patterns",
  "Node.js Masterclass",
  "Data Visualization",
  "Machine Learning Intro",
  "Cloud Computing Basics",
];
