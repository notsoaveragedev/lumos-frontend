import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuCircleCheck } from "react-icons/lu";

interface UndoToastProps {
  message: string | null;
  onUndo: () => void;
}

const UndoToast = ({ message, onUndo }: UndoToastProps) =>
  createPortal(
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: "spring", bounce: 0.25, duration: 0.45 }}
          className="fixed bottom-6 left-1/2 z-[1000] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-black-primary py-2.5 pl-4 pr-2.5 text-sm text-white shadow-[0_20px_40px_-16px_rgba(20,20,20,.6)]"
        >
          <LuCircleCheck className="text-success" />
          <span className="max-w-[220px] truncate">{message}</span>
          <button
            type="button"
            onClick={onUndo}
            className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold transition-colors hover:bg-white/20"
          >
            Undo
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );

export default UndoToast;
