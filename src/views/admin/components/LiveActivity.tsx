import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import {
  LuBookOpen,
  LuFlag,
  LuRotateCcw,
  LuShoppingBag,
  LuUserPlus,
} from "react-icons/lu";
import { makeEvent, type ActivityKind } from "../data";

const look: Record<ActivityKind, { icon: typeof LuFlag; tile: string }> = {
  sale: { icon: LuShoppingBag, tile: "bg-success-bg text-success" },
  signup: { icon: LuUserPlus, tile: "bg-primary-light text-primary" },
  course: { icon: LuBookOpen, tile: "bg-bg-grey text-text-primary" },
  report: { icon: LuFlag, tile: "bg-error-bg text-error" },
  refund: { icon: LuRotateCcw, tile: "bg-warning-bg text-warning" },
};

const dollars = (v: number) =>
  `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const Rolling = ({ value }: { value: number }) => {
  const spring = useSpring(value, { stiffness: 80, damping: 20 });
  const text = useTransform(spring, dollars);
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
};

const ROWS = 7;
const EVERY = 4;
const ago = (s: number) =>
  s < 5 ? "now" : s < 60 ? `${s}s` : `${Math.floor(s / 60)}m`;

const LiveActivity = () => {
  const [items, setItems] = useState(() =>
    Array.from({ length: ROWS }, (_, i) => ({
      ...makeEvent(ROWS - 1 - i),
      age: 18 + i * 23,
      fresh: false,
    })),
  );
  const [sales, setSales] = useState(14_382.4);

  useEffect(() => {
    let n = ROWS;
    const timer = setInterval(() => {
      const event = makeEvent(n++);
      setItems((list) =>
        [
          { ...event, age: 0, fresh: true },
          ...list.map((e) => ({ ...e, age: e.age + EVERY, fresh: false })),
        ].slice(0, ROWS + 1),
      );
      if (event.kind === "sale" && event.amount) {
        const amount = event.amount;
        setSales((s) => s + amount);
      }
    }, EVERY * 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex flex-col rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold text-text-primary">
            Right now on Lumos
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            Live from the last few minutes
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-text-muted">Sales today</p>
          <p className="text-base font-semibold text-text-primary">
            <Rolling value={sales} />
          </p>
        </div>
      </header>

      <div className="relative mt-4 h-[392px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_82%,transparent)]">
        <ul>
          {items.map((e) => {
            const { icon: Icon, tile } = look[e.kind];
            return (
              <motion.li
                key={e.id}
                initial={e.fresh ? { height: 0, opacity: 0 } : false}
                animate={{ height: 56, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="flex h-14 items-center gap-3 border-b border-lightborder/70">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${tile}`}
                  >
                    <Icon size={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-text-primary">
                      <span className="font-medium">{e.name}</span>{" "}
                      <span className="text-text-secondary">{e.text}</span>
                    </span>
                    <span className="block text-[11px] text-text-muted">
                      {e.city}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    {e.amount !== undefined && (
                      <span
                        className={`block text-xs font-semibold tabular-nums ${e.kind === "refund" ? "text-text-muted line-through" : "text-text-primary"}`}
                      >
                        {dollars(e.amount)}
                      </span>
                    )}
                    <span className="block text-[11px] tabular-nums text-text-muted">
                      {ago(e.age)}
                    </span>
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default LiveActivity;
