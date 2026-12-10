import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { Mascot } from "page-mascot";
import LumenRays from "./fx/LumenRays";

// Easter egg: type "lumos" to turn the lights on, "nox" to turn them off.
// On touch screens, tap the lantern three times.
const NotFound = () => {
  const [lit, setLit] = useState(false);
  const room = useRef<HTMLElement>(null);
  const typed = useRef("");
  const taps = useRef({ count: 0, at: 0 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      typed.current = (typed.current + e.key.toLowerCase()).slice(-5);
      if (typed.current.endsWith("lumos")) setLit(true);
      if (typed.current.endsWith("nox")) setLit(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The torch follows the pointer through CSS variables, so React never re-renders.
  const moveTorch = (e: React.PointerEvent) => {
    room.current?.style.setProperty("--x", `${e.clientX}px`);
    room.current?.style.setProperty("--y", `${e.clientY}px`);
  };

  const tapLantern = () => {
    const now = Date.now();
    const t = taps.current;
    t.count = now - t.at < 900 ? t.count + 1 : 1;
    t.at = now;
    if (t.count >= 3) setLit((v) => !v);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main
        ref={room}
        onPointerMove={moveTorch}
        style={{ "--x": "50%", "--y": "30%" } as React.CSSProperties}
        className="relative isolate flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#16151f] px-6 py-16 text-center"
      >
        {/* The room with the lights on */}
        <motion.div initial={false} animate={{ opacity: lit ? 1 : 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 bg-white">
          <LumenRays tone="primary" className="left-1/2 top-0 h-[75%] w-[80%] -translate-x-1/2" />
        </motion.div>

        {/* Lantern and 404, hidden in the dark */}
        <div className="relative z-0 flex flex-col items-center" onClickCapture={tapLantern}>
          <Mascot
            directions="/mascots/lantern-directions.webp"
            reactions="/mascots/lantern-reactions.webp"
            size={150}
            label="Lantern"
          />
          <p
            className={`-mt-2 text-[96px] font-semibold leading-none tracking-[-0.05em] transition-colors duration-700 sm:text-[128px] ${
              lit ? "text-black-primary" : "text-primary-light"
            }`}
          >
            404
          </p>
        </div>

        {/* Darkness with a torch-shaped hole in it */}
        <motion.div
          initial={false}
          animate={{ opacity: lit ? 0 : 0.94 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none absolute inset-0 z-10 bg-[#0b0a12] [mask-image:radial-gradient(circle_190px_at_var(--x)_var(--y),transparent_0,black_100%)]"
        />

        {/* Copy and actions stay readable in both states */}
        <div className="relative z-20 mt-6 max-w-md">
          <h1 className={`text-2xl font-semibold [text-wrap:balance] transition-colors duration-700 ${lit ? "text-black-primary" : "text-white"}`}>
            {lit ? "Much better. Still nothing here." : "The lights are out on this page."}
          </h1>
          <p className={`mt-2 text-sm leading-relaxed transition-colors duration-700 ${lit ? "text-text-secondary" : "text-white/70"}`}>
            {lit
              ? "This page never existed. Let's get you back to learning."
              : "Move your cursor to look around. This app is named after a spell, if that helps."}
          </p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              to="/dashboard"
              className="rounded-xl bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover active:scale-[0.98]"
            >
              Go to dashboard
            </Link>
            <button
              type="button"
              onClick={() => window.history.back()}
              className={`rounded-xl px-6 py-2.5 text-sm font-medium ring-1 transition active:scale-[0.98] ${
                lit ? "text-text-secondary ring-lightborder hover:bg-bg-grey" : "text-white/80 ring-white/20 hover:bg-white/10"
              }`}
            >
              Go back
            </button>
          </div>

          <p className={`mt-6 text-xs transition-colors duration-700 ${lit ? "text-text-muted" : "text-white/40"}`}>
            {lit ? "Type nox to turn them off again." : "Psst. Type the magic word, or tap the lantern three times."}
          </p>
        </div>
      </main>
    </MotionConfig>
  );
};

export default NotFound;
