import {
  LuBadgeCheck,
  LuFlag,
  LuLandmark,
  LuLayoutDashboard,
  LuSettings,
  LuUsers,
} from "react-icons/lu";
import type { ConsoleNavSection } from "../../components/console/ConsoleSidebar";
import ConsoleLayout from "../../layout/ConsoleLayout";
import StudioSkeleton from "../studio/components/StudioSkeleton";
import { admin, decisions, queue } from "./data";

const count = (kind: (typeof decisions)[number]["kind"]) =>
  decisions.find((d) => d.kind === kind)?.count;

const sections: ConsoleNavSection[] = [
  {
    label: "Platform",
    items: [
      { label: "Overview", path: "/admin", icon: LuLayoutDashboard, end: true },
      {
        label: "Review queue",
        path: "/admin/queue",
        icon: LuBadgeCheck,
        badge: queue.length,
      },
      {
        label: "Instructors",
        path: "/admin/instructors",
        icon: LuUsers,
        badge: count("instructors"),
      },
      {
        label: "Reports",
        path: "/admin/reports",
        icon: LuFlag,
        badge: count("reports"),
      },
    ],
  },
  {
    label: "Money",
    items: [
      {
        label: "Payouts",
        path: "/admin/payouts",
        icon: LuLandmark,
        badge: count("payouts"),
      },
      { label: "Settings", path: "/admin/settings", icon: LuSettings },
    ],
  },
];

const AdminLayout = () => (
  <ConsoleLayout
    area="Admin"
    sections={sections}
    user={admin}
    switchTo={{ label: "Learner view", path: "/dashboard" }}
    fallback={<StudioSkeleton />}
  />
);

export default AdminLayout;
