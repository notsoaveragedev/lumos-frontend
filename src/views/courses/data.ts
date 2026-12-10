import { shopCourses, type Category, type MyCourse, type ShopCourse } from "../lesson/data";

// Course page content. Demo data: each category has one template, filled in per course.

interface Template {
  promise: string;
  learn: string[];
  modules: { title: string; lessons: string[] }[];
  bio: string;
  reviews: { name: string; text: string; stars: number; when: string }[];
}

const TEMPLATES: Record<Category, Template> = {
  Design: {
    promise: "Go from blank canvas to screens developers can build, with a process you can repeat.",
    learn: ["Set up spacing and type scales that hold together", "Build components with variants and auto layout", "Pick colours that pass contrast checks", "Prototype flows people can click through", "Run quick usability tests with five people", "Hand off files developers actually enjoy"],
    modules: [
      { title: "Foundations", lessons: ["How this course works", "Grids, spacing and rhythm", "Type scales that scale", "Colour with a purpose"] },
      { title: "Components", lessons: ["Anatomy of a button", "Variants and properties", "Auto layout in practice", "Building a card system"] },
      { title: "Flows and prototypes", lessons: ["Mapping the user flow", "Smart animate basics", "Prototyping a sign-up", "Testing with real people"] },
      { title: "Shipping it", lessons: ["Design tokens", "Writing a hand-off doc", "Review with a developer", "Final project walkthrough"] },
    ],
    bio: "Product designer for 9 years, previously leading the design system team at a fintech. Teaches the way she wishes she'd been taught: small steps, real files.",
    reviews: [
      { name: "Ishaan Mehta", stars: 5, when: "2 weeks ago", text: "The spacing module alone fixed half my portfolio. Clear, no fluff, and the project files are great." },
      { name: "Chloe Martin", stars: 5, when: "1 month ago", text: "Finally understood auto layout. The pace is just right if you're working full time." },
      { name: "Tunde Bakare", stars: 4, when: "1 month ago", text: "Really solid. I'd have liked one more lesson on accessibility, but the rest was excellent." },
    ],
  },
  Development: {
    promise: "Write code you're proud to put in a pull request, and understand why it works.",
    learn: ["Model data with types that catch bugs early", "Structure a project that stays readable", "Write tests that don't break every week", "Debug with the tools, not with guesses", "Ship a small production-ready project", "Review other people's code with confidence"],
    modules: [
      { title: "Getting set up", lessons: ["How this course works", "Tooling that pays off", "Project structure", "Your first green test"] },
      { title: "Core ideas", lessons: ["Types as documentation", "Functions and modules", "Handling errors properly", "Async without tears"] },
      { title: "Building the project", lessons: ["Planning the features", "The data layer", "The API", "Refactoring safely"] },
      { title: "Production", lessons: ["Performance basics", "Logging and debugging", "Deploying", "Final code review"] },
    ],
    bio: "Senior engineer who has shipped code at two startups and one very large company. Loves turning confusing topics into small, runnable examples.",
    reviews: [
      { name: "Priya Raman", stars: 5, when: "1 week ago", text: "Best explanation of generics I've seen. The exercises actually stick." },
      { name: "Dimas Pratama", stars: 5, when: "3 weeks ago", text: "I used the project structure from module 3 at work the next day." },
      { name: "Lucía Fernández", stars: 4, when: "2 months ago", text: "Dense in places, but rewatching the hard lessons helped. Great value." },
    ],
  },
  Data: {
    promise: "Answer real questions with data, and explain the answer so people act on it.",
    learn: ["Clean messy data without losing rows", "Write queries that stay fast", "Pick the right chart for the question", "Spot misleading averages", "Build a small dashboard", "Present findings to non-technical people"],
    modules: [
      { title: "Starting out", lessons: ["How this course works", "Asking a good question", "Loading your first dataset", "Looking before you leap"] },
      { title: "Cleaning and shaping", lessons: ["Missing values", "Joins without duplicates", "Grouping and summarising", "Dates are hard"] },
      { title: "Analysis", lessons: ["Averages and spread", "Comparing groups", "Trends over time", "When correlation lies"] },
      { title: "Telling the story", lessons: ["Choosing a chart", "Building the dashboard", "Writing the summary", "Capstone review"] },
    ],
    bio: "Data lead who spent years turning spreadsheets nobody trusted into dashboards everybody used. Big fan of simple charts.",
    reviews: [
      { name: "Kenji Watanabe", stars: 5, when: "5 days ago", text: "The 'when correlation lies' lesson should be required for everyone at my company." },
      { name: "Amara Okafor", stars: 5, when: "1 month ago", text: "Went from copy-pasting queries to writing my own. The datasets feel real." },
      { name: "Leo Schmidt", stars: 4, when: "2 months ago", text: "Great course. The dashboard module could be a bit longer." },
    ],
  },
  Cloud: {
    promise: "Deploy, scale and fix real services without fear of the bill or the pager.",
    learn: ["Design a simple, sturdy architecture", "Automate deploys from day one", "Keep costs visible and low", "Set up monitoring that wakes the right person", "Recover from common outages", "Pass the certification with confidence"],
    modules: [
      { title: "The basics", lessons: ["How this course works", "Regions, zones and why they matter", "Accounts and permissions", "Your first deploy"] },
      { title: "Building blocks", lessons: ["Compute options", "Storage options", "Networking without the jargon", "Load balancers"] },
      { title: "Running it", lessons: ["Infrastructure as code", "Pipelines", "Monitoring and alerts", "Cost controls"] },
      { title: "When things break", lessons: ["Incident drills", "Backups that restore", "Scaling for a launch", "Exam prep"] },
    ],
    bio: "Platform engineer who has been on call for more launches than he can count. Teaches the calm, boring way to run things in the cloud.",
    reviews: [
      { name: "Sofia Rossi", stars: 5, when: "1 week ago", text: "Passed the exam first try. The incident drills were the most useful part." },
      { name: "Marcus Lee", stars: 5, when: "3 weeks ago", text: "Explains networking better than any book I've read." },
      { name: "Grace Kim", stars: 4, when: "1 month ago", text: "Very practical. Some labs need a paid account, which is worth knowing." },
    ],
  },
  Security: {
    promise: "Think like an attacker, then build the habits that keep systems safe.",
    learn: ["Map how an attacker sees your app", "Find and fix the OWASP top ten", "Handle passwords and secrets properly", "Read logs for signs of trouble", "Run a safe, legal practice lab", "Write a clear security report"],
    modules: [
      { title: "Mindset", lessons: ["How this course works", "Threat modelling", "The legal side", "Setting up the lab"] },
      { title: "The web", lessons: ["Injection", "Broken auth", "Cross-site scripting", "Access control"] },
      { title: "Systems", lessons: ["Secrets and keys", "Network basics", "Hardening a server", "Reading logs"] },
      { title: "Reporting", lessons: ["Writing findings", "Severity that people trust", "Fix verification", "Capstone lab"] },
    ],
    bio: "Security engineer and former penetration tester. Every attack in this course comes with the fix, and the lab is fully legal.",
    reviews: [
      { name: "Noah Fischer", stars: 5, when: "4 days ago", text: "The lab setup is excellent and the explanations are calm and clear." },
      { name: "Aisha Khan", stars: 5, when: "1 month ago", text: "I found a real bug at work using what I learned in the web module." },
      { name: "Ben Carter", stars: 4, when: "2 months ago", text: "Great content. Wish there were more practice challenges." },
    ],
  },
};

