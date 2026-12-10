import { useId } from "react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { LuArrowDownRight, LuArrowUpRight } from "react-icons/lu";
import CountUp from "../../../components/fx/CountUp";
import { kpis } from "../data";

const Spark = ({ data }: { data: { i: number; v: number }[] }) => {
  const id = useId();
  return (
    <div className="h-10 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 4, right: 0, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b66de" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#6b66de" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke="#6b66de"
            strokeWidth={1.75}
            fill={`url(#${id})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

const Kpis = () => (
  <section className="grid grid-cols-2 overflow-hidden rounded-[22px] bg-white ring-1 ring-lightborder lg:grid-cols-4">
    {kpis.map((kpi, i) => {
      const good = kpi.lowerIsBetter ? kpi.change < 0 : kpi.change > 0;
      const Arrow = kpi.change > 0 ? LuArrowUpRight : LuArrowDownRight;
      return (
        <div
          key={kpi.label}
          className={`flex flex-col p-5 sm:p-6 ${i % 2 ? "border-l border-lightborder" : ""} ${i > 1 ? "border-t border-lightborder lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
        >
          <p className="flex items-center justify-between gap-2 text-xs text-text-muted">
            {kpi.label}
            <span
              className={`flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${good ? "bg-success-bg text-success" : "bg-error-bg text-error"}`}
            >
              <Arrow size={12} />
              {Math.abs(kpi.change)}%
            </span>
          </p>
          <p className="mt-2 text-[26px] font-semibold leading-none tracking-tight text-text-primary tabular-nums sm:text-[28px]">
            {kpi.prefix}
            {Number.isInteger(kpi.value) ? (
              <CountUp value={kpi.value} />
            ) : (
              kpi.value
            )}
            {kpi.suffix}
          </p>
          <p className="mt-1.5 text-xs text-text-secondary">{kpi.note}</p>
          <div className="-mx-1 mt-3">
            <Spark data={kpi.data} />
          </div>
        </div>
      );
    })}
  </section>
);

export default Kpis;
