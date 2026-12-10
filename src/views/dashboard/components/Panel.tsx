import type { ReactNode } from "react";

interface PanelProps {
  title?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

// The white card used by every dashboard widget.
const Panel = ({ title, action, className = "", children }: PanelProps) => (
  <section
    className={`rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(20,20,20,.04)] ring-1 ring-lightborder ${className}`}
  >
    {(title || action) && (
      <header className="mb-4 flex items-center justify-between gap-3">
        {title && <h3 className="text-sm font-semibold text-text-primary">{title}</h3>}
        {action}
      </header>
    )}
    {children}
  </section>
);

export default Panel;
