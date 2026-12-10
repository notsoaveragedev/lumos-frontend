import { motion } from "framer-motion";
import {
  LuBan,
  LuCheck,
  LuLink,
  LuStar,
  LuTriangleAlert,
  LuX,
} from "react-icons/lu";
import Person from "./Person";
import ProgressRing from "../../../components/fx/ProgressRing";
import { ease } from "../../../lib/motion";
import type { PostCase, RefundCase, Report, ReviewCase } from "./data";

const Byline = ({ name, meta }: { name: string; meta: string }) => (
  <div className="flex min-w-0 items-center gap-3">
    <Person name={name} size={40} />
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-text-primary">{name}</p>
      <p className="truncate text-xs text-text-muted">{meta}</p>
    </div>
  </div>
);

const ReviewEvidence = ({ r }: { r: ReviewCase }) => {
  const flags = r.text.filter((p) => p.flag);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div className="rounded-2xl bg-bg-grey p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <Byline name={r.author.name} meta={`Review on ${r.course}`} />
          <span className="flex gap-0.5" aria-label={`${r.stars} of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <LuStar
                key={i}
                size={15}
                className={
                  i < r.stars
                    ? "fill-warning text-warning"
                    : "fill-border text-border"
                }
              />
            ))}
          </span>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-text-primary">
          {r.text.map((p, i) => {
            if (!p.flag) return <span key={i}>{p.t}</span>;
            const n = r.text.slice(0, i).filter((q) => q.flag).length + 1;
            return (
              <motion.mark
                key={i}
                initial={{ backgroundSize: "0% 100%" }}
                animate={{ backgroundSize: "100% 100%" }}
                transition={{
                  delay: 0.25 + n * 0.35,
                  duration: 0.7,
                  ease: ease.out,
                }}
                className="rounded-sm bg-transparent bg-[linear-gradient(rgba(239,68,68,0.16),rgba(239,68,68,0.16))] bg-no-repeat px-0.5 text-text-primary"
              >
                {p.t}
                <sup className="ml-0.5 text-[10px] font-bold text-error">
                  {n}
                </sup>
              </motion.mark>
            );
          })}
        </p>
      </div>

      <ol className="grid gap-2 sm:grid-cols-2">
        {flags.map((p, i) => (
          <li
            key={p.flag}
            className="flex items-start gap-2.5 rounded-xl px-1 text-sm text-text-secondary"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-error-bg text-[11px] font-bold text-error">
              {i + 1}
            </span>
            {p.flag}
          </li>
        ))}
      </ol>

      <div>
        <h3 className="text-sm font-semibold text-text-primary">
          What we checked
        </h3>
        <ul className="mt-3 grid gap-2">
          {r.checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2.5 text-sm">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${c.ok ? "bg-success-bg text-success" : "bg-error-bg text-error"}`}
              >
                {c.ok ? <LuCheck size={12} /> : <LuX size={12} />}
              </span>
              <span className="text-text-secondary">{c.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const PostEvidence = ({ r }: { r: PostCase }) => (
  <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
    <div className="rounded-2xl bg-bg-grey p-5">
      <Byline name={r.author.name} meta={`Q&A in ${r.course}, 3h ago`} />
      <p className="mt-4 text-[15px] leading-relaxed text-text-primary">
        {r.text}
      </p>
      <span className="mt-3 inline-flex max-w-full items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-error/30">
        <LuLink size={14} className="shrink-0 text-error" />
        <span className="truncate font-medium text-text-primary line-through decoration-error/60">
          {r.link}
        </span>
        <span className="flex shrink-0 items-center gap-1 rounded-md bg-error-bg px-1.5 py-0.5 text-[10px] font-semibold text-error">
          <LuBan size={10} /> Blocked domain
        </span>
      </span>
    </div>

    <div>
      <h3 className="text-sm font-semibold text-text-primary">
        The same link, posted {r.spread.length} times in 60 minutes
      </h3>
      <ol className="mt-3 grid gap-2 sm:grid-cols-2">
        {r.spread.map((s, i) => (
          <motion.li
            key={s.course}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.15 + i * 0.08,
              duration: 0.4,
              ease: ease.out,
            }}
            className="flex items-center gap-2.5 rounded-xl bg-bg-grey px-3 py-2.5 text-sm"
          >
            <LuLink size={13} className="shrink-0 text-error" />
            <span className="min-w-0 flex-1 truncate text-text-primary">
              {s.course}
            </span>
            <span className="shrink-0 text-xs tabular-nums text-text-muted">
              {s.ago}
            </span>
          </motion.li>
        ))}
      </ol>
    </div>
  </div>
);

const DAYS = 24;

