import type { ReactNode } from "react";
import { LuCheck } from "react-icons/lu";

export const input =
  "w-full rounded-xl bg-white px-4 text-text-primary ring-1 ring-border/70 outline-none transition placeholder:text-text-muted hover:ring-border-dark/70 focus:ring-primary/60 focus:shadow-[0_0_0_4px_rgba(107,102,222,0.12)]";

export const StepHeader = ({
  title,
  text,
}: {
  title: string;
  text: string;
}) => (
  <header>
    <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-[28px]">
      {title}
    </h2>
    <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-text-secondary">
      {text}
    </p>
  </header>
);

interface FieldBlockProps {
  label: string;
  htmlFor?: string;
  aside?: ReactNode;
  help?: ReactNode;
  children: ReactNode;
}

export const FieldBlock = ({
  label,
  htmlFor,
  aside,
  help,
  children,
}: FieldBlockProps) => (
  <div className="grid gap-2">
    <div className="flex items-baseline justify-between gap-3">
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-text-primary"
      >
        {label}
      </label>
      {aside}
    </div>
    {children}
    {help}
  </div>
);

export const Hint = ({
  ok,
  children,
}: {
  ok: boolean;
  children: ReactNode;
}) => (
  <li
    className={`flex items-center gap-2 text-xs transition-colors ${ok ? "text-success" : "text-text-muted"}`}
  >
    <span
      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors ${
        ok ? "bg-success text-white" : "ring-1 ring-lightborder"
      }`}
    >
      {ok && <LuCheck size={10} strokeWidth={3} />}
    </span>
    {children}
  </li>
);

export const Counter = ({ value, max }: { value: number; max: number }) => (
  <span
    className={`text-xs tabular-nums ${value > max ? "text-error" : "text-text-muted"}`}
  >
    {value}/{max}
  </span>
);
