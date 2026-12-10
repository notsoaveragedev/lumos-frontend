import { courses, totals } from "../data";

export type Channel = "inapp" | "email" | "push";
export type When = "now" | "tomorrow" | "monday";

export interface Audience {
  id: string;
  label: string;
  hint: string;
  reach: number;
}

export interface Announcement {
  id: number;
  title: string;
  message: string;
  audience: string;
  channels: Channel[];
  date: string;
  status: "sent" | "scheduled" | "sending";
  reach: number;
  opened?: number;
  clicked?: number;
}

export const liveCourses = courses.filter((c) => c.status === "live");

export const audiences: Audience[] = [
  {
    id: "everyone",
    label: "Everyone",
    hint: `All ${totals.live} live courses`,
    reach: totals.students,
  },
  {
    id: "course",
    label: "One course",
    hint: "Pick which one below",
    reach: liveCourses[1].students,
  },
  {
    id: "stuck",
    label: "Stuck on lesson 9",
    hint: "UI Design Fundamentals",
    reach: 222,
  },
  {
    id: "quiet",
    label: "Gone quiet",
    hint: "No lesson in 7 days or more",
    reach: 1137,
  },
];

export const channels: { id: Channel; label: string }[] = [
  { id: "inapp", label: "Inbox" },
  { id: "email", label: "Email" },
  { id: "push", label: "Push" },
];

export const whens: { id: When; label: string; note: string }[] = [
  { id: "now", label: "Now", note: "Goes out the moment you press send." },
  {
    id: "tomorrow",
    label: "Tomorrow",
    note: "9 am tomorrow, in each learner's own time zone.",
  },
  {
    id: "monday",
    label: "Monday",
    note: "Mondays get the most opens. 9 am in each learner's time zone.",
  },
];

export const templates = [
  {
    label: "New lesson",
    title: "A new lesson just went live",
    message:
      "Lesson 25 walks through a full redesign from messy file to handoff. It takes about 20 minutes and builds on everything so far.",
  },
  {
    label: "Office hours",
    title: "Live office hours on Thursday",
    message:
      "Bring your work in progress. I will review designs live for an hour, starting 6 pm your time. The link lands in your inbox that morning.",
  },
  {
    label: "Stuck help",
    title: "Lesson 9 just got easier",
    message:
      "Auto layout trips up a lot of people. I recorded a 6 minute walkthrough of the three questions you asked most. Watch it before lesson 9.",
  },
];

export const history: Announcement[] = [
  {
    id: 3,
    title: "Live office hours on Thursday",
    message: "Bring your work in progress.",
    audience: "Everyone",
    channels: ["inapp", "email"],
    date: "Monday, 9 am",
    status: "scheduled",
    reach: totals.students,
  },
  {
    id: 2,
    title: "Captions are now on every lesson",
    message: "All 24 lessons have captions in English and Spanish.",
    audience: "UI Design Fundamentals",
    channels: ["inapp", "email"],
    date: "Dec 4",
    status: "sent",
    reach: 1284,
    opened: 0.68,
    clicked: 0.21,
  },
  {
    id: 1,
    title: "Wireframing Fast is 6 weeks a top seller",
    message: "Thank you for the reviews.",
    audience: "Everyone",
    channels: ["inapp", "push"],
    date: "Nov 22",
    status: "sent",
    reach: 5410,
    opened: 0.54,
    clicked: 0.09,
  },
  {
    id: 0,
    title: "Lesson 15 was re-recorded",
    message: "Clearer audio and a new example.",
    audience: "UI Design Fundamentals",
    channels: ["email"],
    date: "Nov 8",
    status: "sent",
    reach: 1190,
    opened: 0.47,
    clicked: 0.14,
  },
];
