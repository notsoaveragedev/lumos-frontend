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
import StudioBell from "./components/StudioBell";
import StudioSearch from "./components/StudioSearch";
import StudioSkeleton from "./components/StudioSkeleton";
import { useStudio, waitingCount } from "./store";
import { money, nextPayout } from "./earnings/data";

const nav = (waiting: number, approvals: number): ConsoleNavSection[] => [
  {
    label: "Teaching",
    items: [
      {
        label: "Overview",
        path: "/studio",
        icon: LuLayoutDashboard,
        end: true,
      },
      { label: "Courses", path: "/studio/courses", icon: LuBookOpen },
      { label: "Students", path: "/studio/students", icon: LuUsers },
      {
        label: "Questions",
        path: "/studio/questions",
        icon: LuMessageCircleQuestion,
        badge: waiting,
      },
      {
        label: "Announcements",
        path: "/studio/announcements",
        icon: LuMegaphone,
      },
    ],
  },
  {
    label: "Business",
    items: [
      {
        label: "Approvals",
        path: "/studio/approvals",
        icon: LuBadgeCheck,
        badge: approvals,
      },
      { label: "Earnings", path: "/studio/earnings", icon: LuWallet },
      { label: "Reviews", path: "/studio/reviews", icon: LuStar },
      { label: "Settings", path: "/studio/settings", icon: LuSettings },
    ],
  },
];

const footer = (
  <div className="space-y-3">
    <Link
      to="/studio/earnings"
      className="block rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 transition hover:bg-white/10"
    >
      <span className="block text-[11px] text-white/50">Next payout</span>
      <span className="mt-1 block text-xl font-semibold tabular-nums">
        {money(nextPayout.amount, true)}
      </span>
      <span className="mt-0.5 block text-[11px] text-white/50">
        Lands on {nextPayout.short}
      </span>
    </Link>
    <Link
      to="/studio/new"
      className="flex h-11 items-center justify-center gap-2 rounded-xl bg-white text-sm font-semibold text-black-primary transition hover:bg-primary-light active:scale-[0.98]"
    >
      <LuPlus /> New course
    </Link>
  </div>
);

const StudioLayout = () => {
  const state = useStudio();
  const sections = nav(waitingCount(state), state.typographyStage ? 0 : 1);

  return (
    <ConsoleLayout
      area="Studio"
      sections={sections}
      search={<StudioSearch sections={sections} />}
      bell={<StudioBell />}
      fallback={<StudioSkeleton />}
      sidebarFooter={footer}
      user={teacher}
      crumbs={[{ label: "New course", path: "/studio/new" }]}
      switchTo={{ label: "Learner view", path: "/dashboard" }}
    />
  );
};

export default StudioLayout;
