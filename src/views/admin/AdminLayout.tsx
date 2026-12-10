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
import { admin } from "./data";
import { applications } from "./instructors/data";
import {
  failedPayouts,
  openQueue,
  openReports,
  pendingApplications,
  useAdmin,
} from "./store";

const nav = (
  open: number,
  apps: number,
  reports: number,
  payouts: number,
): ConsoleNavSection[] => [
  {
    label: "Platform",
    items: [
      { label: "Overview", path: "/admin", icon: LuLayoutDashboard, end: true },
      {
        label: "Review queue",
        path: "/admin/queue",
        icon: LuBadgeCheck,
        badge: open,
      },
      {
        label: "Instructors",
        path: "/admin/instructors",
        icon: LuUsers,
        badge: apps,
      },
      {
        label: "Reports",
        path: "/admin/reports",
        icon: LuFlag,
        badge: reports,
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
        badge: payouts,
      },
      { label: "Settings", path: "/admin/settings", icon: LuSettings },
    ],
  },
];

const AdminLayout = () => {
  const state = useAdmin();
  return (
    <ConsoleLayout
      area="Admin"
      sections={nav(
        openQueue(state).length,
        pendingApplications(state, applications.length),
        openReports(state).length,
        failedPayouts(state).length,
      )}
      user={admin}
      switchTo={{ label: "Learner view", path: "/dashboard" }}
      fallback={<StudioSkeleton />}
    />
  );
};

export default AdminLayout;
