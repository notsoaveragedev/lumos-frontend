import { useState } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { LuCheck, LuGripVertical, LuUpload } from "react-icons/lu";
import Card from "../../../components/console/Card";
import Toggle from "../../../components/Toggle";
import { syllabus } from "../../courses/data";
import { lessonViews, type StudioCourse } from "../data";

interface Lesson {
  id: string;
  title: string;
  minutes: number;
  views: number;
  uploaded: boolean;
  published: boolean;
}

const buildModules = (course: StudioCourse) => {
  const views = lessonViews(course);
  const uploaded = course.uploaded ?? course.lessons;
  return syllabus("Design", course.lessons).map((m) => ({
    title: m.title,
    lessons: m.lessons.map<Lesson>((l) => ({
      id: `${course.id}-${l.number}`,
      title: l.title,
      minutes: l.minutes,
      views: views[l.number - 1],
      uploaded: l.number <= uploaded,
      published: l.number <= uploaded,
    })),
  }));
};

interface RowProps {
  lesson: Lesson;
  number: number;
  live: boolean;
  onPublish: (published: boolean) => void;
}

const LessonRow = ({ lesson, number, live, onPublish }: RowProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: lesson.id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`relative flex items-center gap-3 rounded-xl bg-white px-2 py-2.5 ${
        isDragging
          ? "z-10 shadow-[0_16px_32px_-16px_rgba(107,102,222,0.7)] ring-1 ring-primary/30"
          : "hover:bg-bg-grey"
      }`}
    >
      <button
        type="button"
        aria-label={`Reorder ${lesson.title}`}
        className="cursor-grab touch-none rounded-md p-1 text-text-muted hover:text-text-primary active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <LuGripVertical />
      </button>
      <span className="w-6 text-xs tabular-nums text-text-muted">{number}</span>
      <span
        className={`min-w-0 flex-1 ${lesson.published ? "" : "opacity-50"}`}
      >
        <span className="block truncate text-sm font-medium text-text-primary">
          {lesson.title}
        </span>
        <span className="block text-xs text-text-muted">
          {lesson.minutes} min
          {live &&
            lesson.published &&
            `, ${lesson.views.toLocaleString("en-US")} watched`}
        </span>
      </span>
      {!lesson.uploaded ? (
        <span className="flex items-center gap-1.5 rounded-lg bg-warning-bg px-2 py-1 text-[11px] font-semibold text-warning">
          <LuUpload size={12} /> No video yet
        </span>
      ) : live ? (
        <Toggle
          on={lesson.published}
          onChange={onPublish}
          label={`Publish ${lesson.title}`}
        />
      ) : (
        <span className="flex items-center gap-1.5 rounded-lg bg-success-bg px-2 py-1 text-[11px] font-semibold text-success">
          <LuCheck size={12} /> Ready
        </span>
      )}
    </li>
  );
};

const Curriculum = ({ course }: { course: StudioCourse }) => {
  const [modules, setModules] = useState(() => buildModules(course));
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const lessons = modules.flatMap((m) => m.lessons);
  const published = lessons.filter((l) => l.published).length;
  const numberOf = (id: string) => lessons.findIndex((l) => l.id === id) + 1;

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    setModules((all) =>
      all.map((m) => {
        const from = m.lessons.findIndex((l) => l.id === active.id);
        const to = m.lessons.findIndex((l) => l.id === over.id);
        return from < 0 || to < 0
          ? m
          : { ...m, lessons: arrayMove(m.lessons, from, to) };
      }),
    );
  };

  const setPublished = (id: string, value: boolean) =>
    setModules((all) =>
      all.map((m) => ({
        ...m,
        lessons: m.lessons.map((l) =>
          l.id === id ? { ...l, published: value } : l,
        ),
      })),
    );

  return (
    <Card
      title="Curriculum"
      subtitle={`${lessons.length} lessons, ${published} ${course.status === "live" ? "published" : "uploaded"}. Drag to reorder.`}
    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
      >
        <div className="space-y-5">
          {modules.map((m, i) => (
            <section key={m.title}>
              <h3 className="mb-1 flex items-baseline gap-2 px-2 text-sm font-semibold text-text-primary">
                <span className="text-xs font-medium text-text-muted">
                  Module {i + 1}
                </span>
                {m.title}
              </h3>
              <SortableContext
                items={m.lessons.map((l) => l.id)}
                strategy={verticalListSortingStrategy}
              >
                <ul>
                  {m.lessons.map((lesson) => (
                    <LessonRow
                      key={lesson.id}
                      lesson={lesson}
                      number={numberOf(lesson.id)}
                      live={course.status === "live"}
                      onPublish={(value) => setPublished(lesson.id, value)}
                    />
                  ))}
                </ul>
              </SortableContext>
            </section>
          ))}
        </div>
      </DndContext>
    </Card>
  );
};

export default Curriculum;