const RefundEvidence = ({ r }: { r: RefundCase }) => {
  const at = (d: number) => `${(d / DAYS) * 100}%`;
  const marks = [
    { day: r.bought, label: "Bought", sub: "Nov 17", tone: "bg-text-primary" },
    {
      day: r.window,
      label: "Window closes",
      sub: "Day 14",
      tone: "bg-success",
    },
    {
      day: 15,
      label: "Lesson 12 breaks",
      sub: "Day 15",
      tone: "bg-error",
      bad: true,
      above: true,
    },
    {
      day: r.asked,
      label: "Asked for refund",
      sub: "Day 19",
      tone: "bg-primary",
    },
    {
      day: 23,
      label: "Today",
      sub: "Day 23",
      tone: "bg-white ring-2 ring-border-dark",
      above: true,
      end: true,
    },
  ];

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div className="rounded-2xl bg-bg-grey p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Byline
            name={r.author.name}
            meta={`Paid $${r.amount} for ${r.course}`}
          />
          <div className="flex items-center gap-3">
            <ProgressRing
              progress={r.watched / 100}
              size={44}
              stroke={5}
              trackClassName="stroke-border"
              barClassName="stroke-primary"
            />
            <div className="text-xs">
              <p className="font-semibold text-text-primary">
                {r.watched}% watched
              </p>
              <p className="text-text-muted">Up to lesson 12 of 31</p>
            </div>
          </div>
        </div>

        <ol className="mt-5 grid gap-0 sm:hidden">
          {[...marks]
            .sort((x, y) => x.day - y.day)
            .map((m, i, all) => (
              <li key={m.label} className="relative flex gap-3 pb-4 last:pb-0">
                {i < all.length - 1 && (
                  <span
                    className={`absolute left-[8px] top-5 h-[calc(100%-12px)] w-0.5 ${m.day < r.window ? "bg-success" : "bg-border"}`}
                  />
                )}
                <span
                  className={`relative mt-0.5 h-[18px] w-[18px] shrink-0 rounded-full border-[3px] border-bg-grey ${m.tone}`}
                />
                <span className="flex flex-1 items-baseline justify-between gap-3">
                  <span
                    className={`text-sm font-semibold ${m.bad ? "text-error" : "text-text-primary"}`}
                  >
                    {m.label}
                  </span>
                  <span className="text-xs text-text-muted">{m.sub}</span>
                </span>
              </li>
            ))}
        </ol>
        <div className="mt-6 hidden overflow-x-auto pb-1 sm:block">
          <div className="relative mx-2 h-[118px] min-w-[480px]">
            <div className="absolute inset-x-0 top-[52px] h-1.5 rounded-full bg-border" />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: ease.out }}
              style={{ width: at(r.window), originX: 0 }}
              className="absolute left-0 top-[52px] h-1.5 rounded-full bg-success"
            />
            <span
              style={{ left: at(r.window / 2) }}
              className="absolute top-[68px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium text-success"
            >
              Automatic refund window
            </span>
            {marks.map((m, i) => {
              const edge =
                i === 0
                  ? "translate-x-0 items-start"
                  : m.end
                    ? "-right-[9px] items-end"
                    : "-translate-x-1/2 items-center";
              return (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.35 }}
                  style={{ left: at(m.day) }}
                  className="absolute inset-y-0"
                >
                  <span
                    className={`absolute top-[46px] h-[18px] w-[18px] -translate-x-1/2 rounded-full border-[3px] border-bg-grey ${m.tone}`}
                  />
                  <span
                    className={`absolute flex flex-col ${edge} ${m.above ? "bottom-[76px]" : "top-[72px]"}`}
                  >
                    <span
                      className={`whitespace-nowrap text-xs font-semibold ${m.bad ? "text-error" : "text-text-primary"}`}
                    >
                      {m.label}
                    </span>
                    <span className="whitespace-nowrap text-[11px] text-text-muted">
                      {m.sub}
                    </span>
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        {r.thread.map((m, i) => {
          const learner = m.from === "learner";
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2 + i * 0.12,
                duration: 0.4,
                ease: ease.out,
              }}
              className={`flex items-end gap-2.5 ${learner ? "" : "flex-row-reverse"}`}
            >
              <Person name={learner ? r.author.name : r.instructor} size={30} />
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${learner ? "rounded-bl-md bg-bg-grey text-text-primary" : "rounded-br-md bg-primary-light text-text-primary"}`}
              >
                <p className="mb-1 text-[11px] font-semibold text-text-muted">
                  {learner ? r.author.name : `${r.instructor}, instructor`} on{" "}
                  {m.when}
                </p>
                {m.text}
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="flex items-start gap-2.5 rounded-2xl bg-warning-bg px-4 py-3 text-sm text-text-primary">
        <LuTriangleAlert size={16} className="mt-0.5 shrink-0 text-warning" />
        {r.related}
      </p>
    </div>
  );
};

const Evidence = ({ r }: { r: Report }) =>
  r.kind === "review" ? (
    <ReviewEvidence r={r} />
  ) : r.kind === "post" ? (
    <PostEvidence r={r} />
  ) : (
    <RefundEvidence r={r} />
  );

export default Evidence;
