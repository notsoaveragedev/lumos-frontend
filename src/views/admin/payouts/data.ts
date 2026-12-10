import { teachers, type Teacher } from "../instructors/data";

export type Method = "Bank" | "Wise" | "PayPal";
export type Fix = "paid" | "deferred";

export const RUN = {
  date: "Dec 15",
  next: "Dec 31",
  sendsAt: "Dec 15, 09:00 UTC",
  daysLeft: 4,
  total: 267_820,
  people: 1_287,
};

export const methods: Record<string, { method: Method; country: string }> = {
  sarah: { method: "Bank", country: "United States" },
  mike: { method: "Bank", country: "Canada" },
  alex: { method: "Wise", country: "Portugal" },
  "priya-p": { method: "Bank", country: "India" },
  david: { method: "Bank", country: "South Korea" },
  elena: { method: "Bank", country: "Germany" },
  omar: { method: "Wise", country: "Jordan" },
  lucia: { method: "Wise", country: "Spain" },
  jin: { method: "PayPal", country: "South Korea" },
  hannah: { method: "Bank", country: "Austria" },
};

export const split: { method: Method; share: number; tone: string }[] = [
  { method: "Bank", share: 71, tone: "bg-primary" },
  { method: "Wise", share: 18, tone: "bg-primary/55" },
  { method: "PayPal", share: 11, tone: "bg-primary/25" },
];

export const flow = [
  { label: "Sales", value: 412_880, kind: "total" },
  { label: "Refunds", value: -9_140, kind: "cut" },
  { label: "Card fees", value: -12_110, kind: "cut" },
  { label: "Lumos share", value: -117_490, kind: "cut" },
  { label: "Tax held", value: -6_320, kind: "cut" },
  { label: "Instructors", value: 267_820, kind: "total" },
] as const;

export interface Issue {
  id: Teacher["id"];
  kind: "held" | "failed";
  headline: string;
  diff: { label: string; was: string; now: string };
  pay: { label: string; done: string };
  defer: { label: string; done: string };
}

export const issues: Issue[] = [
  {
    id: "mike",
    kind: "held",
    headline: "Bank details changed on Dec 8",
    diff: { label: "Account", was: "RBC ••4821", now: "TD Bank ••0937" },
    pay: {
      label: "Details confirmed, release",
      done: "Released. Pays to TD Bank ••0937 on Dec 15.",
    },
    defer: {
      label: "Hold to next run",
      done: "Held. Moves to the Dec 31 run.",
    },
  },
  {
    id: "lucia",
    kind: "failed",
    headline: "Bank rejected the name on the payment",
    diff: { label: "Name", was: "Lucía Moreno", now: "Lucia Moreno Ruiz" },
    pay: {
      label: "Retry with the bank's name",
      done: "Sent again as Lucia Moreno Ruiz. Lands in 1 to 2 days.",
    },
    defer: {
      label: "Ask Lucía to check",
      done: "Asked Lucía. Moves to the Dec 31 run.",
    },
  },
  {
    id: "jin",
    kind: "failed",
    headline: "PayPal account was closed on Nov 28",
    diff: { label: "Pay to", was: "PayPal jin.p@…", now: "Shinhan ••2290" },
    pay: {
      label: "Pay to the bank on file",
      done: "Switched to Shinhan ••2290 and sent.",
    },
    defer: {
      label: "Ask Jin for new details",
      done: "Asked Jin. Moves to the Dec 31 run.",
    },
  },
  {
    id: "omar",
    kind: "held",
    headline: "Tax form expired on Dec 1",
    diff: { label: "W-8BEN", was: "Signed Dec 2023", now: "New one needed" },
    pay: {
      label: "Form is signed, release",
      done: "Released. Pays out with the Dec 15 run.",
    },
    defer: {
      label: "Send form, pay next run",
      done: "Form link sent. Moves to the Dec 31 run.",
    },
  },
  {
    id: "elena",
    kind: "failed",
    headline: "Bank returned it, the old account is closed",
    diff: {
      label: "IBAN",
      was: "DE89 ••3104",
      now: "DE12 ••7781, added today",
    },
    pay: {
      label: "Pay to the new IBAN",
      done: "Sent to DE12 ••7781. Lands in 1 to 2 days.",
    },
    defer: {
      label: "Wait for her to confirm",
      done: "Waiting on Elena. Moves to the Dec 31 run.",
    },
  },
];

export const teacherOf = (id: string) => teachers.find((t) => t.id === id)!;
