import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ConfigProvider, Table } from "antd";
import type { TableProps } from "antd";
import { LuPlus } from "react-icons/lu";

type Status = "Completed" | "In progress" | "Pending" | "Overdue";

interface TaskEntry {
  key: string;
  task: string;
  course: string;
  /** Days from today; negative means in the past. */
  dueIn: number;
  status: Status;
}

const tasks: TaskEntry[] = [
  { key: "1", task: "Complete UI wireframes", course: "UI Design Fundamentals", dueIn: -3, status: "Completed" },
  { key: "2", task: "Build navigation component", course: "Advanced React Patterns", dueIn: -1, status: "Completed" },
  { key: "3", task: "Data preprocessing lab", course: "Machine Learning Basics", dueIn: -2, status: "Overdue" },
  { key: "4", task: "Set up Express server", course: "Node.js Masterclass", dueIn: 0, status: "In progress" },
  { key: "5", task: "Create bar chart component", course: "Data Visualization", dueIn: 1, status: "In progress" },
  { key: "6", task: "Train first ML model", course: "Machine Learning Basics", dueIn: 2, status: "Pending" },
  { key: "7", task: "Design colour palette", course: "UI Design Fundamentals", dueIn: 3, status: "Pending" },
  { key: "8", task: "Implement context API", course: "Advanced React Patterns", dueIn: 4, status: "Pending" },
  { key: "9", task: "Authentication system", course: "Node.js Masterclass", dueIn: 5, status: "In progress" },
  { key: "10", task: "Build REST API endpoints", course: "Node.js Masterclass", dueIn: 6, status: "Pending" },
  { key: "11", task: "Responsive layout exercise", course: "UI Design Fundamentals", dueIn: 8, status: "Pending" },
  { key: "12", task: "Custom hooks workshop", course: "Advanced React Patterns", dueIn: 9, status: "Pending" },
];

const statusStyle: Record<Status, string> = {
  Completed: "bg-success-bg text-success",
  "In progress": "bg-primary-light text-primary",
  Pending: "bg-warning-bg text-warning",
  Overdue: "bg-error-bg text-error",
};

const FILTERS = ["All", "In progress", "Pending", "Overdue"] as const;
type Filter = (typeof FILTERS)[number];

const dueLabel = (dueIn: number) => {
  if (dueIn === 0) return "Today";
  if (dueIn === 1) return "Tomorrow";
  if (dueIn === -1) return "Yesterday";
  const date = new Date(Date.now() + dueIn * 86_400_000);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

const columns: TableProps<TaskEntry>["columns"] = [
  {
    title: "Task",
    dataIndex: "task",
    render: (task: string, row) => (
      <span className={`text-[13px] font-medium ${row.status === "Completed" ? "text-text-muted line-through" : "text-text-primary"}`}>
        {task}
      </span>
    ),
  },
  {
    title: "Course",
    dataIndex: "course",
    responsive: ["md"],
    render: (course: string) => <span className="text-xs text-text-secondary">{course}</span>,
  },
  {
    title: "Due",
    dataIndex: "dueIn",
    width: 100,
    render: (dueIn: number, row) => (
      <span className={`text-xs ${row.status === "Overdue" ? "font-medium text-error" : "text-text-secondary"}`}>
        {dueLabel(dueIn)}
      </span>
    ),
  },
  {
    title: "Status",
    dataIndex: "status",
    width: 120,
    render: (status: Status) => (
      <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium ${statusStyle[status]}`}>
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        {status}
      </span>
    ),
  },
];

const tableTheme = {
  components: {
    Table: {
      headerBg: "#f9fafb",
      headerColor: "#9ca3af",
      headerSplitColor: "transparent",
      borderColor: "#f1f2f9",
      rowHoverBg: "#f6f7fb",
      cellPaddingBlock: 13,
      cellPaddingInline: 20,
      fontSize: 12,
    },
  },
};

const TasksTable = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const navigate = useNavigate();

  const visible = filter === "All" ? tasks : tasks.filter((t) => t.status === filter);
  const count = (f: Filter) => (f === "All" ? tasks.length : tasks.filter((t) => t.status === f).length);

  return (
    <section>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-text-primary">My tasks</h2>
        <button
          type="button"
          onClick={() => navigate("/tasks")}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-medium text-white shadow-[0_8px_18px_-10px_rgba(107,102,222,.9)] transition hover:bg-primary-hover active:scale-[0.98]"
        >
          <LuPlus className="text-sm" /> Add task
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-lightborder">
        <div className="flex gap-1 overflow-x-auto border-b border-lightborder px-3 py-2.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`relative flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === f ? "text-primary" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              {filter === f && (
                <motion.span layoutId="task-filter" className="absolute inset-0 rounded-lg bg-primary-light" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
              )}
              <span className="relative">{f}</span>
              <span className="relative tabular-nums text-[10px] opacity-70">{count(f)}</span>
            </button>
          ))}
        </div>

        <ConfigProvider theme={tableTheme}>
          <Table<TaskEntry>
            columns={columns}
            dataSource={visible}
            size="middle"
            pagination={visible.length > 5 ? { pageSize: 5, size: "small", showSizeChanger: false, className: "!px-5" } : false}
          />
        </ConfigProvider>
      </div>
    </section>
  );
};

export default TasksTable;
