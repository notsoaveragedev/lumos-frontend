import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuX } from "react-icons/lu";

import { LESSON_VIDEO } from "../../../lib/media";

// The free preview lesson, played in a dialog. Escape or a click outside closes it.
const PreviewModal = ({ open, title, poster, onClose }: { open: boolean; title: string; poster: string; onClose: () => void }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[900] flex items-center justify-center p-4">
          <motion.div className="absolute inset-0 bg-black-primary/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Preview of ${title}`}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-black-primary shadow-[0_40px_100px_-30px_rgba(107,102,222,0.6)]"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-white">
              <div className="min-w-0">
                <p className="text-[11px] text-white/50">Free preview</p>
                <p className="truncate text-sm font-semibold">{title}: How this course works</p>
              </div>
              <button type="button" aria-label="Close preview" onClick={onClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white/70 transition hover:bg-white/10 hover:text-white">
                <LuX />
              </button>
            </div>
            <video poster={poster} controls autoPlay muted playsInline className="aspect-video w-full bg-black-primary">
              {LESSON_VIDEO.map((v) => (
                <source key={v.src} src={v.src} type={v.type} />
              ))}
            </video>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default PreviewModal;
