import { teacher } from "../data";

export type Channel = "email" | "push";

export const events = [
  { id: "question", label: "A learner asks a question" },
  { id: "review", label: "A new review comes in" },
  { id: "critical", label: "A review of 3 stars or less" },
  { id: "sale", label: "Every sale" },
  { id: "approval", label: "A course is approved or sent back" },
  { id: "payout", label: "A payout is on its way" },
] as const;

export type EventId = (typeof events)[number]["id"];

export const currencies = ["USD", "EUR", "GBP", "INR"] as const;
export const replyWindows = ["24 hours", "48 hours", "A week"] as const;

export interface StudioPrefs {
  name: string;
  headline: string;
  bio: string;
  website: string;
  avatar: string;
  currency: (typeof currencies)[number];
  notify: Record<EventId, Record<Channel, boolean>>;
  quiet: boolean;
  price: string;
  captions: boolean;
  audio: boolean;
  preview: boolean;
  replyWindow: (typeof replyWindows)[number];
  paused: boolean;
}

export const initialPrefs: StudioPrefs = {
  name: teacher.name,
  headline: "Product designer, 12 years at startups and agencies",
  bio: "I teach the interface skills I wish someone had shown me early on. Every lesson ends with a real screen you rebuild yourself.",
  website: "",
  avatar: teacher.avatar,
  currency: "USD",
  notify: {
    question: { email: true, push: true },
    review: { email: true, push: false },
    critical: { email: true, push: true },
    sale: { email: false, push: false },
    approval: { email: true, push: true },
    payout: { email: true, push: false },
  },
  quiet: true,
  price: "29.99",
  captions: true,
  audio: true,
  preview: true,
  replyWindow: "24 hours",
  paused: false,
};
