import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuCircleAlert,
  LuEye,
  LuFileText,
  LuPaperclip,
  LuPlus,
  LuRefreshCw,
  LuTrash2,
  LuX,
} from "react-icons/lu";
import { uid, type DraftLesson } from "../draft";
import type { Uploads } from "../useUploads";
import { MAX_RESOURCE, bytes, clock, hasFiles } from "../video";

const iconButton =
  "flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition";

interface UploadRowProps {
  lesson: DraftLesson;
  number: number;
  uploads: Uploads;
}

const Thumb = ({ lesson }: { lesson: DraftLesson }) => {
  const video = lesson.video;
  const uploading = video && video.progress < 1;

  if (!video)
    return (
      <span
        className={`flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-xl border border-dashed text-[11px] font-semibold transition-colors ${
          lesson.error
            ? "border-error/40 bg-error-bg text-error"
            : "border-primary/40 bg-primary-light/60 text-primary group-hover/thumb:bg-primary-light"
        }`}
      >
        {lesson.error ? <LuCircleAlert size={16} /> : <LuPlus size={16} />}
        {lesson.error ? "Try again" : "Add video"}
      </span>
    );

  return (
    <span className="relative block h-full w-full overflow-hidden rounded-xl bg-black-primary">
      {video.thumb && (
        <img src={video.thumb} alt="" className="h-full w-full object-cover" />
      )}
      {uploading ? (
        <>
          <span className="absolute inset-0 flex items-center justify-center bg-black-primary/55 text-xs font-semibold tabular-nums text-white">
            {Math.round(video.progress * 100)}%
          </span>
          <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
            <span
              className="block h-full origin-left bg-primary transition-transform duration-150"
              style={{ transform: `scaleX(${video.progress})` }}
            />
          </span>
        </>
      ) : (
        <>
          <span className="absolute bottom-1 right-1 rounded bg-black-primary/75 px-1 text-[10px] font-semibold tabular-nums text-white">
            {clock(video.duration)}
          </span>
          <span className="absolute inset-0 flex items-center justify-center bg-black-primary/60 text-white opacity-0 transition-opacity group-hover/thumb:opacity-100">
            <LuRefreshCw size={15} />
          </span>
        </>
      )}
    </span>
  );
};

