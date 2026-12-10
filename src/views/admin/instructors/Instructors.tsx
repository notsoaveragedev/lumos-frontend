import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { pendingApplications, useAdmin } from "../store";
import Applications from "./Applications";
import { applications, teachers } from "./data";
import Roster from "./Roster";

type Tab = "applications" | "teaching";

const Instructors = () => {
  const state = useAdmin();
  const [tab, setTab] = useState<Tab>("applications");
  const pending = pendingApplications(state, applications.length);
  const held = teachers.filter(
    (t) => t.status === "hold" && !state.released.includes(t.id),
  ).length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
              Instructors
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              <span className="font-semibold text-text-primary">
                {pending
                  ? `${pending} ${pending === 1 ? "person wants" : "people want"} to teach.`
                  : "No applications waiting."}
              </span>{" "}
              1,287 are teaching now
              {held ? `, ${held} with a payout on hold` : ""}.
            </p>
          </div>
          <div className="flex gap-1 rounded-2xl bg-white p-1 ring-1 ring-lightborder">
            {(["applications", "teaching"] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium capitalize transition-colors ${tab === t ? "text-white" : "text-text-secondary hover:text-text-primary"}`}
              >
                {tab === t && (
                  <motion.span
                    layoutId="instructors-tab"
                    className="absolute inset-0 rounded-xl bg-black-primary"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative">
                  {t}
                  <span
                    className={`ml-1.5 tabular-nums ${tab === t ? "text-white/60" : "text-text-muted"}`}
                  >
                    {t === "applications" ? pending : teachers.length}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </header>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          {tab === "applications" ? <Applications /> : <Roster />}
        </motion.div>
      </div>
    </MotionConfig>
  );
};

export default Instructors;
