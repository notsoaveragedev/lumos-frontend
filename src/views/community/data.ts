import type { Arc, Marker } from "cobe";
import authBg from "../../assets/images/auth_bg.png";
import { myCourses } from "../lesson/data";
import communityImg from "../../assets/images/community.png";

export type Topic = "Design" | "Frontend" | "Backend" | "Data";
export const TOPICS: ("All" | Topic)[] = ["All", "Design", "Frontend", "Backend", "Data"];

export type PostKind = "win" | "question" | "resource" | "poll";

// The four kinds of post the editor offers, each with its own prompt and starters.
export const POST_KINDS: { id: PostKind; label: string; hint: string; prompt: string; starters: string[] }[] = [
  { id: "win", label: "Share a win", hint: "Something you learned or finished", prompt: "What clicked for you today?", starters: ["Today I learned ", "I finally finished ", "Small win: "] },
  { id: "question", label: "Ask a question", hint: "Get unstuck with help", prompt: "What are you stuck on?", starters: ["I'm stuck on ", "Can someone explain ", "What's the best way to "] },
  { id: "resource", label: "Share a resource", hint: "A link, tool or note", prompt: "What did you find, and why is it useful?", starters: ["This helped me with ", "Bookmark this if ", "My notes on "] },
  { id: "poll", label: "Start a poll", hint: "Ask the community to vote", prompt: "What do you want people to vote on?", starters: ["Which should I learn first: ", "Quick poll: ", "Settle this for me: "] },
];

// Courses you can tag a post with, and the topic each one files under.
export const POST_COURSES: { course: string; topic: Topic }[] = [
  { course: "UI Design Fundamentals", topic: "Design" },
  { course: "Advanced React Patterns", topic: "Frontend" },
  { course: "Node.js Masterclass", topic: "Backend" },
  { course: "Data Visualization with D3", topic: "Data" },
  { course: "Machine Learning Intro", topic: "Data" },
];

export interface Post {
  id: string;
  author: string;
  role: string;
  time: string;
  course: string;
  topic: Topic;
  text: string;
  image?: string;
  avatar?: string; // a photo; otherwise an illustrated face is drawn from the name
  kind?: PostKind;
  poll?: { options: string[]; votes: number[] };
  likes: number;
  comments: number;
  likedBy: string[];
}

export const posts: Post[] = [
  {
    id: "p1",
    author: "Priya Raman",
    role: "Product designer",
    time: "2h ago",
    course: "UI Design Fundamentals",
    topic: "Design",
    text: "Finished the chapter 3 quiz on type hierarchy. What finally clicked for me: pick the body size first, then scale headings up from it, not the other way round.",
    likes: 48,
    comments: 12,
    likedBy: ["Mei Tanaka", "Kofi Mensah", "Lucía Fernández"],
  },
  {
    id: "p2",
    author: "Dimas Pratama",
    role: "Frontend developer",
    time: "4h ago",
    course: "Advanced React Patterns",
    topic: "Frontend",
    text: "Rebuilt my side project with Server Components this weekend. The client bundle went from 412 kB to 268 kB. Happy to share the repo if anyone wants to compare notes.",
    image: authBg,
    likes: 126,
    comments: 31,
    likedBy: ["Priya Raman", "Jonas Weber", "Ana Souza"],
  },
  {
    id: "p-poll",
    author: "Ana Souza",
    role: "Career switcher",
    time: "3h ago",
    course: "Advanced React Patterns",
    topic: "Frontend",
    kind: "poll",
    text: "Switching careers into frontend. Which framework should I learn first?",
    poll: { options: ["React", "Vue", "Svelte"], votes: [184, 61, 43] },
    likes: 72,
    comments: 35,
    likedBy: ["Jonas Weber", "Dimas Pratama"],
  },
  {
    id: "p3",
    author: "Mei Tanaka",
    role: "Data analyst",
    time: "5h ago",
    course: "Machine Learning Intro",
    topic: "Data",
    text: "Question for the data folks: do you scale features before or after the train/test split? I keep seeing both in tutorials.",
    likes: 37,
    comments: 22,
    likedBy: ["Kofi Mensah", "Dimas Pratama"],
  },
  {
    id: "p4",
    author: "Kofi Mensah",
    role: "Backend engineer",
    time: "Yesterday",
    course: "Node.js Masterclass",
    topic: "Backend",
    text: "Streams make sense after lesson 6. Piping a 2 GB CSV through a transform used about 40 MB of memory instead of crashing my laptop.",
    likes: 89,
    comments: 14,
    likedBy: ["Jonas Weber", "Mei Tanaka", "Priya Raman"],
  },
  {
    id: "p5",
    author: "Lucía Fernández",
    role: "Design student",
    time: "Yesterday",
    course: "Data Visualization",
    topic: "Design",
    text: "Shared my D3 bar chart in the critique circle and got three useful notes on colour contrast. Group critiques are underrated.",
    image: communityImg,
    likes: 64,
    comments: 9,
    likedBy: ["Ana Souza", "Priya Raman"],
  },
  {
    id: "p6",
    author: "Jonas Weber",
    role: "Career switcher",
    time: "2 days ago",
    course: "Advanced React Patterns",
    topic: "Frontend",
    text: "Day 30 of my streak. Twenty minutes every day has worked better for me than long weekend cram sessions.",
    likes: 211,
    comments: 40,
    likedBy: ["Dimas Pratama", "Lucía Fernández", "Mei Tanaka"],
  },
];

