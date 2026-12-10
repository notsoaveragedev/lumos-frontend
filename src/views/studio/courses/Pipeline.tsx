import { Fragment } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { LuChevronRight } from "react-icons/lu";
import CourseCover from "../components/CourseCover";
import { courses, type CourseStatus } from "../data";

export type Filter = "all" | CourseStatus;

const STAGES: { key: Filter; label: string; hint: string }[] = [
  { key: "all", label: "All courses", hint: "Everything you teach" },
  { key: "draft", label: "Drafts", hint: "Not visible yet" },
  { key: "review", label: "In review", hint: "Decision within 48h" },
  { key: "changes", label: "Changes asked", hint: "Waiting on you" },
  { key: "live", label: "Live", hint: "Earning right now" },
];

interface PipelineProps {
  value: Filter;
  onChange: (filter: Filter) => void;
}

const Pipeline = ({ value, onChange }: PipelineProps) => (
  <LayoutGroup id="course-pipeline">
    <div className="scrollbar-hide -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="flex min-w-max items-stretch gap-1 rounded-[22px] bg-white p-1.5 ring-1 ring-lightborder lg:min-w-0">
        {STAGES.map((stage, i) => {
          const items = courses.filter(
            (c) => stage.key === "all" || c.status === stage.key,
          );
          const active = value === stage.key;
          const urgent = stage.key === "changes" && items.length > 0;

          return (
            <Fragment key={stage.key}>
              {i > 1 && (
                <LuChevronRight className="shrink-0 self-center text-text-muted" />
              )}
              <button
                type="button"
                onClick={() => onChange(stage.key)}
                aria-pressed={active}
                className={`relative flex min-w-44 flex-1 flex-col rounded-[17px] p-4 text-left transition-colors ${
                  active ? "text-white" : "hover:bg-bg-grey"
                } ${i === 0 ? "mr-2" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="pipeline-active"
                    className="absolute inset-0 rounded-[17px] bg-black-primary shadow-[0_16px_32px_-18px_rgba(20,20,20,0.8)]"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                  />
                )}
                <span className="relative flex items-center justify-between gap-3">
                  <span
                    className={`whitespace-nowrap text-xs font-medium ${active ? "text-white/70" : "text-text-secondary"}`}
                  >
                    {stage.label}
                  </span>
                  <span className="flex -space-x-2">
                    {items.slice(0, 3).map((c) => (
                      <CourseCover
                        key={c.id}
                        src={c.image}
                        className={`h-6 w-6 rounded-md ring-2 ${active ? "ring-black-primary" : "ring-white"}`}
                      />
                    ))}
                  </span>
                </span>
                <span className="relative mt-3 text-3xl font-semibold leading-none tracking-tight tabular-nums">
                  {items.length}
                </span>
                <span
                  className={`relative mt-2 text-[11px] ${
                    urgent
                      ? "font-semibold text-error"
                      : active
                        ? "text-white/55"
                        : "text-text-muted"
                  }`}
                >
                  {stage.hint}
                </span>
              </button>
            </Fragment>
          );
        })}
      </div>
    </div>
  </LayoutGroup>
);

export default Pipeline;
