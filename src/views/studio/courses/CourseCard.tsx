import { Link } from "react-router-dom";
import { LuArrowRight, LuCircleAlert, LuStar, LuUsers } from "react-icons/lu";
import GlowCard from "../../../components/fx/GlowCard";
import CourseCover from "../components/CourseCover";
import { statusStyle, weeklyRevenue, type StudioCourse } from "../data";

const REVIEW_STEPS = ["Submitted", "Reviewing", "Decision"];

const Sparkline = ({ values }: { values: number[] }) => {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map(
      (v, i) =>
        `${(i / (values.length - 1)) * 100},${30 - ((v - min) / (max - min || 1)) * 26}`,
    )
    .join(" ");
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-8 w-24">
      <polyline
        points={points}
        fill="none"
        stroke="#6b66de"
        strokeWidth={1.75}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const ActionLink = ({ to, children }: { to: string; children: string }) => (
  <Link
    to={to}
    className="relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover"
  >
    {children} <LuArrowRight />
  </Link>
);

const StatusBody = ({ course }: { course: StudioCourse }) => {
  if (course.status === "live") {
    const weeks = weeklyRevenue(course);
    return (
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-3 text-xs text-text-secondary">
            <span className="flex items-center gap-1">
              <LuUsers size={13} /> {course.students.toLocaleString("en-US")}
            </span>
            <span className="flex items-center gap-1">
              <LuStar size={13} className="fill-warning text-warning" />{" "}
              {course.rating}
            </span>
            <span>{course.completion}% finish</span>
          </p>
          <p className="mt-2 text-lg font-semibold tabular-nums text-text-primary">
            ${weeks.reduce((a, b) => a + b, 0).toLocaleString("en-US")}
            <span className="ml-1.5 text-xs font-normal text-text-muted">
              last 12 weeks
            </span>
          </p>
        </div>
        <Sparkline values={weeks} />
      </div>
    );
  }

  if (course.status === "review") {
    return (
      <ol className="flex items-center gap-2">
        {REVIEW_STEPS.map((step, i) => (
          <li key={step} className="flex flex-1 flex-col gap-1.5">
            <span
              className={`h-1.5 rounded-full ${i < 2 ? "bg-pending" : "bg-bg-grey"} ${i === 1 ? "animate-pulse" : ""}`}
            />
            <span
              className={`text-[11px] ${i < 2 ? "font-medium text-text-primary" : "text-text-muted"}`}
            >
              {step}
            </span>
          </li>
        ))}
      </ol>
    );
  }

  if (course.status === "changes") {
    return (
      <div>
        <ul className="space-y-1.5">
          {course.reviewNotes?.map((note) => (
            <li
              key={note}
              className="flex items-center gap-2 text-xs text-text-secondary"
            >
              <LuCircleAlert className="shrink-0 text-error" size={13} /> {note}
            </li>
          ))}
        </ul>
        <div className="mt-3">
          <ActionLink to="/studio/approvals">Fix and resubmit</ActionLink>
        </div>
      </div>
    );
  }

  const uploaded = course.uploaded ?? course.lessons;
  return (
    <div>
      <div className="h-1.5 overflow-hidden rounded-full bg-bg-grey">
        <div
          className="h-full rounded-full bg-warning"
          style={{ width: `${(uploaded / course.lessons) * 100}%` }}
        />
      </div>
      <div className="mt-3">
        <ActionLink to="/studio/new">Continue the draft</ActionLink>
      </div>
    </div>
  );
};

const CourseCard = ({ course }: { course: StudioCourse }) => {
  const status = statusStyle[course.status];

  return (
    <GlowCard
      radius={22}
      className="h-full w-full transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-26px_rgba(107,102,222,0.6)]"
      innerClassName="flex flex-col"
    >
      <div className="aspect-[16/9] overflow-hidden">
        <CourseCover
          src={course.image}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[11px]">
          <span
            className={`rounded-md px-2 py-0.5 font-semibold ${status.className}`}
          >
            {status.label}
          </span>
          <span className="truncate text-text-muted">{course.update}</span>
        </div>
        <h2 className="mt-3 text-base font-semibold text-text-primary">
          <Link
            to={`/studio/courses/${course.id}`}
            className="after:absolute after:inset-0"
          >
            {course.title}
          </Link>
        </h2>
        <p className="mt-1 line-clamp-2 text-sm text-text-secondary">
          {course.promise}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          {course.lessons} lessons, ${course.price}
        </p>
        <div className="mt-auto pt-5">
          <div className="border-t border-lightborder pt-4">
            <StatusBody course={course} />
          </div>
        </div>
      </div>
    </GlowCard>
  );
};

export default CourseCard;
