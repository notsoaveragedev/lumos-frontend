import { getStudioCourse, questions } from "./data";
import { money, nextPayout, recentSales } from "./earnings/data";
import { reviews } from "./reviews/data";

export type NoteKind =
  "question" | "review" | "sale" | "approval" | "payout" | "milestone";

export interface Note {
  id: string;
  kind: NoteKind;
  who?: string;
  text: string;
  detail?: string;
  time: string;
  path: string;
  today: boolean;
  questionId?: number;
}

const waiting = questions
  .filter((q) => !q.answer)
  .sort((a, b) => a.waited - b.waited);
const critical = reviews.find((r) => r.rating <= 3)!;
const glowing = reviews.find((r) => r.rating === 5)!;
const sales = recentSales.slice(0, 3);

export const notes: Note[] = [
  ...waiting.slice(0, 2).map((q) => ({
    id: `q${q.id}`,
    kind: "question" as const,
    who: q.name,
    text: `asked about lesson ${q.lesson}`,
    detail: q.text,
    time: q.asked,
    path: "/studio/questions",
    today: true,
    questionId: q.id,
  })),
  {
    id: "sales",
    kind: "sale",
    text: `${sales.length} sales in the last 20 minutes`,
    detail: `You earned ${money(
      sales.reduce((s, x) => s + x.earned, 0),
      true,
    )}, most of it from ${sales[0].title}`,
    time: sales[0].ago,
    path: "/studio/earnings",
    today: true,
  },
  {
    id: "approval",
    kind: "approval",
    text: `${getStudioCourse("typography")!.title} came back with 2 notes`,
    detail: "Audio clips at 04:12 and captions are missing on 2 lessons",
    time: "5h ago",
    path: "/studio/approvals",
    today: true,
  },
  {
    id: "critical",
    kind: "review",
    who: critical.name,
    text: `left a ${critical.rating} star review`,
    detail: critical.text,
    time: critical.date,
    path: "/studio/reviews",
    today: false,
  },
  {
    id: "payout",
    kind: "payout",
    text: `${money(nextPayout.amount, true)} is on its way`,
    detail: `Lands in your bank ending ${nextPayout.bank} on ${nextPayout.short}`,
    time: "Yesterday",
    path: "/studio/earnings",
    today: false,
  },
  {
    id: "glowing",
    kind: "review",
    who: glowing.name,
    text: "left a 5 star review",
    detail: glowing.text,
    time: glowing.date,
    path: "/studio/reviews",
    today: false,
  },
  {
    id: "milestone",
    kind: "milestone",
    text: "Wireframing Fast passed 2,000 learners",
    detail: "Your second course to get there",
    time: "3 days ago",
    path: "/studio/courses/wireframing",
    today: false,
  },
];
