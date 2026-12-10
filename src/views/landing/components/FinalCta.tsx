import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import LumenRays from "../../../components/fx/LumenRays";
import { ease } from "../../../lib/motion";

/** Closing call to action: light rising from a horizon. */
const FinalCta = () => {
  return (
    <section className="relative overflow-hidden px-5 pb-28 pt-20 md:px-8 md:pb-36 md:pt-28">
      {/* Rays rising from the horizon: the same motif, flipped */}
      <LumenRays
        className="bottom-0 left-1/2 h-[560px] w-[1300px] -translate-x-1/2 rotate-180"
        spread={70}
        intensity={0.7}
        showSource={false}
      />
      {/* The horizon arc */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[680px] left-1/2 h-[800px] w-[1500px] -translate-x-1/2 rounded-[50%] border-t border-primary/30"
        style={{
          background: "radial-gradient(50% 50% at 50% 0%, rgba(235,235,251,1), rgba(255,255,255,1) 70%)",
          boxShadow: "0 -30px 80px -10px rgba(107,102,222,.35)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: ease.out }}
        className="relative mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <h2 className="text-5xl font-semibold leading-[1] tracking-[-0.04em] text-black-primary md:text-7xl">
          Say <span className="text-primary">Lumos.</span>
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-text-secondary md:text-lg">
          Open the live demo and click around. No account needed.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/dashboard"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(107,102,222,.8)] transition-[transform,background-color] duration-100 hover:bg-[#5b56ce] active:scale-[0.98]"
          >
            Explore the demo
            <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/auth/signup"
            className="inline-flex items-center rounded-full border border-border bg-white/80 px-6 py-3 text-sm font-semibold text-black-primary backdrop-blur transition-colors duration-100 hover:border-primary hover:text-primary"
          >
            Create an account
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default FinalCta;
