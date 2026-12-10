import {
  LuBookOpen,
  LuImage,
  LuLayers,
  LuRocket,
  LuUsers,
  LuVideo,
} from "react-icons/lu";

export type Level = "Beginner" | "Intermediate" | "Advanced";

export interface DraftVideo {
  name: string;
  size: number;
  duration: number;
  thumb?: string;
  progress: number;
}

export interface DraftResource {
  id: string;
  name: string;
  size: number;
}

export interface DraftLesson {
  id: string;
  title: string;
  minutes: number;
  preview: boolean;
  resources: DraftResource[];
  video?: DraftVideo;
  error?: string;
}

export interface DraftModule {
  id: string;
  title: string;
  lessons: DraftLesson[];
}

export interface Draft {
  title: string;
  promise: string;
  category: string;
  level: Level;
  outcomes: string[];
  modules: DraftModule[];
  cover?: string;
  price: number;
}

export type Field =
  "title" | "promise" | "meta" | "outcomes" | "curriculum" | "cover" | "price";

export const emptyDraft: Draft = {
  title: "",
  promise: "",
  category: "Design",
  level: "Beginner",
  outcomes: [],
  modules: [],
  price: 39,
};

export const steps = [
  {
    id: "idea",
    label: "Idea",
    hint: "Title and promise",
    icon: LuBookOpen,
  },
  { id: "audience", label: "Audience", hint: "Who it is for", icon: LuUsers },
  {
    id: "curriculum",
    label: "Curriculum",
    hint: "Modules and lessons",
    icon: LuLayers,
  },
  { id: "videos", label: "Videos", hint: "Upload every lesson", icon: LuVideo },
  { id: "look", label: "Cover and price", hint: "How it sells", icon: LuImage },
  { id: "review", label: "Review", hint: "Send it to Lumos", icon: LuRocket },
] as const;

export const categories = [
  "Design",
  "Development",
  "Marketing",
  "Business",
  "Photography",
  "Music",
];

export const levels: { id: Level; text: string }[] = [
  { id: "Beginner", text: "No experience needed. You explain every term." },
  { id: "Intermediate", text: "Knows the basics, wants a reliable process." },
  { id: "Advanced", text: "Does this for work and wants the edge cases." },
];

export const outcomeIdeas: Record<string, string[]> = {
  Design: [
    "Build a layout grid that holds up on any screen",
    "Pick type pairings with confidence",
    "Run a five-person usability test",
    "Hand off files developers can build from",
  ],
  Development: [
    "Ship a small app from an empty folder",
    "Read an unfamiliar codebase without panic",
    "Write tests that catch real bugs",
  ],
  Marketing: [
    "Write a landing page that converts",
    "Plan a month of content in an afternoon",
    "Read a funnel report and act on it",
  ],
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=640&h=400&fit=crop`;

export const covers = [
  "1561070791-2526d30994b5",
  "1581291518857-4e27b48ff24e",
  "1586717791821-3f44a563fa4c",
  "1618005182384-a83a8bd57fbe",
  "1558655146-9f40138edfeb",
  "1551650975-87deedd944c3",
  "1626785774573-4b799315345d",
  "1609921212029-bb5a28e60960",
].map(unsplash);

export const hypeWords = [
  "ultimate",
  "complete",
  "masterclass",
  "secrets",
  "hacks",
  "zero to hero",
];

export const MARKET = { low: 24, high: 79, min: 9, max: 149 };
export const SHARE = 0.85;
export const FIRST_YEAR_LEARNERS = 520;

let seq = 0;
export const uid = () => `n${Date.now().toString(36)}${(seq++).toString(36)}`;

export const newLesson = (title = "", minutes = 10): DraftLesson => ({
  id: uid(),
  title,
  minutes,
  preview: false,
  resources: [],
});
const lesson = newLesson;
const chapter = (title: string, lessons: DraftLesson[]): DraftModule => ({
  id: uid(),
  title,
  lessons,
});

export const shapes = [
  {
    id: "short",
    label: "Short course",
    hint: "2 modules, 6 lessons, about an hour",
    build: () => [
      chapter("Getting started", [
        lesson("Welcome and what you will make", 4),
        lesson("Tools and setup", 8),
        lesson("The core idea", 12),
      ]),
      chapter("Make it real", [
        lesson("Build it step by step", 16),
        lesson("Common mistakes", 9),
        lesson("Your project", 11),
      ]),
    ],
  },
  {
    id: "deep",
    label: "Deep dive",
    hint: "3 modules, 10 lessons, about two and a half hours",
    build: () => [
      chapter("Foundations", [
        lesson("Welcome", 4),
        lesson("How the pros think about it", 14),
        lesson("Vocabulary you need", 10),
      ]),
      chapter("Practice", [
        lesson("First exercise", 18),
        lesson("Second exercise", 20),
        lesson("Reviewing your work", 15),
        lesson("Speeding up", 17),
      ]),
      chapter("Project", [
        lesson("Brief and planning", 12),
        lesson("Build", 32),
        lesson("Share and get feedback", 9),
      ]),
    ],
  },
  {
    id: "blank",
    label: "Blank",
    hint: "One empty module, you write the rest",
    build: () => [chapter("Module 1", [lesson("", 10)])],
  },
];

export const lessonCount = (d: Draft) =>
  d.modules.reduce((n, m) => n + m.lessons.length, 0);
export const totalMinutes = (d: Draft) =>
  d.modules.reduce(
    (n, m) => n + m.lessons.reduce((s, l) => s + l.minutes, 0),
    0,
  );

export const duration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? (m ? `${h} h ${m} min` : `${h} h`) : `${m} min`;
};

export const titleChecks = (title: string) => {
  const t = title.trim();
  const lower = t.toLowerCase();
  return [
    {
      label: "Between 12 and 60 characters",
      ok: t.length >= 12 && t.length <= 60,
    },
    {
      label: "Skips hype words like ultimate or masterclass",
      ok: t.length > 0 && !hypeWords.some((w) => lower.includes(w)),
    },
    {
      label: "Not shouting in capitals",
      ok: t.length > 0 && t !== t.toUpperCase(),
    },
  ];
};

export const allLessons = (d: Draft) => d.modules.flatMap((m) => m.lessons);

export const videoCount = (d: Draft) =>
  allLessons(d).filter((l) => l.video?.progress === 1).length;

export const readiness = (d: Draft) => {
  const named = d.modules.every((m) => m.lessons.every((l) => l.title.trim()));
  return [
    {
      label: "A clear title",
      ok: titleChecks(d.title).every((c) => c.ok),
      step: 0,
    },
    {
      label: "A promise to learners",
      ok: d.promise.trim().length >= 20,
      step: 0,
    },
    { label: "At least 2 outcomes", ok: d.outcomes.length >= 2, step: 1 },
    {
      label: "At least 4 lessons, all named",
      ok: lessonCount(d) >= 4 && named,
      step: 2,
    },
    { label: "A cover image", ok: !!d.cover, step: 4 },
  ];
};

export interface StepProps {
  draft: Draft;
  update: (patch: Partial<Draft>) => void;
  onFocusField: (field?: Field) => void;
}
