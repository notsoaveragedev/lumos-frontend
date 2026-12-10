import f1 from "../../assets/images/avatars/f1.jpg";
import f3 from "../../assets/images/avatars/f3.jpg";
import f4 from "../../assets/images/avatars/f4.jpg";
import m1 from "../../assets/images/avatars/m1.jpg";
import m2 from "../../assets/images/avatars/m2.jpg";
import m4 from "../../assets/images/avatars/m4.jpg";

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=320&h=200&fit=crop`;

export const admin = {
  name: "Priya Raman",
  role: "Trust and quality",
  avatar: f3,
};

export const SLA_HOURS = 48;

export const team = [
  { name: "Priya Raman", avatar: f3, load: 4, online: true, you: true },
  { name: "Daniel Okafor", avatar: m4, load: 3, online: true },
  { name: "Lena Fischer", avatar: f1, load: 2, online: false },
];

export type Flag = "audio" | "captions" | "length" | "cover";

export interface Submission {
  id: string;
  title: string;
  instructor: string;
  avatar: string;
  image: string;
  lessons: number;
  waited: number;
  reviewer?: string;
  flags: Flag[];
  resubmitted?: boolean;
  first?: boolean;
}

export const queue: Submission[] = [
  {
    id: "rust-basics",
    title: "Rust for Web Developers",
    instructor: "Alex Rivera",
    avatar: m2,
    image: img("1555066931-4365d14bab8c"),
    lessons: 22,
    waited: 31,
    reviewer: "Daniel Okafor",
    flags: ["length"],
  },
  {
    id: "accessible",
    title: "Accessible Interfaces",
    instructor: "Sarah Johnson",
    avatar: f4,
    image: img("1586717791821-3f44a563fa4c"),
    lessons: 14,
    waited: 27,
    reviewer: "Priya Raman",
    flags: [],
  },
  {
    id: "sql",
    title: "SQL You Will Actually Use",
    instructor: "Mike Chen",
    avatar: m1,
    image: img("1551288049-bebda4e38f71"),
    lessons: 18,
    waited: 19,
    flags: ["audio", "captions"],
    first: true,
  },
  {
    id: "dark-mode",
    title: "Designing for Dark Mode",
    instructor: "Sarah Johnson",
    avatar: f4,
    image: img("1618005182384-a83a8bd57fbe"),
    lessons: 11,
    waited: 16,
    reviewer: "Priya Raman",
    flags: ["cover"],
  },
  {
    id: "typography",
    title: "Typography for Screens",
    instructor: "Sarah Johnson",
    avatar: f4,
    image: img("1561070791-2526d30994b5"),
    lessons: 16,
    waited: 2,
    flags: [],
    resubmitted: true,
  },
];

export const flagLabel: Record<Flag, string> = {
  audio: "Audio clips",
  captions: "Missing captions",
  length: "Long lessons",
  cover: "Cover text",
};

export const pipeline = [
  { id: "submitted", label: "Submitted", count: 14, note: "this week" },
  { id: "checks", label: "Auto checks", count: 12, note: "2 failed" },
  { id: "review", label: "With reviewer", count: 9, note: "median 22h" },
  { id: "live", label: "Went live", count: 7, note: "78% first time" },
];

export const outcomes = [
  { key: "first", label: "Live first time", color: "#6b66de" },
  { key: "fixed", label: "Live after changes", color: "#a9a6ee" },
  { key: "back", label: "Sent back", color: "#e0605f" },
] as const;

export const weekly = [
  ["Oct 6", 6, 2, 2],
  ["Oct 13", 7, 1, 3],
  ["Oct 20", 5, 3, 2],
  ["Oct 27", 8, 2, 1],
  ["Nov 3", 6, 3, 3],
  ["Nov 10", 9, 2, 2],
  ["Nov 17", 7, 3, 1],
  ["Nov 24", 10, 2, 2],
  ["Dec 1", 8, 3, 2],
  ["This week", 5, 2, 2],
].map(([week, first, fixed, back]) => ({
  week: week as string,
  first: first as number,
  fixed: fixed as number,
  back: back as number,
}));

const spark = (seed: number, base: number, swing: number) =>
  Array.from({ length: 14 }, (_, i) => ({
    i,
    v: Math.round(
      base * (1 + i * 0.018) +
        swing * Math.sin(i * 1.3 + seed) +
        swing * 0.4 * Math.cos(i * 0.7 + seed * 2),
    ),
  }));

export const kpis = [
  {
    label: "Sales this month",
    value: 418_260,
    prefix: "$",
    change: 12.4,
    note: "vs November",
    data: spark(1, 13_000, 2_400),
  },
  {
    label: "Active learners",
    value: 84_312,
    change: 6.1,
    note: "in the last 7 days",
    data: spark(2, 11_200, 900),
  },
  {
    label: "Teaching now",
    value: 1_287,
    change: 3.2,
    note: "41 joined this month",
    data: spark(3, 1_240, 30),
  },
  {
    label: "Refund rate",
    value: 1.6,
    suffix: "%",
    change: -0.3,
    note: "Below the 2% line",
    data: spark(4, 16, 3),
    lowerIsBetter: true,
  },
];

export const decisions = [
  {
    kind: "reports",
    title: "Reports waiting on a decision",
    meta: "2 reviews, 1 Q&A post, 1 refund dispute",
    action: "Open reports",
    path: "/admin/reports",
    count: 4,
  },
  {
    kind: "payouts",
    title: "Payouts that failed to send",
    meta: "A name mismatch, a closed PayPal and a closed bank account",
    action: "Fix payouts",
    path: "/admin/payouts",
    count: 3,
  },
  {
    kind: "instructors",
    title: "People who want to teach",
    meta: "Oldest application is 4 days old",
    action: "Review applications",
    path: "/admin/instructors",
    count: 6,
  },
] as const;

export type ActivityKind = "sale" | "signup" | "course" | "report" | "refund";

const events: {
  kind: ActivityKind;
  text: string;
  city: string;
  amount?: number;
}[] = [
  {
    kind: "sale",
    text: "bought Wireframing Fast",
    city: "Toronto",
    amount: 29.99,
  },
  { kind: "signup", text: "joined Lumos", city: "Nairobi" },
  { kind: "sale", text: "bought SQL Basics", city: "Berlin", amount: 24.99 },
  { kind: "course", text: "submitted a new course", city: "Austin" },
  {
    kind: "sale",
    text: "bought UI Design Fundamentals",
    city: "Pune",
    amount: 34.99,
  },
  { kind: "signup", text: "joined Lumos", city: "Lisbon" },
  { kind: "report", text: "reported a community post", city: "Manila" },
  { kind: "sale", text: "bought Rust Basics", city: "Seoul", amount: 39.99 },
  { kind: "refund", text: "asked for a refund", city: "Lagos", amount: 19.99 },
  { kind: "signup", text: "joined Lumos", city: "São Paulo" },
];

const people = [
  "Amara",
  "Jonas",
  "Leila",
  "Tom",
  "Yuki",
  "Rafael",
  "Ines",
  "Omar",
  "Hana",
  "Luca",
  "Zoe",
  "Arjun",
];

export const makeEvent = (n: number) => {
  const e = events[n % events.length];
  return { id: n, name: people[(n * 7) % people.length], ...e };
};
