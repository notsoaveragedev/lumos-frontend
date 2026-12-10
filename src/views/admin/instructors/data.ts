import f1 from "../../../assets/images/avatars/f1.jpg";
import f2 from "../../../assets/images/avatars/f2.jpg";
import f4 from "../../../assets/images/avatars/f4.jpg";
import m1 from "../../../assets/images/avatars/m1.jpg";
import m2 from "../../../assets/images/avatars/m2.jpg";
import m3 from "../../../assets/images/avatars/m3.jpg";

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=640&h=360&fit=crop`;

export interface Application {
  id: string;
  name: string;
  city: string;
  topic: string;
  applied: string;
  waited: number;
  audience: string;
  sample: { title: string; length: string; image: string };
  why: string;
  links: string[];
  signals: { label: string; ok: boolean; note: string }[];
}

export const applications: Application[] = [
  {
    id: "nadia",
    name: "Nadia Rahman",
    city: "Dhaka",
    topic: "Motion design for interfaces",
    applied: "4 days ago",
    waited: 96,
    audience: "12k on YouTube",
    sample: {
      title: "Easing that feels physical",
      length: "8:42",
      image: img("1550745165-9bc0b252726f"),
    },
    why: "I lead motion at a fintech in Dhaka. Most courses teach After Effects tricks. I want to teach when to animate and when to leave things still.",
    links: ["nadiarahman.design", "youtube.com/@nadiamoves"],
    signals: [
      { label: "Audio", ok: true, note: "Clean, -16 LUFS" },
      { label: "Video", ok: true, note: "1080p, steady" },
      { label: "Sample length", ok: true, note: "8:42" },
    ],
  },
  {
    id: "tomas",
    name: "Tomás Herrera",
    city: "Bogotá",
    topic: "Data visualisation with Python",
    applied: "3 days ago",
    waited: 71,
    audience: "Teaches at a bootcamp",
    sample: {
      title: "Your first honest bar chart",
      length: "11:05",
      image: img("1551288049-bebda4e38f71"),
    },
    why: "I have taught 400 bootcamp students. The same three charting mistakes come up every cohort, so the course is built around fixing them.",
    links: ["github.com/therrera", "tomasherrera.co"],
    signals: [
      { label: "Audio", ok: false, note: "Room echo" },
      { label: "Video", ok: true, note: "1080p" },
      { label: "Sample length", ok: true, note: "11:05" },
    ],
  },
  {
    id: "grace",
    name: "Grace Liu",
    city: "Vancouver",
    topic: "SwiftUI from zero",
    applied: "2 days ago",
    waited: 50,
    audience: "3 apps on the App Store",
    sample: {
      title: "Layout with stacks",
      length: "9:30",
      image: img("1512941937669-90a1b58e7e9c"),
    },
    why: "I shipped three apps on my own. I want to teach the parts Apple's docs skip, like how to structure a real app past the first screen.",
    links: ["graceliu.dev"],
    signals: [
      { label: "Audio", ok: true, note: "Clean" },
      { label: "Video", ok: true, note: "4K screen capture" },
      { label: "Sample length", ok: true, note: "9:30" },
    ],
  },
  {
    id: "kwame",
    name: "Kwame Asante",
    city: "Accra",
    topic: "Product management basics",
    applied: "2 days ago",
    waited: 44,
    audience: "Newsletter, 8k readers",
    sample: {
      title: "Writing a one page spec",
      length: "23:40",
      image: img("1552664730-d307ca884978"),
    },
    why: "Eight years as a PM across two startups. New PMs keep asking me the same questions, so I started writing the answers down.",
    links: ["kwame.substack.com"],
    signals: [
      { label: "Audio", ok: true, note: "Clean" },
      { label: "Video", ok: true, note: "1080p" },
      { label: "Sample length", ok: false, note: "23:40, over 20 min" },
    ],
  },
  {
    id: "sofia",
    name: "Sofia Rossi",
    city: "Milan",
    topic: "Figma for growing teams",
    applied: "Yesterday",
    waited: 22,
    audience: "Figma community speaker",
    sample: {
      title: "Libraries that people actually use",
      length: "12:15",
      image: img("1609921212029-bb5a28e60960"),
    },
    why: "I set up the design system at a 300 person company. The tool part is easy. Getting people to use it is the course.",
    links: ["sofiarossi.it", "figma.com/@sofia"],
    signals: [
      { label: "Audio", ok: true, note: "Clean" },
      { label: "Video", ok: true, note: "1080p" },
      { label: "Sample length", ok: true, note: "12:15" },
    ],
  },
  {
    id: "ben",
    name: "Ben Carter",
    city: "Leeds",
    topic: "Spreadsheets for small business",
    applied: "5 hours ago",
    waited: 5,
    audience: "Runs a bookkeeping firm",
    sample: {
      title: "A cash flow sheet in 10 minutes",
      length: "10:02",
      image: img("1554224155-6726b3ff858f"),
    },
    why: "My clients are bakers and plumbers. They do not need pivot tables, they need to know if they can pay rent in March.",
    links: ["carterbooks.co.uk"],
    signals: [
      { label: "Audio", ok: false, note: "Low volume" },
      { label: "Video", ok: false, note: "720p" },
      { label: "Sample length", ok: true, note: "10:02" },
    ],
  },
];

export const rubric = [
  {
    id: "expertise",
    label: "Knows the subject",
    hint: "Depth, real experience",
  },
  {
    id: "clarity",
    label: "Explains clearly",
    hint: "Pace, structure, examples",
  },
  { id: "setup", label: "Recording setup", hint: "Audio, video, screen" },
  {
    id: "fit",
    label: "Fits the catalogue",
    hint: "Demand, overlap with others",
  },
] as const;

export type Status = "ok" | "hold" | "watch";

export interface Teacher {
  id: string;
  name: string;
  avatar?: string;
  city: string;
  courses: number;
  learners: number;
  rating: number;
  month: number;
  reply: number;
  refunds: number;
  joined: string;
  status: Status;
  reason?: string;
  trend: number[];
}

const trend = (seed: number, base: number) =>
  Array.from({ length: 12 }, (_, i) =>
    Math.round(base * (0.7 + i * 0.03 + 0.12 * Math.sin(i * 0.9 + seed))),
  );

export const teachers: Teacher[] = [
  {
    id: "sarah",
    name: "Sarah Johnson",
    avatar: f4,
    city: "Austin",
    courses: 7,
    learners: 6112,
    rating: 4.8,
    month: 13128,
    reply: 6,
    refunds: 1.2,
    joined: "Mar 2023",
    status: "ok",
    trend: trend(1, 11000),
  },
  {
    id: "mike",
    name: "Mike Chen",
    avatar: m1,
    city: "Toronto",
    courses: 4,
    learners: 3870,
    rating: 4.7,
    month: 8420,
    reply: 9,
    refunds: 1.8,
    joined: "Jan 2023",
    status: "hold",
    reason: "Bank details changed on Dec 8. Payout held until he confirms.",
    trend: trend(2, 8000),
  },
  {
    id: "alex",
    name: "Alex Rivera",
    avatar: m2,
    city: "Lisbon",
    courses: 5,
    learners: 4410,
    rating: 4.6,
    month: 9310,
    reply: 31,
    refunds: 2.1,
    joined: "Jun 2022",
    status: "watch",
    reason: "Replies take 31 hours on average, up from 14 in October.",
    trend: trend(3, 9000),
  },
  {
    id: "priya-p",
    name: "Priya Patel",
    avatar: f1,
    city: "Pune",
    courses: 3,
    learners: 2950,
    rating: 4.9,
    month: 6240,
    reply: 4,
    refunds: 0.9,
    joined: "Sep 2023",
    status: "ok",
    trend: trend(4, 5200),
  },
  {
    id: "david",
    name: "David Kim",
    avatar: m3,
    city: "Seoul",
    courses: 6,
    learners: 5230,
    rating: 4.5,
    month: 10870,
    reply: 12,
    refunds: 4.8,
    joined: "Feb 2022",
    status: "watch",
    reason: "Refund rate is 4.8%, more than twice the platform average.",
    trend: trend(5, 10500),
  },
  {
    id: "elena",
    name: "Elena Vogel",
    avatar: f2,
    city: "Berlin",
    courses: 2,
    learners: 1480,
    rating: 4.8,
    month: 3120,
    reply: 7,
    refunds: 1.1,
    joined: "May 2024",
    status: "ok",
    trend: trend(6, 2600),
  },
  {
    id: "omar",
    name: "Omar Haddad",
    city: "Amman",
    courses: 3,
    learners: 2105,
    rating: 4.4,
    month: 4380,
    reply: 18,
    refunds: 2.4,
    joined: "Nov 2023",
    status: "hold",
    reason:
      "Tax form expired on Dec 1. Payout held until a new W-8BEN is signed.",
    trend: trend(7, 4300),
  },
  {
    id: "lucia",
    name: "Lucía Moreno",
    city: "Madrid",
    courses: 4,
    learners: 3320,
    rating: 4.7,
    month: 7050,
    reply: 8,
    refunds: 1.5,
    joined: "Aug 2023",
    status: "ok",
    trend: trend(8, 6400),
  },
  {
    id: "jin",
    name: "Jin Park",
    city: "Busan",
    courses: 1,
    learners: 640,
    rating: 4.9,
    month: 1390,
    reply: 3,
    refunds: 0.6,
    joined: "Oct 2024",
    status: "ok",
    trend: trend(9, 900),
  },
  {
    id: "hannah",
    name: "Hannah Weiss",
    city: "Vienna",
    courses: 2,
    learners: 980,
    rating: 4.3,
    month: 1860,
    reply: 22,
    refunds: 2.6,
    joined: "Apr 2024",
    status: "ok",
    trend: trend(10, 2000),
  },
];

export const statusLook: Record<Status, { label: string; style: string }> = {
  ok: { label: "Good standing", style: "bg-success-bg text-success" },
  hold: { label: "Payout held", style: "bg-warning-bg text-warning" },
  watch: { label: "Watching", style: "bg-error-bg text-error" },
};
