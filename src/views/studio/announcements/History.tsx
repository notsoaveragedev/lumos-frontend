import { AnimatePresence, motion } from "framer-motion";
import { LuBell, LuCalendarClock, LuInbox, LuMail } from "react-icons/lu";
import ProgressRing from "../../../components/fx/ProgressRing";
import type { Announcement, Channel } from "./data";

const icons: Record<Channel, typeof LuMail> = {
  inapp: LuInbox,
  email: LuMail,
  push: LuBell,
};

const count = (n: number) => Math.round(n).toLocaleString("en-US");

const Badge = ({ item }: { item: Announcement }) => {
  if (item.status === "scheduled")
    return (
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-warning-bg text-warning">
        <LuCalendarClock size={22} />
      </span>
    );
  if (item.status === "sending" || item.opened === undefined)
    return (
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-light text-primary">
        <motion.span
          animate={
            item.status === "sending"
              ? { x: [0, 3, 0], y: [0, -3, 0] }
              : { x: 0, y: 0 }
          }
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          <LuMail size={22} />
        </motion.span>
      </span>
    );
  return (
    <ProgressRing progress={item.opened} size={56} stroke={5}>
      <span className="text-xs font-semibold tabular-nums text-text-primary">
        {Math.round(item.opened * 100)}%
      </span>
    </ProgressRing>
  );
};

const History = ({ items }: { items: Announcement[] }) => (
  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
    <header className="mb-4">
      <h2 className="text-[15px] font-semibold text-text-primary">
        Sent and scheduled
      </h2>
      <p className="mt-0.5 text-xs text-text-muted">
        The ring shows how many people opened it.
      </p>
    </header>
    <ol className="grid grid-cols-[minmax(0,1fr)] gap-2">
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.li
            key={item.id}
            layout
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 overflow-hidden rounded-2xl p-3 ring-1 ring-lightborder sm:grid-cols-[auto_minmax(0,1fr)_auto]"
          >
            <Badge item={item} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-text-primary">
                {item.title}
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
                <span>
                  To {item.audience}, {item.date}
                </span>
                <span className="flex gap-1.5">
                  {item.channels.map((c) => {
                    const Icon = icons[c];
                    return <Icon key={c} size={13} />;
                  })}
                </span>
              </p>
            </div>
            <div className="col-start-2 -mt-1 flex gap-6 sm:col-start-auto sm:mt-0 sm:text-right">
              {item.status === "scheduled" ? (
                <p className="text-xs text-warning">
                  <span className="block text-sm font-semibold">
                    {count(item.reach)}
                  </span>
                  will get it
                </p>
              ) : item.status === "sending" ? (
                <p className="text-xs text-primary">
                  <span className="block text-sm font-semibold">Sending</span>
                  to {count(item.reach)}
                </p>
              ) : item.opened === undefined ? (
                <p className="text-xs text-text-muted">
                  <span className="block text-sm font-semibold text-text-primary">
                    {count(item.reach)}
                  </span>
                  delivered
                </p>
              ) : (
                <>
                  <p className="text-xs text-text-muted">
                    <span className="block text-sm font-semibold text-text-primary">
                      {count(item.reach * item.opened)}
                    </span>
                    opened
                  </p>
                  <p className="text-xs text-text-muted">
                    <span className="block text-sm font-semibold text-text-primary">
                      {count(item.reach * (item.clicked ?? 0))}
                    </span>
                    clicked
                  </p>
                </>
              )}
            </div>
            {item.status === "sending" && (
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary"
              />
            )}
          </motion.li>
        ))}
      </AnimatePresence>
    </ol>
  </section>
);

export default History;
