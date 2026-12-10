export type Tone = "good" | "mixed" | "bad";

export interface Topic {
  id: string;
  label: string;
  tone: Tone;
  count: number;
}

export const topics: Topic[] = [
  { id: "examples", label: "Clear examples", tone: "good", count: 214 },
  { id: "exercises", label: "Exercises", tone: "good", count: 132 },
  { id: "files", label: "Figma files", tone: "good", count: 97 },
  { id: "pace", label: "Pacing", tone: "mixed", count: 61 },
  { id: "length", label: "Lesson length", tone: "mixed", count: 44 },
  { id: "audio", label: "Audio", tone: "bad", count: 18 },
];

export const distribution = [
  { stars: 5, count: 1110 },
  { stars: 4, count: 180 },
  { stars: 3, count: 38 },
  { stars: 2, count: 12 },
  { stars: 1, count: 8 },
];

export const totalReviews = distribution.reduce((s, d) => s + d.count, 0);
export const average =
  distribution.reduce((s, d) => s + d.stars * d.count, 0) / totalReviews;

export interface Review {
  id: number;
  name: string;
  city: string;
  courseId: string;
  rating: number;
  date: string;
  text: string;
  highlight: string;
  topic: string;
  helpful: number;
  reply?: string;
  pinned?: boolean;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Hugo Lambert",
    city: "Lyon",
    courseId: "ui-design",
    rating: 2,
    date: "2 days ago",
    text: "The content is good but the audio in lesson 3 crackles so badly I had to turn captions on. Hard to stay focused.",
    highlight: "audio in lesson 3 crackles",
    topic: "audio",
    helpful: 14,
  },
  {
    id: 2,
    name: "Chloe Martin",
    city: "Lyon",
    courseId: "ui-design",
    rating: 5,
    date: "3 days ago",
    text: "Every lesson ends with a real screen you rebuild yourself. The clear examples made auto layout finally make sense to me.",
    highlight: "clear examples",
    topic: "examples",
    helpful: 41,
    pinned: true,
    reply:
      "Thank you Chloe. Lesson 9 was the hardest one to record, so this means a lot.",
  },
  {
    id: 3,
    name: "Priya Nair",
    city: "Kochi",
    courseId: "ux-writing",
    rating: 3,
    date: "4 days ago",
    text: "Useful, but the pacing in the middle is slow. Lessons 5 to 8 repeat the same point about button labels.",
    highlight: "pacing in the middle is slow",
    topic: "pace",
    helpful: 9,
  },
  {
    id: 4,
    name: "Yuki Tanaka",
    city: "Tokyo",
    courseId: "mobile-patterns",
    rating: 5,
    date: "5 days ago",
    text: "The exercises are the best part. Short, specific, and you can check your answer against the Figma files right away.",
    highlight: "exercises are the best part",
    topic: "exercises",
    helpful: 27,
  },
  {
    id: 5,
    name: "Isla Morgan",
    city: "Sydney",
    courseId: "prototyping",
    rating: 4,
    date: "1 week ago",
    text: "Great course. Some lessons run long though, I would love them split into 10 minute pieces for my commute.",
    highlight: "lessons run long",
    topic: "length",
    helpful: 12,
  },
  {
    id: 6,
    name: "Lena Fischer",
    city: "Berlin",
    courseId: "handoff",
    rating: 5,
    date: "1 week ago",
    text: "The Figma files alone are worth the price. My developers actually asked where I learned to annotate like this.",
    highlight: "Figma files alone are worth the price",
    topic: "files",
    helpful: 33,
    reply:
      "That is the best compliment a handoff course can get. Thank you Lena.",
  },
  {
    id: 7,
    name: "Marcus Reid",
    city: "Glasgow",
    courseId: "wireframing",
    rating: 1,
    date: "1 week ago",
    text: "Expected more advanced content. This is aimed at complete beginners and the description did not make that clear.",
    highlight: "aimed at complete beginners",
    topic: "pace",
    helpful: 6,
  },
  {
    id: 8,
    name: "Nadia Rahman",
    city: "Dhaka",
    courseId: "wireframing",
    rating: 5,
    date: "2 weeks ago",
    text: "Clear examples, zero fluff. I wireframed my whole portfolio project in a weekend after lesson 12.",
    highlight: "Clear examples, zero fluff",
    topic: "examples",
    helpful: 19,
  },
  {
    id: 9,
    name: "Liam O'Brien",
    city: "Dublin",
    courseId: "prototyping",
    rating: 4,
    date: "2 weeks ago",
    text: "Loved the exercises. The smart animate lesson had a small audio dip but nothing that got in the way.",
    highlight: "Loved the exercises",
    topic: "exercises",
    helpful: 8,
  },
];

export const toneStyle: Record<Tone, string> = {
  good: "bg-success-bg text-success ring-success/20",
  mixed: "bg-warning-bg text-warning ring-warning/25",
  bad: "bg-error-bg text-error ring-error/20",
};

export const replyIdeas = (r: Review) => {
  const first = r.name.split(" ")[0];
  if (r.rating <= 2)
    return `Thank you for telling me, ${first}. You're right, and I'm fixing it this week. I'll let you know the moment the new version is up.`;
  if (r.rating === 3)
    return `Fair point, ${first}. I'm tightening that section now. Thanks for sticking with it.`;
  return `Thank you ${first}, this made my day.`;
};
