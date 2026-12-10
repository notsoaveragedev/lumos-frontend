import { useState } from "react";
import { motion } from "framer-motion";
import { LuLightbulb } from "react-icons/lu";
import Card from "../../../components/console/Card";
import { ease } from "../../../lib/motion";
import { syllabus } from "../../courses/data";
import { lessonViews, type StudioCourse } from "../data";

const Retention = ({ course }: { course: StudioCourse }) => {
  const [hovered, setHovered] = useState<number | null>(null);
  const views = lessonViews(course);
  const titles = syllabus("Design", course.lessons).flatMap((m) =>
    m.lessons.map((l) => l.title),
  );

  const drops = views.map((v, i) => (i === 0 ? 0 : 1 - v / views[i - 1]));
  const worst = drops.indexOf(Math.max(...drops));
  const sharp = drops[worst] > 0.1;
  const active = hovered ?? worst;

  return (
    <Card
      title="Who keeps watching"
      subtitle="Share of students who reached each lesson"
    >
      <div
        className="flex h-32 items-end gap-[3px]"
        onMouseLeave={() => setHovered(null)}
      >
        {views.map((v, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Lesson ${i + 1}: ${Math.round((v / course.students) * 100)}%`}
            onMouseEnter={() => setHovered(i)}
            onFocus={() => setHovered(i)}
            className="flex h-full flex-1 items-end"
          >
            <motion.span
              className={`block w-full rounded-t-[4px] transition-colors ${
                sharp && i === worst
                  ? "bg-error"
                  : i === active
                    ? "bg-primary"
                    : "bg-primary/35"
              }`}
              initial={{ height: 0 }}
              animate={{ height: `${(v / course.students) * 100}%` }}
              transition={{ delay: i * 0.02, duration: 0.6, ease: ease.out }}
            />
          </button>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-text-muted">
        <span>Lesson 1</span>
        <span>Lesson {views.length}</span>
      </div>

      <div className="mt-4 rounded-2xl bg-bg-grey p-3.5">
        <p className="text-xs text-text-muted">Lesson {active + 1}</p>
        <p className="truncate text-sm font-medium text-text-primary">
          {titles[active]}
        </p>
        <p className="mt-0.5 text-xs text-text-secondary">
          {views[active].toLocaleString("en-US")} watched,{" "}
          {Math.round((views[active] / course.students) * 100)}% of students
        </p>
      </div>

      <p className="mt-3 flex gap-2.5 text-xs leading-relaxed text-text-secondary">
        <LuLightbulb className="mt-0.5 shrink-0 text-primary" size={15} />
        {sharp
          ? `Lesson ${worst + 1} loses ${Math.round(drops[worst] * 100)}% of the people who reach it. A shorter cut or a split usually helps.`
          : "No lesson loses people sharply. Viewing stays steady through the course."}
      </p>
    </Card>
  );
};

export default Retention;
