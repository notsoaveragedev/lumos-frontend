import { teachers } from "../instructors/data";
import Face from "../instructors/Face";
import { issueState, useAdmin } from "../store";
import { RUN, issues, methods } from "./data";

const look = {
  ready: { label: "Ready", style: "bg-bg-muted text-text-secondary" },
  fixed: { label: "Fixed", style: "bg-success-bg text-success" },
  held: { label: "Held", style: "bg-warning-bg text-warning" },
  failed: { label: "Failed", style: "bg-error-bg text-error" },
  moved: { label: `${RUN.next} run`, style: "bg-primary-light text-primary" },
};

const RunTable = () => {
  const state = useAdmin();
  const rows = [...teachers].sort((a, b) => b.month - a.month);
  const listed = rows.reduce((s, t) => s + t.month, 0);

  const status = (id: string): keyof typeof look => {
    const issue = issues.find((i) => i.id === id);
    if (!issue) return "ready";
    const fix = issueState(state, id);
    if (fix === "paid") return "fixed";
    if (fix === "deferred") return "moved";
    return issue.kind;
  };

  return (
    <section className="rounded-[22px] bg-white ring-1 ring-lightborder">
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 pb-2 pt-5 sm:px-6">
        <h2 className="text-base font-semibold tracking-tight text-text-primary">
          In this run
        </h2>
        <p className="text-xs text-text-muted">Top earners this month</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-xs text-text-muted">
              <th className="px-5 py-3 font-medium sm:px-6">Instructor</th>
              <th className="px-3 py-3 font-medium">Paid by</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium sm:px-6">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => {
              const s = look[status(t.id)];
              return (
                <tr key={t.id} className="border-t border-lightborder">
                  <td className="px-5 py-3 sm:px-6">
                    <span className="flex items-center gap-3">
                      <Face t={t} size={32} />
                      <span className="font-medium text-text-primary">
                        {t.name}
                      </span>
                    </span>
                  </td>
                  <td className="px-3 py-3 text-text-secondary">
                    {methods[t.id].method}
                    <span className="text-text-muted">
                      , {methods[t.id].country}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-md px-2 py-1 text-[11px] font-semibold ${s.style}`}
                    >
                      {s.label}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right font-semibold tabular-nums text-text-primary sm:px-6">
                    ${t.month.toLocaleString("en-US")}
                  </td>
                </tr>
              );
            })}
            <tr className="border-t border-lightborder text-text-muted">
              <td colSpan={3} className="px-5 py-4 sm:px-6">
                and {(RUN.people - rows.length).toLocaleString("en-US")} more
                instructors
              </td>
              <td className="px-5 py-4 text-right tabular-nums sm:px-6">
                ${(RUN.total - listed).toLocaleString("en-US")}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RunTable;
