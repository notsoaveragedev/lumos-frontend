import { MotionConfig, motion } from "framer-motion";
import Owl from "../../components/fx/Owl";
import RotatingText from "../../components/fx/RotatingText";
import { ease } from "../../lib/motion";
import Decisions from "./components/Decisions";
import Kpis from "./components/Kpis";
import LiveActivity from "./components/LiveActivity";
import Pipeline from "./components/Pipeline";
import QueueHealth from "./components/QueueHealth";
import QueuePreview from "./components/QueuePreview";
import Regions from "./components/Regions";
import TopCourses from "./components/TopCourses";
import { admin, decisions, kpis, queue } from "./data";

const headlines = [
  `${decisions.length} things are waiting on the team.`,
  `${queue.length} courses are in the review queue.`,
  `Sales are up ${kpis[0].change}% on November.`,
];

const greeting = () => {
  const hour = new Date().getHours();
  return hour < 12
    ? "Good morning"
    : hour < 18
      ? "Good afternoon"
      : "Good evening";
};

const Overview = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[1400px] space-y-6 p-4 sm:p-6">
        <section className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ease.out }}
            >
              <p className="text-sm text-text-muted">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <div className="flex items-end justify-between gap-4">
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px] sm:leading-tight">
                  {greeting()}, {admin.name.split(" ")[0]}.
                  <RotatingText
                    items={headlines}
                    interval={5}
                    className="text-text-muted"
                  />
                </h1>
                <Owl size={72} className="hidden shrink-0 sm:block" />
              </div>
            </motion.div>
            <div className="mt-6 flex-1">
              <Decisions />
            </div>
          </div>
          <QueueHealth />
        </section>

        <Kpis />

        <section className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Pipeline />
          <LiveActivity />
        </section>

        <section className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <TopCourses />
          <Regions />
        </section>

        <QueuePreview />
      </div>
    </MotionConfig>
  );
};

export default Overview;
