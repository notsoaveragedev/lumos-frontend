import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuBadgeCheck,
  LuBell,
  LuCheck,
  LuCheckCheck,
  LuLandmark,
  LuSettings,
  LuShoppingBag,
  LuTrophy,
} from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { notes, type Note, type NoteKind } from "../notifications";
import { studio, useStudio } from "../store";

const tiles: Partial<Record<NoteKind, { icon: typeof LuBell; tile: string }>> =
  {
    sale: { icon: LuShoppingBag, tile: "bg-success-bg text-success" },
    approval: { icon: LuBadgeCheck, tile: "bg-error-bg text-error" },
    payout: { icon: LuLandmark, tile: "bg-primary-light text-primary" },
    milestone: { icon: LuTrophy, tile: "bg-warning-bg text-warning" },
  };

type Filter = "all" | "unread";

const StudioBell = () => {
  const state = useStudio();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const root = useRef<HTMLDivElement>(null);

  const done = (n: Note) =>
    (n.questionId !== undefined && !!state.answers[n.questionId]) ||
    (n.kind === "approval" && state.typographyStage > 0);
  const isRead = (n: Note) => state.readNotes.includes(n.id) || done(n);
  const unread = notes.filter((n) => !isRead(n));
  const shown = filter === "all" ? notes : unread;

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) =>
      root.current?.contains(e.target as Node) || setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const go = (n: Note) => {
    studio.read([n.id]);
    setOpen(false);
    navigate(
      n.path,
      n.questionId ? { state: { question: n.questionId } } : undefined,
    );
  };

  return (
    <div ref={root} className="sm:relative">
      <button
        type="button"
        aria-label={`Notifications, ${unread.length} unread`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${open ? "bg-primary-light text-primary" : "text-text-secondary hover:bg-bg-grey hover:text-black-primary"}`}
      >
        <motion.span
          key={unread.length}
          animate={unread.length ? { rotate: [0, -14, 12, -8, 0] } : {}}
          transition={{ duration: 0.6 }}
          className="flex"
        >
          <LuBell size={19} />
        </motion.span>
        <AnimatePresence>
          {unread.length > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-error px-1 text-[10px] font-semibold tabular-nums text-white ring-2 ring-white"
            >
              {unread.length}
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Notifications"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-3 top-[60px] z-40 origin-top-right overflow-hidden rounded-[22px] bg-white shadow-[0_30px_80px_-24px_rgba(40,36,110,0.4)] ring-1 ring-lightborder sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[400px]"
          >
            <div className="flex items-center justify-between gap-3 px-5 pt-4">
              <h2 className="text-base font-semibold text-text-primary">
                Notifications
              </h2>
              <button
                type="button"
                disabled={!unread.length}
                onClick={() => studio.read(notes.map((n) => n.id))}
                className="flex items-center gap-1.5 text-xs font-medium text-primary transition hover:text-primary-hover disabled:text-text-muted"
              >
                <LuCheckCheck size={14} /> Mark all read
              </button>
            </div>

            <div className="mx-5 mt-3 flex gap-1 rounded-xl bg-bg-grey p-1">
              {(["all", "unread"] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`relative flex-1 rounded-lg py-1.5 text-xs font-medium capitalize transition-colors ${filter === f ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`}
                >
                  {filter === f && (
                    <motion.span
                      layoutId="bell-filter"
                      className="absolute inset-0 rounded-lg bg-white shadow-sm ring-1 ring-lightborder"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.35,
                      }}
                    />
                  )}
                  <span className="relative">
                    {f}
                    {f === "unread" &&
                      unread.length > 0 &&
                      ` (${unread.length})`}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-2 max-h-[min(440px,calc(100dvh-220px))] overflow-y-auto px-2 pb-2">
              {shown.length === 0 ? (
                <div className="flex flex-col items-center px-6 py-8 text-center">
                  <Owl size={84} />
                  <p className="mt-2 text-sm font-semibold text-text-primary">
                    You're all caught up
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    New questions, sales and reviews land here.
                  </p>
                </div>
              ) : (
                (["Today", "Earlier"] as const).map((group) => {
                  const items = shown.filter(
                    (n) => n.today === (group === "Today"),
                  );
                  if (!items.length) return null;
                  return (
                    <section key={group}>
                      <p className="px-3 pb-1 pt-3 text-[11px] font-medium text-text-muted">
                        {group}
                      </p>
                      <ul>
                        {items.map((n) => {
                          const read = isRead(n);
                          const look = tiles[n.kind];
                          return (
                            <motion.li key={n.id} layout="position">
                              <button
                                type="button"
                                onClick={() => go(n)}
                                className={`flex w-full gap-3 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-bg-grey ${read ? "" : "bg-primary-light/40"}`}
                              >
                                {n.who ? (
                                  <PeepAvatar seed={n.who} size={36} />
                                ) : look ? (
                                  <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${look.tile}`}
                                  >
                                    <look.icon size={16} />
                                  </span>
                                ) : null}
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm leading-snug text-text-primary">
                                    {n.who && (
                                      <span className="font-semibold">
                                        {n.who}{" "}
                                      </span>
                                    )}
                                    {n.text}
                                  </span>
                                  {n.detail && (
                                    <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-text-muted">
                                      {n.detail}
                                    </span>
                                  )}
                                  <span className="mt-1.5 flex items-center gap-2 text-[11px] text-text-muted">
                                    {n.time}
                                    {done(n) && (
                                      <span className="flex items-center gap-1 font-medium text-success">
                                        <LuCheck size={11} />
                                        {n.kind === "approval"
                                          ? "Resubmitted"
                                          : "Answered"}
                                      </span>
                                    )}
                                  </span>
                                </span>
                                {!read && (
                                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                                )}
                              </button>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </section>
                  );
                })
              )}
            </div>

            <Link
              to="/studio/settings"
              state={{ tab: "notifications" }}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 border-t border-lightborder py-3 text-xs font-medium text-text-secondary transition hover:bg-bg-grey hover:text-text-primary"
            >
              <LuSettings size={13} /> Notification settings
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudioBell;
