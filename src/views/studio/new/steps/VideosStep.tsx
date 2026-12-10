import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { LuCloudUpload, LuLayers } from "react-icons/lu";
import ProgressRing from "../../../../components/fx/ProgressRing";
import {
  allLessons,
  newLesson,
  uid,
  videoCount,
  type DraftLesson,
  type StepProps,
} from "../draft";
import type { Uploads } from "../useUploads";
import { byName, hasFiles, isVideo, titleFromFile } from "../video";
import UploadRow from "./UploadRow";
import { StepHeader } from "./ui";

interface VideosStepProps extends StepProps {
  uploads: Uploads;
  goTo: (step: number) => void;
}

const VideosStep = ({
  draft,
  update,
  onFocusField,
  uploads,
  goTo,
}: VideosStepProps) => {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const lessons = allLessons(draft);
  const uploaded = videoCount(draft);
  const inFlight = lessons.filter(
    (l) => l.video && l.video.progress < 1,
  ).length;

  const addMany = (list: FileList | null) => {
    const files = [...(list ?? [])].filter(isVideo).sort(byName);
    if (!files.length) return;

    const free = lessons.filter((l) => !l.video);
    const pairs: [DraftLesson, File][] = [];
    const extra: DraftLesson[] = [];
    files.forEach((file, i) => {
      const target = free[i];
      if (target) pairs.push([target, file]);
      else {
        const lesson = newLesson(titleFromFile(file.name));
        extra.push(lesson);
        pairs.push([lesson, file]);
      }
    });

    const named = new Map(pairs.map(([l, f]) => [l.id, titleFromFile(f.name)]));
    const modules = draft.modules.length
      ? draft.modules
      : [{ id: uid(), title: "Module 1", lessons: [] }];
    update({
      modules: modules.map((m, i) => ({
        ...m,
        lessons: [
          ...m.lessons.map((l) =>
            !l.title.trim() && named.get(l.id)
              ? { ...l, title: named.get(l.id)! }
              : l,
          ),
          ...(i === modules.length - 1 ? extra : []),
        ],
      })),
    });
    pairs.forEach(([lesson, file]) => uploads.start(lesson.id, file));
  };

  return (
    <div
      className="grid grid-cols-[minmax(0,1fr)] gap-7"
      onFocus={() => onFocusField("curriculum")}
      onBlur={() => onFocusField()}
    >
      <StepHeader
        title="Upload your lessons"
        text="Drop every recording at once and we match them to lessons in file name order. Nothing is visible to learners until a reviewer approves it."
      />

      <motion.div
        onDragOver={(e) => {
          if (!hasFiles(e)) return;
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node))
            setOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          addMany(e.dataTransfer.files);
        }}
        animate={{ scale: over ? 1.015 : 1 }}
        className={`relative grid items-center gap-5 overflow-hidden rounded-[22px] border-2 border-dashed p-5 transition-colors grid-cols-[minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_auto] sm:p-6 ${
          over
            ? "border-primary bg-primary-light"
            : "border-primary/30 bg-white"
        }`}
      >
        <div className="flex items-center gap-4">
          <motion.span
            animate={over ? { y: [0, -5, 0] } : { y: 0 }}
            transition={over ? { repeat: Infinity, duration: 0.9 } : undefined}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_12px_28px_-12px_rgba(107,102,222,0.9)]"
          >
            <LuCloudUpload size={24} />
          </motion.span>
          <div>
            <p className="text-[15px] font-semibold text-text-primary">
              {over ? "Let go to start uploading" : "Drop all your videos here"}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
              Empty lessons fill first, extra files become new lessons. MP4, MOV
              or WebM, up to 4 GB each.{" "}
              <button
                type="button"
                onClick={() => input.current?.click()}
                className="font-semibold text-primary underline-offset-2 hover:underline"
              >
                Browse files
              </button>
            </p>
          </div>
          <input
            ref={input}
            type="file"
            accept="video/*"
            multiple
            className="hidden"
            onChange={(e) => {
              addMany(e.target.files);
              e.target.value = "";
            }}
          />
        </div>

        {lessons.length > 0 && (
          <div className="flex items-center gap-3 sm:justify-end">
            <ProgressRing
              progress={uploaded / lessons.length}
              size={56}
              stroke={6}
              barClassName={
                uploaded === lessons.length
                  ? "stroke-success"
                  : "stroke-primary"
              }
            >
              <span className="text-xs font-semibold tabular-nums text-text-primary">
                {Math.round((uploaded / lessons.length) * 100)}%
              </span>
            </ProgressRing>
            <p className="text-xs leading-relaxed text-text-secondary">
              <span className="block text-sm font-semibold text-text-primary">
                {uploaded} of {lessons.length} lessons
              </span>
              {inFlight ? `${inFlight} uploading now` : "have a video"}
            </p>
          </div>
        )}
      </motion.div>

      {draft.modules.length === 0 ? (
        <div className="rounded-[22px] bg-white p-6 text-center ring-1 ring-lightborder">
          <LuLayers className="mx-auto text-primary" size={20} />
          <p className="mt-3 text-sm font-medium text-text-primary">
            No lessons planned yet
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            Drop your videos above and we will create the lessons, or plan them
            first.
          </p>
          <button
            type="button"
            onClick={() => goTo(2)}
            className="mt-4 h-9 rounded-xl bg-primary-light px-4 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
          >
            Plan the curriculum
          </button>
        </div>
      ) : (
        draft.modules.map((m, mi) => {
          const offset = draft.modules
            .slice(0, mi)
            .reduce((n, x) => n + x.lessons.length, 0);
          return (
            <section key={m.id}>
              <h3 className="mb-3 flex items-baseline gap-2 text-sm font-semibold text-text-primary">
                <span className="text-xs font-semibold text-primary">
                  Module {mi + 1}
                </span>
                {m.title || "Untitled module"}
              </h3>
              <ol className="grid grid-cols-[minmax(0,1fr)] gap-2">
                {m.lessons.map((l, li) => (
                  <UploadRow
                    key={l.id}
                    lesson={l}
                    number={offset + li + 1}
                    uploads={uploads}
                  />
                ))}
              </ol>
            </section>
          );
        })
      )}
    </div>
  );
};

export default VideosStep;
