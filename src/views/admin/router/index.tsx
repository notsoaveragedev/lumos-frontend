import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import ComingSoon from "../../../components/console/ComingSoon";
import NotFound from "../../../components/NotFound";

const AdminLayout = lazy(() => import("../AdminLayout"));
const Overview = lazy(() => import("../Overview"));

const upcoming = ["queue", "instructors", "reports", "payouts", "settings"];

const adminRoutes: RouteObject[] = [
  {
    path: "admin",
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <Overview /> },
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
