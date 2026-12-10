import { AnimatePresence, motion } from "framer-motion";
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
import {
  LuGripVertical,
  LuLayers,
  LuPlus,
  LuRotateCcw,
  LuTrash2,
} from "react-icons/lu";
import {
  duration,
  lessonCount,
  newLesson,
  shapes,
  totalMinutes,
  uid,
  type DraftLesson,
  type DraftModule,
  type StepProps,
} from "../draft";
import { StepHeader } from "./ui";

const ghostInput =
  "min-w-0 rounded-lg bg-transparent px-2 py-1.5 outline-none transition placeholder:text-text-muted hover:bg-bg-grey focus:bg-white focus:ring-2 focus:ring-primary/40";

interface RowProps {
  lesson: DraftLesson;
  number: number;
  onChange: (patch: Partial<DraftLesson>) => void;
  onRemove: () => void;
}

const LessonRow = ({ lesson, number, onChange, onRemove }: RowProps) => {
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
      className={`group flex items-center gap-2 rounded-xl bg-white py-1.5 pl-1.5 pr-2 ring-1 transition-shadow ${
        isDragging
          ? "relative z-10 shadow-[0_16px_40px_-12px_rgba(107,102,222,0.45)] ring-primary/40"
          : "ring-lightborder"
      }`}
    >
      <button
        type="button"
        aria-label={`Move lesson ${number}`}
        className="cursor-grab touch-none rounded-lg p-1.5 text-text-muted hover:text-primary active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <LuGripVertical size={15} />
      </button>
      <span className="hidden w-6 shrink-0 text-xs font-semibold tabular-nums text-text-muted sm:inline">
        {number}
      </span>
      <input
        aria-label={`Lesson ${number} title`}
        value={lesson.title}
        placeholder="Name this lesson"
        onChange={(e) => onChange({ title: e.target.value })}
        className={`${ghostInput} flex-1 text-sm ${lesson.title ? "text-text-primary" : ""}`}
      />
      <label className="flex shrink-0 items-center rounded-lg bg-bg-grey pr-2 text-xs text-text-muted focus-within:ring-2 focus-within:ring-primary/40">
        <input
          type="number"
          min={1}
          max={120}
          aria-label={`Lesson ${number} minutes`}
          value={lesson.minutes}
          onChange={(e) =>
            onChange({
              minutes: Math.min(120, Math.max(1, Number(e.target.value) || 1)),
            })
          }
          className="w-10 bg-transparent py-1.5 pl-2 text-right tabular-nums text-text-primary outline-none"
        />
        <span className="pl-1">min</span>
      </label>
      <button
        type="button"
        aria-label={`Delete lesson ${number}`}
        onClick={onRemove}
        className="rounded-lg p-1.5 text-text-muted opacity-100 transition hover:bg-error-bg hover:text-error sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
      >
        <LuTrash2 size={14} />
      </button>
    </li>
  );
};

const previews = shapes.map((s) => s.build());

const ShapePicker = ({
  onPick,
}: {
  onPick: (modules: DraftModule[]) => void;
}) => (
  <div className="grid gap-3 sm:grid-cols-3">
    {shapes.map((s, i) => (
      <motion.button
        key={s.id}
        type="button"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.06 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onPick(s.build())}
        className="group rounded-2xl bg-white p-5 text-left ring-1 ring-lightborder transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(107,102,222,0.5)] hover:ring-primary/40"
      >
        <span className="flex h-20 items-end gap-1.5" aria-hidden>
          {previews[i].map((m) => (
            <span key={m.id} className="flex flex-1 flex-col-reverse gap-1">
              {m.lessons.map((l) => (
                <span
                  key={l.id}
                  className="block rounded-[3px] bg-primary/25 transition-colors group-hover:bg-primary"
                  style={{ height: 4 + l.minutes / 4 }}
                />
              ))}
            </span>
          ))}
        </span>
        <span className="mt-4 block text-sm font-semibold text-text-primary">
          {s.label}
        </span>
        <span className="mt-1 block text-xs text-text-secondary">{s.hint}</span>
      </motion.button>
    ))}
  </div>
);

