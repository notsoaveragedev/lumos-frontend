import { courses, getStudioCourse } from "../data";

export const stages = ["Submitted", "Auto checks", "Reviewer", "Live"];

export const checks = [
  "Audio levels",
  "Captions",
  "Video quality",
  "Lesson lengths",
  "Cover and title",
];

export const reviewer = {
  name: "Priya Raman",
  role: "Lumos content team",
  date: "Dec 9",
  note: "Lovely course, and the examples are spot on. Two small things before it can go live.",
};

export const fixCourse = getStudioCourse("typography")!;

export const clip = {
  lesson: 3,
  title: "Choosing a typeface",
  at: "04:12",
  length: "09:30",
};

export const missingCaptions = [9, 10];

export interface Submission {
  id: string;
  submitted: string;
  stage: number;
  eta: string;
}

export const inReview: Submission[] = [
  {
    id: "accessible",
    submitted: "Submitted Dec 8",
    stage: 2,
    eta: "Decision by 6 pm today",
  },
  {
    id: "dark-mode",
    submitted: "Submitted yesterday",
    stage: 2,
    eta: "Usually decided in 2 days",
  },
];

const approvedOn: Record<
  string,
  { date: string; days: number; first: boolean }
> = {
  wireframing: { date: "Jun 12", days: 1, first: true },
  "ui-design": { date: "Mar 3", days: 2, first: true },
  "mobile-patterns": { date: "Jul 28", days: 2, first: false },
  handoff: { date: "Aug 15", days: 1, first: true },
  prototyping: { date: "Sep 9", days: 3, first: true },
  "ux-writing": { date: "Oct 21", days: 2, first: false },
  icons: { date: "Nov 19", days: 1, first: true },
};

export const approved = courses
  .filter((c) => approvedOn[c.id])
  .map((c) => ({ course: c, ...approvedOn[c.id] }));

export const record = {
  firstTry: approved.filter((a) => a.first).length,
  total: approved.length,
  avgDays: (
    approved.reduce((sum, a) => sum + a.days, 0) / approved.length
  ).toFixed(1),
};

export const guidelines = [
  "Audio peaks stay under -3 dB, no clipping",
  "Every lesson has captions",
  "At least 720p, no black bars",
  "Lessons between 2 and 25 minutes",
  "Title and cover match what is taught",
];

export const waveform = Array.from({ length: 96 }, (_, i) =>
  Math.min(
    0.82,
    0.25 +
      Math.abs(Math.sin(i * 0.7) * 0.35 + Math.sin(i * 0.23) * 0.25) +
      (i % 7) * 0.02,
  ),
);
