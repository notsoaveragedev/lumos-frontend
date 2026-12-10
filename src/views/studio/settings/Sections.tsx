import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LuBell,
  LuCheck,
  LuFileCheck,
  LuLandmark,
  LuMail,
  LuMoon,
  LuPause,
  LuPlay,
} from "react-icons/lu";
import Toggle from "../../../components/Toggle";
import HoldButton from "../../settings/components/HoldButton";
import { Field, Panel } from "../../settings/components/ui";
import { money, nextPayout } from "../earnings/data";
import {
  currencies,
  events,
  replyWindows,
  type Channel,
  type EventId,
  type StudioPrefs,
} from "./data";

interface Props {
  prefs: StudioPrefs;
  set: (patch: Partial<StudioPrefs>) => void;
}

const Pills = <T extends string>({
  options,
  value,
  onChange,
  id,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  id: string;
}) => (
  <div className="flex flex-wrap gap-1 rounded-2xl bg-bg-grey p-1">
    {options.map((o) => (
      <button
        key={o}
        type="button"
        aria-pressed={value === o}
        onClick={() => onChange(o)}
        className={`relative flex-1 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium transition-colors ${value === o ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`}
      >
        {value === o && (
          <motion.span
            layoutId={id}
            className="absolute inset-0 rounded-xl bg-white shadow-sm ring-1 ring-lightborder"
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          />
        )}
        <span className="relative">{o}</span>
      </button>
    ))}
  </div>
);

