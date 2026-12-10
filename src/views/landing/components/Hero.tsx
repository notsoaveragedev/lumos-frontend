import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import LumosMark from "../../../components/brand/LumosMark";
import LumenRays from "../../../components/fx/LumenRays";
import ProductFrame from "./ProductFrame";
import { ease } from "../../../lib/motion";

const Hero = () => {
  const reduce = useReducedMotion();

  // Staggered load-in: each line wipes in from the left while rising.
  const wipe = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { clipPath: "inset(0 100% 0 0)", y: 12, opacity: 0 },
          animate: { clipPath: "inset(0 0% 0 0)", y: 0, opacity: 1 },
          transition: { duration: 0.9, delay, ease: ease.out },
        };

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: 16, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.7, delay, ease: ease.out },
        };

  return (
    <section className="relative overflow-hidden pt-28 md:pt-32">
      {/* Faint dot grid, fading out from the centre */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(107,102,222,.22) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "radial-gradient(ellipse 60% 45% at 50% 30%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 45% at 50% 30%, #000 20%, transparent 75%)",
        }}
      />

      {/* Light falls from the mark, through the headline, onto the product */}
      <LumenRays className="left-1/2 top-[148px] h-[820px] w-[1400px] -translate-x-1/2 md:top-[164px]" spread={58} intensity={0.75} />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <motion.div {...rise(0)} className="relative mb-7">
          <LumosMark size={44} />
        </motion.div>

        <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.035em] text-black-primary sm:text-5xl md:text-6xl">
          <motion.span {...wipe(0.12)} className="block pb-1">
            Learning that
          </motion.span>
          <motion.span {...wipe(0.2)} className="block pb-1 text-primary">
            lights up.
          </motion.span>
        </h1>

        <motion.p
          {...rise(0.3)}
          className="mt-5 max-w-[34rem] text-base leading-relaxed text-text-secondary md:text-lg"
        >
          One calm workspace for learners, a studio for instructors and a console for the team running it.
        </motion.p>

        <motion.div {...rise(0.4)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
        </motion.div>
      </div>

      <div className="relative mt-14 px-4 pb-24 md:mt-16 md:px-8 md:pb-32">
        <ProductFrame />
      </div>
    </section>
  );
};

export default Hero;
