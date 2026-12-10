import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  LuBell,
  LuCalendarClock,
  LuCheck,
  LuInbox,
  LuMail,
  LuSend,
  LuUsers,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { Counter } from "../new/steps/ui";
import Preview from "./Preview";
import History from "./History";
import {
  audiences,
  channels,
  history,
  liveCourses,
  templates,
  whens,
  type Announcement,
  type Channel,
  type When,
} from "./data";

const channelIcon: Record<Channel, IconType> = {
  inapp: LuInbox,
  email: LuMail,
  push: LuBell,
};

const field =
  "w-full rounded-xl bg-white px-4 text-text-primary ring-1 ring-border/70 outline-none transition placeholder:text-text-muted hover:ring-border-dark/70 focus:shadow-[0_0_0_4px_rgba(107,102,222,0.12)] focus:ring-primary/60";

const Rolling = ({ value }: { value: number }) => {
  const spring = useSpring(value, { stiffness: 110, damping: 20 });
  const text = useTransform(spring, (v) =>
    Math.round(v).toLocaleString("en-US"),
  );
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
};

const Announcements = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audienceId, setAudienceId] = useState("everyone");
  const [courseId, setCourseId] = useState(liveCourses[1].id);
  const [picked, setPicked] = useState<Channel[]>(["inapp", "email"]);
  const [when, setWhen] = useState<When>("now");
  const [items, setItems] = useState(history);
  const [sent, setSent] = useState(false);

  const audience = audiences.find((a) => a.id === audienceId)!;
  const course = liveCourses.find((c) => c.id === courseId)!;
  const reach = audienceId === "course" ? course.students : audience.reach;
  const whenInfo = whens.find((w) => w.id === when)!;
  const ready = title.trim() && message.trim() && picked.length > 0;

  const toggle = (id: Channel) =>
    setPicked((list) =>
      list.includes(id)
        ? list.length > 1
          ? list.filter((c) => c !== id)
          : list
        : [...list, id],
    );

  const send = () => {
    if (!ready) return;
    const id = Math.max(...items.map((a) => a.id)) + 1;
    const item: Announcement = {
      id,
      title: title.trim(),
      message: message.trim(),
      audience: audienceId === "course" ? course.title : audience.label,
      channels: picked,
      date: when === "now" ? "just now" : `${whenInfo.label}, 9 am`,
      status: when === "now" ? "sending" : "scheduled",
      reach,
    };
    setItems((list) => [item, ...list]);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setTitle("");
      setMessage("");
    }, 1600);
    if (when === "now")
      setTimeout(
        () =>
          setItems((list) =>
            list.map((a) => (a.id === id ? { ...a, status: "sent" } : a)),
          ),
        2600,
      );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-6 p-4 sm:p-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px]">
            Announcements
          </h1>
          <p className="mt-1 max-w-xl text-sm text-text-secondary">
            One message, sent to exactly the learners who need it. Your last one
            was opened by 68% of people.
          </p>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="grid gap-7 rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-7">
            <div className="grid gap-3">
              <p className="text-sm font-semibold text-text-primary">Who</p>
              <div
                role="radiogroup"
                aria-label="Audience"
                className="grid gap-2 sm:grid-cols-2"
              >
                {audiences.map((a) => {
                  const on = a.id === audienceId;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setAudienceId(a.id)}
                      className={`relative flex items-start gap-3 rounded-2xl p-3.5 text-left transition ${
                        on
                          ? "bg-primary-light/60 ring-2 ring-primary"
                          : "ring-1 ring-lightborder hover:ring-primary/30"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ring-2 transition ${
                          on ? "bg-primary ring-primary" : "ring-border"
                        }`}
                      >
                        {on && (
                          <motion.span
                            layoutId="audience-dot"
                            className="h-1.5 w-1.5 rounded-full bg-white"
                          />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-text-primary">
                          {a.label}
                        </span>
                        <span className="block truncate text-xs text-text-muted">
                          {a.hint}
                        </span>
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-text-secondary">
                        {(a.id === "course"
                          ? course.students
                          : a.reach
                        ).toLocaleString("en-US")}
                      </span>
                    </button>
                  );
                })}
              </div>
              <AnimatePresence initial={false}>
                {audienceId === "course" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {liveCourses.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setCourseId(c.id)}
                          className={`h-8 rounded-lg px-3 text-xs font-medium transition ${
                            c.id === courseId
                              ? "bg-black-primary text-white"
                              : "bg-bg-grey text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          {c.title}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="grid gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="ann-title"
                  className="text-sm font-semibold text-text-primary"
                >
                  What
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {templates.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => {
                        setTitle(t.title);
                        setMessage(t.message);
                      }}
                      className="h-7 rounded-lg bg-bg-grey px-2.5 text-xs font-medium text-text-secondary transition hover:bg-primary-light hover:text-primary"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative">
                <input
                  id="ann-title"
                  value={title}
                  maxLength={80}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="A new lesson just went live"
                  className={`${field} h-12 pr-16 font-medium`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Counter value={title.length} max={60} />
                </span>
              </div>
              <div className="relative">
                <textarea
                  rows={5}
                  value={message}
                  maxLength={400}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Say what changed and what to do next. Two or three sentences is plenty."
                  aria-label="Message"
                  className={`${field} resize-none py-3 pb-8 leading-relaxed`}
                />
                <span className="absolute bottom-3 right-4">
                  <Counter value={message.length} max={280} />
                </span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="grid content-start gap-3">
                <p className="text-sm font-semibold text-text-primary">How</p>
                <div className="flex flex-wrap gap-2">
                  {channels.map((c) => {
                    const on = picked.includes(c.id);
                    const Icon = channelIcon[c.id];
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="switch"
                        aria-checked={on}
                        onClick={() => toggle(c.id)}
                        className={`flex h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-medium transition active:scale-[0.97] ${
                          on
                            ? "bg-black-primary text-white"
                            : "text-text-secondary ring-1 ring-lightborder hover:text-text-primary"
                        }`}
                      >
                        <Icon size={15} /> {c.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="grid content-start gap-3">
                <p className="text-sm font-semibold text-text-primary">When</p>
                <div className="flex flex-wrap gap-2">
                  {whens.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWhen(w.id)}
                      className={`h-10 rounded-xl px-3.5 text-sm font-medium transition ${
                        when === w.id
                          ? "bg-primary-light text-primary ring-1 ring-primary/40"
                          : "text-text-secondary ring-1 ring-lightborder hover:text-text-primary"
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-text-muted">{whenInfo.note}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-lightborder pt-6">
              <p className="flex items-center gap-2 text-sm text-text-secondary">
                <LuUsers className="text-primary" />
                Reaches{" "}
                <span className="text-lg font-semibold text-text-primary">
                  <Rolling value={reach} />
                </span>
                learners
              </p>
              <motion.button
                layout
                type="button"
                onClick={send}
                disabled={!ready || sent}
                className={`flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors active:scale-[0.98] ${
                  sent
                    ? "bg-success text-white"
                    : "bg-primary text-white shadow-[0_14px_28px_-14px_rgba(107,102,222,0.9)] hover:bg-primary-hover disabled:bg-primary/40 disabled:shadow-none"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={sent ? "sent" : when}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      sent
                        ? { opacity: 0 }
                        : { opacity: 0, x: 30, y: -20, rotate: -12 }
                    }
                    className="flex items-center gap-2"
                  >
                    {sent ? (
                      <>
                        <LuCheck />{" "}
                        {when === "now" ? "On its way" : "Scheduled"}
                      </>
                    ) : when === "now" ? (
                      <>
                        <LuSend size={15} /> Send now
                      </>
                    ) : (
                      <>
                        <LuCalendarClock size={15} /> Schedule
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </section>

          <aside className="lg:sticky lg:top-6">
            <Preview title={title} message={message} reach={reach} />
          </aside>
        </div>

        <History items={items} />
      </div>
    </MotionConfig>
  );
};

export default Announcements;
