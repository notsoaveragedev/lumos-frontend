export type Kind = "review" | "post" | "refund";

export interface Reporter {
  name: string;
  role: string;
  said: string;
}

export interface Outcome {
  id: string;
  label: string;
  effect: string;
  note: string;
  tone: "keep" | "act" | "strong";
}

interface Base {
  id: string;
  kind: Kind;
  title: string;
  course: string;
  instructor: string;
  hoursOpen: number;
  policy: { name: string; rule: string };
  author: { name: string; joined: string; history: string };
  reporters: Reporter[];
  outcomes: Outcome[];
  suggested: string;
}

export interface ReviewCase extends Base {
  kind: "review";
  stars: number;
  text: { t: string; flag?: string }[];
  checks: { label: string; ok: boolean }[];
}

export interface PostCase extends Base {
  kind: "post";
  link: string;
  text: string;
  spread: { course: string; ago: string }[];
}

export interface RefundCase extends Base {
  kind: "refund";
  amount: number;
  bought: number;
  window: number;
  asked: number;
  watched: number;
  thread: { from: "learner" | "instructor"; text: string; when: string }[];
  related: string;
}

export type Report = ReviewCase | PostCase | RefundCase;

export const SLA_HOURS = 24;

export const kindLabel: Record<Kind, string> = {
  review: "Review",
  post: "Q&A post",
  refund: "Refund dispute",
};

