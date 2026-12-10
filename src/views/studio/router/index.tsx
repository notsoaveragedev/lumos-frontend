import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import ComingSoon from "../../../components/console/ComingSoon";

const StudioLayout = lazy(() => import("../StudioLayout"));
const Overview = lazy(() => import("../Overview"));
const Courses = lazy(() => import("../courses/Courses"));
const CourseDetail = lazy(() => import("../courses/CourseDetail"));
const NewCourse = lazy(() => import("../new/NewCourse"));

const studioRoutes: RouteObject[] = [
  {
    path: "studio",
    element: <StudioLayout />,
    children: [
      { index: true, element: <Overview /> },
      { path: "courses", element: <Courses /> },
      { path: "courses/:id", element: <CourseDetail /> },
      { path: "new", element: <NewCourse /> },
      { path: "*", element: <ComingSoon backTo="/studio" /> },
    ],
  },
];

export default studioRoutes;