const Row = ({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) => (
  <div className="flex items-center justify-between gap-4 py-3.5">
    <div className="min-w-0">
      <p className="text-sm font-medium text-text-primary">{title}</p>
      <p className="text-xs text-text-muted">{note}</p>
    </div>
    {children}
  </div>
);

export const PayoutsSection = ({ prefs, set }: Props) => (
  <div className="grid gap-6">
    <section className="relative isolate overflow-hidden rounded-[22px] bg-black-primary p-6 text-white">
      <div className="absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-primary/40 blur-3xl" />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs text-white/55">Next payout</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
            {money(nextPayout.amount, true)}
          </p>
          <p className="mt-1 text-sm text-white/65">
            Lands on {nextPayout.date}
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3 ring-1 ring-white/10">
          <LuLandmark className="text-primary-light" size={20} />
          <div>
            <p className="text-sm font-medium">Bank ending {nextPayout.bank}</p>
            <p className="flex items-center gap-1 text-xs text-success">
              <LuCheck size={12} /> Verified
            </p>
          </div>
        </div>
      </div>
    </section>

    <Panel title="How you get paid" hint="Lumos keeps 15%. The rest is yours.">
      <div className="grid gap-5">
        <div>
          <p className="mb-2 text-xs font-medium text-text-secondary">
            Payout currency
          </p>
          <Pills
            id="currency"
            options={currencies}
            value={prefs.currency}
            onChange={(currency) => set({ currency })}
          />
        </div>
        <div className="divide-y divide-lightborder">
          <Row
            title="Schedule"
            note="Every month on the 15th, for the month before"
          >
            <span className="rounded-lg bg-bg-grey px-2.5 py-1 text-xs font-medium text-text-secondary">
              Monthly
            </span>
          </Row>
          <Row title="Tax form" note="W-8BEN, signed March 2, 2026">
            <span className="flex items-center gap-1.5 rounded-lg bg-success-bg px-2.5 py-1 text-xs font-medium text-success">
              <LuFileCheck size={13} /> On file
            </span>
          </Row>
        </div>
      </div>
    </Panel>
  </div>
);

const presets: {
  label: string;
  pick: (id: EventId) => Record<Channel, boolean>;
}[] = [
  { label: "Everything", pick: () => ({ email: true, push: true }) },
  {
    label: "Only urgent",
    pick: (id) => {
      const on = id === "question" || id === "critical" || id === "approval";
      return { email: on, push: on };
    },
  },
  { label: "Email only", pick: () => ({ email: true, push: false }) },
];

export const NotificationsSection = ({ prefs, set }: Props) => {
  const flip = (id: EventId, channel: Channel) =>
    set({
      notify: {
        ...prefs.notify,
        [id]: { ...prefs.notify[id], [channel]: !prefs.notify[id][channel] },
      },
    });
  const active = presets.find((p) =>
    events.every(
      (e) =>
        JSON.stringify(p.pick(e.id)) === JSON.stringify(prefs.notify[e.id]),
    ),
  )?.label;

  return (
    <div className="grid gap-6">
      <Panel
        title="Notifications"
        hint="Pick a starting point, then fine tune."
      >
        <div className="mb-5 flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={active === p.label}
              onClick={() =>
                set({
                  notify: Object.fromEntries(
                    events.map((e) => [e.id, p.pick(e.id)]),
                  ) as StudioPrefs["notify"],
                })
              }
              className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${active === p.label ? "bg-black-primary text-white" : "text-text-secondary ring-1 ring-lightborder hover:ring-primary/40"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_56px_56px] items-center text-sm">
          <span />
          <span
            className="flex justify-center pb-2 text-text-muted"
            title="Email"
          >
            <LuMail size={16} />
          </span>
          <span
            className="flex justify-center pb-2 text-text-muted"
            title="Push"
          >
            <LuBell size={16} />
          </span>
          {events.map((e) => (
            <div key={e.id} className="contents">
              <span className="border-t border-lightborder py-3 pr-2 text-text-primary">
                {e.label}
              </span>
              {(["email", "push"] as const).map((c) => {
                const on = prefs.notify[e.id][c];
                return (
                  <span
                    key={c}
                    className="flex h-full items-center justify-center border-t border-lightborder"
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      aria-label={`${e.label} by ${c}`}
                      onClick={() => flip(e.id, c)}
                      className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${on ? "bg-primary text-white" : "bg-bg-grey text-transparent ring-1 ring-lightborder hover:ring-primary/40"}`}
                    >
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            transition={{
                              type: "spring",
                              bounce: 0.5,
                              duration: 0.3,
                            }}
                          >
                            <LuCheck size={14} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Quiet hours">
        <Row
          title="Hold push alerts from 10 pm to 8 am"
          note="Anything that comes in waits for the morning."
        >
          <span className="flex items-center gap-3">
            <LuMoon
              className={prefs.quiet ? "text-primary" : "text-text-muted"}
            />
            <Toggle
              on={prefs.quiet}
              onChange={(quiet) => set({ quiet })}
              label="Quiet hours"
            />
          </span>
        </Row>
      </Panel>
    </div>
  );
};

export const DefaultsSection = ({ prefs, set }: Props) => {
  const [confirming, setConfirming] = useState(false);
  const price = Number(prefs.price) || 0;

  return (
    <div className="grid gap-6">
      <Panel
        title="New course defaults"
        hint="Used every time you start a course. You can change them per course."
      >
        <div className="grid gap-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:items-end">
          <Field
            label="Starting price"
            prefix="$"
            inputMode="decimal"
            value={prefs.price}
            onChange={(e) =>
              set({ price: e.target.value.replace(/[^\d.]/g, "") })
            }
          />
          <p className="pb-3 text-sm text-text-muted">
            You keep{" "}
            <span className="font-semibold text-text-primary tabular-nums">
              {money(price * 0.85, true)}
            </span>{" "}
            from each sale
          </p>
        </div>
        <div className="mt-3 divide-y divide-lightborder">
          <Row
            title="Auto captions"
            note="Generate captions when a lesson is uploaded"
          >
            <Toggle
              on={prefs.captions}
              onChange={(captions) => set({ captions })}
              label="Auto captions"
            />
          </Row>
          <Row title="Level audio" note="Even out volume between lessons">
            <Toggle
              on={prefs.audio}
              onChange={(audio) => set({ audio })}
              label="Level audio"
            />
          </Row>
          <Row
            title="Free first lesson"
            note="Let anyone watch lesson 1 before buying"
          >
            <Toggle
              on={prefs.preview}
              onChange={(preview) => set({ preview })}
              label="Free first lesson"
            />
          </Row>
        </div>
      </Panel>

      <Panel
        title="Reply promise"
        hint="Shown on your profile. Lumos nudges you before it runs out."
      >
        <Pills
          id="reply-window"
          options={replyWindows}
          value={prefs.replyWindow}
          onChange={(replyWindow) => set({ replyWindow })}
        />
      </Panel>

      <section
        className={`rounded-[22px] p-5 ring-1 transition-colors sm:p-6 ${prefs.paused ? "bg-warning-bg ring-warning/30" : "bg-white ring-lightborder"}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-base font-semibold text-text-primary">
              {prefs.paused ? <LuPause className="text-warning" /> : null}
              {prefs.paused
                ? "New enrollments are paused"
                : "Pause new enrollments"}
            </h2>
            <p className="mt-0.5 max-w-[52ch] text-sm text-text-muted">
              {prefs.paused
                ? "Your courses are hidden from search. Current learners keep full access."
                : "Taking a break? Current learners keep access, new ones see a waitlist."}
            </p>
          </div>
          {prefs.paused ? (
            <button
              type="button"
              onClick={() => set({ paused: false })}
              className="flex h-10 items-center gap-2 rounded-xl bg-black-primary px-4 text-sm font-medium text-white transition active:scale-[0.97]"
            >
              <LuPlay size={14} /> Resume
            </button>
          ) : confirming ? (
            <HoldButton
              label="Hold to pause"
              onDone={() => {
                set({ paused: true });
                setConfirming(false);
              }}
            />
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="h-10 rounded-xl px-4 text-sm font-medium text-text-primary ring-1 ring-lightborder transition hover:ring-warning/50"
            >
              Pause
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
