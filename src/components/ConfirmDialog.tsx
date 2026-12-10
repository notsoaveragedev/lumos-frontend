import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import LumenRays from "./fx/LumenRays";
import Owl from "./fx/Owl";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  body: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

// A small "are you sure?" dialog with Ollie on top. Escape or a click outside cancels.
const ConfirmDialog = ({ open, title, body, confirmLabel, cancelLabel = "Stay", onConfirm, onClose }: ConfirmDialogProps) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[900] flex items-end justify-center p-4 sm:items-center">
          <motion.div
            className="absolute inset-0 bg-black-primary/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", bounce: 0.25, duration: 0.45 }}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-30px_rgba(20,20,20,0.5)]"
          >
            <div className="relative isolate flex h-28 items-end justify-center overflow-hidden bg-black-primary">
              <LumenRays tone="light" className="-z-10 left-1/2 top-0 h-full w-full -translate-x-1/2" intensity={0.6} />
              <Owl size={84} className="-mb-2" />
            </div>
            <div className="p-6 text-center">
              <h2 id="confirm-title" className="text-lg font-semibold text-text-primary">
                {title}
              </h2>
              <div className="mt-1.5 text-sm leading-relaxed text-text-secondary">{body}</div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  autoFocus
                  onClick={onClose}
                  className="rounded-xl py-2.5 text-sm font-medium text-text-primary ring-1 ring-lightborder transition hover:bg-bg-grey active:scale-[0.98]"
                >
                  {cancelLabel}
                </button>
                <button
                  type="button"
                  onClick={onConfirm}
                  className="rounded-xl bg-error py-2.5 text-sm font-medium text-white transition hover:bg-error/90 active:scale-[0.98]"
                >
                  {confirmLabel}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default ConfirmDialog;
