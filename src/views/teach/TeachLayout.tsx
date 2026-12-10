import { Link } from "react-router-dom";
import {
  LuBadgeCheck,
  LuBookOpen,
  LuLayoutDashboard,
  LuMegaphone,
  LuMessageCircleQuestion,
  LuPlus,
  LuSettings,
  LuStar,
  LuUsers,
  LuWallet,
} from "react-icons/lu";
import ConsoleLayout from "../../layout/ConsoleLayout";
import type { ConsoleNavSection } from "../../components/console/ConsoleSidebar";
import { teacher } from "./data";

const sections: ConsoleNavSection[] = [
  {
    label: "Teaching",
    items: [
      { label: "Overview", path: "/teach", icon: LuLayoutDashboard },
      { label: "Courses", path: "/teach/courses", icon: LuBookOpen },
      { label: "Students", path: "/teach/students", icon: LuUsers },
      {
        label: "Questions",
        path: "/teach/questions",
        icon: LuMessageCircleQuestion,
        badge: 2,
      },
      {
        label: "Announcements",
        path: "/teach/announcements",
        icon: LuMegaphone,
      },
    ],
  },
  {
    label: "Business",
    items: [
      {
        label: "Approvals",
        path: "/teach/approvals",
        icon: LuBadgeCheck,
        badge: 1,
      },
      { label: "Earnings", path: "/teach/earnings", icon: LuWallet },
      { label: "Reviews", path: "/teach/reviews", icon: LuStar },
      { label: "Settings", path: "/teach/settings", icon: LuSettings },
    ],
  },
];

const footer = (
  <div className="space-y-3">
    <Link
      to="/teach/earnings"
      className="block rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 transition hover:bg-white/10"
    >
      <span className="block text-[11px] text-white/50">Next payout</span>
      <span className="mt-1 block text-xl font-semibold tabular-nums">
        $1,842.60
      </span>
      <span className="mt-0.5 block text-[11px] text-white/50">
        Lands on January 1
      </span>
    </Link>
    <Link
      to="/teach/new"
      className="flex h-11 items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black-primary transition hover:bg-primary-light active:scale-[0.98]"
    >
      <LuPlus /> New course
    </Link>
  </div>
);

const TeachLayout = () => (
  <ConsoleLayout
    area="Teach"
    sections={sections}
    sidebarFooter={footer}
    user={teacher}
    switchTo={{ label: "Learner view", path: "/dashboard" }}
  />
);

export default TeachLayout;
