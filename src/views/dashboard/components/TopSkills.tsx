import { motion } from "framer-motion";
import { LuCode, LuDatabase, LuPalette, LuServer, LuSmartphone } from "react-icons/lu";
import { ease } from "../../../lib/motion";

const skills = [
  { icon: LuPalette, title: "UI/UX", level: 6, progress: 72, color: "text-primary bg-primary-light" },
  { icon: LuCode, title: "Frontend", level: 5, progress: 48, color: "text-info bg-info-bg" },
  { icon: LuServer, title: "Backend", level: 3, progress: 64, color: "text-success bg-success-bg" },
  { icon: LuDatabase, title: "Database", level: 2, progress: 35, color: "text-warning bg-warning-bg" },
  { icon: LuSmartphone, title: "Mobile", level: 1, progress: 20, color: "text-error bg-error-bg" },
];

const TopSkills = () => (
  <section className="@container">
    <h2 className="mb-3 text-base font-semibold text-text-primary">Your top skills</h2>
    <div className="grid grid-cols-2 gap-3 @sm:grid-cols-3 @2xl:grid-cols-5">
      {skills.map(({ icon: Icon, title, level, progress, color }, i) => (
        <div
          key={title}
          className="rounded-2xl bg-white p-3.5 ring-1 ring-lightborder transition duration-300 hover:-translate-y-0.5 hover:ring-primary/30"
        >
          <div className="flex items-center gap-2.5">
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${color}`}>
              <Icon className="text-sm" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-semibold text-text-primary">{title}</span>
              <span className="block text-[11px] text-text-muted">Level {level}</span>
            </span>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-bg-muted">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: ease.out }}
            />
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default TopSkills;
