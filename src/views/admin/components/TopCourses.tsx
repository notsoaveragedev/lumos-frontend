import { motion } from "framer-motion";
import { LuArrowDownRight, LuArrowUpRight } from "react-icons/lu";
import { ease } from "../../../lib/motion";
import { myCourses, shopCourses } from "../../lesson/data";

const image = (name: string) =>
  [...shopCourses, ...myCourses].find((c) => c.name === name)?.image;

const rows = [
  {
    name: "Python for Data Science",
    by: "Lisa Wang",
    sales: 412,
    revenue: 24_716,
    change: 18,
    trend: [42, 48, 51, 55, 61, 70, 85],
  },
  {
    name: "AWS Solutions Architect",
    by: "Daniel Ortiz",
    sales: 297,
    revenue: 20_787,
    change: 9,
    trend: [38, 40, 39, 44, 41, 46, 49],
  },
  {
    name: "UI Design Fundamentals",
    by: "Sarah Johnson",
    sales: 356,
    revenue: 12_456,
    change: 22,
    trend: [35, 37, 44, 47, 52, 66, 75],
  },
  {
    name: "Advanced React Patterns",
    by: "Mike Chen",
    sales: 248,
    revenue: 9_918,
    change: -4,
    trend: [40, 39, 36, 37, 35, 34, 27],
  },
  {
    name: "Design Systems at Scale",
    by: "Maya Lin",
    sales: 181,
    revenue: 8_143,
    change: 31,
    trend: [14, 18, 22, 25, 29, 33, 40],
  },
];

const Spark = ({ data, up }: { data: number[]; up: boolean }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const pts = data
    .map(
      (v, i) =>
        `${(i / (data.length - 1)) * 64},${22 - ((v - min) / (max - min || 1)) * 18}`,
    )
    .join(" ");
  return (
    <svg viewBox="0 0 64 24" className="h-6 w-16" aria-hidden>
      <motion.polyline
        points={pts}
        fill="none"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={up ? "stroke-primary" : "stroke-error"}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: ease.out }}
      />
    </svg>
  );
};

const TopCourses = () => (
  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
    <h2 className="text-base font-semibold tracking-tight text-text-primary">
      Selling best this week
    </h2>
    <p className="mt-1 text-sm text-text-secondary">
      By revenue, with the last 7 days of sales.
    </p>
    <ol className="mt-4 divide-y divide-lightborder">
      {rows.map((r, i) => {
        const up = r.change > 0;
        const Arrow = up ? LuArrowUpRight : LuArrowDownRight;
        return (
          <li key={r.name} className="flex items-center gap-3 py-3">
            <span className="w-4 text-xs font-semibold tabular-nums text-text-muted">
              {i + 1}
            </span>
            <img
              src={image(r.name)}
              alt=""
              className="h-10 w-14 shrink-0 rounded-lg object-cover"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-text-primary">
                {r.name}
              </span>
              <span className="block truncate text-xs text-text-muted">
                {r.by}, {r.sales} sales
              </span>
            </span>
            <span className="hidden sm:block">
              <Spark data={r.trend} up={up} />
            </span>
            <span className="w-20 text-right">
              <span className="block text-sm font-semibold tabular-nums text-text-primary">
                ${r.revenue.toLocaleString("en-US")}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 text-[11px] font-semibold ${up ? "text-success" : "text-error"}`}
              >
                <Arrow size={11} />
                {Math.abs(r.change)}%
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  </section>
);

export default TopCourses;
