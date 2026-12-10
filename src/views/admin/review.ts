import type { Flag, Submission } from "./data";

export interface Issue {
  flag: Flag;
  lesson?: number;
  at?: number;
  text: string;
}

export const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const titles: Record<string, string[]> = {
  "rust-basics": [
    "Why Rust, for a web developer",
    "Installing the toolchain",
    "Ownership without the panic",
    "Borrowing and lifetimes",
    "Structs and enums you will use",
    "Errors as values",
    "Cargo, crates and workspaces",
    "Building a tiny HTTP server",
  ],
  accessible: [
    "Who we are designing for",
    "Colour and contrast",
    "Focus you can see",
    "Labels, names and roles",
    "Forms that explain themselves",
    "Motion with care",
  ],
  sql: [
    "Tables, rows and why it matters",
    "SELECT and WHERE",
    "Sorting and limiting",
    "Joins without fear",
    "Grouping and totals",
    "Subqueries",
    "Indexes in plain words",
  ],
  "dark-mode": [
    "Why dark mode is not inverted",
    "Surfaces and elevation",
    "Text that stays readable",
    "Colour in the dark",
    "Images and illustrations",
  ],
  typography: [
    "How people read screens",
    "Type scale basics",
    "Choosing a typeface",
    "Line length and rhythm",
    "Hierarchy with weight",
    "Numbers and tables",
  ],
};

export const lessonTitle = (id: string, n: number) =>
  titles[id]?.[n - 1] ?? `Lesson ${n}`;

const long: Record<string, Record<number, number>> = {
  "rust-basics": { 8: 1450, 15: 1365 },
};

export const lessonLength = (id: string, n: number) =>
  long[id]?.[n] ?? 420 + ((n * 137 + id.length * 61) % 540);

export const issues: Record<string, Issue[]> = {
  "rust-basics": [
    {
      flag: "length",
      lesson: 8,
      text: "Lesson 8 runs 24:10. The limit is 20 minutes.",
    },
    {
      flag: "length",
      lesson: 15,
      text: "Lesson 15 runs 22:45. The limit is 20 minutes.",
    },
  ],
  sql: [
    {
      flag: "audio",
      lesson: 4,
      at: 391,
      text: "Audio clips at 6:31 in lesson 4.",
    },
    { flag: "captions", lesson: 12, text: "Lesson 12 has no captions." },
    { flag: "captions", lesson: 13, text: "Lesson 13 has no captions." },
  ],
  "dark-mode": [
    { flag: "cover", text: "The cover has 14 words of text. The limit is 6." },
  ],
};

export const changes: Record<string, string[]> = {
  typography: [
    "Re-recorded the audio in lesson 3",
    "Added captions to lessons 9 and 10",
  ],
};

export const autoChecks: { flag: Flag | "video"; label: string }[] = [
  { flag: "audio", label: "Audio levels" },
  { flag: "captions", label: "Captions" },
  { flag: "video", label: "Video quality" },
  { flag: "length", label: "Lesson lengths" },
  { flag: "cover", label: "Cover and title" },
];

export const reviewerChecks = [
  "Matches the promise on the course page",
  "Examples are accurate and current",
  "Pace and length feel right",
  "Nothing breaks the content rules",
];

export const waveFor = (s: Submission, lesson: number) => {
  const clip = issues[s.id]?.find(
    (i) => i.flag === "audio" && i.lesson === lesson,
  );
  const length = lessonLength(s.id, lesson);
  return Array.from({ length: 120 }, (_, i) => {
    const base =
      0.22 +
      Math.abs(
        Math.sin(i * 0.61 + lesson) * 0.32 +
          Math.sin(i * 0.19 + lesson * 2) * 0.22,
      ) +
      ((i * 7 + lesson) % 5) * 0.02;
    const hot =
      clip?.at !== undefined && Math.abs(i / 120 - clip.at / length) < 0.025;
    return { h: hot ? 1 : Math.min(0.8, base), hot };
  });
};