const UploadRow = ({ lesson, number, uploads }: UploadRowProps) => {
  const videoInput = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [open, setOpen] = useState(false);
  const [resourceError, setResourceError] = useState("");
  const video = lesson.video;
  const uploading = !!video && video.progress < 1;

  const addResources = (files: FileList | null) => {
    const list = [...(files ?? [])];
    const tooBig = list.filter((f) => f.size > MAX_RESOURCE);
    setResourceError(
      tooBig.length ? `${tooBig[0].name} is over 50 MB, so we skipped it.` : "",
    );
    const fresh = list
      .filter((f) => f.size <= MAX_RESOURCE)
      .map((f) => ({ id: uid(), name: f.name, size: f.size }));
    uploads.patch(lesson.id, (l) => ({
      ...l,
      resources: [...l.resources, ...fresh],
    }));
  };

  const status = lesson.error ? (
    <span className="text-error">{lesson.error}</span>
  ) : !video ? (
    "No video yet. Drop a file on this row."
  ) : uploading ? (
    <span className="text-primary">
      Uploading {Math.round(video.progress * 100)}% of {bytes(video.size)}
    </span>
  ) : (
    <>
      {clock(video.duration)}, {video.name}
    </>
  );

  return (
    <motion.li
      layout="position"
      onDragOver={(e) => {
        if (!hasFiles(e)) return;
        e.preventDefault();
        e.stopPropagation();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        if (!hasFiles(e)) return;
        e.preventDefault();
        e.stopPropagation();
        setOver(false);
        const file = e.dataTransfer.files[0];
        if (file) uploads.start(lesson.id, file);
      }}
      className={`rounded-2xl bg-white ring-1 transition ${
        over
          ? "scale-[1.01] ring-2 ring-primary shadow-[0_16px_40px_-16px_rgba(107,102,222,0.6)]"
          : "ring-lightborder"
      }`}
    >
      <div className="flex items-center gap-3 p-2.5 sm:gap-4">
        <button
          type="button"
          aria-label={
            video
              ? `Replace video for lesson ${number}`
              : `Add video for lesson ${number}`
          }
          onClick={() => videoInput.current?.click()}
          className="group/thumb h-[45px] w-20 shrink-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-[54px] sm:w-24"
        >
          <Thumb lesson={lesson} />
        </button>
        <input
          ref={videoInput}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) uploads.start(lesson.id, file);
            e.target.value = "";
          }}
        />

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-text-primary">
            <span className="mr-2 text-xs tabular-nums text-text-muted">
              {number}
            </span>
            {lesson.title || (
              <span className="text-text-muted">Untitled lesson</span>
            )}
          </p>
          <p className="mt-0.5 truncate text-xs text-text-muted">{status}</p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-pressed={lesson.preview}
            title="Anyone can watch this lesson before buying"
            onClick={() =>
              uploads.patch(lesson.id, (l) => ({ ...l, preview: !l.preview }))
            }
            className={`${iconButton} ${
              lesson.preview
                ? "bg-primary-light text-primary"
                : "text-text-muted hover:bg-bg-grey hover:text-text-primary"
            }`}
          >
            <LuEye size={14} />
            <span className="hidden md:inline">Free preview</span>
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-label={`Files for lesson ${number}`}
            onClick={() => setOpen((o) => !o)}
            className={`${iconButton} ${
              open || lesson.resources.length
                ? "text-primary hover:bg-primary-light"
                : "text-text-muted hover:bg-bg-grey hover:text-text-primary"
            }`}
          >
            <LuPaperclip size={14} />
            {lesson.resources.length > 0 && (
              <span>{lesson.resources.length}</span>
            )}
          </button>
          {(video || lesson.error) && (
            <button
              type="button"
              aria-label={
                uploading
                  ? `Cancel upload for lesson ${number}`
                  : `Remove video for lesson ${number}`
              }
              onClick={() => uploads.remove(lesson.id)}
              className={`${iconButton} text-text-muted hover:bg-error-bg hover:text-error`}
            >
              {uploading || lesson.error ? (
                <LuX size={14} />
              ) : (
                <LuTrash2 size={14} />
              )}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mx-2.5 mb-2.5 rounded-xl bg-bg-grey/70 p-3">
              <p className="mb-2 text-xs font-medium text-text-secondary">
                Files learners can download with this lesson
              </p>
              <ul className="flex flex-wrap gap-2">
                <AnimatePresence initial={false}>
                  {lesson.resources.map((r) => (
                    <motion.li
                      key={r.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex max-w-full items-center gap-2 rounded-lg bg-white py-1.5 pl-2.5 pr-1.5 text-xs ring-1 ring-lightborder"
                    >
                      <LuFileText className="shrink-0 text-primary" size={14} />
                      <span className="truncate text-text-primary">
                        {r.name}
                      </span>
                      <span className="shrink-0 text-text-muted">
                        {bytes(r.size)}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${r.name}`}
                        onClick={() =>
                          uploads.patch(lesson.id, (l) => ({
                            ...l,
                            resources: l.resources.filter((x) => x.id !== r.id),
                          }))
                        }
                        className="rounded p-0.5 text-text-muted hover:text-error"
                      >
                        <LuX size={12} />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
                <li>
                  <label className="flex h-[30px] cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-primary/40 px-2.5 text-xs font-semibold text-primary transition hover:bg-white focus-within:ring-2 focus-within:ring-primary/40">
                    <LuPlus size={12} /> Attach slides, PDFs or project files
                    <input
                      type="file"
                      multiple
                      className="sr-only"
                      onChange={(e) => {
                        addResources(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </li>
              </ul>
              {resourceError && (
                <p className="mt-2 text-xs text-error">{resourceError}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
};

export default UploadRow;
