import { lazy } from "react";
import type { RouteObject } from "react-router-dom";

const Courses = lazy(() => import("../Courses"));
const CourseDetail = lazy(() => import("../CourseDetail"));

const coursesRoutes: RouteObject[] = [
  {
    path: "courses",
    element: <Courses />,
  },
  {
    path: "courses/:id",
    element: <CourseDetail />,
  },
];

export default coursesRoutes;
