import {
  Area,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card from "../../../components/console/Card";
import { monthToDate, revenue } from "../data";

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

const Legend = ({ dashed, label }: { dashed?: boolean; label: string }) => (
  <span className="flex items-center gap-1.5 text-xs text-text-secondary">
    <span
      className={`w-4 border-t-2 ${dashed ? "border-dashed border-text-muted" : "border-primary"}`}
    />
    {label}
  </span>
);

interface TipProps {
  active?: boolean;
  label?: number;
  payload?: { dataKey: string; value: number }[];
}

const Tip = ({ active, label, payload }: TipProps) => {
  if (!active || !payload?.length) return null;
  const value = (key: string) => payload.find((p) => p.dataKey === key)?.value;
  const now = value("now");
  return (
    <div className="rounded-xl bg-black-primary px-3 py-2 text-xs text-white shadow-lg">
      <p className="text-white/60">Day {label}</p>
      {now !== undefined && (
        <p className="mt-1 font-semibold">December {money(now)}</p>
      )}
      <p className="text-white/70">November {money(value("last") ?? 0)}</p>
    </div>
  );
};

const RevenueChart = () => (
  <Card
    title="Revenue"
    subtitle="December so far, against November"
    action={
      <div className="hidden gap-4 sm:flex">
        <Legend label="December" />
        <Legend dashed label="November" />
      </div>
    }
  >
    <p className="text-3xl font-semibold tracking-tight text-text-primary tabular-nums">
      {money(monthToDate.now)}
    </p>
    <p className="mt-1 text-xs text-text-secondary">
      <span className="font-semibold text-success">+{monthToDate.growth}%</span>{" "}
      on the same day last month
    </p>

    <div className="mt-4 h-60">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={revenue}
          margin={{ top: 8, right: 4, left: 4, bottom: 0 }}
        >
          <defs>
            <linearGradient id="studio-revenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6b66de" stopOpacity={0.28} />
              <stop offset="100%" stopColor="#6b66de" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            ticks={[1, 10, 20, 31]}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#9ca3af" }}
          />
          <YAxis hide />
          <Tooltip
            content={<Tip />}
            cursor={{ stroke: "#6b66de", strokeOpacity: 0.3 }}
          />
          <Line
            dataKey="last"
            stroke="#9ca3af"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            dot={false}
            activeDot={false}
          />
          <Area
            dataKey="now"
            stroke="#6b66de"
            strokeWidth={2.5}
            fill="url(#studio-revenue)"
            dot={false}
            activeDot={{
              r: 5,
              fill: "#6b66de",
              stroke: "white",
              strokeWidth: 2,
            }}
            animationDuration={1200}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export default RevenueChart;
