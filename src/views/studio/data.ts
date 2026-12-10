import type { Arc, Marker } from "cobe";
import f4 from "../../assets/images/avatars/f4.jpg";

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=640&h=400&fit=crop`;

export const teacher = {
  name: "Sarah Johnson",
  role: "Instructor",
  avatar: f4,
};

export type CourseStatus = "live" | "review" | "changes" | "draft";

export interface StudioCourse {
  id: string;
  title: string;
  promise: string;
  image?: string;
  previewPath?: string;
  status: CourseStatus;
  update: string;
  reviewNotes?: string[];
  lessons: number;
  uploaded?: number;
  price: number;
  students: number;
  completion: number;
  rating: number | null;
  revenue: number;
}

export const courses: StudioCourse[] = [
  {
    id: "wireframing",
    title: "Wireframing Fast",
    promise: "Sketch, test and throw away ideas before they cost a sprint.",
    image: img("1581291518857-4e27b48ff24e"),
    status: "live",
    update: "Top seller for 6 weeks running",
    lessons: 18,
    price: 24.99,
    students: 2046,
    completion: 44,
    rating: 4.7,
    revenue: 28640,
  },
  {
    id: "ui-design",
    title: "UI Design Fundamentals",
    promise: "Go from blank canvas to screens developers can build.",
    image: img("1561070791-2526d30994b5"),
    previewPath: "/lesson/watch/1-1",
    status: "live",
    update: "Lesson 6 re-recorded 3 days ago",
    lessons: 24,
    price: 29.99,
    students: 1284,
    completion: 38,
    rating: 4.8,
    revenue: 24860,
  },
  {
    id: "mobile-patterns",
    title: "Mobile Patterns",
    promise: "The navigation, forms and gestures people already know by heart.",
    image: img("1512941937669-90a1b58e7e9c"),
    status: "live",
    update: "New module added last week",
    lessons: 20,
    price: 34.99,
    students: 868,
    completion: 47,
    rating: 4.8,
    revenue: 14120,
  },
  {
    id: "handoff",
    title: "Design Handoff",
    promise:
      "Files, specs and conversations that developers actually thank you for.",
    image: img("1541462608143-67571c6738dd"),
    status: "live",
    update: "Captions updated 2 weeks ago",
    lessons: 14,
    price: 29.99,
    students: 674,
    completion: 61,
    rating: 4.9,
    revenue: 11900,
  },
  {
    id: "prototyping",
    title: "Prototyping in Figma",
    promise: "Clickable flows that answer questions before code does.",
    image: img("1551650975-87deedd944c3"),
    status: "live",
    update: "No changes in 5 weeks",
    lessons: 16,
    price: 24.99,
    students: 512,
    completion: 54,
    rating: 4.9,
    revenue: 9210,
  },
  {
    id: "ux-writing",
    title: "UX Writing for Designers",
    promise: "Buttons, errors and empty states that say exactly enough.",
    image: img("1586281380349-632531db7ed4"),
    status: "live",
    update: "Price lowered to $19.99",
    lessons: 12,
    price: 19.99,
    students: 431,
    completion: 58,
    rating: 4.6,
    revenue: 5180,
  },
  {
    id: "icons",
    title: "Icon Design Essentials",
    promise: "Draw a consistent icon set on a 24 pixel grid.",
    image: img("1626785774573-4b799315345d"),
    status: "live",
    update: "Launched 3 weeks ago",
    lessons: 10,
    price: 14.99,
    students: 297,
    completion: 33,
    rating: 4.5,
    revenue: 3260,
  },
  {
    id: "accessible",
    title: "Accessible Interfaces",
    promise: "Design for everyone without slowing the team down.",
    image: img("1586717791821-3f44a563fa4c"),
    status: "review",
    update: "Submitted Dec 8, decision due today",
    lessons: 12,
    price: 34.99,
    students: 0,
    completion: 0,
    rating: null,
    revenue: 0,
  },
  {
    id: "dark-mode",
    title: "Dark Mode Done Right",
    promise:
      "Contrast, elevation and colour that survive the lights going out.",
    image: img("1609921212029-bb5a28e60960"),
    status: "review",
    update: "Submitted yesterday",
    lessons: 9,
    price: 24.99,
    students: 0,
    completion: 0,
    rating: null,
    revenue: 0,
  },
  {
    id: "typography",
    title: "Typography for Screens",
    promise: "Type that reads well at every size and on every screen.",
    image: img("1558655146-9f40138edfeb"),
    status: "changes",
    update: "2 reviewer notes to fix",
    reviewNotes: [
      "Audio clips at 04:12 in lesson 3",
      "Captions missing on lessons 9 and 10",
    ],
    lessons: 10,
    price: 19.99,
    students: 0,
    completion: 0,
    rating: null,
    revenue: 0,
  },
  {
    id: "colour",
    title: "Colour That Works",
    promise: "Build a palette with a reason behind every swatch.",
    status: "draft",
    update: "3 of 8 lessons uploaded",
    uploaded: 3,
    lessons: 8,
    price: 19.99,
    students: 0,
    completion: 0,
    rating: null,
    revenue: 0,
  },
  {
    id: "motion",
    title: "Motion Basics",
    promise:
      "Easing, timing and the 200 milliseconds that make an app feel alive.",
    image: img("1618005182384-a83a8bd57fbe"),
    status: "draft",
    update: "1 of 6 lessons uploaded",
    uploaded: 1,
    lessons: 6,
    price: 24.99,
    students: 0,
    completion: 0,
    rating: null,
    revenue: 0,
  },
];

const live = courses.filter((c) => c.status === "live");

export const totals = {
  live: live.length,
  students: live.reduce((sum, c) => sum + c.students, 0),
  revenue: live.reduce((sum, c) => sum + c.revenue, 0),
  rating:
    live.reduce((sum, c) => sum + (c.rating ?? 0) * c.students, 0) /
    live.reduce((sum, c) => sum + c.students, 0),
};

export const getStudioCourse = (id?: string) =>
  courses.find((c) => c.id === id);

export const weeklyRevenue = (course: StudioCourse) =>
  Array.from({ length: 12 }, (_, i) =>
    Math.round(
      (course.revenue / 52) *
        (0.7 + 0.3 * Math.sin(i * 0.9 + course.lessons) + i * 0.04),
    ),
  );

export const lessonViews = (course: StudioCourse) =>
  Array.from({ length: course.lessons }, (_, i) => {
    const drop = course.id === "ui-design" && i >= 8 ? 0.8 : 1;
    return Math.round(course.students * 0.94 * Math.pow(0.975, i) * drop);
  });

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
    meta: "2 reviewer notes, on audio and captions",
    action: "Fix and resubmit",
    path: "/studio/approvals",
  },
  {
    kind: "questions",
    title: "4 learners are waiting on you",
    meta: "3 of them are stuck on auto layout",
    action: "Answer questions",
    path: "/studio/questions",
  },
  {
    kind: "draft",
    title: "Colour That Works is half built",
    meta: "3 of 8 lessons uploaded",
    action: "Continue the draft",
    path: "/studio/new",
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
  { label: "Students", value: totals.students, note: "+312 this month" },
  {
    label: "Active this week",
    value: Math.round(totals.students * 0.36),
    note: "36% of students",
  },
  {
    label: "Average rating",
    value: +totals.rating.toFixed(1),
    note: "From 1,348 reviews",
  },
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

export interface Question {
  id: number;
  name: string;
  city: string;
  courseId: string;
  lesson: number;
  lessonTitle: string;
  at: string;
  length: string;
  waited: number;
  asked: string;
  text: string;
  topic?: string;
  answer?: string;
  pinned?: boolean;
}

export const questions: Question[] = [
  {
    id: 1,
    name: "Aarav Kapoor",
    city: "Mumbai",
    courseId: "ui-design",
    lesson: 15,
    lessonTitle: "Prototyping a sign-up",
    at: "06:48",
    length: "14:20",
    waited: 2,
    asked: "2h ago",
    text: "Should the error state show on blur or only when they press submit?",
  },
  {
    id: 2,
    name: "Meera Shah",
    city: "Pune",
    courseId: "ui-design",
    lesson: 9,
    lessonTitle: "Auto layout in practice",
    at: "04:12",
    length: "18:05",
    waited: 6,
    asked: "6h ago",
    topic: "Auto layout",
    text: "Auto layout keeps fighting my absolutely positioned badge. What's the right fix?",
  },
  {
    id: 3,
    name: "Kofi Mensah",
    city: "Accra",
    courseId: "ui-design",
    lesson: 9,
    lessonTitle: "Auto layout in practice",
    at: "07:30",
    length: "18:05",
    waited: 9,
    asked: "9h ago",
    topic: "Auto layout",
    text: "My frame collapses to zero height when I hide the last layer. Is that a bug?",
  },
  {
    id: 4,
    name: "Ada Okafor",
    city: "Lagos",
    courseId: "ui-design",
    lesson: 9,
    lessonTitle: "Auto layout in practice",
    at: "11:02",
    length: "18:05",
    waited: 14,
    asked: "14h ago",
    topic: "Auto layout",
    text: "When do I use hug contents and when do I use fill container?",
  },
  {
    id: 5,
    name: "Marco Silva",
    city: "São Paulo",
    courseId: "ui-design",
    lesson: 4,
    lessonTitle: "Colour with a purpose",
    at: "02:55",
    length: "12:40",
    waited: 0,
    asked: "Yesterday",
    text: "How many greys does a real product palette need?",
    answer:
      "Usually 8 to 10. Pick one for text, one for secondary text, one for borders and a few surfaces, then stop. Lesson 5 shows the exact set I use.",
    pinned: true,
  },
  {
    id: 6,
    name: "Yuki Tanaka",
    city: "Tokyo",
    courseId: "mobile-patterns",
    lesson: 6,
    lessonTitle: "Sheets and modals",
    at: "03:20",
    length: "10:15",
    waited: 0,
    asked: "2 days ago",
    text: "Bottom sheet or full modal for a filter screen with 12 options?",
    answer:
      "Full modal. A sheet works for 3 to 5 quick choices, but 12 options need room to scroll and a clear Apply button.",
  },
  {
    id: 7,
    name: "Liam O'Brien",
    city: "Dublin",
    courseId: "prototyping",
    lesson: 11,
    lessonTitle: "Smart animate",
    at: "05:05",
    length: "11:50",
    waited: 0,
    asked: "3 days ago",
    text: "Smart animate jumps instead of sliding. What am I missing?",
    answer:
      "The layer names must match on both frames. Rename them so they are identical and the slide will come back.",
  },
];

export const waitingQuestions = questions.filter((q) => !q.answer).length;

export const liveSeeds = ["Ada", "Marco", "Nadia", "Kofi"];

const learnerCities: [number, number][] = [
  [51.51, -0.13],
  [19.08, 72.88],
  [40.71, -74.01],
  [-23.55, -46.63],
  [35.68, 139.65],
  [52.52, 13.4],
  [6.52, 3.38],
  [-33.87, 151.21],
  [1.35, 103.82],
];

export const liveMarkers: Marker[] = learnerCities.map((location) => ({
  location,
  size: 0.06,
}));

export const liveArcs: Arc[] = learnerCities
  .slice(1, 7)
  .map((to) => ({ from: learnerCities[0], to }));

export const liveCountries = 23;
