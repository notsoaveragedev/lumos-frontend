import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import NotFound from "../../../components/NotFound";

const AdminLayout = lazy(() => import("../AdminLayout"));
const Overview = lazy(() => import("../Overview"));
const Queue = lazy(() => import("../queue/Queue"));
const Instructors = lazy(() => import("../instructors/Instructors"));
const Reports = lazy(() => import("../reports/Reports"));
const Payouts = lazy(() => import("../payouts/Payouts"));
const Settings = lazy(() => import("../settings/Settings"));

const adminRoutes: RouteObject[] = [
  {
    path: "admin",
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <Overview /> },
          { path: "queue", element: <Queue /> },
          { path: "instructors", element: <Instructors /> },
          { path: "reports", element: <Reports /> },
          { path: "payouts", element: <Payouts /> },
          { path: "settings", element: <Settings /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default adminRoutes;
