import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LuChevronRight } from "react-icons/lu";
import Card from "../../../components/console/Card";
import { outcomes, pipeline, weekly } from "../data";

interface TipProps {
  active?: boolean;
  label?: string;
  payload?: { dataKey: string; value: number }[];
}

const Tip = ({ active, payload, label }: TipProps) => {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((s, p) => s + p.value, 0);
  return (
    <div className="min-w-[180px] rounded-xl bg-white p-3 text-xs shadow-[0_16px_40px_-16px_rgba(40,36,110,0.35)] ring-1 ring-lightborder">
      <p className="mb-2 font-semibold text-text-primary">{label}</p>
      {[...outcomes].map((o) => (
        <p
          key={o.key}
          className="flex items-center gap-2 py-0.5 text-text-secondary"
        >
          <span
            className="h-2 w-2 rounded-sm"
            style={{ background: o.color }}
          />
          <span className="flex-1">{o.label}</span>
          <span className="font-medium tabular-nums text-text-primary">
            {payload.find((p) => p.dataKey === o.key)?.value}
          </span>
        </p>
      ))}
      <p className="mt-2 flex justify-between border-t border-lightborder pt-2 text-text-muted">
        Decisions{" "}
        <span className="font-medium tabular-nums text-text-primary">
          {total}
        </span>
      </p>
    </div>
  );
};

const Pipeline = () => (
  <Card
    title="Review pipeline"
    subtitle="This week so far, and how decisions have gone since October"
  >
    <ol className="grid grid-cols-2 overflow-hidden rounded-2xl ring-1 ring-lightborder sm:grid-cols-4">
      {pipeline.map((p, i) => {
        const prev = pipeline[i - 1];
        return (
          <li
            key={p.id}
            className={`relative p-4 ${i ? "sm:pl-8" : ""} ${i % 2 ? "border-l border-lightborder" : ""} ${i > 1 ? "border-t border-lightborder sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
          >
            {prev && (
              <span className="absolute -left-px top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center rounded-full bg-white py-0.5 pl-1.5 pr-1 text-[10px] font-semibold tabular-nums text-text-secondary ring-1 ring-lightborder sm:flex">
                {Math.round((p.count / prev.count) * 100)}%
                <LuChevronRight size={11} />
              </span>
            )}
            <p className="text-xs text-text-muted">{p.label}</p>
            <p className="mt-1.5 text-2xl font-semibold leading-none tracking-tight tabular-nums text-text-primary">
              {p.count}
            </p>
            <p className="mt-1.5 text-[11px] text-text-secondary">{p.note}</p>
          </li>
        );
      })}
    </ol>

    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-text-secondary">
      {outcomes.map((o) => (
        <span key={o.key} className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-sm"
            style={{ background: o.color }}
          />
          {o.label}
        </span>
      ))}
    </div>
    <div className="mt-3 h-[220px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={weekly}
          margin={{ top: 8, right: 4, bottom: 0, left: -28 }}
          barCategoryGap="32%"
        >
          <CartesianGrid vertical={false} stroke="#ececf4" />
          <XAxis
            dataKey="week"
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
            tick={{ fontSize: 11, fill: "#8a8aa0" }}
          />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#8a8aa0" }}
          />
          <Tooltip
            content={<Tip />}
            cursor={{ fill: "rgba(107,102,222,0.06)", radius: 8 }}
          />
          {outcomes.map((o, i) => (
            <Bar
              key={o.key}
              dataKey={o.key}
              stackId="w"
              fill={o.color}
              stroke="#fff"
              strokeWidth={2}
              radius={i === outcomes.length - 1 ? [4, 4, 0, 0] : 0}
              animationDuration={700}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export default Pipeline;
