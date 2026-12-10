import { useId, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import Panel from "./Panel";

const HOURS = [12, 19, 15, 28, 22, 34];
const LESSONS = [9, 14, 11, 21, 17, 26];

// The last six months, ending with the current one.
const months = Array.from({ length: 6 }, (_, i) => {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - 5 + i);
  return d.toLocaleDateString("en-US", { month: "short" });
});

const METRICS = {
  hours: { label: "Hours", values: HOURS, unit: "h" },
  lessons: { label: "Lessons", values: LESSONS, unit: "" },
};
type Metric = keyof typeof METRICS;

const LearningActivityChart = () => {
  const [metric, setMetric] = useState<Metric>("hours");
  const gradientId = `activity-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { values, unit } = METRICS[metric];
  const data = months.map((month, i) => ({ month, value: values[i] }));

  const current = values[values.length - 1];
  const previous = values[values.length - 2];
  const change = Math.round(((current - previous) / previous) * 100);

  return (
    <Panel
      title="Learning activity"
      action={
        <div className="flex rounded-lg bg-bg-grey p-0.5">
          {(Object.keys(METRICS) as Metric[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMetric(key)}
              className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                metric === key ? "bg-white text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"
              }`}
            >
              {METRICS[key].label}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-[-0.02em] text-text-primary tabular-nums">
          {current}
          {unit}
        </span>
        <span className={`text-xs font-medium ${change >= 0 ? "text-success" : "text-error"}`}>
          {change >= 0 ? "+" : ""}
          {change}% vs last month
        </span>
      </div>

      <div className="-mx-1 mt-3 h-[130px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 6, left: 6, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6b66de" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#6b66de" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="4 4" stroke="#edf0ff" />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
            <Tooltip
              cursor={{ stroke: "#6b66de", strokeOpacity: 0.25 }}
              formatter={(v) => [`${v}${unit}`, METRICS[metric].label]}
              contentStyle={{ fontSize: 11, borderRadius: 10, border: "1px solid #edf0ff", boxShadow: "0 8px 24px -12px rgba(107,102,222,.4)" }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#6b66de"
              strokeWidth={2.5}
              fill={`url(#${gradientId})`}
              activeDot={{ r: 5, fill: "#6b66de", stroke: "#fff", strokeWidth: 2 }}
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
};

export default LearningActivityChart;
