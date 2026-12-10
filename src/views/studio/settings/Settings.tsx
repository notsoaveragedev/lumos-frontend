import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  LuBell,
  LuCheck,
  LuSlidersHorizontal,
  LuUser,
  LuWallet,
} from "react-icons/lu";
import ProgressRing from "../../../components/fx/ProgressRing";
import { ease } from "../../../lib/motion";
import { initialPrefs, type StudioPrefs } from "./data";
import ProfileSection from "./ProfileSection";
import {
  DefaultsSection,
  NotificationsSection,
  PayoutsSection,
} from "./Sections";

const SECTIONS = [
  { id: "profile", label: "Profile", note: "What learners see", icon: LuUser },
  {
    id: "payouts",
    label: "Payouts",
    note: "Bank, currency, tax",
    icon: LuWallet,
  },
  {
    id: "notifications",
    label: "Notifications",
    note: "What pings you",
    icon: LuBell,
  },
  {
    id: "defaults",
    label: "Course defaults",
    note: "Price, captions, replies",
    icon: LuSlidersHorizontal,
  },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const Settings = () => {
  const location = useLocation();
  const linked = (): SectionId | undefined =>
    SECTIONS.find((s) => s.id === location.state?.tab)?.id;
  const [section, setSection] = useState<SectionId>(linked() ?? "profile");
  const [seenKey, setSeenKey] = useState(location.key);
  if (seenKey !== location.key) {
    setSeenKey(location.key);
    const tab = linked();
    if (tab) setSection(tab);
  }
  const [prefs, setPrefs] = useState(initialPrefs);
  const [saved, setSaved] = useState(initialPrefs);
  const [justSaved, setJustSaved] = useState(false);

  const dirty = JSON.stringify(prefs) !== JSON.stringify(saved);
  const set = (patch: Partial<StudioPrefs>) =>
    setPrefs((p) => ({ ...p, ...patch }));

  const save = () => {
    setSaved(prefs);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1600);
  };

  const checks: { label: string; done: boolean; go: SectionId }[] = [
    {
      label: "Headline written",
      done: saved.headline.trim().length > 10,
      go: "profile",
    },
    {
      label: "Bio over 100 characters",
      done: saved.bio.trim().length > 100,
      go: "profile",
    },
    {
      label: "Website linked",
      done: saved.website.trim().length > 3,
      go: "profile",
    },
    { label: "Auto captions on", done: saved.captions, go: "defaults" },
    {
      label: "Replies within 48 hours",
      done: saved.replyWindow !== "A week",
      go: "defaults",
    },
  ];
  const doneCount = checks.filter((c) => c.done).length;
  const score = doneCount / checks.length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[1400px] p-4 sm:p-6">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
            Settings
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Your public profile, how you get paid, and how Lumos works for you.
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="min-w-0 space-y-4 lg:sticky lg:top-6 lg:self-start">
            <nav className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:rounded-[22px] lg:bg-white lg:p-2 lg:ring-1 lg:ring-lightborder">
              {SECTIONS.map((s) => {
                const active = section === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSection(s.id)}
                    className={`relative flex shrink-0 items-center gap-3 rounded-2xl px-3 py-2 text-left transition-colors lg:py-2.5 ${active ? "text-white" : "bg-white text-text-secondary ring-1 ring-lightborder hover:text-text-primary lg:bg-transparent lg:ring-0 lg:hover:bg-bg-grey"}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="studio-settings-nav"
                        className="absolute inset-0 rounded-2xl bg-black-primary"
                        transition={{
                          type: "spring",
                          bounce: 0.2,
                          duration: 0.45,
                        }}
                      />
                    )}
                    <s.icon
                      className={`relative text-base ${active ? "text-primary-light" : ""}`}
                    />
                    <span className="relative">
                      <span className="block whitespace-nowrap text-sm font-medium">
                        {s.label}
                      </span>
                      <span
                        className={`hidden text-[11px] lg:block ${active ? "text-white/55" : "text-text-muted"}`}
                      >
                        {s.note}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>

            <section className="hidden rounded-[22px] bg-white p-5 ring-1 ring-lightborder lg:block">
              <div className="flex items-center gap-3">
                <ProgressRing
                  progress={score}
                  size={64}
                  stroke={6}
                  barClassName={
                    score === 1 ? "stroke-success" : "stroke-primary"
                  }
                >
                  <span className="text-sm font-semibold tabular-nums text-text-primary">
                    {Math.round(score * 100)}%
                  </span>
                </ProgressRing>
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    Profile strength
                  </p>
                  <p className="text-xs text-text-muted">
                    {score === 1
                      ? "Learners see the full picture"
                      : `${checks.length - doneCount} left to finish`}
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {checks.map((c) => (
                  <li
                    key={c.label}
                    className="flex items-center gap-2.5 text-xs"
                  >
                    <motion.span
                      animate={{ scale: c.done ? [1, 1.35, 1] : 1 }}
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] ${c.done ? "bg-success text-white" : "border border-dashed border-text-muted"}`}
                    >
                      {c.done && <LuCheck />}
                    </motion.span>
                    {c.done ? (
                      <span className="text-text-secondary">{c.label}</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSection(c.go)}
                        className="font-medium text-primary hover:underline"
                      >
                        {c.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </aside>

          <div className="min-w-0 pb-24">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={section}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: ease.out }}
              >
                {section === "profile" && (
                  <ProfileSection prefs={prefs} set={set} />
                )}
                {section === "payouts" && (
                  <PayoutsSection prefs={prefs} set={set} />
                )}
                {section === "notifications" && (
                  <NotificationsSection prefs={prefs} set={set} />
                )}
                {section === "defaults" && (
                  <DefaultsSection prefs={prefs} set={set} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="pointer-events-none sticky bottom-4 z-10 -mt-16 flex h-12 justify-center">
          <AnimatePresence>
            {(dirty || justSaved) && (
              <motion.div
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 80, opacity: 0 }}
                transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-black-primary py-2 pl-4 pr-2 text-sm text-white shadow-[0_20px_40px_-16px_rgba(20,20,20,0.6)]"
              >
                {dirty ? (
                  <>
                    <span className="whitespace-nowrap">Unsaved changes</span>
                    <button
                      type="button"
                      onClick={() => setPrefs(saved)}
                      className="rounded-xl px-3 py-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
                    >
                      Reset
                    </button>
                    <button
                      type="button"
                      onClick={save}
                      className="rounded-xl bg-primary px-4 py-1.5 font-medium transition hover:bg-primary-hover active:scale-[0.97]"
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <span className="flex items-center gap-2 py-1.5 pr-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success text-xs">
                      <LuCheck />
                    </span>
                    Changes saved
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Settings;
