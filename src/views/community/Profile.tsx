import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuCheck, LuFlame, LuGraduationCap, LuHeart, LuLink, LuPenLine, LuUsers } from "react-icons/lu";
import avatarImg from "../../assets/images/avatars/m1.jpg";
import Page from "./components/Page";
import PostCard from "./components/PostCard";
import ProgressRing from "../../components/fx/ProgressRing";
import LearnerCard from "./components/LearnerCard";
import SkillRadar from "./components/SkillRadar";
import Journey from "./components/Journey";
import CountUp from "../../components/fx/CountUp";
import type { Post } from "./data";

const stats = [
  { label: "Posts", value: 24 },
  { label: "Helpful answers", value: 61 },
  { label: "Followers", value: 318 },
  { label: "Circles", value: 3 },
];

const badges = [
  { label: "First post", icon: LuPenLine, tilt: -6 },
  { label: "Helped 50", icon: LuHeart, tilt: 4 },
  { label: "7 day streak", icon: LuFlame, tilt: -3 },
  { label: "Circle regular", icon: LuUsers, tilt: 7 },
];

// Demo activity for 18 weeks: busier in recent weeks, quieter on Sundays. Levels run 0 to 4.
const WEEKS = 18;
const SHADES = ["bg-bg-grey", "bg-primary/20", "bg-primary/40", "bg-primary/70", "bg-primary"];
const level = (week: number, day: number) => {
  const raw = ((week * 5 + day * 3) % 4) + (week > 12 ? 1 : 0) - (day === 6 ? 2 : 0);
  return Math.max(0, Math.min(4, raw));
};

const myPosts: Post[] = [
  {
    id: "me1",
    author: "Aarav Kapoor",
    avatar: avatarImg,
    role: "Student",
    time: "Yesterday",
    course: "UI Design Fundamentals",
    topic: "Design",
    kind: "win",
    text: "Rebuilt my portfolio header with an 8 pt spacing scale. Everything lines up now and it took half the CSS.",
    likes: 57,
    comments: 9,
    likedBy: ["Priya Raman", "Lucía Fernández"],
  },
  {
    id: "me2",
    author: "Aarav Kapoor",
    avatar: avatarImg,
    role: "Student",
    time: "4 days ago",
    course: "Advanced React Patterns",
    topic: "Frontend",
    kind: "question",
    text: "When do you reach for useReducer over a few useState calls? I keep going back and forth.",
    likes: 23,
    comments: 14,
    likedBy: ["Dimas Pratama"],
  },
];

const Card = ({ title, aside, children }: { title: string; aside?: string; children: React.ReactNode }) => (
  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
    <div className="flex items-center justify-between">
      <h2 className="text-sm font-semibold text-text-primary">{title}</h2>
      {aside && <span className="text-xs text-text-muted">{aside}</span>}
    </div>
    <div className="mt-4">{children}</div>
  </section>
);

const Profile = () => {
  const [copied, setCopied] = useState(false);

  const share = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Page>
      {/* Hero: the learner card on a dot grid, with the bio and stats beside it */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-white p-5 ring-1 ring-lightborder sm:p-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(#6b66de22_1px,transparent_1px)] bg-size-[14px_14px] mask-[radial-gradient(ellipse_at_left,black,transparent_70%)]" />
        <div className="grid items-center gap-8 lg:grid-cols-[400px_minmax(0,1fr)]">
          <LearnerCard />

          <div>
            <p className="text-xs font-medium text-primary">Frontend and UI design</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">Aarav Kapoor</h1>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-text-secondary">
              Turning Figma files into real pages, one spacing scale at a time. Ask me about flexbox, I owe the community a few answers.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="text-2xl font-semibold text-text-primary tabular-nums">
                    <CountUp value={s.value} />
                  </dd>
                  <dt className="text-xs text-text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={share}
                className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-hover active:scale-[0.98]"
              >
                {copied ? <LuCheck /> : <LuLink />}
                {copied ? "Link copied" : "Share profile"}
              </button>
              <Link
                to="/settings"
                className="rounded-xl px-4 py-2 text-sm font-medium text-text-secondary ring-1 ring-lightborder transition hover:bg-bg-grey hover:text-text-primary"
              >
                Edit profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card title="Skill shape" aside="From lessons and answers">
              <SkillRadar />
            </Card>
            <Card title="Journey">
              <Journey />
            </Card>
          </div>

          <section className="space-y-4">
            <h2 className="text-sm font-semibold text-text-primary">Your posts</h2>
            {myPosts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </section>
        </div>

        <aside className="space-y-6">
          <Card title="Helping streak" aside={`Last ${WEEKS} weeks`}>
            <div className="grid grid-flow-col grid-rows-7 gap-1">
              {Array.from({ length: WEEKS * 7 }, (_, i) => {
                const week = Math.floor(i / 7);
                const day = i % 7;
                const l = level(week, day);
                return (
                  <motion.span
                    key={i}
                    title={`${l} ${l === 1 ? "answer" : "answers"}`}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: week * 0.03 + day * 0.01 }}
                    className={`aspect-square rounded-sm ${SHADES[l]}`}
                  />
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-end gap-1 text-[11px] text-text-muted">
              Less
              {SHADES.map((s) => (
                <span key={s} className={`h-2.5 w-2.5 rounded-[3px] ${s}`} />
              ))}
              More
            </div>
          </Card>

          {/* Badges look like stickers: tilted, white edged, they straighten up on hover */}
          <Card title="Stickers" aside="4 of 5">
            <ul className="grid grid-cols-3 gap-4">
              {badges.map((b) => (
                <li key={b.label} className="flex flex-col items-center text-center">
                  <motion.span
                    style={{ rotate: b.tilt }}
                    whileHover={{ rotate: 0, scale: 1.12, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-xl text-white shadow-[0_8px_18px_-8px_rgba(107,102,222,0.8)] ring-4 ring-white outline outline-lightborder"
                  >
                    <b.icon />
                  </motion.span>
                  <span className="mt-2 text-[11px] font-medium leading-tight text-text-primary">{b.label}</span>
                </li>
              ))}
              <li className="flex flex-col items-center text-center">
                <ProgressRing progress={0.61} size={56} stroke={4} trackClassName="stroke-bg-grey" barClassName="stroke-primary">
                  <LuGraduationCap className="text-xl text-text-muted" />
                </ProgressRing>
                <span className="mt-2 text-[11px] font-medium leading-tight text-text-primary">Mentor</span>
                <span className="text-[10px] text-text-muted">61 of 100</span>
              </li>
            </ul>
          </Card>
        </aside>
      </div>
    </Page>
  );
};

export default Profile;
