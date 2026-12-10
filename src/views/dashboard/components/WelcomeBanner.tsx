import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuMoon, LuPlay, LuSun, LuSunset } from "react-icons/lu";
import authBg from "../../../assets/images/auth_bg.png";
import LumenRays from "../../../components/fx/LumenRays";
import ProgressRing from "../../../components/fx/ProgressRing";
import Owl from "../../../components/fx/Owl";
import { myCourses } from "../../lesson/data";
import { upNext } from "../../courses/data";

// "Resume lesson" opens the next lesson of the course you were last in.
const resume = myCourses[0];
const resumePath = `/lesson/watch/${resume.id}-${upNext(resume).number}`;

const GOAL_MINUTES = 45;
const DONE_MINUTES = 32;

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return { text: "Good morning", Icon: LuSun };
  if (hour < 17) return { text: "Good afternoon", Icon: LuSun };
  if (hour < 21) return { text: "Good evening", Icon: LuSunset };
  return { text: "Burning the midnight oil", Icon: LuMoon };
};

const messages = [
  "Your brain called. It's hungry for another lesson.",
  "Your future self will thank you. Or at least buy you coffee.",
  "The wifi is strong and so are you. Let's do this.",
  "Your streak is on fire. Don't let it go out like your gym membership.",
  "Knowledge is power. And power means extra snacks.",
];

const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

const WelcomeBanner = () => {
  const { text, Icon } = getGreeting();
  const [message] = useState(() => messages[Math.floor(Math.random() * messages.length)]);

  return (
    <section className="@container relative isolate overflow-hidden rounded-3xl bg-black-primary">
      <img src={authBg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_65%]" />
      <div className="absolute inset-0 -z-10 bg-primary/25 mix-blend-multiply" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black-primary/80 via-black-primary/45 to-black-primary/10" />
      <LumenRays tone="light" className="-z-10 right-[4%] top-0 h-full w-[55%]" spread={46} intensity={0.6} />

      <div className="flex items-center justify-between gap-6 p-6 @lg:p-8">
        <div className="max-w-md">
          <p className="flex items-center gap-2 text-xs font-medium text-white/65">
            <Icon className="text-sm" /> {today}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white @lg:text-[1.75rem]">
            {text}, Explorer
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-white/75 [text-wrap:pretty]">{message}</p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Link
              to={resumePath}
              className="group inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-medium text-black-primary transition hover:bg-primary-light active:scale-[0.98]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                <LuPlay className="ml-px text-[10px]" />
              </span>
              Resume lesson
            </Link>
            <Link
              to="/tasks"
              className="group inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              View tasks
              <LuArrowRight className="text-sm transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Daily goal, with Ollie perched on top */}
        <div className="relative hidden @xl:block">
          <Owl size={72} className="absolute -top-[52px] right-4" />
          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 pr-5 backdrop-blur-md">
            <ProgressRing
              progress={DONE_MINUTES / GOAL_MINUTES}
              size={84}
              stroke={7}
              trackClassName="stroke-white/20"
              barClassName="stroke-white"
            >
              <span className="text-lg font-semibold leading-none text-white tabular-nums">{DONE_MINUTES}</span>
              <span className="mt-0.5 text-[10px] text-white/65">of {GOAL_MINUTES} min</span>
            </ProgressRing>
            <div className="text-white">
              <p className="text-sm font-semibold">Today's goal</p>
              <p className="mt-1 text-xs text-white/65">{GOAL_MINUTES - DONE_MINUTES} min to go</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeBanner;
