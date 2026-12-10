import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { ease } from "../../lib/motion";
import WelcomeBanner from "./components/WelcomeBanner";
import StatsCards from "./components/StatsCards";
import TopSkills from "./components/TopSkills";
import ContinueWatching from "./components/ContinueWatching";
import TasksTable from "./components/TasksTable";
import ProfileCard from "./components/ProfileCard";
import StreakCalendar from "./components/StreakCalendar";
import LearningActivityChart from "./components/LearningActivityChart";
import Leaderboard from "./components/Leaderboard";
import ThisWeek from "./components/ThisWeek";
import PickedForYou from "./components/PickedForYou";
import Badges from "./components/Badges";

const column = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.out } },
};

const Item = ({ children }: { children: ReactNode }) => (
  <motion.div variants={item} className="min-w-0">
    {children}
  </motion.div>
);

const Dashboard = () => (
  <MotionConfig reducedMotion="user">
    <div className="mx-auto grid w-full max-w-[1600px] gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <motion.div variants={column} initial="hidden" animate="show" className="flex min-w-0 flex-col gap-6">
        <Item><WelcomeBanner /></Item>
        <Item><StatsCards /></Item>
        <Item><ThisWeek /></Item>
        <Item><TopSkills /></Item>
        <Item><ContinueWatching /></Item>
        <Item><PickedForYou /></Item>
        <Item><TasksTable /></Item>
      </motion.div>

      <motion.aside
        variants={column}
        initial="hidden"
        animate="show"
        className="grid content-start gap-5 sm:grid-cols-2 xl:grid-cols-1"
      >
        <Item><ProfileCard /></Item>
        <Item><StreakCalendar /></Item>
        <Item><LearningActivityChart /></Item>
        <Item><Leaderboard /></Item>
        <Item><Badges /></Item>
      </motion.aside>
    </div>
  </MotionConfig>
);

export default Dashboard;
