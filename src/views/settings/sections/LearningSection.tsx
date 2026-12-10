import { AnimatePresence, motion } from "framer-motion";
import { LuMoon, LuSun, LuSunrise } from "react-icons/lu";
import Owl from "../../../components/fx/Owl";
import { Panel } from "../components/ui";
import type { Prefs, SetPrefs } from "../prefs";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const TIMES = [
  { id: "morning", label: "Morning", note: "6 to 11 AM", icon: LuSunrise },
  { id: "afternoon", label: "Afternoon", note: "12 to 5 PM", icon: LuSun },
  { id: "night", label: "Night", note: "7 to 11 PM", icon: LuMoon },
] as const;

const goalNote = (m: number) =>
  m <= 15 ? "Small and steady. Great for building the habit." : m <= 40 ? "A solid daily habit." : m <= 60 ? "Ambitious. Ollie approves." : "Big goal. Remember to take breaks.";

const hours = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60 ? `${m % 60}m` : ""}` : `${m}m`).trim();

// Daily goal, study days and preferred time of day.
const LearningSection = ({ prefs, set }: { prefs: Prefs; set: SetPrefs }) => {
  const studyDays = prefs.days.filter(Boolean).length;

  return (
    <div className="space-y-6">
      <Panel title="Daily goal" hint="Lumos plans your lessons and streak reminders around this.">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Owl size={88} className="hidden shrink-0 sm:block" />
          <div className="flex-1">
            <div className="flex items-baseline gap-2">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={prefs.goal}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  className="text-5xl font-semibold tracking-tight text-text-primary tabular-nums"
                >
                  {prefs.goal}
                </motion.span>
              </AnimatePresence>
              <span className="text-sm text-text-muted">minutes a day</span>
            </div>
            <p className="mt-1 text-sm text-text-secondary">{goalNote(prefs.goal)}</p>
            <input
              type="range"
              min={5}
              max={90}
              step={5}
              value={prefs.goal}
              aria-label="Minutes a day"
              onChange={(e) => set({ goal: Number(e.target.value) })}
              style={{ backgroundSize: `${((prefs.goal - 5) / 85) * 100}% 100%` }}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-bg-grey bg-linear-to-r from-primary to-primary bg-no-repeat accent-primary [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_0_2px_#6b66de,0_4px_10px_rgba(107,102,222,0.4)]"
            />
            <div className="mt-1.5 flex justify-between text-[11px] text-text-muted">
              <span>5m</span>
              <span>90m</span>
            </div>
          </div>
        </div>
      </Panel>

      <div className="grid gap-6 md:grid-cols-2">
        <Panel title="Study days" hint={`${studyDays} days, about ${hours(prefs.goal * studyDays)} a week`}>
          <div className="flex justify-between gap-1.5">
            {DAYS.map((d, i) => (
              <motion.button
                key={i}
                type="button"
                whileTap={{ scale: 0.85 }}
                aria-pressed={prefs.days[i]}
                aria-label={["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i]}
                onClick={() => set({ days: prefs.days.map((on, j) => (j === i ? !on : on)) })}
                className={`flex aspect-square flex-1 items-center justify-center rounded-xl text-sm font-semibold transition-colors ${
                  prefs.days[i] ? "bg-primary text-white" : "bg-bg-grey text-text-muted hover:text-text-primary"
                }`}
              >
                {d}
              </motion.button>
            ))}
          </div>
        </Panel>

        <Panel title="Best time to study">
          <div className="grid grid-cols-3 gap-2">
            {TIMES.map((t) => {
              const active = prefs.time === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => set({ time: t.id })}
                  className={`relative flex flex-col items-start rounded-2xl p-3 text-left transition-colors ${active ? "text-white" : "bg-bg-grey text-text-primary hover:bg-primary-light"}`}
                >
                  {active && <motion.span layoutId="study-time" className="absolute inset-0 rounded-2xl bg-black-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />}
                  <t.icon className={`relative text-lg ${active ? "text-primary-light" : "text-primary"}`} />
                  <span className="relative mt-3 text-sm font-medium">{t.label}</span>
                  <span className={`relative text-[11px] ${active ? "text-white/55" : "text-text-muted"}`}>{t.note}</span>
                </button>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
};

export default LearningSection;
