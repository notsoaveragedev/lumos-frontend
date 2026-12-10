import { motion } from "framer-motion";
import { ease } from "../../../lib/motion";

const regions = [
  { name: "North America", value: 142_310, change: 9 },
  { name: "Europe", value: 118_940, change: 14 },
  { name: "South Asia", value: 71_220, change: 22 },
  { name: "Latin America", value: 38_450, change: 6 },
  { name: "East Asia", value: 29_160, change: -3 },
  { name: "Africa and Middle East", value: 18_180, change: 31 },
];

const total = regions.reduce((s, r) => s + r.value, 0);
const fastest = regions.reduce((a, b) => (b.change > a.change ? b : a));

const Regions = () => (
  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
    <h2 className="text-base font-semibold tracking-tight text-text-primary">
      Sales by region
    </h2>
    <p className="mt-1 text-sm text-text-secondary">
      ${total.toLocaleString("en-US")} this month.{" "}
      <span className="font-medium text-text-primary">{fastest.name}</span> is
      growing fastest, up {fastest.change}%.
    </p>

    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="mt-5 flex h-3 gap-0.5 overflow-hidden rounded-full"
    >
      {regions.map((r, i) => (
        <motion.span
          key={r.name}
          title={r.name}
          variants={{
            hidden: { scaleX: 0 },
            show: {
              scaleX: 1,
              transition: { delay: i * 0.07, duration: 0.6, ease: ease.out },
            },
          }}
          style={{
            width: `${(r.value / total) * 100}%`,
            originX: 0,
            opacity: 1 - i * 0.14,
          }}
          className="h-full bg-primary"
        />
      ))}
    </motion.div>

    <ul className="mt-5 divide-y divide-lightborder">
      {regions.map((r, i) => (
        <li key={r.name} className="flex items-center gap-2.5 py-2.5 text-sm">
          <span
            style={{ opacity: 1 - i * 0.14 }}
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary"
          />
          <span className="min-w-0 flex-1 truncate text-text-secondary">
            {r.name}
          </span>
          <span className="font-semibold tabular-nums text-text-primary">
            ${Math.round(r.value / 1000)}k
          </span>
          <span
            className={`w-10 text-right text-xs font-semibold tabular-nums ${r.change > 0 ? "text-success" : "text-error"}`}
          >
            {r.change > 0 ? "+" : ""}
            {r.change}%
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default Regions;
