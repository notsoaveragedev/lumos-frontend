import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight, LuFlag, LuLandmark, LuUserPlus } from "react-icons/lu";
import { ease } from "../../../lib/motion";
import { decisions } from "../data";
import { applications } from "../instructors/data";
import {
  failedPayouts,
  openReports,
  pendingApplications,
  useAdmin,
} from "../store";

const look = {
  reports: { icon: LuFlag, tile: "bg-error-bg text-error" },
  payouts: { icon: LuLandmark, tile: "bg-warning-bg text-warning" },
  instructors: { icon: LuUserPlus, tile: "bg-primary-light text-primary" },
};

const Decisions = () => {
  const state = useAdmin();
  const live = (kind: (typeof decisions)[number]["kind"], count: number) =>
    kind === "instructors"
      ? pendingApplications(state, applications.length)
      : kind === "reports"
        ? openReports(state).length
        : kind === "payouts"
          ? failedPayouts(state).length
          : count;

  return (
    <div className="grid h-full gap-3 sm:grid-cols-3">
      {decisions.map((d, i) => {
        const { icon: Icon, tile } = look[d.kind];
        return (
          <motion.div
            key={d.kind}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15 + i * 0.07,
              duration: 0.6,
              ease: ease.out,
            }}
          >
            <Link
              to={d.path}
              className="group flex h-full flex-col rounded-[20px] bg-white p-4 ring-1 ring-lightborder transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-22px_rgba(107,102,222,0.55)] hover:ring-primary/25"
            >
              <span className="flex items-start justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${tile}`}
                >
                  <Icon size={18} />
                </span>
                <span className="text-[28px] font-semibold leading-none tracking-tight tabular-nums text-text-primary">
                  {live(d.kind, d.count)}
                </span>
              </span>
              <span className="mt-4 text-sm font-semibold leading-snug text-text-primary">
                {d.title}
              </span>
              <span className="mt-1 text-xs text-text-muted">{d.meta}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-primary">
                {d.action}
                <LuArrowRight className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
};

export default Decisions;
