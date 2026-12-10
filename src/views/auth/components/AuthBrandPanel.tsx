import { motion, useReducedMotion } from "framer-motion";
import { LuFlame, LuPlay } from "react-icons/lu";
import authBg from "../../../assets/images/auth_bg.png";
import Logo from "../../../components/Logo";
import LumenRays from "../../../components/fx/LumenRays";
import RotatingText from "../../../components/fx/RotatingText";
import { ease } from "../../../lib/motion";

const LINES = [
  "Pick up where you left off.",
  "Your streak is waiting.",
  "Ask the group, not the void.",
  "Small steps, every day.",
];

/** Floats gently, unless the user prefers reduced motion. */
const Float = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -8, 0] }}
      transition={
        reduce
          ? { duration: 0.6, delay }
          : {
              opacity: { duration: 0.7, delay, ease: ease.out },
              y: { duration: 7, delay, repeat: Infinity, ease: "easeInOut" },
            }
      }
    >
      {children}
    </motion.div>
  );
};

const glass =
  "rounded-2xl border border-white/20 bg-white/12 shadow-[0_20px_50px_-20px_rgba(20,20,20,.6)] backdrop-blur-md";

/** The illustrated side of the auth screens, lit with the Lumos motif. */
const AuthBrandPanel = () => {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img src={authBg} alt="" className="absolute inset-0 h-full w-full object-cover" />

      {/* Brand tint and a dark floor for the text */}
      <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-black-primary/80 via-black-primary/10 to-transparent" />

      <LumenRays tone="light" className="left-1/2 top-0 h-[85%] w-[140%] -translate-x-1/2" spread={56} intensity={0.75} />

      <div className="absolute left-10 top-9">
        <Logo tone="light" />
      </div>

      {/* Progress chips that echo the product */}
      <Float delay={0.5} className="absolute right-[9%] top-[22%]">
        <div className={`${glass} flex items-center gap-3 px-4 py-3 text-white`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning/90">
            <LuFlame className="text-lg text-white" />
          </span>
          <span>
            <span className="block text-sm font-semibold">7 day streak</span>
            <span className="mt-1.5 flex gap-1">
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="h-1.5 w-4 rounded-full bg-white/90" />
              ))}
            </span>
          </span>
        </div>
      </Float>

      <Float delay={0.8} className="absolute left-[9%] top-[42%]">
        <div className={`${glass} w-64 px-4 py-3.5 text-white`}>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
              <LuPlay className="ml-0.5 text-sm text-primary" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] text-white/70">Continue learning</span>
              <span className="block truncate text-sm font-semibold">UI Design Fundamentals</span>
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
              <motion.span
                className="block h-full rounded-full bg-white"
                initial={{ width: 0 }}
                animate={{ width: "65%" }}
                transition={{ duration: 1.4, delay: 1.1, ease: ease.out }}
              />
            </span>
            <span className="text-[11px] font-medium text-white/80">65%</span>
          </div>
        </div>
      </Float>

      {/* Message */}
      <div className="absolute inset-x-10 bottom-12 max-w-[42rem] text-white">
        <p className="mb-3 text-sm font-medium text-white/70">Learning that lights up.</p>
        <h2 className="text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.03em] xl:text-[2.75rem]">
          <RotatingText items={LINES} />
        </h2>
      </div>
    </div>
  );
};

export default AuthBrandPanel;
