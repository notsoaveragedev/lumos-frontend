import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useSpring,
  useTransform,
} from "framer-motion";
import PeepAvatar from "../../../components/fx/PeepAvatar";
import { makeSale, money, recentSales } from "./data";

const Rolling = ({ value }: { value: number }) => {
  const spring = useSpring(value, { stiffness: 90, damping: 18 });
  const text = useTransform(spring, (v) => money(v, true));
  useEffect(() => spring.set(value), [spring, value]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
};

const LiveSales = () => {
  const [sales, setSales] = useState(recentSales);
  const [today, setToday] = useState(
    () => 412.35 + recentSales.reduce((sum, s) => sum + s.earned, 0),
  );

  useEffect(() => {
    let n = recentSales.length + 1;
    const timer = setInterval(() => {
      const sale = makeSale(n++);
      setSales((list) =>
        [
          sale,
          ...list.map((s) =>
            s.ago === "just now" ? { ...s, ago: "1 min ago" } : s,
          ),
        ].slice(0, 6),
      );
      setToday((t) => t + sale.earned);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="flex flex-col rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-[15px] font-semibold text-text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
              <span className="relative h-2 w-2 rounded-full bg-success" />
            </span>
            Sales as they happen
          </h2>
          <p className="mt-0.5 text-xs text-text-muted">
            What you keep from each one, after the Lumos share.
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-text-muted">Today</p>
          <p className="text-lg font-semibold text-success">
            <Rolling value={today} />
          </p>
        </div>
      </header>

      <ol className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-1">
        <AnimatePresence initial={false}>
          {sales.map((s) => (
            <motion.li
              key={s.id}
              layout
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="flex items-center gap-3 rounded-xl p-2"
            >
              <PeepAvatar seed={s.name} size={36} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-text-primary">
                  <b className="font-semibold">{s.name.split(" ")[0]}</b> from{" "}
                  {s.city}
                </span>
                <span className="block truncate text-xs text-text-muted">
                  {s.title}, {s.ago}
                </span>
              </span>
              <motion.span
                initial={s.ago === "just now" ? { scale: 1.4 } : false}
                animate={{ scale: 1 }}
                className="shrink-0 rounded-lg bg-success-bg px-2 py-1 text-xs font-semibold tabular-nums text-success"
              >
                +{money(s.earned, true)}
              </motion.span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
    </section>
  );
};

export default LiveSales;
