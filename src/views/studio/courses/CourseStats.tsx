import { LuStar } from "react-icons/lu";
import Card from "../../../components/console/Card";
import type { StudioCourse } from "../data";

const CourseStats = ({ course }: { course: StudioCourse }) => {
  const stats = [
    { label: "Students", value: course.students.toLocaleString("en-US") },
    {
      label: "Lifetime revenue",
      value: `$${course.revenue.toLocaleString("en-US")}`,
    },
    { label: "Finish the course", value: `${course.completion}%` },
    { label: "Refund rate", value: "1.4%" },
  ];

  return (
    <Card title="Numbers">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-xs text-text-muted">{s.label}</dt>
            <dd className="mt-1 text-xl font-semibold tabular-nums text-text-primary">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 flex items-center gap-2 border-t border-lightborder pt-4 text-sm text-text-secondary">
        <LuStar className="fill-warning text-warning" />
        <span className="font-semibold text-text-primary">
          {course.rating}
        </span>{" "}
        average rating
      </p>
    </Card>
  );
};

export default CourseStats;