export const liveGroups = [
  { name: "UI critique circle", members: ["Priya Raman", "Lucía Fernández", "Ana Souza"], inSession: 12 },
  { name: "React study hall", members: ["Dimas Pratama", "Jonas Weber", "Mei Tanaka"], inSession: 8 },
  { name: "ML paper club", members: ["Mei Tanaka", "Kofi Mensah"], inSession: 5 },
];

export const topContributors = [
  { name: "Jonas Weber", xp: 1240 },
  { name: "Priya Raman", xp: 985 },
  { name: "Kofi Mensah", xp: 760 },
];

// Learner cities on the globe, linked to Mumbai by study-partner arcs.
const cities: [string, number, number][] = [
  ["Mumbai", 19.08, 72.88],
  ["Jakarta", -6.21, 106.85],
  ["Tokyo", 35.68, 139.65],
  ["Berlin", 52.52, 13.4],
  ["Madrid", 40.42, -3.7],
  ["Lagos", 6.52, 3.38],
  ["São Paulo", -23.55, -46.63],
  ["San Francisco", 37.77, -122.42],
];

export const globeMarkers: Marker[] = cities.map(([, lat, lng], i) => ({ location: [lat, lng], size: i === 0 ? 0.08 : 0.05 }));

export const globeArcs: Arc[] = cities.slice(1, 6).map(([, lat, lng]) => ({ from: [19.08, 72.88], to: [lat, lng] }));

// Study circles (the Groups tab).
export type CircleIcon = "design" | "code" | "server" | "data" | "brain" | "mobile";

export interface Circle {
  id: string;
  name: string;
  about: string;
  icon: CircleIcon;
  topic: Topic;
  members: number;
  online: number;
  meets: string;
  faces: string[];
}

export const circles: Circle[] = [
  { id: "c1", name: "UI critique circle", about: "Bring one screen, get three honest notes back.", icon: "design", topic: "Design", members: 856, online: 23, meets: "Tue, 7 pm", faces: ["Priya Raman", "Lucía Fernández", "Ana Souza"] },
  { id: "c2", name: "React study hall", about: "Quiet co-working with a short demo at the end.", icon: "code", topic: "Frontend", members: 1204, online: 41, meets: "Daily, 8 pm", faces: ["Dimas Pratama", "Jonas Weber", "Mei Tanaka"] },
  { id: "c3", name: "Node night shift", about: "Build a small API together, one endpoint a week.", icon: "server", topic: "Backend", members: 512, online: 9, meets: "Thu, 9 pm", faces: ["Kofi Mensah", "Jonas Weber"] },
  { id: "c4", name: "ML paper club", about: "One paper, one hour, explained like you're five.", icon: "brain", topic: "Data", members: 389, online: 6, meets: "Sun, 5 pm", faces: ["Mei Tanaka", "Kofi Mensah", "Ana Souza"] },
  { id: "c5", name: "Data viz lab", about: "Remake an ugly chart every Friday.", icon: "data", topic: "Data", members: 644, online: 12, meets: "Fri, 6 pm", faces: ["Lucía Fernández", "Mei Tanaka"] },
  { id: "c6", name: "Mobile makers", about: "Ship a tiny app feature before the weekend.", icon: "mobile", topic: "Frontend", members: 471, online: 7, meets: "Sat, 11 am", faces: ["Ana Souza", "Dimas Pratama"] },
];

