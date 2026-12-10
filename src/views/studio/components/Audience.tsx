import { motion } from "framer-motion";
import Card from "../../../components/console/Card";
import { ease } from "../../../lib/motion";
import { liveCountries, totals } from "../data";

const countries = [
  { name: "United States", share: 28 },
  { name: "India", share: 17 },
  { name: "United Kingdom", share: 9 },
  { name: "Germany", share: 7 },
  { name: "Brazil", share: 6 },
];

const hours = [
  2, 1, 1, 1, 1, 2, 4, 7, 9, 8, 7, 6, 7, 7, 6, 6, 7, 9, 12, 15, 17, 16, 11, 5,
];
const peak = hours.indexOf(Math.max(...hours));
const label = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;

const Audience = () => (
  <Card
    title="Where your students are"
    subtitle={`${totals.students.toLocaleString("en-US")} students in ${liveCountries} countries`}
  >
    <ul className="grid gap-3">
      {countries.map((c, i) => (
        <li
          key={c.name}
          className="grid grid-cols-[120px_minmax(0,1fr)_40px] items-center gap-3 text-sm"
        >
          <span className="truncate text-text-secondary">{c.name}</span>
          <span className="h-2 overflow-hidden rounded-full">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: ease.out }}
              style={{
                width: `${(c.share / countries[0].share) * 100}%`,
                originX: 0,
              }}
              className="block h-full rounded-full bg-primary"
            />
          </span>
          <span className="text-right font-semibold tabular-nums text-text-primary">
            {c.share}%
          </span>
        </li>
      ))}
    </ul>

    <div className="mt-6 border-t border-lightborder pt-5">
      <p className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-text-primary">When they watch</span>
        <span className="text-xs text-text-muted">
          Busiest around{" "}
          <span className="font-semibold text-text-primary">{label(peak)}</span>
          , their time
        </span>
      </p>
      <div className="mt-3 flex h-16 items-end gap-[3px]">
        {hours.map((v, h) => (
          <motion.span
            key={h}
            title={`${label(h)}: ${v}% of watch time`}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: h * 0.02, duration: 0.5, ease: ease.out }}
            style={{ height: `${(v / hours[peak]) * 100}%`, originY: 1 }}
            className={`flex-1 rounded-t-[3px] ${h === peak ? "bg-primary" : "bg-primary/25"}`}
          />
        ))}
      </div>
      <p className="mt-1.5 flex justify-between text-[11px] text-text-muted">
        <span>12 AM</span>
        <span>6 AM</span>
        <span>12 PM</span>
        <span>6 PM</span>
        <span>11 PM</span>
      </p>
    </div>
  </Card>
);

export default Audience;
