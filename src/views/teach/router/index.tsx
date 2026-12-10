import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import ComingSoon from "../../../components/console/ComingSoon";

const TeachLayout = lazy(() => import("../TeachLayout"));
const Overview = lazy(() => import("../Overview"));

const teachRoutes: RouteObject[] = [
  {
    path: "teach",
    element: <TeachLayout />,
    children: [
      { index: true, element: <Overview /> },
      { path: "*", element: <ComingSoon backTo="/teach" /> },
    ],
  },
];

export default teachRoutes;
