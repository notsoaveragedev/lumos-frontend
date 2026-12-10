import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { LuCheck, LuPin } from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import ProgressRing from "../../../components/fx/ProgressRing";
import { questions, type Question } from "../data";
import { studio, useStudio } from "../store";
import Thread, { type Answer } from "./Thread";

type Tab = "waiting" | "answered";

const urgency = (hours: number) =>
  hours >= 12
    ? "stroke-error"
    : hours >= 6
      ? "stroke-warning"
      : "stroke-primary";

const Questions = () => {
  const { answers } = useStudio();
  const location = useLocation();
  const linked = (): number | undefined => location.state?.question;
  const [tab, setTab] = useState<Tab>(() => {
    const id = linked();
    return id && answers[id] ? "answered" : "waiting";
  });
  const [openId, setOpenId] = useState<number | undefined>(linked() ?? 4);
  const [mobileThread, setMobileThread] = useState(linked() !== undefined);
  const [seenKey, setSeenKey] = useState(location.key);
  if (seenKey !== location.key) {
    setSeenKey(location.key);
    const id = linked();
    if (id) {
      setOpenId(id);
      setMobileThread(true);
      setTab(answers[id] ? "answered" : "waiting");
    }
  }

  const waiting = questions
    .filter((q) => !answers[q.id])
    .sort((a, b) => b.waited - a.waited);
  const answered = questions.filter((q) => answers[q.id]);
  const list = tab === "waiting" ? waiting : answered;
  const open = questions.find((q) => q.id === openId);
  const peersOf = (q: Question) =>
    waiting.filter((p) => p.id !== q.id && p.topic && p.topic === q.topic);
  const pinnedCount = new Set(
    Object.values(answers)
      .filter((a) => a.pinned)
      .map((a) => a.text),
  ).size;

  const select = (id: number) => {
    setOpenId(id);
    setMobileThread(true);
  };

  const send = (ids: number[], answer: Answer) => {
    studio.answer(ids, answer);
    const next = waiting.find((q) => !ids.includes(q.id));
    setTimeout(() => setOpenId(next?.id), 1400);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
              Questions
            </h1>
            <p className="mt-1 max-w-xl text-sm text-text-secondary">
              {waiting.length > 0 ? (
                <>
                  <span className="font-semibold text-text-primary">
                    {waiting.length}{" "}
                    {waiting.length === 1 ? "person is" : "people are"} waiting
                    on you.
                  </span>{" "}
                  Oldest first, so nobody waits twice as long.
                </>
              ) : (
                "Nobody is waiting. Every question has an answer."
              )}
            </p>
          </div>
          <dl className="flex gap-6">
            <div>
              <dt className="text-[11px] text-text-muted">Usual reply</dt>
              <dd className="text-lg font-semibold text-text-primary">6 h</dd>
            </div>
            <div>
              <dt className="text-[11px] text-text-muted">Pinned answers</dt>
              <dd className="flex items-center gap-1.5 text-lg font-semibold tabular-nums text-text-primary">
                <LuPin size={14} className="text-warning" />
                {pinnedCount}
              </dd>
            </div>
          </dl>
        </header>

        <section className="grid min-h-[600px] grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[22px] bg-white ring-1 ring-lightborder md:h-[calc(100dvh-14rem)] md:grid-cols-[340px_minmax(0,1fr)] lg:grid-cols-[380px_minmax(0,1fr)]">
          <aside
            className={`flex min-h-0 flex-col border-lightborder md:flex md:border-r ${
              mobileThread ? "hidden" : "flex"
            }`}
          >
            <div role="tablist" className="flex gap-1 p-3">
              {(["waiting", "answered"] as const).map((t) => {
                const on = tab === t;
                const count =
                  t === "waiting" ? waiting.length : answered.length;
                return (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setTab(t)}
                    className={`relative flex h-10 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-medium capitalize transition-colors ${
                      on
                        ? "text-white"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="question-tab"
                        className="absolute inset-0 rounded-xl bg-black-primary"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 34,
                        }}
                      />
                    )}
                    <span className="relative">{t}</span>
                    <span
                      className={`relative rounded-md px-1.5 text-[11px] tabular-nums ${
                        on ? "bg-white/15" : "bg-bg-grey"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.ol
              key={tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="min-h-0 flex-1 overflow-y-auto px-3 pb-3"
            >
              <AnimatePresence initial={false}>
                {list.map((q) => {
                  const on = q.id === openId;
                  const done = !!answers[q.id];
                  const crowd = q.topic && !done ? peersOf(q).length + 1 : 0;
                  return (
                    <motion.li
                      key={q.id}
                      layout
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{
                        opacity: 0,
                        x: 40,
                        transition: { duration: 0.25 },
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => select(q.id)}
                        className="relative flex w-full gap-3 rounded-2xl p-3 text-left"
                      >
                        {on && (
                          <motion.span
                            layoutId="question-open"
                            className="absolute inset-0 rounded-2xl bg-primary-light/70"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 36,
                            }}
                          />
                        )}
                        <span className="relative">
                          {done ? (
                            <span className="relative block">
                              <PeepAvatar seed={q.name} size={44} />
                              <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-success text-white ring-2 ring-white">
                                <LuCheck size={9} strokeWidth={3} />
                              </span>
                            </span>
                          ) : (
                            <ProgressRing
                              progress={Math.min(1, q.waited / 24)}
                              size={48}
                              stroke={3}
                              trackClassName="stroke-lightborder"
                              barClassName={urgency(q.waited)}
                            >
                              <PeepAvatar seed={q.name} size={38} />
                            </ProgressRing>
                          )}
                        </span>
                        <span className="relative min-w-0 flex-1">
                          <span className="flex items-baseline gap-2">
                            <span className="truncate text-sm font-semibold text-text-primary">
                              {q.name}
                            </span>
                            <span
                              className={`ml-auto shrink-0 text-[11px] tabular-nums ${
                                !done && q.waited >= 12
                                  ? "font-semibold text-error"
                                  : "text-text-muted"
                              }`}
                            >
                              {done ? q.asked : `${q.waited}h`}
                            </span>
                          </span>
                          <span className="block truncate text-[11px] text-text-muted">
                            Lesson {q.lesson}, {q.lessonTitle}
                          </span>
                          <span className="mt-1 line-clamp-2 text-[13px] leading-snug text-text-secondary">
                            {q.text}
                          </span>
                          {crowd > 1 && (
                            <span className="mt-2 inline-flex rounded-md bg-warning-bg px-1.5 py-0.5 text-[10px] font-semibold text-warning">
                              {crowd} asking about {q.topic?.toLowerCase()}
                            </span>
                          )}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
              {list.length === 0 && (
                <li className="p-6 text-center text-sm text-text-muted">
                  {tab === "waiting" ? "All caught up." : "No answers yet."}
                </li>
              )}
            </motion.ol>
          </aside>

          <div
            className={`min-h-0 overflow-y-auto md:block ${
              mobileThread ? "block" : "hidden"
            }`}
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key={open.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <Thread
                    question={open}
                    answer={answers[open.id]}
                    peers={answers[open.id] ? [] : peersOf(open)}
                    onSend={send}
                    onBack={() => setMobileThread(false)}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="clear"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center p-8 text-center"
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Owl size={110} />
                  </motion.div>
                  <h2 className="mt-5 text-xl font-semibold tracking-tight text-text-primary">
                    {waiting.length ? "Pick a question" : "Inbox clear"}
                  </h2>
                  <p className="mt-1.5 max-w-xs text-sm text-text-secondary">
                    {waiting.length
                      ? "Choose one on the left to read it and reply."
                      : `Nobody is waiting on you. ${pinnedCount} answers are pinned for future learners.`}
                  </p>
                  {!waiting.length && (
                    <button
                      type="button"
                      onClick={() => {
                        setTab("answered");
                        setMobileThread(false);
                      }}
                      className="mt-5 h-10 rounded-xl bg-primary-light px-4 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
                    >
                      See answered
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
};

export default Questions;