// Splits the course's lesson count across its modules, so the numbers add up.
const split = (total: number, parts: number) => Array.from({ length: parts }, (_, i) => Math.floor(total / parts) + (i < total % parts ? 1 : 0));

export const getCourse = (id: string) => {
  const course = shopCourses.find((c) => c.id === id);
  if (!course) return null;
  const t = TEMPLATES[course.category];
  const counts = split(course.lessons, t.modules.length);

  // Share of 5, 4, 3, 2 and 1 star reviews, leaning on the course rating.
  const five = Math.round((course.rating - 4) * 90);
  const stars = [five, 92 - five, 5, 2, 1];

  return {
    course,
    promise: t.promise,
    learn: t.learn,
    modules: t.modules.map((m, i) => ({ ...m, count: counts[i] })),
    bio: t.bio,
    reviews: t.reviews,
    stars,
    reviewCount: Math.round(course.students * 0.18),
    related: shopCourses.filter((c) => c.category === course.category && c.id !== course.id).concat(shopCourses.filter((c) => c.category !== course.category)).slice(0, 3),
  };
};

export type CourseDetail = NonNullable<ReturnType<typeof getCourse>>;
export type { ShopCourse };

// Full lesson list for a course: the template's titles, plus practice lessons to reach the total.
export const syllabus = (category: Category, total: number) => {
  const t = TEMPLATES[category];
  const counts = split(total, t.modules.length);
  let n = 0;
  return t.modules.map((m, i) => ({
    title: m.title,
    lessons: Array.from({ length: counts[i] }, (_, j) => ({
      number: ++n,
      title: m.lessons[j] ?? `${m.title}: practice ${j - m.lessons.length + 1}`,
      minutes: 6 + ((i * 5 + j * 7) % 15),
    })),
  }));
};

// The lesson a learner resumes at, so every "Up next" matches the player.
export const upNext = (course: MyCourse) => {
  const lessons = syllabus(course.category, course.total).flatMap((m) => m.lessons);
  return lessons[Math.min(course.done, course.total - 1)];
};
