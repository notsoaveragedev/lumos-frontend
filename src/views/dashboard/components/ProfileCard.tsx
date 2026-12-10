import { motion } from "framer-motion";
import avatarImg from "../../../assets/images/avatars/m1.jpg";
import LumenRays from "../../../components/fx/LumenRays";
import { ease } from "../../../lib/motion";

const XP = 2340;
const NEXT_LEVEL_XP = 3000;

const stats = [
  { label: "Hours", value: "48" },
  { label: "Certificates", value: "12" },
  { label: "Rank", value: "#5" },
];

const ProfileCard = () => (
  <section className="relative overflow-hidden rounded-2xl bg-white ring-1 ring-lightborder">
    <div className="relative h-20 overflow-hidden bg-gradient-to-br from-primary to-[#8a86e8]">
      <LumenRays tone="light" className="left-1/2 top-0 h-full w-full -translate-x-1/2" spread={50} intensity={0.7} />
    </div>

    <div className="relative -mt-10 flex flex-col items-center px-5 pb-5">
      <img src={avatarImg} alt="Your avatar" className="h-20 w-20 rounded-full object-cover ring-4 ring-white" />
      <p className="mt-2 text-sm font-semibold text-text-primary">Explorer</p>
      <p className="text-xs text-text-muted">Level 7 · Student</p>

      <div className="mt-4 w-full">
        <div className="flex justify-between text-[11px]">
          <span className="font-medium text-text-primary tabular-nums">{XP.toLocaleString()} XP</span>
          <span className="text-text-muted">{(NEXT_LEVEL_XP - XP).toLocaleString()} to level 8</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-primary-light">
          <motion.div
            className="h-full rounded-full bg-primary"
            initial={{ width: 0 }}
            whileInView={{ width: `${(XP / NEXT_LEVEL_XP) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: ease.out }}
          />
        </div>
      </div>

      <dl className="mt-4 grid w-full grid-cols-3 divide-x divide-lightborder rounded-xl bg-bg-grey py-2.5">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <dd className="text-sm font-semibold text-text-primary tabular-nums">{s.value}</dd>
            <dt className="text-[10px] text-text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default ProfileCard;
