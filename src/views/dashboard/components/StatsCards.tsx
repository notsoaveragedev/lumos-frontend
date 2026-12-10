import { LuAward, LuBookOpen, LuFlame, LuPlay } from "react-icons/lu";
import CountUp from "../../../components/fx/CountUp";
import LumenRays from "../../../components/fx/LumenRays";

const stats = [
  { icon: LuBookOpen, label: "Courses enrolled", value: 28, note: "+3 this month" },
  { icon: LuFlame, label: "Day streak", value: 7, note: "Best is 21 days", featured: true },
  { icon: LuPlay, label: "In progress", value: 3, note: "2 due this week" },
  { icon: LuAward, label: "Completed", value: 12, note: "+2 vs last month" },
];

const StatsCards = () => (
  <div className="@container">
    <div className="grid grid-cols-2 gap-4 @2xl:grid-cols-4">
      {stats.map(({ icon: Icon, label, value, note, featured }) => (
        <div
          key={label}
          className={`relative overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 ${
            featured
              ? "bg-primary text-white shadow-[0_14px_30px_-14px_rgba(107,102,222,.8)]"
              : "bg-white ring-1 ring-lightborder hover:shadow-[0_14px_30px_-16px_rgba(107,102,222,.45)]"
          }`}
        >
          {featured && <LumenRays tone="light" className="right-0 top-0 h-full w-2/3" spread={40} intensity={0.5} showSource={false} />}

          <div className="relative flex items-start justify-between">
            <p className={`text-xs font-medium ${featured ? "text-white/75" : "text-text-secondary"}`}>{label}</p>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                featured ? "bg-white/15 text-white" : "bg-primary-light text-primary"
              }`}
            >
              <Icon className="text-[15px]" />
            </span>
          </div>
          <CountUp value={value} className="relative mt-1 block text-[1.75rem] font-semibold leading-tight tracking-[-0.02em]" />
          <p className={`relative mt-1 text-[11px] ${featured ? "text-white/70" : "text-text-muted"}`}>{note}</p>
        </div>
      ))}
    </div>
  </div>
);

export default StatsCards;
