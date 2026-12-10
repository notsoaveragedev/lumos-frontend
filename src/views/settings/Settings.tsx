import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  LuBell,
  LuCheck,
  LuGraduationCap,
  LuLaptop,
  LuShield,
  LuUser,
} from "react-icons/lu";
import ProgressRing from "../../components/fx/ProgressRing";
import { ease } from "../../lib/motion";
import { initialPrefs, type Prefs } from "./prefs";
import ProfileSection, { Avatar } from "./sections/ProfileSection";
import LearningSection from "./sections/LearningSection";
import NotificationsSection from "./sections/NotificationsSection";
import SecuritySection from "./sections/SecuritySection";
import SessionsSection from "./sections/SessionsSection";

const SECTIONS = [
  { id: "profile", label: "Profile", note: "Name, picture, bio", icon: LuUser },
  {
    id: "learning",
    label: "Learning",
    note: "Goal and schedule",
    icon: LuGraduationCap,
  },
  {
    id: "notifications",
    label: "Notifications",
    note: "What pings you",
    icon: LuBell,
  },
  {
    id: "security",
    label: "Security",
    note: "Password and 2FA",
    icon: LuShield,
  },
  {
    id: "sessions",
    label: "Devices",
    note: "Where you're signed in",
    icon: LuLaptop,
  },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

const Settings = () => {
  const [section, setSection] = useState<SectionId>("profile");
  const [prefs, setPrefs] = useState<Prefs>(initialPrefs);
  const [saved, setSaved] = useState<Prefs>(initialPrefs);
  const [justSaved, setJustSaved] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [strongPassword, setStrongPassword] = useState(false);

  const dirty = JSON.stringify(prefs) !== JSON.stringify(saved);
  const set = (patch: Partial<Prefs>) => setPrefs((p) => ({ ...p, ...patch }));

  const save = () => {
    setSaved(prefs);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1600);
  };

  // Account health: each finished item fills the ring a little more.
  const checks = [
    { label: "Email verified", done: true },
    { label: "Picture added", done: true },
    { label: "Daily goal set", done: true },
    { label: "Strong password", done: strongPassword },
    { label: "Two-factor on", done: twoFactor },
  ];
  const score = checks.filter((c) => c.done).length / checks.length;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex h-full flex-col bg-bg-grey">
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1180px] p-4 sm:p-6">
            <div className="mb-6 flex items-center gap-4">
              <Avatar id={saved.avatar} size={48} />
              <div className="min-w-0">
                <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
                  Settings
                </h1>
                <p className="truncate text-sm text-text-muted">
                  Signed in as {saved.email}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
              <aside className="min-w-0 space-y-4 lg:sticky lg:top-0 lg:self-start">
                {/* Section nav: a row of pills on mobile, a list on desktop */}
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
                            layoutId="settings-nav"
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
                          <span className="block text-sm font-medium">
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
                      <span className="text-sm font-semibold text-text-primary tabular-nums">
                        {Math.round(score * 100)}%
                      </span>
                    </ProgressRing>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        Account health
                      </p>
                      <p className="text-xs text-text-muted">
                        {score === 1
                          ? "All done. Nice."
                          : `${checks.length - checks.filter((c) => c.done).length} things left`}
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
                            onClick={() => setSection("security")}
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

              <main className="min-w-0 pb-24">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={section}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: ease.out }}
                  >
                    {section === "profile" && (
                      <ProfileSection prefs={prefs} set={set} />
                    )}
                    {section === "learning" && (
                      <LearningSection prefs={prefs} set={set} />
                    )}
                    {section === "notifications" && (
                      <NotificationsSection prefs={prefs} set={set} />
                    )}
                    {section === "security" && (
                      <SecuritySection
                        twoFactor={twoFactor}
                        setTwoFactor={setTwoFactor}
                        onPasswordChanged={() => setStrongPassword(true)}
                      />
                    )}
                    {section === "sessions" && <SessionsSection />}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>
          </div>
        </div>

        {/* Floating save bar: slides up when something changed */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center px-4">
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
