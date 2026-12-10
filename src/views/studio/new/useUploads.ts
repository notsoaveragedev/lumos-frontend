import { useCallback, useEffect, useRef } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Draft, DraftLesson } from "./draft";
import { MAX_VIDEO, isVideo, readVideo } from "./video";

type Patch = (lesson: DraftLesson) => DraftLesson;

export const useUploads = (setDraft: Dispatch<SetStateAction<Draft>>) => {
  const timers = useRef(new Map<string, number>());
  const active = useRef(new Map<string, File>());

  useEffect(() => {
    const running = timers.current;
    return () => running.forEach((t) => clearInterval(t));
  }, []);

  const patch = useCallback(
    (id: string, fn: Patch) =>
      setDraft((d) => ({
        ...d,
        modules: d.modules.map((m) => ({
          ...m,
          lessons: m.lessons.map((l) => (l.id === id ? fn(l) : l)),
        })),
      })),
    [setDraft],
  );

  const stop = (id: string) => {
    clearInterval(timers.current.get(id));
    timers.current.delete(id);
  };

  const start = async (id: string, file: File) => {
    stop(id);
    active.current.set(id, file);
    const current = () => active.current.get(id) === file;
    const fail = (error: string) =>
      patch(id, (l) => ({ ...l, video: undefined, error }));

    if (!isVideo(file))
      return fail("That isn't a video. Try MP4, MOV or WebM.");
    if (file.size > MAX_VIDEO) return fail("Videos can be up to 4 GB.");

    patch(id, (l) => ({
      ...l,
      error: undefined,
      video: { name: file.name, size: file.size, duration: 0, progress: 0 },
    }));

    try {
      const meta = await readVideo(file);
      if (!current()) return;
      patch(id, (l) =>
        l.video
          ? {
              ...l,
              minutes: Math.max(1, Math.round(meta.duration / 60)),
              video: { ...l.video, ...meta },
            }
          : l,
      );
    } catch {
      if (current())
        fail("We couldn't read that file. Try exporting it as MP4.");
      return;
    }

    const total = Math.min(
      9000,
      Math.max(4500, (file.size / 4e6) * 1000) + Math.random() * 2500,
    );
    const begin = performance.now();
    const timer = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - begin) / total);
      const progress = t === 1 ? 1 : 1 - (1 - t) ** 1.7;
      patch(id, (l) =>
        l.video ? { ...l, video: { ...l.video, progress } } : l,
      );
      if (t === 1) stop(id);
    }, 140);
    timers.current.set(id, timer);
  };

  const remove = (id: string) => {
    stop(id);
    active.current.delete(id);
    patch(id, (l) => ({ ...l, video: undefined, error: undefined }));
  };

  return { start, remove, patch };
};

export type Uploads = ReturnType<typeof useUploads>;
