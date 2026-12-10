import { motion } from "framer-motion";
import GlowCard from "../../../components/fx/GlowCard";
import Leaderboard from "../../dashboard/components/Leaderboard";
import TopSkills from "../../dashboard/components/TopSkills";
import NotificationsDropdown from "../../../components/NotificationsDropdown";
import LumenRays from "../../../components/fx/LumenRays";
import { ease } from "../../../lib/motion";

const noop = () => {};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, delay, ease: ease.out },
});

const Caption = ({ title, body }: { title: string; body: string }) => (
  <div className="relative z-20 p-6 pb-0 md:p-7 md:pb-0">
    <h3 className="text-lg font-semibold tracking-[-0.02em] text-black-primary">{title}</h3>
    <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-text-secondary">{body}</p>
  </div>
);

/** Three live components from the app, arranged as an asymmetric bento. */
const Details = () => {
  return (
    <section id="details" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-24 md:px-8 md:pb-32">
      <motion.div {...reveal()} className="mb-12 max-w-3xl md:mb-14">
        <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-black-primary md:text-5xl">
          Small things, done properly.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
          Real components from the app, running live on this page. Try hovering.
        </p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-5 md:gap-5 [&>*]:min-w-0">
        {/* Leaderboard on a lit, tinted ground */}
        <motion.div {...reveal(0.05)} className="md:col-span-2">
          <GlowCard className="h-full" innerClassName="flex flex-col bg-gradient-to-b from-primary-light/80 to-white">
            <LumenRays className="inset-x-0 top-0 h-full" spread={46} intensity={0.55} showSource={false} />
            <Caption
              title="A little friendly competition."
              body="Streaks and a leaderboard keep the whole study group moving, without turning it into a race."
            />
            <div className="relative z-20 mt-auto p-6 pt-8 md:p-7 md:pt-8">
              <div className="shadow-[0_18px_40px_-20px_rgba(107,102,222,.5)]">
                <Leaderboard />
              </div>
            </div>
          </GlowCard>
        </motion.div>

        {/* Notifications: the real tray, rising out of the bottom of the card */}
        <motion.div {...reveal(0.12)} className="md:col-span-3">
          <GlowCard className="h-full" innerClassName="flex flex-col">
            <Caption
              title="Every update in one tray."
              body="Replies, follows and group invites, with unread filtering built in."
            />
            <div className="relative mt-7 h-[300px] overflow-hidden px-6 md:px-7">
              <div className="mx-auto max-w-[420px] [&>div]:static [&>div]:w-full [&>div]:shadow-[0_24px_60px_-24px_rgba(107,102,222,.45)]">
                <NotificationsDropdown open onClose={noop} />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white" />
            </div>
          </GlowCard>
        </motion.div>

        {/* Skills: full-width, low cell on a dot grid */}
        <motion.div {...reveal(0.18)} className="md:col-span-5">
          <GlowCard innerClassName="flex flex-col bg-bg-secondary lg:flex-row lg:items-center">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(rgba(107,102,222,.2) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
                maskImage: "linear-gradient(to right, transparent 10%, #000 70%)",
                WebkitMaskImage: "linear-gradient(to right, transparent 10%, #000 70%)",
              }}
            />
            <div className="lg:w-[34%] lg:pb-7">
              <Caption title="Skills that grow with you." body="See where your hours go across design, frontend, backend, data and mobile." />
            </div>
            <div className="relative z-20 flex-1 overflow-x-auto p-6 md:p-7">
              <div className="min-w-[560px]">
                <TopSkills />
              </div>
            </div>
          </GlowCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Details;
