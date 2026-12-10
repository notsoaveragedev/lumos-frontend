import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import ProgressRing from "../../../components/fx/ProgressRing";
import { SLA_HOURS, queue, team } from "../data";
import { takenByMe, useAdmin } from "../store";

const QueueHealth = () => {
  const taken = takenByMe(useAdmin());
  const loads = team.map((t) => ({ ...t, load: t.load + (t.you ? taken : 0) }));
  const oldest = [...queue].sort((a, b) => b.waited - a.waited)[0];
  const left = SLA_HOURS - oldest.waited;
  const maxLoad = Math.max(...loads.map((t) => t.load));

  return (
    <section className="relative isolate flex flex-col overflow-hidden rounded-[22px] bg-black-primary p-5 text-white sm:p-6">
      <div className="absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full bg-primary/35 blur-3xl" />
      <p className="text-xs font-medium text-white/60">Review queue</p>

      <div className="mt-4 flex items-center gap-5">
        <ProgressRing
          progress={oldest.waited / SLA_HOURS}
          size={104}
          stroke={9}
          trackClassName="stroke-white/10"
          barClassName={
            left < 12
              ? "stroke-error"
              : left < 24
                ? "stroke-warning"
                : "stroke-primary"
          }
        >
          <span className="text-center leading-none">
            <span className="block text-2xl font-semibold tabular-nums">
              {left}h
            </span>
            <span className="mt-1 block text-[10px] text-white/55">
              to spare
            </span>
          </span>
        </ProgressRing>
        <div className="min-w-0">
          <p className="text-sm font-medium leading-snug">
            Oldest is {oldest.title}
          </p>
          <p className="mt-1 text-xs text-white/55">
            Waiting {oldest.waited}h of the {SLA_HOURS}h promise to instructors
          </p>
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {loads.map((t) => (
          <li key={t.name} className="flex items-center gap-3">
            <span className="relative">
              <img
                src={t.avatar}
                alt=""
                className="h-8 w-8 rounded-full object-cover"
              />
              {t.online && (
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success ring-2 ring-black-primary" />
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-xs">
                <span className="truncate font-medium">
                  {t.name}
                  {t.you && (
                    <span className="font-normal text-white/45"> (you)</span>
                  )}
                </span>
                <span className="tabular-nums text-white/55">
                  {t.load} open
                </span>
              </span>
              <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/10">
                <motion.span
                  className="block h-full rounded-full bg-primary-light"
                  initial={false}
                  animate={{ width: `${(t.load / maxLoad) * 100}%` }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              </span>
            </span>
          </li>
        ))}
      </ul>

      <Link
        to="/admin/queue"
        className="group mt-auto flex items-center gap-1.5 pt-6 text-xs font-semibold text-primary-light"
      >
        Open the queue
        <LuArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>
    </section>
  );
};

export default QueueHealth;