const CurriculumStep = ({ draft, update, onFocusField }: StepProps) => {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const modules = draft.modules;
  const setModules = (next: DraftModule[]) => update({ modules: next });
  const editModule = (id: string, fn: (m: DraftModule) => DraftModule) =>
    setModules(modules.map((m) => (m.id === id ? fn(m) : m)));

  const onDragEnd = (moduleId: string) => (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return;
    editModule(moduleId, (m) => {
      const from = m.lessons.findIndex((l) => l.id === e.active.id);
      const to = m.lessons.findIndex((l) => l.id === e.over!.id);
      return { ...m, lessons: arrayMove(m.lessons, from, to) };
    });
  };

  return (
    <div
      className="grid grid-cols-[minmax(0,1fr)] gap-7"
      onFocus={() => onFocusField("curriculum")}
      onBlur={() => onFocusField()}
    >
      <StepHeader
        title="Shape the course"
        text="Start from a shape, then rename and reorder. Short lessons finish more often, so aim for under 15 minutes each."
      />

      {modules.length === 0 ? (
        <ShapePicker
          onPick={(picked) =>
            setModules(
              picked.map((m, i) =>
                i === 0
                  ? {
                      ...m,
                      lessons: m.lessons.map((l, j) => ({
                        ...l,
                        preview: j === 0,
                      })),
                    }
                  : m,
              ),
            )
          }
        />
      ) : (
        <div className="grid gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-black-primary px-5 py-4 text-white">
            <p className="flex items-center gap-3 text-sm">
              <LuLayers className="text-primary-light" />
              <span>
                <span className="font-semibold">{modules.length} modules</span>
                <span className="text-white/60">
                  , {lessonCount(draft)} lessons,{" "}
                  {duration(totalMinutes(draft))}
                </span>
              </span>
            </p>
            <button
              type="button"
              onClick={() => setModules([])}
              className="flex items-center gap-1.5 text-xs font-medium text-white/70 transition hover:text-white"
            >
              <LuRotateCcw size={12} /> Pick another shape
            </button>
          </div>

          <AnimatePresence initial={false}>
            {modules.map((m, mi) => {
              const offset = modules
                .slice(0, mi)
                .reduce((n, x) => n + x.lessons.length, 0);
              return (
                <motion.section
                  key={m.id}
                  layout="position"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    scale: 0.98,
                    transition: { duration: 0.15 },
                  }}
                  className="rounded-[22px] bg-bg-grey/70 p-3 ring-1 ring-lightborder sm:p-4"
                >
                  <header className="mb-3 flex items-center gap-2">
                    <span className="rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-primary ring-1 ring-lightborder">
                      Module {mi + 1}
                    </span>
                    <input
                      aria-label={`Module ${mi + 1} title`}
                      value={m.title}
                      placeholder="Name this module"
                      onChange={(e) =>
                        editModule(m.id, (x) => ({
                          ...x,
                          title: e.target.value,
                        }))
                      }
                      className={`${ghostInput} flex-1 text-[15px] font-semibold text-text-primary`}
                    />
                    {modules.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Delete module ${mi + 1}`}
                        onClick={() =>
                          setModules(modules.filter((x) => x.id !== m.id))
                        }
                        className="rounded-lg p-1.5 text-text-muted transition hover:bg-error-bg hover:text-error"
                      >
                        <LuTrash2 size={14} />
                      </button>
                    )}
                  </header>

                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={onDragEnd(m.id)}
                  >
                    <SortableContext
                      items={m.lessons.map((l) => l.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <ol className="grid gap-2">
                        {m.lessons.map((l, li) => (
                          <LessonRow
                            key={l.id}
                            lesson={l}
                            number={offset + li + 1}
                            onChange={(patch) =>
                              editModule(m.id, (x) => ({
                                ...x,
                                lessons: x.lessons.map((y) =>
                                  y.id === l.id ? { ...y, ...patch } : y,
                                ),
                              }))
                            }
                            onRemove={() =>
                              editModule(m.id, (x) => ({
                                ...x,
                                lessons: x.lessons.filter((y) => y.id !== l.id),
                              }))
                            }
                          />
                        ))}
                      </ol>
                    </SortableContext>
                  </DndContext>

                  <button
                    type="button"
                    onClick={() =>
                      editModule(m.id, (x) => ({
                        ...x,
                        lessons: [...x.lessons, newLesson()],
                      }))
                    }
                    className="mt-2 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-primary/30 text-xs font-semibold text-primary transition hover:bg-white"
                  >
                    <LuPlus size={13} /> Add a lesson
                  </button>
                </motion.section>
              );
            })}
          </AnimatePresence>

          <button
            type="button"
            onClick={() =>
              setModules([
                ...modules,
                {
                  id: uid(),
                  title: "",
                  lessons: [newLesson()],
                },
              ])
            }
            className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-white text-sm font-semibold text-text-secondary ring-1 ring-lightborder transition hover:text-primary hover:ring-primary/30"
          >
            <LuPlus size={15} /> Add a module
          </button>
        </div>
      )}
    </div>
  );
};

export default CurriculumStep;
