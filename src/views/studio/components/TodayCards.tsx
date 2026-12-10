import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuArrowRight,
  LuFilePen,
  LuMessageCircleQuestion,
  LuRotateCcw,
} from "react-icons/lu";
import { ease } from "../../../lib/motion";
import { today } from "../data";

const look = {
  changes: { icon: LuRotateCcw, tile: "bg-error-bg text-error" },
  questions: {
    icon: LuMessageCircleQuestion,
    tile: "bg-primary-light text-primary",
  },
  draft: { icon: LuFilePen, tile: "bg-warning-bg text-warning" },
};

const TodayCards = () => (
  <div className="grid gap-3 sm:grid-cols-3">
    {today.map((item, i) => {
      const { icon: Icon, tile } = look[item.kind];
      return (
        <motion.div
          key={item.kind}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: ease.out }}
        >
          <Link
            to={item.path}
            className="group flex h-full flex-col rounded-[20px] bg-white p-4 ring-1 ring-lightborder transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-22px_rgba(107,102,222,0.55)] hover:ring-primary/25"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${tile}`}
            >
              <Icon size={18} />
            </span>
            <span className="mt-4 text-sm font-semibold leading-snug text-text-primary">
              {item.title}
            </span>
            <span className="mt-1 text-xs text-text-muted">{item.meta}</span>
            <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-semibold text-primary">
              {item.action}
              <LuArrowRight className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>
      );
    })}
  </div>
);

export default TodayCards;
