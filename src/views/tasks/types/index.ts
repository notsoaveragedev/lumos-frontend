export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high";
export type ViewMode = "board" | "list";

export interface Task {
  id: string;
  name: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dateCreated: string;
  dueDate: string;
  course?: string;
  subtasks?: { done: number; total: number };
}

export interface TaskFilters {
  search: string;
  priority: TaskPriority | "all";
  /** A YYYY-MM-DD due date, or null for every day. */
  day: string | null;
}

export interface KanbanColumnConfig {
  id: TaskStatus;
  title: string;
}

export interface TaskFormData {
  name: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  course?: string;
}
