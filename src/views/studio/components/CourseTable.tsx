import { Link } from "react-router-dom";
import { LuStar } from "react-icons/lu";
import Card from "../../../components/console/Card";
import { courses, statusStyle, totals } from "../data";
import CourseCover from "./CourseCover";

const columns = "md:grid-cols-[minmax(0,1fr)_110px_80px_120px_60px_90px]";

const CourseTable = () => (
  <Card
    title="Your courses"
    subtitle={`Top 5 of ${courses.length} courses, ${totals.live} live`}
    action={
      <Link
        to="/studio/courses"
        className="text-xs font-semibold text-primary hover:text-primary-hover"
      >
        Manage
      </Link>
    }
  >
    <div
      className={`hidden gap-4 px-3 pb-2 text-[11px] text-text-muted md:grid ${columns}`}
    >
      <span>Course</span>
      <span>Status</span>
      <span className="text-right">Students</span>
      <span>Completion</span>
      <span className="text-right">Rating</span>
      <span className="text-right">Revenue</span>
    </div>

    <ul className="space-y-1">
      {courses.slice(0, 5).map((course) => {
        const status = statusStyle[course.status];
        const live = course.status === "live";
        return (
          <li key={course.id}>
            <Link
              to={`/studio/courses/${course.id}`}
              className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 rounded-2xl p-3 transition-colors hover:bg-bg-grey ${columns}`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <CourseCover
                  src={course.image}
                  className="h-11 w-16 shrink-0 rounded-lg"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-text-primary">
                    {course.title}
                  </span>
                  <span className="block text-xs text-text-muted">
                    {course.lessons} lessons
                  </span>
                </span>
              </span>
              <span>
                <span
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold ${status.className}`}
                >
                  {status.label}
                </span>
              </span>
              <span className="hidden text-right text-sm tabular-nums text-text-primary md:block">
                {live ? course.students.toLocaleString("en-US") : "-"}
              </span>
              <span className="hidden items-center gap-2 md:flex">
                {live ? (
                  <>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-grey">
                      <span
                        className="block h-full rounded-full bg-primary"
                        style={{ width: `${course.completion}%` }}
                      />
                    </span>
                    <span className="w-8 text-right text-xs tabular-nums text-text-secondary">
                      {course.completion}%
                    </span>
                  </>
                ) : (
                  <span className="text-sm text-text-muted">-</span>
                )}
              </span>
              <span className="hidden items-center justify-end gap-1 text-sm tabular-nums text-text-primary md:flex">
                {course.rating ? (
                  <>
                    <LuStar className="fill-warning text-warning" size={13} />{" "}
                    {course.rating}
                  </>
                ) : (
                  <span className="text-text-muted">-</span>
                )}
              </span>
              <span className="hidden text-right text-sm font-medium tabular-nums text-text-primary md:block">
                {live ? `$${course.revenue.toLocaleString("en-US")}` : "-"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </Card>
);

export default CourseTable;
