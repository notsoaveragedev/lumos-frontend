import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import avatarImg from "../../../assets/images/avatars/m1.jpg";
import Tilt from "../../../components/fx/Tilt";
import LumenRays from "../../../components/fx/LumenRays";
import { myCourses } from "../../lesson/data";
import { ease } from "../../../lib/motion";

const learning = myCourses.slice(0, 3);

// A holographic learner ID: tilts toward the cursor, the foil shifts with it, and a tap flips it over.
const LearnerCard = () => {
  const [flipped, setFlipped] = useState(false);
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const foilPosition = useMotionTemplate`${x}% ${y}%`;
  const glare = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.28), transparent 45%)`;

  return (
    <Tilt max={9} className="mx-auto w-full max-w-[380px]">
      <button
        type="button"
        aria-label={flipped ? "Show the front of the learner card" : "Show the back of the learner card"}
        onClick={() => setFlipped((f) => !f)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          x.set(((e.clientX - r.left) / r.width) * 100);
          y.set(((e.clientY - r.top) / r.height) * 100);
        }}
        className="block aspect-[1.58] w-full text-left perspective-distant"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: ease.inOut }}
          className="relative h-full w-full transform-3d"
        >
          {/* Front */}
          <div className="absolute inset-0 isolate flex flex-col overflow-hidden rounded-[22px] bg-black-primary p-5 text-white shadow-[0_30px_60px_-28px_rgba(107,102,222,0.7)] backface-hidden">
            <LumenRays tone="light" className="-z-10 right-0 top-0 h-full w-3/4" intensity={0.5} />
            <span className="absolute -bottom-24 -left-16 -z-10 h-56 w-56 rounded-full bg-primary/60 blur-3xl" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">Lumos</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/55">Learner ID</span>
            </div>

            <div className="mt-auto flex items-center gap-3.5">
              <img src={avatarImg} alt="" className="h-14 w-14 rounded-2xl object-cover ring-2 ring-white/25" />
              <div>
                <p className="text-lg font-semibold leading-tight">Aarav Kapoor</p>
                <p className="text-xs text-white/60">Level 7 Explorer, since March 2026</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-[11px] text-white/60">
                <span className="tabular-nums">2,340 XP</span>
                <span>660 to level 8</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 0.78 }}
                  transition={{ duration: 1.2, delay: 0.3, ease: ease.out }}
                  className="h-full origin-left rounded-full bg-white"
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[10px] text-white/45">
                <span>LMS 0427 2026</span>
                <span>Tap to flip</span>
              </div>
            </div>

            {/* Foil and glare follow the pointer */}
            <motion.span
              style={{ backgroundPosition: foilPosition }}
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_25%,rgba(165,161,240,0.55)_42%,rgba(255,255,255,0.55)_50%,rgba(107,102,222,0.55)_58%,transparent_75%)] bg-size-[250%_250%] opacity-50 mix-blend-overlay"
            />
            <motion.span style={{ backgroundImage: glare }} className="pointer-events-none absolute inset-0" />
          </div>

          {/* Back */}
          <div className="absolute inset-0 flex rotate-y-180 flex-col rounded-[22px] bg-white p-5 ring-1 ring-lightborder backface-hidden">
            <p className="text-sm font-semibold text-text-primary">Currently learning</p>
            <ul className="mt-3 space-y-3">
              {learning.map((c) => (
                <li key={c.id}>
                  <div className="flex justify-between text-xs">
                    <span className="truncate font-medium text-text-primary">{c.name}</span>
                    <span className="text-text-muted tabular-nums">{Math.round((c.done / c.total) * 100)}%</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-bg-grey">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(c.done / c.total) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <span className="mt-auto font-mono text-[10px] text-text-muted">Tap to flip back</span>
          </div>
        </motion.div>
      </button>
    </Tilt>
  );
};

export default LearnerCard;
