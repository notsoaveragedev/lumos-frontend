import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuLaptop, LuMonitor, LuSmartphone } from "react-icons/lu";
import ConfirmDialog from "../../../components/ConfirmDialog";
import { Panel } from "../components/ui";

const SESSIONS = [
  { id: "s1", device: "MacBook Pro", icon: LuLaptop, browser: "Chrome", place: "Mumbai, IN", seen: "Active now", current: true },
  { id: "s2", device: "iPhone 15", icon: LuSmartphone, browser: "Lumos app", place: "Mumbai, IN", seen: "2 hours ago", current: false },
  { id: "s3", device: "Windows PC", icon: LuMonitor, browser: "Firefox", place: "Delhi, IN", seen: "3 days ago", current: false },
];

// Devices signed in to the account. Others can be signed out one by one or all at once.
const SessionsSection = () => {
  const [sessions, setSessions] = useState(SESSIONS);
  const [confirmAll, setConfirmAll] = useState(false);
  const others = sessions.filter((s) => !s.current).length;

  return (
    <Panel title="Where you're signed in" hint={others ? `${others} other ${others === 1 ? "device" : "devices"}` : "Only this device"}>
      <ul className="space-y-2">
        <AnimatePresence initial={false}>
          {sessions.map((s) => (
            <motion.li
              key={s.id}
              layout
              exit={{ opacity: 0, x: 40, height: 0, marginTop: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex items-center gap-4 overflow-hidden rounded-2xl p-3.5 ring-1 ${s.current ? "bg-primary-light/50 ring-primary/15" : "ring-lightborder"}`}
            >
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-primary ring-1 ring-lightborder">
                <s.icon />
                {/* Live ping on this device */}
                {s.current && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
                    <span className="relative h-3 w-3 rounded-full bg-success ring-2 ring-white" />
                  </span>
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-text-primary">
                  {s.device} <span className="font-normal text-text-muted">on {s.browser}</span>
                </p>
                <p className="text-xs text-text-muted">
                  {s.place}, {s.current ? <span className="font-medium text-success">this device</span> : s.seen}
                </p>
              </div>
              {!s.current && (
                <button
                  type="button"
                  onClick={() => setSessions((list) => list.filter((x) => x.id !== s.id))}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-text-secondary ring-1 ring-lightborder transition hover:bg-error-bg hover:text-error hover:ring-error/20"
                >
                  Sign out
                </button>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {others > 0 && (
        <button type="button" onClick={() => setConfirmAll(true)} className="mt-4 text-sm font-medium text-error transition hover:text-error/80">
          Sign out of all other devices
        </button>
      )}

      <ConfirmDialog
        open={confirmAll}
        title="Sign out everywhere else?"
        body={`${others} ${others === 1 ? "device" : "devices"} will need to sign in again. This one stays signed in.`}
        confirmLabel="Sign them out"
        cancelLabel="Cancel"
        onConfirm={() => {
          setSessions((list) => list.filter((s) => s.current));
          setConfirmAll(false);
        }}
        onClose={() => setConfirmAll(false)}
      />
    </Panel>
  );
};

export default SessionsSection;