export const reports: Report[] = [
  {
    id: "review-attack",
    kind: "review",
    title: "1-star review goes after the instructor",
    course: "Advanced React Patterns",
    instructor: "Sarah Johnson",
    hoursOpen: 19,
    stars: 1,
    text: [
      { t: "Waste of money. " },
      {
        t: "Sarah clearly has no idea what she is doing",
        flag: "About the person, not the course",
      },
      { t: " and " },
      {
        t: "copied half of this from YouTube",
        flag: "Claim we could not back up",
      },
      { t: ". The compound components section was the only useful part." },
    ],
    checks: [
      { label: "Bought the course and watched 64%", ok: true },
      { label: "No matching videos on YouTube or in other courses", ok: true },
      { label: "Names the instructor in an insult", ok: false },
    ],
    policy: {
      name: "Reviews",
      rule: "A review can be as harsh as it likes about the course. It cannot attack the person who made it or state things as fact that are not true.",
    },
    author: {
      name: "Marcus Webb",
      joined: "Learner since Mar 2024",
      history: "11 reviews, none reported before",
    },
    reporters: [
      {
        name: "Sarah Johnson",
        role: "Instructor",
        said: "Happy to take criticism, but nothing here is copied.",
      },
      {
        name: "Lena Fischer",
        role: "Learner",
        said: "This is just mean, not useful to anyone deciding.",
      },
      {
        name: "Arjun Mehta",
        role: "Learner",
        said: "False claim about copying.",
      },
    ],
    outcomes: [
      {
        id: "keep",
        label: "Keep it up",
        effect: "The review stays as written",
        note: "We looked at the report on your review and it stays up as written.",
        tone: "keep",
      },
      {
        id: "edit",
        label: "Ask Marcus to edit",
        effect: "Hidden until the two flagged lines change",
        note: "Your review is hidden for now. Criticism of the course is welcome, but please remove the lines about Sarah and the copying claim and it goes straight back up.",
        tone: "act",
      },
      {
        id: "remove",
        label: "Remove the review",
        effect: "Gone for good, Marcus is told why",
        note: "We removed your review because it attacked the instructor personally. You are welcome to post a new one about the course.",
        tone: "strong",
      },
    ],
    suggested: "edit",
  },
  {
    id: "post-spam",
    kind: "post",
    title: "Same pirate link posted in 6 courses",
    course: "Python for Data Science",
    instructor: "Priya Patel",
    hoursOpen: 3,
    text: "Anyone stuck on chapter 4, the full course with all files is free here, no signup:",
    link: "coursedump.xyz/python-ds-full",
    spread: [
      { course: "Python for Data Science", ago: "3h ago" },
      { course: "Machine Learning Basics", ago: "3h ago" },
      { course: "SQL You Will Actually Use", ago: "3h ago" },
      { course: "Pandas in Practice", ago: "2h ago" },
      { course: "Statistics Without Fear", ago: "2h ago" },
      { course: "Excel to Python", ago: "2h ago" },
    ],
    policy: {
      name: "Course content",
      rule: "Links to pirated copies of any course on Lumos are removed on sight. Accounts made to post them are closed.",
    },
    author: {
      name: "dataguy_4471",
      joined: "Joined 4 hours ago",
      history: "6 posts, all the same link, no courses bought",
    },
    reporters: [
      {
        name: "Priya Patel",
        role: "Instructor",
        said: "This is my course, ripped and re-uploaded.",
      },
      { name: "Tom Okafor", role: "Learner", said: "Spam link." },
      {
        name: "Mei Tanaka",
        role: "Learner",
        said: "Looks like piracy, also probably malware.",
      },
      { name: "Ravi Singh", role: "Learner", said: "Same post in my course." },
      {
        name: "Auto check",
        role: "Lumos",
        said: "Link domain is on the blocked list.",
      },
    ],
    outcomes: [
      {
        id: "keep",
        label: "Keep it up",
        effect: "All 6 posts stay visible",
        note: "We looked at the reports on your post and it stays up.",
        tone: "keep",
      },
      {
        id: "hide",
        label: "Hide all 6 posts",
        effect: "Posts removed, account stays open",
        note: "We removed your posts because they linked to pirated course content.",
        tone: "act",
      },
      {
        id: "close",
        label: "Hide and close account",
        effect: "Posts removed, account closed, domain blocked",
        note: "Your account was closed for posting links to pirated course content.",
        tone: "strong",
      },
    ],
    suggested: "close",
  },
  {
    id: "refund-david",
    kind: "refund",
    title: "Refund asked for after the 14-day window",
    course: "Full-Stack Web Development",
    instructor: "David Kim",
    hoursOpen: 26,
    amount: 89,
    bought: 0,
    window: 14,
    asked: 19,
    watched: 38,
    thread: [
      {
        from: "learner",
        text: "Lesson 12 onwards uses React 16 and the starter repo no longer installs. I spent two evenings on it before giving up. I would like my money back.",
        when: "Dec 6",
      },
      {
        from: "instructor",
        text: "The refund window is 14 days and you watched over a third of the course. I am updating the repo this month.",
        when: "Dec 7",
      },
      {
        from: "learner",
        text: "I only got to lesson 12 on day 15, which is when it broke.",
        when: "Dec 7",
      },
    ],
    related:
      "4 other learners reported that the lesson 12 starter repo fails to install",
    policy: {
      name: "Refunds",
      rule: "Refunds are automatic within 14 days. After that we can still refund when the course does not work as described.",
    },
    author: {
      name: "Aisha Bello",
      joined: "Learner since Aug 2023",
      history: "5 courses bought, no refunds before",
    },
    reporters: [
      {
        name: "Aisha Bello",
        role: "Learner",
        said: "The course is broken past lesson 12.",
      },
    ],
    outcomes: [
      {
        id: "decline",
        label: "Decline",
        effect: "No refund, outside the window",
        note: "We looked into this and the purchase is outside the 14-day refund window, so we cannot refund it.",
        tone: "keep",
      },
      {
        id: "half",
        label: "Refund $44.50",
        effect: "Half back, course stays unlocked",
        note: "We refunded half of what you paid since part of the course did not work. You keep access.",
        tone: "act",
      },
      {
        id: "full",
        label: "Refund $89 in full",
        effect: "Full refund, David is asked to fix lesson 12",
        note: "We refunded you in full because the course did not work as described from lesson 12.",
        tone: "strong",
      },
    ],
    suggested: "full",
  },
  {
    id: "review-fake",
    kind: "review",
    title: "5-star review from the instructor's own device",
    course: "Designing for Dark Mode",
    instructor: "Alex Rivera",
    hoursOpen: 7,
    stars: 5,
    text: [
      {
        t: "Best course on the platform, hands down. ",
      },
      {
        t: "Alex is the best teacher I have ever had",
        flag: "Written before the course was finished",
      },
      { t: " and every designer needs this. 10/10." },
    ],
    checks: [
      { label: "Account made 2 days ago", ok: false },
      { label: "Same device as the instructor's account", ok: false },
      { label: "Review posted 40 seconds after buying", ok: false },
    ],
    policy: {
      name: "Reviews",
      rule: "Instructors cannot review their own courses or ask others to leave reviews in exchange for anything.",
    },
    author: {
      name: "j.harper.design",
      joined: "Joined Dec 8",
      history: "1 course bought, 1 review",
    },
    reporters: [
      {
        name: "Auto check",
        role: "Lumos",
        said: "Device match with the instructor account.",
      },
    ],
    outcomes: [
      {
        id: "keep",
        label: "Keep it up",
        effect: "The review stays and counts",
        note: "We looked at the report on your review and it stays up.",
        tone: "keep",
      },
      {
        id: "remove",
        label: "Remove the review",
        effect: "Review gone, rating recalculated",
        note: "We removed your review because it came from an account linked to the instructor.",
        tone: "act",
      },
      {
        id: "warn",
        label: "Remove and warn Alex",
        effect: "Review gone, first warning on Alex's record",
        note: "We removed a review on your course that came from your own device. A second one pauses new sales.",
        tone: "strong",
      },
    ],
    suggested: "warn",
  },
];
