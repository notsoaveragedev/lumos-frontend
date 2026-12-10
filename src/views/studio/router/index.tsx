import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import ComingSoon from "../../../components/console/ComingSoon";

const StudioLayout = lazy(() => import("../StudioLayout"));
const Overview = lazy(() => import("../Overview"));
const Courses = lazy(() => import("../courses/Courses"));
const CourseDetail = lazy(() => import("../courses/CourseDetail"));
const NewCourse = lazy(() => import("../new/NewCourse"));
const Students = lazy(() => import("../students/Students"));
const Questions = lazy(() => import("../questions/Questions"));
const Announcements = lazy(() => import("../announcements/Announcements"));
const Approvals = lazy(() => import("../approvals/Approvals"));
const Earnings = lazy(() => import("../earnings/Earnings"));
const NotFound = lazy(() => import("../NotFound"));

const upcoming = ["approvals", "earnings", "reviews", "settings"];

const studioRoutes: RouteObject[] = [
  {
    path: "studio",
    children: [
      {
        element: <StudioLayout />,
        children: [
          { index: true, element: <Overview /> },
          { path: "courses", element: <Courses /> },
          { path: "courses/:id", element: <CourseDetail /> },
          { path: "new", element: <NewCourse /> },
          { path: "students", element: <Students /> },
          { path: "questions", element: <Questions /> },
          { path: "announcements", element: <Announcements /> },
          { path: "approvals", element: <Approvals /> },
          { path: "earnings", element: <Earnings /> },
          ...upcoming.map((path) => ({
            path,
            element: <ComingSoon backTo="/studio" />,
          })),
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default studioRoutes;
