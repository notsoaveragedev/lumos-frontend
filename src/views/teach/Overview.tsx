import { MotionConfig, motion } from "framer-motion";
import { ease } from "../../lib/motion";
import TodayCards from "./components/TodayCards";
import LiveNow from "./components/LiveNow";
import Kpis from "./components/Kpis";
import RevenueChart from "./components/RevenueChart";
import Funnel from "./components/Funnel";
import CourseTable from "./components/CourseTable";
import QuestionsPreview from "./components/QuestionsPreview";
import { teacher, today } from "./data";

const greeting = () => {
  const hour = new Date().getHours();
  return hour < 12
    ? "Good morning"
    : hour < 18
      ? "Good afternoon"
      : "Good evening";
};

const Overview = () => (
  <MotionConfig reducedMotion="user">
    <div className="mx-auto max-w-[1400px] space-y-6 p-4 sm:p-6">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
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
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-text-primary sm:text-[32px] sm:leading-tight">
              {greeting()}, {teacher.name.split(" ")[0]}.
              <span className="block text-text-muted">
                {today.length} things need you today.
              </span>
            </h1>
          </motion.div>
          <div className="mt-6">
            <TodayCards />
          </div>
        </div>
        <LiveNow />
      </section>

      <Kpis />

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <RevenueChart />
        <Funnel />
      </section>

      <CourseTable />
      <QuestionsPreview />
    </div>
  </MotionConfig>
);

export default Overview;
