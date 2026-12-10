import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { LuBanknote, LuCheck } from "react-icons/lu";
import LumenRays from "../../../components/fx/LumenRays";
import { ease } from "../../../lib/motion";
import LiveSales from "./LiveSales";
import {
  byCourse,
  december,
  lifetime,
  money,
  months,
  nextPayout,
  payouts,
  SHARE,
} from "./data";

const schedules = ["Monthly", "Weekly"] as const;

const PayoutCard = () => {
  const [schedule, setSchedule] =
    useState<(typeof schedules)[number]>("Monthly");
  const filled = Math.round(nextPayout.cycle * 30);

  return (
    <section className="relative isolate flex flex-col overflow-hidden rounded-[22px] bg-black-primary p-6 text-white sm:p-7">
      <LumenRays
        tone="light"
        intensity={0.55}
        spread={48}
        className="-z-10 left-[70%] top-0 h-full w-[80%] -translate-x-1/2"
      />
      <p className="flex items-center gap-2 text-sm text-white/70">
        <LuBanknote /> Next payout
      </p>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: ease.out }}
        className="mt-2 text-5xl font-semibold tracking-tight tabular-nums"
      >
        {money(nextPayout.amount, true)}
      </motion.p>
      <p className="mt-2 text-sm text-white/60">
        November earnings, landing {nextPayout.date} in the account ending{" "}
        {nextPayout.bank}.
      </p>

      <div className="mt-7">
        <p className="flex justify-between text-xs text-white/60">
          <span>Nov 15</span>
          <span className="font-semibold text-white">
            {nextPayout.daysLeft} days to go
          </span>
        </p>
        <div className="mt-2 grid grid-cols-[repeat(30,minmax(0,1fr))] gap-[3px]">
          {Array.from({ length: 30 }, (_, i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                delay: 0.3 + i * 0.025,
                type: "spring",
                stiffness: 400,
                damping: 22,
              }}
              className={`h-7 origin-bottom rounded-[3px] ${
                i === 29
                  ? "bg-success"
                  : i < filled
                    ? "bg-primary"
                    : "bg-white/12"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
        <div
          role="radiogroup"
          aria-label="Payout schedule"
          className="flex rounded-xl bg-white/10 p-1"
        >
          {schedules.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={schedule === s}
              onClick={() => setSchedule(s)}
              className={`relative h-8 rounded-lg px-3 text-xs font-semibold transition-colors ${
                schedule === s
                  ? "text-black-primary"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {schedule === s && (
                <motion.span
                  layoutId="payout-schedule"
                  className="absolute inset-0 rounded-lg bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{s}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={schedule}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-xs text-white/60"
          >
            {schedule === "Monthly"
              ? "Paid on the 15th for the month before."
              : "Every Monday from next week. Minimum $50."}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
};

interface TipProps {
  active?: boolean;
  payload?: { payload: (typeof months)[number] }[];
}

const MonthTip = ({ active, payload }: TipProps) => {
  if (!active || !payload?.length) return null;
  const m = payload[0].payload;
  return (
    <div className="rounded-xl bg-black-primary px-3 py-2 text-xs text-white shadow-lg">
      <p className="text-white/60">{m.partial ? "December so far" : m.month}</p>
      <p className="mt-0.5 font-semibold">{money(m.earned)}</p>
    </div>
  );
};

const YearChart = () => {
  const total = months.reduce((sum, m) => sum + m.earned, 0);
  return (
    <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold text-text-primary">
            This year
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            What you kept each month
          </p>
        </div>
        <dl className="flex gap-6 text-right">
          <div>
            <dt className="text-[11px] text-text-muted">2026</dt>
            <dd className="text-lg font-semibold tabular-nums text-text-primary">
              {money(total)}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-text-muted">All time</dt>
            <dd className="text-lg font-semibold tabular-nums text-text-primary">
              {money(lifetime)}
            </dd>
          </div>
        </dl>
      </header>
      <div className="mt-5 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={months}
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <defs>
              <pattern
                id="partial-month"
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="6" height="6" fill="#ebebfb" />
                <rect width="3" height="6" fill="#6b66de" fillOpacity={0.5} />
              </pattern>
            </defs>
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              interval={0}
              tick={{ fontSize: 11, fill: "#9ca3af" }}
            />
            <Tooltip
              content={<MonthTip />}
              cursor={{ fill: "#6b66de", fillOpacity: 0.06, radius: 8 }}
            />
            <Bar
              dataKey="earned"
              radius={[8, 8, 3, 3]}
              animationDuration={1100}
            >
              {months.map((m, i) => (
                <Cell
                  key={m.month}
                  fill={
                    m.partial
                      ? "url(#partial-month)"
                      : i === 10
                        ? "#6b66de"
                        : "#c9c7f4"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

const Waterfall = () => {
  const { sales, refunds, fee, kept } = december;
  const pct = (n: number) => `${(n / sales) * 100}%`;
  const steps = [
    {
      label: "Sales",
      value: sales,
      bottom: 0,
      height: sales,
      className: "bg-primary/25",
    },
    {
      label: "Refunds",
      value: -refunds,
      bottom: sales - refunds,
      height: refunds,
      className: "bg-error",
    },
    {
      label: `Lumos ${Math.round((1 - SHARE) * 100)}%`,
      value: -fee,
      bottom: kept,
      height: fee,
      className: "bg-text-muted/50",
    },
    {
      label: "You keep",
      value: kept,
      bottom: 0,
      height: kept,
      className: "bg-primary",
    },
  ];

  return (
    <section className="flex flex-col rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <h2 className="text-[15px] font-semibold text-text-primary">
        Where December's money goes
      </h2>
      <p className="mt-0.5 text-xs text-text-muted">
        From every sale so far this month to what lands with you.
      </p>
      <div className="mt-6 grid min-h-52 flex-1 grid-cols-4 gap-3 sm:gap-5">
        {steps.map((s, i) => (
          <div key={s.label} className="relative">
            <motion.span
              initial={{ scaleY: 0, opacity: 0 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15 + i * 0.22,
                type: "spring",
                stiffness: 140,
                damping: 18,
              }}
              style={{
                bottom: pct(s.bottom),
                height: `max(4px, ${pct(s.height)})`,
              }}
              className={`absolute inset-x-0 origin-bottom rounded-lg ${s.className}`}
            />
            {i < steps.length - 1 && (
              <span
                className="absolute -right-3 left-full border-t border-dashed border-border sm:-right-5"
                style={{
                  bottom: pct(
                    i === 0 ? sales : i === 1 ? sales - refunds : kept,
                  ),
                }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3 sm:gap-5">
        {steps.map((s, i) => (
          <div key={s.label}>
            <p
              className={`text-sm font-semibold tabular-nums sm:text-base ${
                i === 3
                  ? "text-primary"
                  : s.value < 0
                    ? "text-text-secondary"
                    : "text-text-primary"
              }`}
            >
              {s.value < 0 ? "-" : ""}
              {money(Math.abs(s.value))}
            </p>
            <p className="text-[11px] text-text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const ByCourse = () => {
  const max = byCourse[0].share;
  return (
    <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <h2 className="text-[15px] font-semibold text-text-primary">By course</h2>
      <p className="mt-0.5 text-xs text-text-muted">
        What each one earned you in December.
      </p>
      <ol className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4">
        {byCourse.map(({ course, earned, share }, i) => (
          <li key={course.id}>
            <Link
              to={`/studio/courses/${course.id}`}
              className="group flex items-center gap-3"
            >
              {course.image && (
                <img
                  src={course.image}
                  alt=""
                  className="h-9 w-12 shrink-0 rounded-lg object-cover"
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="truncate text-sm font-medium text-text-primary group-hover:text-primary">
                    {course.title}
                  </span>
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-text-primary">
                    {money(earned)}
                  </span>
                </span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: share / max }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.8,
                    ease: ease.out,
                  }}
                  className={`mt-1.5 block h-1.5 origin-left rounded-full ${i === 0 ? "bg-primary" : "bg-primary/35"}`}
                />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
};

const Payouts = () => (
  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
    <h2 className="text-[15px] font-semibold text-text-primary">Payouts</h2>
    <p className="mt-0.5 text-xs text-text-muted">
      To the bank account ending {nextPayout.bank}.
    </p>
    <ol className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-1">
      <li className="flex items-center gap-3 rounded-xl bg-primary-light/50 p-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
          <LuBanknote size={16} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-text-primary">
            November
          </span>
          <span className="block text-xs text-text-muted">
            Lands {nextPayout.short}
          </span>
        </span>
        <span className="text-right">
          <span className="block text-sm font-semibold tabular-nums text-text-primary">
            {money(nextPayout.amount, true)}
          </span>
          <span className="block text-xs font-medium text-primary">
            In {nextPayout.daysLeft} days
          </span>
        </span>
      </li>
      {payouts.map((p) => (
        <li key={p.month} className="flex items-center gap-3 rounded-xl p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-success-bg text-success">
            <LuCheck size={16} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-text-primary">
              {p.month}
            </span>
            <span className="block text-xs text-text-muted">Paid {p.date}</span>
          </span>
          <span className="text-sm font-semibold tabular-nums text-text-primary">
            {money(p.amount, true)}
          </span>
        </li>
      ))}
    </ol>
  </section>
);

const Earnings = () => (
  <MotionConfig reducedMotion="user">
    <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
          Earnings
        </h1>
        <p className="mt-1 max-w-xl text-sm text-text-secondary">
          You keep {Math.round(SHARE * 100)}% of every sale.{" "}
          <span className="font-semibold text-text-primary">
            {money(december.kept)}
          </span>{" "}
          so far in December.
        </p>
      </header>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <PayoutCard />
        <YearChart />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Waterfall />
        <LiveSales />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2">
        <ByCourse />
        <Payouts />
      </div>
    </div>
  </MotionConfig>
);

export default Earnings;
