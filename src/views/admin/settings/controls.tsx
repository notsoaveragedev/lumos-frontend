import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { LuChartNoAxesColumn } from "react-icons/lu";

export const Segmented = <T extends string | number>({
  id,
  value,
  options,
  onChange,
  format = String,
  label,
}: {
  id: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
  format?: (v: T) => string;
  label: string;
}) => (
  <div
    role="radiogroup"
    aria-label={label}
    className="inline-flex rounded-2xl bg-bg-grey p-1"
  >
    {options.map((o) => {
      const on = o === value;
      return (
        <button
          key={String(o)}
          type="button"
          role="radio"
          aria-checked={on}
          onClick={() => onChange(o)}
          className={`relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors ${on ? "text-text-primary" : "text-text-muted hover:text-text-secondary"}`}
        >
          {on && (
            <motion.span
              layoutId={`seg-${id}`}
              className="absolute inset-0 rounded-xl bg-white shadow-[0_1px_3px_rgba(20,20,20,0.08)] ring-1 ring-lightborder"
              transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
            />
          )}
          <span className="relative whitespace-nowrap">{format(o)}</span>
        </button>
      );
    })}
  </div>
);

export const Toggle = ({
  on,
  onChange,
  label,
  hint,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    onClick={() => onChange(!on)}
    className="flex w-full items-center justify-between gap-4 py-2.5 text-left"
  >
    <span>
      <span className="block text-sm font-medium text-text-primary">
        {label}
      </span>
      {hint && <span className="block text-xs text-text-muted">{hint}</span>}
    </span>
    <span
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${on ? "bg-primary" : "bg-border"}`}
    >
      <motion.span
        initial={false}
        animate={{ x: on ? 18 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm"
      />
    </span>
  </button>
);

export const Card = ({
  title,
  sub,
  impact,
  children,
}: {
  title: string;
  sub: string;
  impact: ReactNode;
  children: ReactNode;
}) => (
  <section className="rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6">
    <h2 className="text-base font-semibold tracking-tight text-text-primary">
      {title}
    </h2>
    <p className="mt-1 text-sm text-text-secondary">{sub}</p>
    <div className="mt-5">{children}</div>
    <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-bg-grey px-4 py-3 text-sm text-text-secondary">
      <LuChartNoAxesColumn size={15} className="mt-0.5 shrink-0 text-primary" />
      <span>{impact}</span>
    </div>
  </section>
);
