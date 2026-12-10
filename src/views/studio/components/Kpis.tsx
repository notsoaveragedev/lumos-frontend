import CountUp from "../../../components/fx/CountUp";
import { kpis } from "../data";

const Kpis = () => (
  <section className="grid grid-cols-2 rounded-[22px] bg-white ring-1 ring-lightborder lg:grid-cols-4">
    {kpis.map((kpi, i) => (
      <div
        key={kpi.label}
        className={`p-5 sm:p-6 ${i % 2 ? "border-l border-lightborder" : ""} ${i > 1 ? "border-t border-lightborder lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
      >
        <p className="text-xs text-text-muted">{kpi.label}</p>
        <p className="mt-2 text-[28px] font-semibold leading-none tracking-tight text-text-primary tabular-nums">
          {kpi.prefix}
          {Number.isInteger(kpi.value) ? (
            <CountUp value={kpi.value} />
          ) : (
            kpi.value
          )}
        </p>
        <p className="mt-2 text-xs text-text-secondary">{kpi.note}</p>
      </div>
    ))}
  </section>
);

export default Kpis;
