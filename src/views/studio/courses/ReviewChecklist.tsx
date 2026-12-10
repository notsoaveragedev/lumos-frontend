import { LuCheck } from "react-icons/lu";
import Card from "../../../components/console/Card";
import type { StudioCourse } from "../data";

const ReviewChecklist = ({ course }: { course: StudioCourse }) => {
  const uploaded = course.uploaded ?? course.lessons;
  const items = [
    { label: "Cover image", done: Boolean(course.image) },
    {
      label: `Every lesson uploaded (${uploaded} of ${course.lessons})`,
      done: uploaded === course.lessons,
    },
    { label: "Clean audio, no clipping", done: course.status === "review" },
    { label: "Captions on every lesson", done: course.status === "review" },
    { label: "Price set", done: true },
  ];
  const done = items.filter((i) => i.done).length;

  return (
    <Card title="Before review" subtitle={`${done} of ${items.length} ready`}>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-bg-grey">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${(done / items.length) * 100}%` }}
        />
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2.5 text-sm">
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                item.done ? "bg-primary text-white" : "ring-1 ring-border-dark"
              }`}
            >
              {item.done && <LuCheck size={12} />}
            </span>
            <span
              className={
                item.done
                  ? "text-text-secondary"
                  : "font-medium text-text-primary"
              }
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default ReviewChecklist;
