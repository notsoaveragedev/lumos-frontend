import type { InputHTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";

// Small building blocks shared by every settings section.

export const Panel = ({ title, hint, children, className = "" }: { title: string; hint?: string; children: ReactNode; className?: string }) => (
  <section className={`rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6 ${className}`}>
    <h2 className="text-base font-semibold text-text-primary">{title}</h2>
    {hint && <p className="mt-0.5 text-sm text-text-muted">{hint}</p>}
    <div className="mt-5">{children}</div>
  </section>
);

export const inputClass =
  "h-11 w-full rounded-xl bg-bg-grey px-3.5 text-sm text-text-primary ring-1 ring-transparent transition outline-none placeholder:text-text-muted hover:ring-lightborder focus:bg-white focus:ring-primary";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  prefix?: string;
}

export const Field = ({ label, prefix, ...input }: FieldProps) => (
  <label className="block">
    <span className="mb-1.5 block text-xs font-medium text-text-secondary">{label}</span>
    {prefix ? (
      <span className="flex h-11 items-center rounded-xl bg-bg-grey pl-3.5 ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-primary hover:ring-lightborder">
        <span className="text-sm text-text-muted">{prefix}</span>
        <input {...input} className="h-full min-w-0 flex-1 bg-transparent pr-3.5 text-sm text-text-primary outline-none" />
      </span>
    ) : (
      <input {...input} className={inputClass} />
    )}
  </label>
);

// A switch whose knob springs across.
export const Toggle = ({ on, onChange, label }: { on: boolean; onChange: (on: boolean) => void; label: string }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    aria-label={label}
    onClick={() => onChange(!on)}
    className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${on ? "justify-end bg-primary" : "justify-start bg-[#dcdcef]"}`}
  >
    <motion.span layout transition={{ type: "spring", stiffness: 600, damping: 32 }} className="h-5 w-5 rounded-full bg-white shadow-sm" />
  </button>
);
