import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import {
  LuCheck,
  LuLandmark,
  LuMapPin,
  LuSend,
  LuStar,
  LuTriangleAlert,
  LuX,
} from "react-icons/lu";
import { money } from "../../studio/earnings/data";
import { adminStore } from "../store";
import { statusLook, type Status, type Teacher } from "./data";
import Face from "./Face";

interface Props {
  teacher?: Teacher;
  status?: Status;
  onClose: () => void;
}

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const Body = ({ t, status }: { t: Teacher; status: Status }) => {
  const id = useId();
  const [sent, setSent] = useState(false);
  const data = t.trend.map((v, i) => ({ v, m: months[i] }));
  const year = t.trend.reduce((s, v) => s + v, 0);

  return (
    <div className="grid gap-5 px-6 pb-8">
      {status !== "ok" && t.reason && (
        <section
          className={`rounded-2xl p-4 ${status === "hold" ? "bg-warning-bg" : "bg-error-bg"}`}
        >
          <p
            className={`flex items-center gap-2 text-sm font-semibold ${status === "hold" ? "text-warning" : "text-error"}`}
          >
            {status === "hold" ? (
              <LuLandmark size={15} />
            ) : (
              <LuTriangleAlert size={15} />
            )}
            {statusLook[status].label}
          </p>
          <p className="mt-1 text-sm text-text-secondary">{t.reason}</p>
          {status === "hold" ? (
            <button
              type="button"
              onClick={() => adminStore.release(t.id)}
              className="mt-3 h-9 rounded-xl bg-black-primary px-3.5 text-xs font-semibold text-white transition hover:bg-primary active:scale-[0.97]"
            >
              Details confirmed, release payout
            </button>
          ) : (
            <button
              type="button"
              disabled={sent}
              onClick={() => setSent(true)}
              className={`mt-3 flex h-9 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold transition active:scale-[0.97] ${sent ? "bg-success-bg text-success" : "bg-black-primary text-white hover:bg-primary"}`}
            >
              {sent ? <LuCheck size={13} /> : <LuSend size={13} />}
              {sent
                ? "Check-in sent"
                : `Send ${t.name.split(" ")[0]} a check-in`}
            </button>
          )}
        </section>
      )}

      <dl className="grid grid-cols-2 gap-3">
        {[
          ["Courses", t.courses],
          ["Learners", t.learners.toLocaleString("en-US")],
          ["Rating", t.rating.toFixed(1)],
          ["Replies in", `${t.reply}h`],
          ["Refund rate", `${t.refunds}%`],
          ["Teaching since", t.joined],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-bg-grey p-3">
            <dt className="text-[11px] text-text-muted">{label}</dt>
            <dd className="mt-0.5 flex items-center gap-1 text-base font-semibold tabular-nums text-text-primary">
              {label === "Rating" && (
                <LuStar size={13} className="fill-warning text-warning" />
              )}
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <section>
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-semibold text-text-primary">
            Earnings this year
          </p>
          <p className="text-sm font-semibold tabular-nums text-text-primary">
            {money(year)}
          </p>
        </div>
        <div className="mt-3 h-28">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
            >
              <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6b66de" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6b66de" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="v"
                stroke="#6b66de"
                strokeWidth={2}
                fill={`url(#${id})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-1 flex justify-between text-[11px] text-text-muted">
          <span>Jan</span>
          <span>Dec, {money(t.month)} so far</span>
        </p>
      </section>
    </div>
  );
};

const TeacherDrawer = ({ teacher, status = "ok", onClose }: Props) => {
  useEffect(() => {
    if (!teacher) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [teacher, onClose]);

  return (
    <AnimatePresence>
      {teacher && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label={teacher.name}
        >
          <motion.button
            type="button"
            aria-label="Close"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 cursor-default bg-black-primary/30 backdrop-blur-[2px]"
          />
          <motion.aside
            key={teacher.id}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col overflow-y-auto bg-white shadow-[-30px_0_80px_-30px_rgba(107,102,222,0.45)]"
          >
            <header className="flex items-start gap-4 p-6">
              <Face t={teacher} size={56} />
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-semibold tracking-tight text-text-primary">
                  {teacher.name}
                </h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-text-muted">
                  <LuMapPin size={12} /> {teacher.city}
                </p>
                <span
                  className={`mt-2 inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusLook[status].style}`}
                >
                  {statusLook[status].label}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-text-secondary transition hover:bg-bg-grey"
              >
                <LuX />
              </button>
            </header>
            <Body t={teacher} status={status} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TeacherDrawer;
