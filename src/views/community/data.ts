import type { Arc, Marker } from "cobe";
import authBg from "../../assets/images/auth_bg.png";
import communityImg from "../../assets/images/community.png";

export type Topic = "Design" | "Frontend" | "Backend" | "Data";
export const TOPICS: ("All" | Topic)[] = ["All", "Design", "Frontend", "Backend", "Data"];

export interface Post {
  id: string;
  author: string;
  role: string;
  time: string;
  course: string;
  topic: Topic;
  text: string;
  image?: string;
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
