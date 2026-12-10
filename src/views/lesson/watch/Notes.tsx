import { useEffect, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuClock, LuTrash2 } from "react-icons/lu";
import { clock } from "./time";

interface Note {
  id: number;
  at: number; // seconds into the video
  lesson: number;
  text: string;
}

// Notes pinned to a moment in the video. Click the time to jump back there. Saved per course.
const Notes = ({ courseId, lesson, videoRef }: { courseId: string; lesson: number; videoRef: RefObject<HTMLVideoElement | null> }) => {
  const key = `lumos.notes.${courseId}`;
  const [notes, setNotes] = useState<Note[]>(() => JSON.parse(localStorage.getItem(key) ?? "[]"));
  const [draft, setDraft] = useState("");

  useEffect(() => localStorage.setItem(key, JSON.stringify(notes)), [key, notes]);

  const mine = notes.filter((n) => n.lesson === lesson);

  const add = () => {
    if (!draft.trim()) return;
    setNotes((all) => [...all, { id: Date.now(), at: videoRef.current?.currentTime ?? 0, lesson, text: draft.trim() }]);
    setDraft("");
  };

  return (
    <div>
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="Write a note. It's pinned to the current moment."
          aria-label="New note"
          className="h-11 min-w-0 flex-1 rounded-xl bg-bg-grey px-3.5 text-sm text-text-primary ring-1 ring-transparent outline-none placeholder:text-text-muted focus:bg-white focus:ring-primary"
        />
        <button type="button" onClick={add} disabled={!draft.trim()} className="rounded-xl bg-primary px-4 text-sm font-medium text-white transition enabled:hover:bg-primary-hover disabled:opacity-40">
          Save
        </button>
      </div>

      {mine.length === 0 ? (
        <p className="mt-6 text-center text-sm text-text-muted">No notes for this lesson yet. Pause on anything worth remembering and jot it down.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          <AnimatePresence initial={false}>
            {mine
              .slice()
              .sort((a, b) => a.at - b.at)
              .map((n) => (
                <motion.li
                  key={n.id}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  className="group flex items-start gap-3 rounded-xl p-3 ring-1 ring-lightborder"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (videoRef.current) videoRef.current.currentTime = n.at;
                    }}
                    className="flex shrink-0 items-center gap-1 rounded-md bg-primary-light px-2 py-0.5 text-xs font-semibold text-primary tabular-nums transition hover:bg-primary hover:text-white"
                  >
                    <LuClock /> {clock(n.at)}
                  </button>
                  <p className="min-w-0 flex-1 text-sm text-text-primary">{n.text}</p>
                  <button
                    type="button"
                    aria-label="Delete note"
                    onClick={() => setNotes((all) => all.filter((x) => x.id !== n.id))}
                    className="text-text-muted opacity-0 transition hover:text-error group-hover:opacity-100 focus:opacity-100"
                  >
                    <LuTrash2 />
                  </button>
                </motion.li>
              ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
};

export default Notes;
