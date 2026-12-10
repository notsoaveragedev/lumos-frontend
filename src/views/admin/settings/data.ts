export interface Rules {
  share: number;
  refundDays: 7 | 14 | 30;
  refundWatched: 20 | 30 | 50;
  sla: 24 | 48 | 72;
  captions: boolean;
  loudness: boolean;
  duplicates: boolean;
  secondReviewer: boolean;
  schedule: "Twice a month" | "Monthly";
  minimum: 25 | 50 | 100;
  holdFirst: boolean;
}

export const initialRules: Rules = {
  share: 70,
  refundDays: 14,
  refundWatched: 30,
  sla: 48,
  captions: true,
  loudness: true,
  duplicates: true,
  secondReviewer: false,
  schedule: "Twice a month",
  minimum: 50,
  holdFirst: true,
};

export const labels: Record<keyof Rules, string> = {
  share: "Instructor share",
  refundDays: "Refund window",
  refundWatched: "Auto refund if watched under",
  sla: "Review promise",
  captions: "Captions on every lesson",
  loudness: "Audio loudness check",
  duplicates: "Duplicate content scan",
  secondReviewer: "Second reviewer for first courses",
  schedule: "Payout schedule",
  minimum: "Minimum payout",
  holdFirst: "Hold first payout 30 days",
};

export const show = (key: keyof Rules, v: Rules[keyof Rules]) => {
  if (typeof v === "boolean") return v ? "On" : "Off";
  if (key === "share" || key === "refundWatched") return `${v}%`;
  if (key === "refundDays") return `${v} days`;
  if (key === "sla") return `${v} hours`;
  if (key === "minimum") return `$${v}`;
  return String(v);
};

export const noticed: (keyof Rules)[] = [
  "share",
  "refundDays",
  "refundWatched",
  "schedule",
  "minimum",
];

export const november = {
  sales: 412_880,
  refunds: 9_140,
  refundOrders: 212,
  fees: 12_110,
  tax: 6_321,
  instructors: 1_287,
};

export const refundScale = {
  days: { 7: 0.62, 14: 1, 30: 1.55 },
  watched: { 20: 0.78, 30: 1, 50: 1.34 },
};

export const underMinimum = { 25: 61, 50: 138, 100: 214 };

export type Role = "Admin" | "Reviewer" | "Finance";

export const permissions = [
  { id: "review", label: "Review courses" },
  { id: "reports", label: "Decide on reports" },
  { id: "instructors", label: "Approve instructors" },
  { id: "payouts", label: "Approve payout runs" },
  { id: "rules", label: "Change platform rules" },
  { id: "team", label: "Manage the team" },
] as const;

export type Permission = (typeof permissions)[number]["id"];

export const initialGrants: Record<Role, Permission[]> = {
  Admin: ["review", "reports", "instructors", "payouts", "rules", "team"],
  Reviewer: ["review", "reports"],
  Finance: ["payouts"],
};

export const roleOf: Record<string, Role> = {
  "Priya Raman": "Admin",
  "Daniel Okafor": "Reviewer",
  "Lena Fischer": "Finance",
};

export interface LogEntry {
  who: string;
  key: keyof Rules;
  from: string;
  to: string;
  when: string;
}

export const pastLog: LogEntry[] = [
  {
    who: "Priya Raman",
    key: "refundDays",
    from: "30 days",
    to: "14 days",
    when: "Nov 2",
  },
  {
    who: "Daniel Okafor",
    key: "duplicates",
    from: "Off",
    to: "On",
    when: "Oct 18",
  },
  {
    who: "Lena Fischer",
    key: "minimum",
    from: "$25",
    to: "$50",
    when: "Sep 30",
  },
  {
    who: "Priya Raman",
    key: "share",
    from: "65%",
    to: "70%",
    when: "Aug 12",
  },
];
