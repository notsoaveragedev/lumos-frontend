import { useCallback, useState } from "react";
import { LuArrowDown, LuArrowUp, LuSearch, LuStar } from "react-icons/lu";
import { money } from "../../studio/earnings/data";
import { useAdmin } from "../store";
import { statusLook, teachers, type Status, type Teacher } from "./data";
import Face from "./Face";
import TeacherDrawer from "./TeacherDrawer";

type Key =
  "name" | "courses" | "learners" | "rating" | "month" | "reply" | "refunds";
type Filter = "all" | Exclude<Status, "ok">;

const columns: { key: Key; label: string; align?: "right" }[] = [
  { key: "name", label: "Instructor" },
  { key: "learners", label: "Learners", align: "right" },
  { key: "rating", label: "Rating", align: "right" },
  { key: "month", label: "December", align: "right" },
  { key: "reply", label: "Replies in", align: "right" },
  { key: "refunds", label: "Refunds", align: "right" },
];

const Roster = () => {
  const { released } = useAdmin();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<{ key: Key; desc: boolean }>({
    key: "month",
    desc: true,
  });
  const [openId, setOpenId] = useState<string>();
  const close = useCallback(() => setOpenId(undefined), []);

  const statusOf = (t: Teacher): Status =>
    t.status === "hold" && released.includes(t.id) ? "ok" : t.status;
  const count = (f: Filter) =>
    teachers.filter((t) => f === "all" || statusOf(t) === f).length;

  const q = query.trim().toLowerCase();
  const rows = teachers
    .filter((t) => filter === "all" || statusOf(t) === filter)
    .filter((t) => `${t.name} ${t.city}`.toLowerCase().includes(q))
    .sort((a, b) => {
      const [x, y] = [a[sort.key], b[sort.key]];
      const diff =
        typeof x === "string"
          ? x.localeCompare(y as string)
          : (x as number) - (y as number);
      return sort.desc ? -diff : diff;
    });
  const open = teachers.find((t) => t.id === openId);

  const value = (t: Teacher, key: Key) => {
    switch (key) {
      case "learners":
        return t.learners.toLocaleString("en-US");
      case "rating":
        return (
          <span className="inline-flex items-center gap-1">
            <LuStar size={11} className="fill-warning text-warning" />
            {t.rating.toFixed(1)}
          </span>
        );
      case "month":
        return money(t.month);
      case "reply":
        return (
          <span className={t.reply > 24 ? "font-semibold text-error" : ""}>
            {t.reply}h
          </span>
        );
      case "refunds":
        return (
          <span className={t.refunds > 3 ? "font-semibold text-error" : ""}>
            {t.refunds}%
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section className="rounded-[22px] bg-white ring-1 ring-lightborder">
      <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
        <div className="flex gap-1 rounded-xl bg-bg-grey p-1">
          {(["all", "hold", "watch"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${filter === f ? "bg-white text-text-primary shadow-sm ring-1 ring-lightborder" : "text-text-muted hover:text-text-primary"}`}
            >
              {f === "all" ? "Everyone" : statusLook[f].label}
              <span className="ml-1 tabular-nums text-text-muted">
                {count(f)}
              </span>
            </button>
          ))}
        </div>
        <label className="ml-auto flex h-9 w-full items-center gap-2 rounded-xl bg-bg-grey px-3 text-sm ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-primary/60 sm:w-64">
          <LuSearch size={14} className="text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or city"
            className="min-w-0 flex-1 bg-transparent text-text-primary outline-none placeholder:text-text-muted"
          />
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-y border-lightborder text-xs text-text-muted">
              {columns.map((c) => {
                const active = sort.key === c.key;
                const Arrow = sort.desc ? LuArrowDown : LuArrowUp;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={
                      active ? (sort.desc ? "descending" : "ascending") : "none"
                    }
                    className={`px-5 py-2.5 font-medium ${c.align === "right" ? "text-right" : "text-left"}`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setSort((s) => ({
                          key: c.key,
                          desc: s.key === c.key ? !s.desc : c.key !== "name",
                        }))
                      }
                      className={`inline-flex items-center gap-1 transition hover:text-text-primary ${active ? "text-text-primary" : ""}`}
                    >
                      {c.label}
                      {active && <Arrow size={12} />}
                    </button>
                  </th>
                );
              })}
              <th scope="col" className="px-5 py-2.5 text-right font-medium">
                Standing
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => {
              const s = statusOf(t);
              return (
                <tr
                  key={t.id}
                  onClick={() => setOpenId(t.id)}
                  className="cursor-pointer border-b border-lightborder/70 transition-colors last:border-0 hover:bg-bg-grey"
                >
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      className="flex items-center gap-3 text-left"
                    >
                      <Face t={t} size={34} />
                      <span>
                        <span className="block font-medium text-text-primary">
                          {t.name}
                        </span>
                        <span className="block text-xs text-text-muted">
                          {t.city}, {t.courses}{" "}
                          {t.courses === 1 ? "course" : "courses"}
                        </span>
                      </span>
                    </button>
                  </td>
                  {columns.slice(1).map((c) => (
                    <td
                      key={c.key}
                      className="px-5 py-3 text-right tabular-nums text-text-secondary"
                    >
                      {value(t, c.key)}
                    </td>
                  ))}
                  <td className="px-5 py-3 text-right">
                    <span
                      className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold ${statusLook[s].style}`}
                    >
                      {statusLook[s].label}
                    </span>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-5 py-12 text-center text-sm text-text-muted"
                >
                  Nobody matches "{query}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TeacherDrawer
        teacher={open}
        status={open && statusOf(open)}
        onClose={close}
      />
    </section>
  );
};

export default Roster;
