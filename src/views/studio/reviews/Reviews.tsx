import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { LuStar, LuX } from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import { ease } from "../../../lib/motion";
import ReviewCard, { Stars } from "./ReviewCard";
import {
  average,
  distribution,
  reviews,
  toneStyle,
  topics,
  totalReviews,
} from "./data";

type Tab = "all" | "reply" | "featured";

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "reply", label: "Needs a reply" },
  { id: "featured", label: "Featured" },
];

const initialReplies = Object.fromEntries(
  reviews.filter((r) => r.reply).map((r) => [r.id, r.reply!]),
) as Record<number, string>;

const Reviews = () => {
  const [tab, setTab] = useState<Tab>("all");
  const [stars, setStars] = useState<number>();
  const [topic, setTopic] = useState<string>();
  const [replies, setReplies] = useState(initialReplies);
  const [featured, setFeatured] = useState(
    () => new Set(reviews.filter((r) => r.pinned).map((r) => r.id)),
  );

  const needsReply = (id: number, rating: number) =>
    !replies[id] && rating <= 3;
  const waiting = reviews.filter((r) => needsReply(r.id, r.rating)).length;
  const maxCount = Math.max(...distribution.map((d) => d.count));
  const maxTopic = Math.max(...topics.map((t) => t.count));

  const list = reviews.filter(
    (r) =>
      (tab === "all" ||
        (tab === "reply" && needsReply(r.id, r.rating)) ||
        (tab === "featured" && featured.has(r.id))) &&
      (!stars || r.rating === stars) &&
      (!topic || r.topic === topic),
  );

  const togglePin = (id: number) =>
    setFeatured((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const activeTopic = topics.find((t) => t.id === topic);

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
            Reviews
          </h1>
          <p className="mt-1 max-w-xl text-sm text-text-secondary">
            {average.toFixed(1)} stars from{" "}
            {totalReviews.toLocaleString("en-US")} learners.{" "}
            {waiting > 0 ? (
              <span className="font-semibold text-text-primary">
                {waiting} critical {waiting === 1 ? "review is" : "reviews are"}{" "}
                waiting on a reply.
              </span>
            ) : (
              "Every critical review has a reply."
            )}
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="grid gap-6 lg:sticky lg:top-6">
            <section className="rounded-[22px] bg-white p-6 ring-1 ring-lightborder">
              <div className="flex items-end gap-4">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: ease.out }}
                  className="text-6xl font-semibold leading-none tracking-tighter text-text-primary"
                >
                  {average.toFixed(1)}
                </motion.p>
                <div className="pb-1">
                  <Stars value={average} size={18} />
                  <p className="mt-1 text-xs text-text-muted">
                    {totalReviews.toLocaleString("en-US")} reviews
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid gap-1">
                {distribution.map((d, i) => {
                  const on = stars === d.stars;
                  return (
                    <li key={d.stars}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setStars(on ? undefined : d.stars)}
                        className={`flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-xs transition ${
                          on ? "bg-warning-bg" : "hover:bg-bg-grey"
                        } ${stars && !on ? "opacity-40" : ""}`}
                      >
                        <span className="flex w-7 items-center gap-1 font-semibold text-text-primary">
                          {d.stars}
                          <LuStar
                            size={11}
                            className="fill-warning text-warning"
                          />
                        </span>
                        <span className="h-2 flex-1">
                          <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{
                              scaleX: Math.max(0.02, d.count / maxCount),
                            }}
                            transition={{
                              delay: 0.2 + i * 0.08,
                              duration: 0.8,
                              ease: ease.out,
                            }}
                            className={`block h-full origin-left rounded-full ${
                              d.stars >= 4 ? "bg-warning" : "bg-warning/40"
                            }`}
                          />
                        </span>
                        <span className="w-10 text-right tabular-nums text-text-muted">
                          {d.count.toLocaleString("en-US")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="rounded-[22px] bg-white p-6 ring-1 ring-lightborder">
              <h2 className="text-[15px] font-semibold text-text-primary">
                What people mention
              </h2>
              <p className="mt-0.5 text-xs text-text-muted">
                Green is praise, amber is mixed, red needs work.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {topics.map((t, i) => {
                  const on = topic === t.id;
                  const scale = 0.8 + (t.count / maxTopic) * 0.35;
                  return (
                    <motion.button
                      key={t.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setTopic(on ? undefined : t.id)}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: topic && !on ? 0.4 : 1, scale: 1 }}
                      transition={{
                        delay: 0.1 + i * 0.05,
                        type: "spring",
                        stiffness: 380,
                        damping: 20,
                      }}
                      whileTap={{ scale: 0.94 }}
                      style={{ fontSize: `${scale}rem` }}
                      className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-semibold ring-1 ${toneStyle[t.tone]} ${
                        on ? "ring-2" : ""
                      }`}
                    >
                      {t.label}
                      <span className="text-[11px] font-medium opacity-70">
                        {t.count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          </aside>

          <section className="grid grid-cols-[minmax(0,1fr)] gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div role="tablist" className="flex gap-1">
                {tabs.map((t) => {
                  const on = t.id === tab;
                  const count =
                    t.id === "reply"
                      ? waiting
                      : t.id === "featured"
                        ? featured.size
                        : reviews.length;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setTab(t.id)}
                      className={`relative flex h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-medium transition-colors ${
                        on
                          ? "text-text-primary"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      {on && (
                        <motion.span
                          layoutId="review-tab"
                          className="absolute inset-0 rounded-xl bg-white shadow-[0_6px_18px_-10px_rgba(107,102,222,0.6)] ring-1 ring-lightborder"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 34,
                          }}
                        />
                      )}
                      <span className="relative">{t.label}</span>
                      <span
                        className={`relative rounded-md px-1.5 text-[11px] tabular-nums ${
                          on && t.id === "reply" && count > 0
                            ? "bg-error text-white"
                            : on
                              ? "bg-primary-light text-primary"
                              : "bg-bg-grey text-text-muted"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-2">
                {stars && (
                  <button
                    type="button"
                    onClick={() => setStars(undefined)}
                    className="flex h-8 items-center gap-1.5 rounded-lg bg-warning-bg px-2.5 text-xs font-semibold text-warning"
                  >
                    {stars} stars <LuX size={12} />
                  </button>
                )}
                {activeTopic && (
                  <button
                    type="button"
                    onClick={() => setTopic(undefined)}
                    className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold ${toneStyle[activeTopic.tone]}`}
                  >
                    {activeTopic.label} <LuX size={12} />
                  </button>
                )}
              </div>
            </div>

            <motion.ol
              key={`${tab}-${stars}-${topic}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-[minmax(0,1fr)] gap-3"
            >
              <AnimatePresence initial={false}>
                {list.map((r) => (
                  <motion.li
                    key={r.id}
                    layout
                    exit={{ opacity: 0, x: 30, transition: { duration: 0.25 } }}
                  >
                    <ReviewCard
                      review={r}
                      reply={replies[r.id]}
                      pinned={featured.has(r.id)}
                      onReply={(text) =>
                        setReplies((prev) => ({ ...prev, [r.id]: text }))
                      }
                      onPin={() => togglePin(r.id)}
                    />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ol>

            {list.length === 0 && (
              <div className="flex flex-col items-center rounded-[22px] bg-white p-10 text-center ring-1 ring-lightborder">
                <Owl size={84} />
                <p className="mt-4 text-sm font-semibold text-text-primary">
                  {tab === "reply"
                    ? "Every critical review has a reply"
                    : "No reviews match these filters"}
                </p>
                <p className="mt-1 text-sm text-text-secondary">
                  {tab === "reply"
                    ? "Learners see that you listen. That alone lifts ratings."
                    : "Clear a filter to see more."}
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Reviews;
