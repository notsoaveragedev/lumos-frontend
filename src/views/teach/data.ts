import f2 from "../../assets/images/avatars/f2.jpg";
import f4 from "../../assets/images/avatars/f4.jpg";
import m1 from "../../assets/images/avatars/m1.jpg";
import m3 from "../../assets/images/avatars/m3.jpg";

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=640&h=400&fit=crop`;

export const teacher = {
  name: "Sarah Johnson",
  role: "Instructor",
  avatar: f4,
};

export type CourseStatus = "live" | "review" | "changes" | "draft";

export interface TeachCourse {
  id: string;
  title: string;
  image: string;
  status: CourseStatus;
  lessons: number;
  students: number;
  completion: number;
  rating: number | null;
  revenue: number;
}

export const courses: TeachCourse[] = [
  {
    id: "ui-design",
    title: "UI Design Fundamentals",
    image: img("1561070791-2526d30994b5"),
    status: "live",
    lessons: 24,
    students: 1284,
    completion: 38,
    rating: 4.8,
    revenue: 24860,
  },
  {
    id: "prototyping",
    title: "Prototyping in Figma",
    image: img("1551650975-87deedd944c3"),
    status: "live",
    lessons: 16,
    students: 512,
    completion: 54,
    rating: 4.9,
    revenue: 9210,
  },
  {
    id: "accessible",
    title: "Accessible Interfaces",
    image: img("1586717791821-3f44a563fa4c"),
    status: "review",
    lessons: 12,
    students: 0,
    completion: 0,
    rating: null,
    revenue: 0,
  },
  {
    id: "typography",
    title: "Typography for Screens",
    image: img("1558655146-9f40138edfeb"),
    status: "changes",
    lessons: 10,
    students: 0,
    completion: 0,
    rating: null,
    revenue: 0,
  },
];

export const statusStyle: Record<
  CourseStatus,
  { label: string; className: string }
> = {
  live: { label: "Live", className: "bg-success-bg text-success" },
  review: { label: "In review", className: "bg-pending-bg text-pending" },
  changes: { label: "Changes asked", className: "bg-error-bg text-error" },
  draft: { label: "Draft", className: "bg-bg-grey text-text-secondary" },
};

export const today = [
  {
    kind: "changes",
    title: "Typography for Screens came back",
    meta: "2 reviewer notes, both on audio",
    action: "Fix and resubmit",
    path: "/teach/approvals",
  },
  {
    kind: "questions",
    title: "2 learners are waiting on you",
    meta: "Oldest asked 6 hours ago",
    action: "Answer questions",
    path: "/teach/questions",
  },
  {
    kind: "draft",
    title: "Colour That Works is half built",
    meta: "3 of 8 lessons uploaded",
    action: "Continue the draft",
    path: "/teach/new",
  },
] as const;

const wobble = (day: number, seed: number) =>
  1 + 0.35 * Math.sin(day * 1.7 + seed) + 0.15 * Math.cos(day * 0.6);

export const revenue = Array.from({ length: 31 }, (_, i) => i + 1).reduce<
  { day: number; now?: number; last: number }[]
>((rows, day) => {
  const prev = rows[rows.length - 1];
  const last = (prev?.last ?? 0) + Math.round(527 * wobble(day, 2));
  const now =
    day <= 10 ? (prev?.now ?? 0) + Math.round(621 * wobble(day, 0)) : undefined;
  return [...rows, { day, now, last }];
}, []);

const latest = revenue.filter((r) => r.now !== undefined).at(-1)!;
export const monthToDate = {
  now: latest.now!,
  last: latest.last,
  growth: Math.round((latest.now! / latest.last - 1) * 100),
};

export const kpis = [
  { label: "Students", value: 1796, note: "+86 this month" },
  { label: "Active this week", value: 642, note: "36% of students" },
  { label: "Average rating", value: 4.8, note: "From 402 reviews" },
  {
    label: "Revenue this month",
    value: monthToDate.now,
    prefix: "$",
    note: `+${monthToDate.growth}% on November`,
  },
];

export const funnel = {
  course: "UI Design Fundamentals",
  steps: [
    { label: "Enrolled", value: 1284 },
    { label: "Started", value: 1207 },
    { label: "Halfway", value: 702 },
    { label: "Finished", value: 488 },
  ],
  insight:
    "A fifth of learners stop at lesson 9, Auto layout in practice. Splitting it in two could help.",
};

export const questions = [
  {
    id: 1,
    name: "Aarav Kapoor",
    avatar: m1,
    lesson: "Lesson 15, Prototyping a sign-up",
    asked: "2h ago",
    text: "Should the error state show on blur or only when they press submit?",
  },
  {
    id: 2,
    name: "Meera Shah",
    avatar: f2,
    lesson: "Lesson 9, Auto layout in practice",
    asked: "6h ago",
    text: "Auto layout keeps fighting my absolutely positioned badge. What's the right fix?",
  },
  {
    id: 3,
    name: "Marco Silva",
    avatar: m3,
    lesson: "Lesson 4, Colour with a purpose",
    asked: "Yesterday",
    text: "How many greys does a real product palette need?",
    answered: true,
  },
];

export const liveSeeds = ["Ada", "Marco", "Nadia", "Kofi"];
