import { motion } from "framer-motion";
import {
  LuAward,
  LuFlame,
  LuHandHelping,
  LuMoon,
  LuSunrise,
  LuTrophy,
} from "react-icons/lu";
import ProgressRing from "../../../components/fx/ProgressRing";
import Panel from "./Panel";

const badges = [
  {
    icon: LuSunrise,
    name: "Early bird",
    note: "5 lessons before 8 AM",
    done: 5,
    of: 5,
  },
  { icon: LuFlame, name: "On fire", note: "7 day streak", done: 7, of: 7 },
  {
    icon: LuAward,
    name: "Certified",
    note: "First certificate",
    done: 1,
    of: 1,
  },
  { icon: LuTrophy, name: "Marathon", note: "30 day streak", done: 7, of: 30 },
  {
    icon: LuHandHelping,
    name: "Helper",
    note: "Answer 10 questions",
    done: 6,
    of: 10,
  },
  {
    icon: LuMoon,
    name: "Night owl",
    note: "10 lessons after 10 PM",
    done: 3,
    of: 10,
  },
];

const Badges = () => {
  const earned = badges.filter((b) => b.done >= b.of).length;
  return (
    <Panel
      title="Badges"
      action={
        <span className="text-xs text-text-muted">
          {earned} of {badges.length} earned
        </span>
      }
    >
      <ul className="grid grid-cols-3 gap-x-2 gap-y-4">
        {badges.map(({ icon: Icon, name, note, done, of }, i) => {
          const got = done >= of;
          return (
            <motion.li
              key={name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.05,
                type: "spring",
                bounce: 0.4,
                duration: 0.5,
              }}
              title={note}
              className="flex flex-col items-center text-center"
            >
              <ProgressRing
                progress={done / of}
                size={52}
                stroke={3}
                trackClassName="stroke-bg-muted"
                barClassName={got ? "stroke-primary" : "stroke-primary/50"}
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${got ? "bg-primary text-white shadow-[0_6px_16px_-6px_rgba(107,102,222,0.8)]" : "bg-bg-grey text-text-muted"}`}
                >
                  <Icon size={17} />
                </span>
              </ProgressRing>
              <span
                className={`mt-1.5 text-[11px] font-semibold ${got ? "text-text-primary" : "text-text-secondary"}`}
              >
                {name}
              </span>
              <span className="text-[10px] tabular-nums text-text-muted">
                {got ? "Earned" : `${done}/${of}`}
              </span>
            </motion.li>
          );
        })}
      </ul>
    </Panel>
  );
};

export default Badges;