export const liveRooms = [
  { id: "r1", title: "Portfolio reviews", circle: "UI critique circle", host: "Priya Raman", faces: ["Lucía Fernández", "Ana Souza", "Jonas Weber", "Mei Tanaka"], inRoom: 14, startedMin: 34 },
  { id: "r2", title: "Pair on custom hooks", circle: "React study hall", host: "Dimas Pratama", faces: ["Jonas Weber", "Kofi Mensah", "Mei Tanaka"], inRoom: 9, startedMin: 12 },
  { id: "r3", title: "Pandas cleanup sprint", circle: "Data viz lab", host: "Mei Tanaka", faces: ["Lucía Fernández", "Kofi Mensah"], inRoom: 6, startedMin: 51 },
];

// Trending: topics for the physics pit, sized by how much they're discussed.
export const hotTopics = [
  { tag: "react-19", count: 412 },
  { tag: "css-grid", count: 318 },
  { tag: "career-switch", count: 287 },
  { tag: "typescript", count: 254 },
  { tag: "figma", count: 201 },
  { tag: "pandas", count: 176 },
  { tag: "node-streams", count: 143 },
  { tag: "accessibility", count: 131 },
  { tag: "interview-prep", count: 118 },
  { tag: "d3", count: 96 },
  { tag: "docker", count: 84 },
  { tag: "colour", count: 71 },
];

export const discussions = [
  { id: "d1", title: "Is it worth learning Redux in 2026, or is context enough?", tag: "react-19", author: "Jonas Weber", replies: 86, votes: 342, rising: true },
  { id: "d2", title: "Show your before and after: my first CSS Grid layout rebuild", tag: "css-grid", author: "Priya Raman", replies: 41, votes: 268 },
  { id: "d3", title: "I switched from accounting to frontend at 34. Ask me anything", tag: "career-switch", author: "Ana Souza", replies: 129, votes: 251, rising: true },
  { id: "d4", title: "Strict mode found 41 bugs in my side project. Here is what they were", tag: "typescript", author: "Dimas Pratama", replies: 37, votes: 199 },
  { id: "d5", title: "Auto layout tricks that made my Figma files half the size", tag: "figma", author: "Lucía Fernández", replies: 22, votes: 154 },
  { id: "d6", title: "Why does my groupby return a Series instead of a DataFrame?", tag: "pandas", author: "Mei Tanaka", replies: 19, votes: 121 },
  { id: "d7", title: "Backpressure finally explained with a garden hose", tag: "node-streams", author: "Kofi Mensah", replies: 28, votes: 117, rising: true },
  { id: "d8", title: "Screen reader testing checklist for your next project", tag: "accessibility", author: "Ana Souza", replies: 15, votes: 98 },
];

// Saved tab, using course photos as covers.
const cover = (i: number) => myCourses[i].image;
export const savedItems = [
  { id: "s1", title: "Spacing systems that survive real content", author: "Priya Raman", course: "UI Design Fundamentals", topic: "Design" as Topic, image: cover(0), savedAgo: "2d ago", read: "6 min" },
  { id: "s2", title: "Compound components without the magic", author: "Dimas Pratama", course: "Advanced React Patterns", topic: "Frontend" as Topic, image: cover(1), savedAgo: "3d ago", read: "9 min" },
  { id: "s3", title: "Animating bar charts the D3 way", author: "Lucía Fernández", course: "Data Visualization with D3", topic: "Data" as Topic, image: cover(2), savedAgo: "4d ago", read: "7 min" },
  { id: "s4", title: "Streams and buffers, drawn out", author: "Kofi Mensah", course: "Node.js Masterclass", topic: "Backend" as Topic, image: cover(3), savedAgo: "1w ago", read: "11 min" },
  { id: "s5", title: "Load balancers for people in a hurry", author: "Jonas Weber", course: "Cloud Computing Basics", topic: "Backend" as Topic, image: cover(4), savedAgo: "1w ago", read: "5 min" },
  { id: "s6", title: "Linear regression with one picture", author: "Mei Tanaka", course: "Machine Learning Intro", topic: "Data" as Topic, image: cover(5), savedAgo: "2w ago", read: "8 min" },
];
