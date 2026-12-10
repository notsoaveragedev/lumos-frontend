import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight, LuStar, LuTrophy } from "react-icons/lu";
import GlowCard from "../../../components/fx/GlowCard";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { ease } from "../../../lib/motion";
import CourseCover from "../components/CourseCover";
import { weeklyRevenue, type StudioCourse } from "../data";

const RevenueArea = ({ values }: { values: number[] }) => {
  const max = Math.max(...values);
  const points = values.map((v, i) => [
    (i / (values.length - 1)) * 100,
    46 - (v / max) * 40,
  ]);
  const line = points.map(([x, y]) => `${x},${y}`).join(" ");

  return (
    <svg
      viewBox="0 0 100 48"
      preserveAspectRatio="none"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="featured-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b66de" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#6b66de" stopOpacity={0} />
        </linearGradient>
      </defs>
      <motion.polygon
        points={`0,48 ${line} 100,48`}
        fill="url(#featured-area)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      />
      <motion.polyline
        points={line}
        fill="none"
        stroke="#6b66de"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: ease.out }}
      />
    </svg>
  );
};

const FeaturedCourse = ({ course }: { course: StudioCourse }) => {
  const weeks = weeklyRevenue(course);
  const total = weeks.reduce((a, b) => a + b, 0);

  return (
    <GlowCard
      className="h-full"
      innerClassName="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <div className="relative min-h-52 overflow-hidden">
        <CourseCover
          src={course.image}
          className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black-primary/70 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-center p-4">
          {["Ama", "Bo", "Cyd", "Dev"].map((seed) => (
            <PeepAvatar
              key={seed}
              seed={seed}
              size={28}
              className="-ml-2 bg-white ring-2 ring-white first:ml-0"
            />
          ))}
          <span className="ml-3 text-xs font-medium text-white">
            {course.students.toLocaleString("en-US")} students
          </span>
        </div>
      </div>

      <div className="flex flex-col p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-warning">
          <LuTrophy /> Your top earner
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-text-primary">
          <Link
            to={`/studio/courses/${course.id}`}
            className="after:absolute after:inset-0"
          >
            {course.title}
          </Link>
        </h2>
        <p className="mt-1 text-sm text-text-secondary">{course.promise}</p>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-3xl font-semibold tabular-nums tracking-tight text-text-primary">
              ${total.toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-xs text-text-muted">last 12 weeks</p>
          </div>
          <p className="flex items-center gap-3 pb-1 text-xs text-text-secondary">
            <span className="flex items-center gap-1">
              <LuStar size={13} className="fill-warning text-warning" />{" "}
              {course.rating}
            </span>
            <span>{course.completion}% finish</span>
          </p>
        </div>
        <div className="mt-3 h-24 min-h-24 flex-1">
          <RevenueArea values={weeks} />
        </div>
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-xs font-semibold text-primary">
          Open course{" "}
          <LuArrowRight className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </GlowCard>
  );
};

export default FeaturedCourse;
