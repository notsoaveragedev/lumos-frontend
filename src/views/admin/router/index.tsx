import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import ComingSoon from "../../../components/console/ComingSoon";
import NotFound from "../../../components/NotFound";

const AdminLayout = lazy(() => import("../AdminLayout"));
const Overview = lazy(() => import("../Overview"));
const Queue = lazy(() => import("../queue/Queue"));
const Instructors = lazy(() => import("../instructors/Instructors"));
const Reports = lazy(() => import("../reports/Reports"));
const Payouts = lazy(() => import("../payouts/Payouts"));

const upcoming = ["settings"];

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
          ...upcoming.map((path) => ({
            path,
            element: <ComingSoon backTo="/admin" />,
          })),
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default adminRoutes;
