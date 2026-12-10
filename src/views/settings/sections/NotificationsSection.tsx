import { motion } from "framer-motion";
import { LuAtSign, LuBell, LuBookOpen, LuFlame, LuMessageCircle, LuMoon, LuNewspaper, LuUsers } from "react-icons/lu";
import { Panel } from "../components/ui";
import Toggle from "../../../components/Toggle";
import type { Prefs, SetPrefs } from "../prefs";

const ITEMS = [
  { id: "replies", label: "Replies to your posts", icon: LuMessageCircle, important: true },
  { id: "mentions", label: "Someone mentions you", icon: LuAtSign, important: true },
  { id: "streak", label: "Streak reminders", icon: LuFlame, important: true },
  { id: "circles", label: "Study circle activity", icon: LuUsers, important: false },
  { id: "courses", label: "New lessons in your courses", icon: LuBookOpen, important: false },
  { id: "digest", label: "Weekly community digest", icon: LuNewspaper, important: false },
];

const PRESETS = [
  { id: "all", label: "Everything", pick: () => true },
  { id: "important", label: "Only important", pick: (i: (typeof ITEMS)[number]) => i.important },
  { id: "none", label: "Nothing", pick: () => false },
];

// One tap presets flip every switch, then each one can be fine tuned.
const NotificationsSection = ({ prefs, set }: { prefs: Prefs; set: SetPrefs }) => {
  const current = PRESETS.find((p) => ITEMS.every((i) => prefs.notify[i.id] === p.pick(i)))?.id ?? "custom";
  const applyPreset = (p: (typeof PRESETS)[number]) => set({ notify: Object.fromEntries(ITEMS.map((i) => [i.id, p.pick(i)])) });

  return (
    <div className="space-y-6">
      <Panel title="Notify me about" hint={current === "custom" ? "Custom mix" : undefined}>
        <div className="flex w-full rounded-2xl bg-bg-grey p-1 sm:w-fit">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`relative flex-1 rounded-xl px-4 py-2 text-sm font-medium transition-colors sm:flex-none ${current === p.id ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`}
            >
              {current === p.id && <motion.span layoutId="notify-preset" className="absolute inset-0 rounded-xl bg-white shadow-sm" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />}
              <span className="relative">{p.label}</span>
            </button>
          ))}
        </div>

        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {ITEMS.map((item) => {
            const on = prefs.notify[item.id];
            return (
              <li key={item.id} className={`flex items-center gap-3 rounded-2xl p-3 ring-1 transition-colors ${on ? "bg-primary-light/50 ring-primary/15" : "ring-lightborder"}`}>
                <motion.span
                  animate={{ rotate: on ? [0, -14, 10, 0] : 0 }}
                  transition={{ duration: 0.45 }}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? "bg-primary text-white" : "bg-bg-grey text-text-muted"}`}
                >
                  <item.icon />
                </motion.span>
                <span className="flex-1 text-sm font-medium text-text-primary">{item.label}</span>
                <Toggle label={item.label} on={on} onChange={(v) => set({ notify: { ...prefs.notify, [item.id]: v } })} />
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel title="Quiet hours">
        <div className="flex items-center gap-4">
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl transition-colors ${prefs.quietHours ? "bg-black-primary text-primary-light" : "bg-bg-grey text-text-muted"}`}>
            {prefs.quietHours ? <LuMoon /> : <LuBell />}
          </span>
          <div className="flex-1">
            <p className="text-sm font-medium text-text-primary">10 PM to 7 AM</p>
            <p className="text-xs text-text-muted">{prefs.quietHours ? "Notifications wait until morning." : "Notifications arrive any time."}</p>
          </div>
          <Toggle label="Quiet hours" on={prefs.quietHours} onChange={(v) => set({ quietHours: v })} />
        </div>
      </Panel>
    </div>
  );
};

export default NotificationsSection;
