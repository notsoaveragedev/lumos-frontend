import { motion } from "framer-motion";
import { ease } from "../../../lib/motion";
import { flow } from "./data";

const short = (v: number) => {
  const k = Math.abs(v) / 1000;
  return `${v < 0 ? "-" : ""}$${k >= 100 ? Math.round(k) : k.toFixed(1)}k`;
};

const exact = (v: number) =>
  `${v < 0 ? "-" : ""}$${Math.abs(v).toLocaleString("en-US")}`;

const max = flow[0].value;

const bars = flow.reduce<
  ((typeof flow)[number] & { bottom: number; height: number; level: number })[]
>((acc, f) => {
  const before = acc.length ? acc[acc.length - 1].level : 0;
  if (f.kind === "total")
    return [...acc, { ...f, bottom: 0, height: f.value, level: f.value }];
  const after = before + f.value;
  return [...acc, { ...f, bottom: after, height: -f.value, level: after }];
}, []);

const Waterfall = () => {
  const pct = (v: number) => `${(v / max) * 100}%`;
  const kept = Math.round((flow[flow.length - 1].value / max) * 100);

  return (
    <section className="flex h-full flex-col rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <h2 className="text-base font-semibold tracking-tight text-text-primary">
        Where November's sales went
      </h2>
      <p className="mt-1 text-sm text-text-secondary">
        Instructors kept{" "}
        <span className="font-semibold text-text-primary">{kept}%</span> of
        every sale after refunds, fees and tax.
      </p>

      <div className="mt-8 flex min-h-[220px] flex-1 items-stretch gap-2 sm:gap-3">
        {bars.map((b, i) => (
          <div key={b.label} className="flex min-w-0 flex-1 flex-col">
            <div className="group relative flex-1">
              {i < bars.length - 1 && (
                <span
                  style={{ bottom: pct(b.level) }}
                  className="absolute left-full z-0 w-2 border-t border-dashed border-border-dark sm:w-3"
                />
              )}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  delay: 0.15 + i * 0.12,
                  duration: 0.6,
                  ease: ease.out,
                }}
                style={{
                  bottom: pct(b.bottom),
                  height: `max(3px, ${pct(b.height)})`,
                  originY: b.kind === "total" ? 1 : 0,
                }}
                className={`absolute inset-x-0 rounded-[4px] ${b.kind === "total" ? "bg-primary" : "bg-primary/25"}`}
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.12 }}
                style={{ bottom: `calc(${pct(b.bottom + b.height)} + 6px)` }}
                className="absolute inset-x-0 text-center text-[11px] font-semibold tabular-nums text-text-primary sm:text-xs"
              >
                <span className="group-hover:hidden">{short(b.value)}</span>
                <span className="hidden group-hover:inline">
                  {exact(b.value)}
                </span>
              </motion.span>
            </div>
            <span className="mt-2 text-center text-[11px] leading-tight text-text-muted sm:text-xs">
              {b.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Waterfall;
