import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowBigUp, LuMessageCircle, LuTrendingUp, LuX } from "react-icons/lu";
import Page from "./components/Page";
import TopicPit from "./components/TopicPit";
import PeepAvatar from "../../components/fx/PeepAvatar";
import CountUp from "../../components/fx/CountUp";
import Owl from "../../components/fx/Owl";
import { discussions, hotTopics, topContributors } from "./data";
import { ease } from "../../lib/motion";

const pulse = [
  { label: "New posts this week", value: 2031 },
  { label: "Questions answered", value: 846 },
  { label: "New members", value: 312 },
];

const Trending = () => {
  const [tag, setTag] = useState<string | null>(null);
  const [voted, setVoted] = useState<string[]>([]);
  const shown = discussions.filter((d) => !tag || d.tag === tag);
  const vote = (id: string) => setVoted((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  return (
    <Page>
      {/* Hero with the topic pit */}
      <section className="grid gap-6 rounded-[24px] bg-white p-5 ring-1 ring-lightborder sm:p-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-text-primary [text-wrap:balance]">
            What learners are talking about
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            This week's busiest topics. Throw them around, or tap one to see its threads.
          </p>
          <dl className="mt-5 grid grid-cols-3 gap-2 lg:grid-cols-1">
            {pulse.map((p) => (
              <div key={p.label} className="rounded-2xl bg-bg-grey px-3.5 py-3">
                <dd className="text-lg font-semibold text-text-primary tabular-nums">
                  <CountUp value={p.value} />
                </dd>
                <dt className="text-[11px] text-text-muted">{p.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <TopicPit topics={hotTopics} active={tag} onPick={(t) => setTag((cur) => (cur === t ? null : t))} />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Ranked threads */}
        <section className="rounded-[22px] bg-white p-2 ring-1 ring-lightborder">
          <div className="flex items-center justify-between px-3 py-2.5">
            <h2 className="text-sm font-semibold text-text-primary">Top threads this week</h2>
            {tag && (
              <button
                type="button"
                onClick={() => setTag(null)}
                className="flex items-center gap-1.5 rounded-lg bg-success-bg px-2.5 py-1 text-xs font-medium text-success"
              >
                #{tag} <LuX />
              </button>
            )}
          </div>

          <ol>
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((d, i) => {
                const up = voted.includes(d.id);
                return (
                  <motion.li
                    key={d.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: ease.out }}
                    className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-bg-grey sm:gap-4"
                  >
                    <span className="w-5 pt-0.5 text-right text-sm font-semibold text-text-muted tabular-nums">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium leading-snug text-text-primary [text-wrap:pretty]">{d.title}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-text-muted">
                        <span className="rounded-md bg-primary-light px-2 py-0.5 font-medium text-primary">#{d.tag}</span>
                        <span className="flex items-center gap-1.5">
                          <PeepAvatar seed={d.author} size={18} /> {d.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <LuMessageCircle /> {d.replies}
                        </span>
                        {d.rising && (
                          <span className="flex items-center gap-1 font-medium text-success">
                            <LuTrendingUp /> Rising
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-pressed={up}
                      aria-label={`Upvote: ${d.title}`}
                      onClick={() => vote(d.id)}
                      className={`flex w-12 shrink-0 flex-col items-center rounded-xl py-1.5 text-xs font-semibold tabular-nums ring-1 transition ${
                        up ? "bg-primary text-white ring-primary" : "bg-white text-text-secondary ring-lightborder hover:text-primary"
                      }`}
                    >
                      <motion.span animate={{ y: up ? [0, -4, 0] : 0 }} transition={{ duration: 0.3 }} className="flex">
                        <LuArrowBigUp className={`text-base ${up ? "fill-current" : ""}`} />
                      </motion.span>
                      {d.votes + (up ? 1 : 0)}
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>

          {shown.length === 0 && (
            <div className="flex flex-col items-center py-8 text-center">
              <Owl size={80} />
              <p className="mt-2 text-sm font-medium text-text-primary">No threads on #{tag} yet</p>
              <p className="mt-1 text-xs text-text-muted">Be the first to start one.</p>
            </div>
          )}
        </section>

        {/* Rising helpers */}
        <aside className="self-start rounded-[22px] bg-white p-5 ring-1 ring-lightborder lg:sticky lg:top-0">
          <h2 className="text-sm font-semibold text-text-primary">Most helpful this week</h2>
          <ol className="mt-4 space-y-4">
            {topContributors.map((p, i) => (
              <li key={p.name} className="flex items-center gap-3">
                <div className="relative">
                  <PeepAvatar seed={p.name} size={40} />
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black-primary text-[10px] font-semibold text-white ring-2 ring-white">
                    {i + 1}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-text-primary">{p.name}</p>
                  <p className="text-xs text-text-muted">{Math.round(p.xp / 20)} answers marked helpful</p>
                </div>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </Page>
  );
};

export default Trending;
