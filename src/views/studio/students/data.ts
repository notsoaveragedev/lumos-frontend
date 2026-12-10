import { courses, lessonViews, type StudioCourse } from "../data";

export type Segment = "all" | "track" | "nudge" | "done";

export interface Student {
  id: string;
  name: string;
  city: string;
  courseId: string;
  lesson: number;
  lastActive: number;
  streak: number;
  joined: string;
  questions: number;
}

export const students: Student[] = [
  {
    id: "ada",
    name: "Ada Okafor",
    city: "Lagos",
    courseId: "ui-design",
    lesson: 9,
    lastActive: 11,
    streak: 0,
    joined: "Sep 14",
    questions: 2,
  },
  {
    id: "marco",
    name: "Marco Silva",
    city: "São Paulo",
    courseId: "ui-design",
    lesson: 15,
    lastActive: 0,
    streak: 12,
    joined: "Oct 2",
    questions: 4,
  },
  {
    id: "nadia",
    name: "Nadia Rahman",
    city: "Dhaka",
    courseId: "wireframing",
    lesson: 19,
    lastActive: 2,
    streak: 0,
    joined: "Aug 21",
    questions: 1,
  },
  {
    id: "kofi",
    name: "Kofi Mensah",
    city: "Accra",
    courseId: "ui-design",
    lesson: 9,
    lastActive: 8,
    streak: 0,
    joined: "Oct 30",
    questions: 0,
  },
  {
    id: "aarav",
    name: "Aarav Kapoor",
    city: "Mumbai",
    courseId: "ui-design",
    lesson: 15,
    lastActive: 0,
    streak: 7,
    joined: "Nov 3",
    questions: 3,
  },
  {
    id: "meera",
    name: "Meera Shah",
    city: "Pune",
    courseId: "ui-design",
    lesson: 9,
    lastActive: 1,
    streak: 3,
    joined: "Nov 11",
    questions: 1,
  },
  {
    id: "lena",
    name: "Lena Fischer",
    city: "Berlin",
    courseId: "handoff",
    lesson: 15,
    lastActive: 4,
    streak: 0,
    joined: "Jul 8",
    questions: 0,
  },
  {
    id: "yuki",
    name: "Yuki Tanaka",
    city: "Tokyo",
    courseId: "mobile-patterns",
    lesson: 6,
    lastActive: 0,
    streak: 21,
    joined: "Nov 19",
    questions: 2,
  },
  {
    id: "sofia",
    name: "Sofia Romero",
    city: "Madrid",
    courseId: "ui-design",
    lesson: 4,
    lastActive: 15,
    streak: 0,
    joined: "Oct 9",
    questions: 0,
  },
  {
    id: "liam",
    name: "Liam O'Brien",
    city: "Dublin",
    courseId: "prototyping",
    lesson: 11,
    lastActive: 1,
    streak: 5,
    joined: "Oct 18",
    questions: 1,
  },
  {
    id: "chloe",
    name: "Chloe Martin",
    city: "Lyon",
    courseId: "ui-design",
    lesson: 25,
    lastActive: 3,
    streak: 0,
    joined: "Jun 2",
    questions: 6,
  },
  {
    id: "omar",
    name: "Omar Haddad",
    city: "Amman",
    courseId: "wireframing",
    lesson: 7,
    lastActive: 9,
    streak: 0,
    joined: "Nov 1",
    questions: 0,
  },
  {
    id: "priya",
    name: "Priya Nair",
    city: "Kochi",
    courseId: "ux-writing",
    lesson: 13,
    lastActive: 6,
    streak: 0,
    joined: "Aug 30",
    questions: 2,
  },
  {
    id: "ethan",
    name: "Ethan Walker",
    city: "Austin",
    courseId: "ui-design",
    lesson: 20,
    lastActive: 0,
    streak: 9,
    joined: "Sep 27",
    questions: 1,
  },
  {
    id: "hana",
    name: "Hana Kim",
    city: "Seoul",
    courseId: "icons",
    lesson: 3,
    lastActive: 2,
    streak: 2,
    joined: "Dec 1",
    questions: 0,
  },
  {
    id: "mateo",
    name: "Mateo Rossi",
    city: "Milan",
    courseId: "mobile-patterns",
    lesson: 12,
    lastActive: 19,
    streak: 0,
    joined: "Sep 5",
    questions: 1,
  },
  {
    id: "zara",
    name: "Zara Ahmed",
    city: "Leeds",
    courseId: "ui-design",
    lesson: 12,
    lastActive: 1,
    streak: 4,
    joined: "Oct 24",
    questions: 2,
  },
  {
    id: "noah",
    name: "Noah Becker",
    city: "Hamburg",
    courseId: "wireframing",
    lesson: 3,
    lastActive: 0,
    streak: 1,
    joined: "Dec 8",
    questions: 0,
  },
  {
    id: "isla",
    name: "Isla Morgan",
    city: "Sydney",
    courseId: "prototyping",
    lesson: 17,
    lastActive: 5,
    streak: 0,
    joined: "May 19",
    questions: 3,
  },
  {
    id: "tomas",
    name: "Tomás Duarte",
    city: "Lisbon",
    courseId: "ui-design",
    lesson: 6,
    lastActive: 0,
    streak: 2,
    joined: "Dec 4",
    questions: 1,
  },
];

