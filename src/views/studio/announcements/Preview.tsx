import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LumosMark from "../../../components/brand/LumosMark";
import LumenRays from "../../../components/fx/LumenRays";
import { teacher } from "../data";

interface PreviewProps {
  title: string;
  message: string;
  reach: number;
}

const views = ["Phone", "Email"] as const;

const Phone = ({ title, message }: Omit<PreviewProps, "reach">) => (
  <div className="mx-auto w-[272px] rounded-[44px] bg-black-primary p-2.5 shadow-[0_40px_80px_-30px_rgba(107,102,222,0.7)]">
    <div className="relative isolate h-[500px] overflow-hidden rounded-[36px] bg-gradient-to-b from-[#3b3891] via-primary to-[#b3b0f2] px-3 pt-4">
      <LumenRays
        tone="light"
        intensity={0.5}
        showSource={false}
        className="-z-10 left-1/2 top-0 h-full w-full -translate-x-1/2"
      />
      <span className="mx-auto block h-6 w-24 rounded-full bg-black-primary" />
      <p className="mt-8 text-center text-[13px] font-medium text-white/80">
        Friday, December 11
      </p>
      <p className="text-center text-6xl font-semibold tracking-tight text-white">
        9:00
      </p>

      <motion.div
        initial={{ y: -40, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
        className="mt-8 rounded-[22px] bg-white/85 p-3 shadow-lg backdrop-blur-xl"
      >
        <p className="flex items-center gap-2 text-[11px] text-text-secondary">
          <LumosMark size={18} />
          <span className="font-semibold uppercase tracking-wide">Lumos</span>
          <span className="ml-auto">now</span>
        </p>
        <p className="mt-2 line-clamp-2 text-[13px] font-semibold leading-snug text-text-primary">
          {title || "Your title shows here"}
        </p>
        <p className="mt-0.5 line-clamp-3 text-[12px] leading-snug text-text-secondary">
          {message || "And the first lines of your message, right here."}
        </p>
      </motion.div>
      <span className="absolute bottom-2 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/70" />
    </div>
  </div>
);

const Email = ({ title, message, reach }: PreviewProps) => (
  <div className="overflow-hidden rounded-[22px] bg-white ring-1 ring-lightborder shadow-[0_30px_70px_-34px_rgba(107,102,222,0.6)]">
    <div className="space-y-1 border-b border-lightborder px-5 py-4 text-xs text-text-muted">
      <p>
        <span className="inline-block w-12">From</span>
        <span className="text-text-primary">{teacher.name} via Lumos</span>
      </p>
      <p>
        <span className="inline-block w-12">To</span>
        <span className="text-text-primary">
          {reach.toLocaleString("en-US")} learners, one at a time
        </span>
      </p>
      <p>
        <span className="inline-block w-12">Subject</span>
        <span className="font-semibold text-text-primary">
          {title || "Your title becomes the subject"}
        </span>
      </p>
    </div>
    <div className="px-5 py-6">
      <LumosMark size={28} />
      <p className="mt-4 text-sm text-text-primary">Hi Ada,</p>
      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-text-secondary">
        {message ||
          "Your message goes here. Keep it short and say what to do next."}
      </p>
      <span className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white">
        Open the course
      </span>
      <div className="mt-6 flex items-center gap-2.5 border-t border-lightborder pt-4">
        <img
          src={teacher.avatar}
          alt=""
          className="h-8 w-8 rounded-full object-cover"
        />
        <p className="text-xs text-text-muted">
          <span className="block font-medium text-text-primary">
            {teacher.name}
          </span>
          Your instructor on Lumos
        </p>
      </div>
    </div>
  </div>
);

const Preview = (props: PreviewProps) => {
  const [view, setView] = useState<(typeof views)[number]>("Phone");

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-text-primary">
          What learners get
        </p>
        <div
          role="tablist"
          className="flex rounded-xl bg-white p-1 ring-1 ring-lightborder"
        >
          {views.map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`relative h-8 rounded-lg px-3 text-xs font-semibold transition-colors ${
                view === v ? "text-white" : "text-text-secondary"
              }`}
            >
              {view === v && (
                <motion.span
                  layoutId="preview-view"
                  className="absolute inset-0 rounded-lg bg-black-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{v}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, rotateY: -12, y: 10 }}
          animate={{ opacity: 1, rotateY: 0, y: 0 }}
          exit={{ opacity: 0, rotateY: 12, y: -10 }}
          transition={{ duration: 0.3 }}
          style={{ transformPerspective: 1000 }}
        >
          {view === "Phone" ? <Phone {...props} /> : <Email {...props} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Preview;
