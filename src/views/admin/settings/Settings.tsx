import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { LuArrowRight, LuBellRing, LuCircleCheck } from "react-icons/lu";
import { admin } from "../data";
import { adminStore, useAdmin } from "../store";
import ChangeLog from "./ChangeLog";
import { labels, noticed, show, type Rules as RulesT } from "./data";
import Rules from "./Rules";
import Team from "./Team";

const TABS = ["Rules", "Team", "Change log"] as const;
type Tab = (typeof TABS)[number];

const Settings = () => {
  const state = useAdmin();
  const saved = state.rules;
  const [tab, setTab] = useState<Tab>("Rules");
  const [draft, setDraft] = useState(saved);
  const [flash, setFlash] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  const changes = (Object.keys(saved) as (keyof RulesT)[])
    .filter((k) => draft[k] !== saved[k])
    .map((k) => ({ key: k, from: show(k, saved[k]), to: show(k, draft[k]) }));
  const notice = changes.some((c) => noticed.includes(c.key));

  const set = (patch: Partial<RulesT>) => setDraft((d) => ({ ...d, ...patch }));

  const save = () => {
    adminStore.saveRules(
      draft,
      changes.map((c) => ({ ...c, who: admin.name, when: "Just now" })),
    );
    setFlash(true);
    setTimeout(() => setFlash(false), 2400);
  };

  const panel = (
    <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder">
      <h2 className="flex items-center justify-between text-sm font-semibold text-text-primary">
        Your changes
        {changes.length > 0 && (
          <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[11px] tabular-nums text-primary">
            {changes.length}
          </span>
        )}
      </h2>
      <AnimatePresence mode="popLayout" initial={false}>
        {flash ? (
          <motion.p
            key="flash"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-start gap-2 rounded-2xl bg-success-bg p-3 text-sm text-text-primary"
          >
            <LuCircleCheck size={16} className="mt-0.5 shrink-0 text-success" />
            Saved and added to the change log.
          </motion.p>
        ) : changes.length === 0 ? (
          <motion.p
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-sm text-text-muted"
          >
            Nothing changed yet. Edits show up here before anything goes live.
          </motion.p>
        ) : (
          <motion.ul key="list" className="mt-3 grid gap-2">
            <AnimatePresence initial={false}>
              {changes.map((c) => (
                <motion.li
                  key={c.key}
                  layout
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  className="rounded-2xl bg-bg-grey px-3 py-2.5"
                >
                  <p className="text-xs text-text-muted">{labels[c.key]}</p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-sm">
                    <span className="text-text-muted line-through">
                      {c.from}
                    </span>
                    <LuArrowRight size={12} className="text-text-muted" />
                    <span className="font-semibold text-text-primary">
                      {c.to}
                    </span>
                  </p>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {notice && !flash && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <span className="mt-3 flex items-start gap-2 text-xs text-text-secondary">
              <LuBellRing size={13} className="mt-0.5 shrink-0 text-warning" />
              Money rules change for instructors with 30 days notice. They are
              emailed today and it applies from Jan 10.
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-4 grid grid-cols-[auto_1fr] gap-2">
        <button
          type="button"
          disabled={!changes.length}
          onClick={() => setDraft(saved)}
          className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-text-secondary ring-1 ring-lightborder transition hover:bg-bg-grey disabled:opacity-40"
        >
          Discard
        </button>
        <button
          type="button"
          disabled={!changes.length}
          onClick={save}
          className="rounded-xl bg-black-primary py-2.5 text-sm font-semibold text-white transition active:scale-[0.98] disabled:bg-disabled-bg disabled:text-disabled"
        >
          {changes.length
            ? `Save ${changes.length} ${changes.length === 1 ? "change" : "changes"}`
            : "Save"}
        </button>
      </div>
    </section>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
              Settings
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              The rules every instructor and learner on Lumos runs on.
            </p>
          </div>
          <div className="flex gap-1 rounded-2xl bg-white p-1 ring-1 ring-lightborder">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-colors ${tab === t ? "text-white" : "text-text-secondary hover:text-text-primary"}`}
              >
                {tab === t && (
                  <motion.span
                    layoutId="admin-settings-tab"
                    className="absolute inset-0 rounded-xl bg-black-primary"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative whitespace-nowrap">
                  {t}
                  {t === "Rules" && changes.length > 0 && (
                    <span
                      className={`ml-1.5 tabular-nums ${tab === t ? "text-white/60" : "text-primary"}`}
                    >
                      {changes.length}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </header>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          {tab === "Rules" ? (
            <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <Rules draft={draft} saved={saved} set={set} />
              <aside
                ref={panelRef}
                className="pb-16 lg:sticky lg:top-6 lg:pb-0"
              >
                {panel}
              </aside>
            </div>
          ) : tab === "Change log" ? (
            <ChangeLog />
          ) : null}
        </motion.div>
        <div className={tab === "Team" ? "-mt-6" : "hidden"}>
          <Team />
        </div>

        <AnimatePresence>
          {tab === "Rules" && changes.length > 0 && (
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
              className="fixed inset-x-4 bottom-4 z-20 flex items-center justify-between gap-3 rounded-2xl bg-black-primary p-2 pl-4 text-white shadow-[0_18px_40px_-12px_rgba(20,20,20,0.45)] lg:hidden"
            >
              <button
                type="button"
                onClick={() =>
                  panelRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  })
                }
                className="text-sm font-medium"
              >
                {changes.length} unsaved{" "}
                {changes.length === 1 ? "change" : "changes"}{" "}
                <span className="text-white/60 underline underline-offset-2">
                  Review
                </span>
              </button>
              <button
                type="button"
                onClick={save}
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-text-primary active:scale-[0.98]"
              >
                Save
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default Settings;