export const courseOf = (s: Student) =>
  courses.find((c) => c.id === s.courseId) as StudioCourse;

export const isDone = (s: Student) => s.lesson > courseOf(s).lessons;

export const segmentOf = (s: Student): Exclude<Segment, "all"> =>
  isDone(s) ? "done" : s.lastActive >= 7 ? "nudge" : "track";

export const progressOf = (s: Student) =>
  Math.min(1, (s.lesson - 1) / courseOf(s).lessons);

export const segments: { id: Segment; label: string }[] = [
  { id: "all", label: "Everyone" },
  { id: "track", label: "On track" },
  { id: "nudge", label: "Needs a nudge" },
  { id: "done", label: "Finished" },
];

export const seen = (days: number) =>
  days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`;

export const firstName = (s: Student) => s.name.split(" ")[0];

export const nudgeFor = (s: Student) => {
  const left = courseOf(s).lessons - s.lesson + 1;
  if (segmentOf(s) === "done")
    return `Congratulations on finishing, ${firstName(s)}. If it helped, a short review would mean a lot.`;
  if (segmentOf(s) === "nudge")
    return `Hi ${firstName(s)}, lesson ${s.lesson} is waiting for you. It takes about 12 minutes, and it is the one that makes the rest click.`;
  return `Great pace, ${firstName(s)}. ${left} lessons to go. Ask me anything along the way.`;
};

const hash = (text: string) =>
  [...text].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

export const activity = (s: Student) => {
  const seed = hash(s.id);
  return Array.from({ length: 84 }, (_, i) => {
    if (83 - i < s.lastActive) return 0;
    const r = (Math.abs(Math.sin(seed + i * 12.9898) * 43758.5453) % 1) ** 1.4;
    return r < 0.35 ? 0 : r < 0.65 ? 1 : r < 0.88 ? 2 : 3;
  });
};

export const timeline = (s: Student) =>
  [
    isDone(s)
      ? { text: `Finished ${courseOf(s).title}`, when: seen(s.lastActive) }
      : { text: `Watched lesson ${s.lesson}`, when: seen(s.lastActive) },
    s.questions > 0 && {
      text: `Asked ${s.questions} question${s.questions > 1 ? "s" : ""}`,
      when: "This month",
    },
    s.streak > 2 && { text: `Hit a ${s.streak} day streak`, when: "This week" },
    { text: `Joined ${courseOf(s).title}`, when: s.joined },
  ].filter(Boolean) as { text: string; when: string }[];

export const journeyCourses = courses.filter((c) => c.status === "live");

export const journey = (course: StudioCourse) => {
  const views = lessonViews(course);
  const here = views.map((v, i) =>
    Math.max(3, (i === 0 ? course.students : views[i - 1]) - v),
  );
  const finished = Math.round(views[views.length - 1] * 0.55);
  const sorted = [...here].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const peak = here.indexOf(Math.max(...here));
  return {
    here,
    finished,
    stuck: here[peak] > median * 2.2 ? peak : -1,
  };
};
